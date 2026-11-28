#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const REF_DIR = path.join(REPO_ROOT, 'skills', 'google-search-algorithm-guide', 'references');
const OUT_MD = path.join(REF_DIR, 'google-official-updates.md');
const OUT_JSON = path.join(REF_DIR, 'upstream-sync-status.json');

const DRY_RUN = process.argv.includes('--dry-run');
const CHECK_ONLY = process.argv.includes('--check');

const GOOGLE_INCIDENTS_URL = 'https://status.search.google.com/incidents.json';
const GOOGLE_BLOG_RSS_URL = 'https://feeds.feedburner.com/blogspot/amDG';
const GOOGLE_SYSTEMS_GUIDE_URL = 'https://developers.google.com/search/docs/appearance/ranking-systems-guide?hl=en';

const UPSTREAM_REPOS = [
  'obra/superpowers',
  'coreyhaines31/marketingskills',
  'AgriciDaniel/claude-seo',
  'alirezarezvani/claude-skills',
  'irinabuht12-oss/marketing-skills',
  'nexscope-ai/eCommerce-Skills',
  'Jakeschincariol/instagram-agent-skill',
  'Jakeschincariol/youtube-agent-skill',
  'wondelai/skills',
  'vercel-labs/agent-skills'
];

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchWithTimeout(url, extraHeaders = {}) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    headers: {
      'user-agent': 'holz2022-agent-skills-sync/1.0',
      ...extraHeaders
    }
  });
  if (!res.ok) {
    throw new Error(`Fetch failed (${res.status}) for ${url}`);
  }
  return res.text();
}

async function atomicWrite(filePath, content) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.tmp.${process.pid}`;
  await fs.writeFile(tmpPath, content, { encoding: 'utf8' });
  await fs.rename(tmpPath, filePath);
}

function toZhDate(isoStr) {
  if (!isoStr) return '进行中 / 待定';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return String(isoStr).slice(0, 10);
  return d.toISOString().slice(0, 10);
}

function translateStatus(item) {
  const rawStatus = item?.most_recent_update?.status || '';
  if (!item.end && rawStatus === 'SERVICE_INFORMATION') return '已预告 / 即将发布';
  if (!item.end) return '正在推送滚动中';
  return '已完成发布';
}

function parseBlogRss(xmlText) {
  const entries = [...xmlText.matchAll(/<entry>([\s\S]*?)<\/entry>|<item>([\s\S]*?)<\/item>/g)];
  return entries.slice(0, 12).map((m) => {
    const block = m[1] || m[2];
    const title = decodeXml((block.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1]);
    const rawDate = (block.match(/<published>(.*?)<\/published>|<updated>(.*?)<\/updated>|<pubDate>(.*?)<\/pubDate>/) || []).slice(1).find(Boolean) || '';
    const link = (block.match(/<link[^>]+href="([^"]+)"|<link>(.*?)<\/link>/) || []).slice(1).find(Boolean) || '';
    return {
      date: toZhDate(rawDate.trim()),
      title,
      link: decodeXml(link)
    };
  }).filter((x) => x.title && x.link);
}

function parseRankingHeadings(htmlText) {
  const active = [];
  const retired = [];
  let inRetired = false;
  for (const m of htmlText.matchAll(/<h[23][^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h[23]>/g)) {
    const id = m[1].trim();
    const label = decodeXml(m[2].replace(/<[^>]+>/g, ''));
    if (id === 'retired-systems') {
      inRetired = true;
      continue;
    }
    if (inRetired) {
      retired.push({ id, label });
    } else {
      active.push({ id, label });
    }
  }
  return { active, retired };
}

async function fetchUpstreamRepos() {
  const headers = { accept: 'application/vnd.github+json' };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) headers.authorization = `Bearer ${token}`;

  let prevMap = {};
  try {
    const prev = JSON.parse(await fs.readFile(OUT_JSON, 'utf8'));
    for (const r of prev.upstreamRepos || []) prevMap[r.repo] = r;
  } catch {
    // First run has no previous JSON file; proceed cleanly.
  }

  const results = [];
  for (const repo of UPSTREAM_REPOS) {
    try {
      const raw = await fetchWithTimeout(`https://api.github.com/repos/${repo}`, headers);
      const data = JSON.parse(raw);
      results.push({
        repo: data.full_name || repo,
        stars: data.stargazers_count ?? null,
        pushedAt: toZhDate(data.pushed_at),
        license: data.license?.spdx_id || 'N/A',
        url: data.html_url || `https://github.com/${repo}`
      });
    } catch (err) {
      console.warn(`[warn] Skipping GitHub API metadata refresh for ${repo}: ${err.message}`);
      if (prevMap[repo]) results.push(prevMap[repo]);
    }
  }
  return results;
}

function renderMarkdown({ incidents, blogs, rankingGuide, upstreamRepos }) {
  const latestIncidentDate = incidents[0] ? toZhDate(incidents[0].begin) : 'N/A';
  const latestBlogDate = blogs[0] ? blogs[0].date : 'N/A';

  const incidentRows = incidents.slice(0, 15).map((item) => {
    const start = toZhDate(item.begin);
    const end = item.end ? toZhDate(item.end) : '进行中 / 待结束';
    const statusZh = translateStatus(item);
    const summary = decodeXml(item.most_recent_update?.text || '').slice(0, 110);
    const link = item.uri ? `https://status.search.google.com/${item.uri}` : 'https://status.search.google.com/';
    return `| **${item.external_desc}** | ${item.service_name} | ${start} → ${end} | ${statusZh} | [${summary}...](${link}) |`;
  }).join('\n');

  const blogRows = blogs.map((b) => `| ${b.date} | [${b.title}](${b.link}) |`).join('\n');

  const activeList = rankingGuide.active.map((x) => `\`#${x.id}\` (${x.label})`).join(' · ');
  const retiredList = rankingGuide.retired.map((x) => `\`#${x.id}\` (${x.label})`).join(' · ');

  const repoRows = upstreamRepos.map((r) => `| [\`${r.repo}\`](${r.url}) | ${r.stars ?? '-'} | ${r.pushedAt} | ${r.license} |`).join('\n');

  return `# 谷歌搜索官方更新追踪与上游技能动态（自动同步档）

> **说明**：本文件由仓内自动化脚本 \`scripts/sync_google_updates.mjs\`（搭配云端定期工作流）从谷歌搜索官方接口直拉生成。内容仅依据上游官方事件变动而刷新，无上游新增时保持零噪点。
> - 最近官方排名事件日期：**${latestIncidentDate}**
> - 最近官方博客文章日期：**${latestBlogDate}**

---

## 一、谷歌搜索官方排名与算法更新实录（\`status.search.google.com/incidents.json\`）

| 官方更新名称 | 所属模块 | 推送起止时间 (UTC) | 当前状态 | 官方说明摘要与原链 |
| :--- | :--- | :--- | :--- | :--- |
${incidentRows}

---

## 二、谷歌官方活跃与已整合排名系统目录检测（\`ranking-systems-guide\`）

- **活跃系统 (${rankingGuide.active.length} 项)**：${activeList}
- **已整合 / 历史系统 (${rankingGuide.retired.length} 项)**：${retiredList}

---

## 三、谷歌搜索中心官方博客最近公告（\`Search Central Blog\`）

| 发布日期 (UTC) | 官方原文标题与链接 |
| :--- | :--- |
${blogRows}

---

## 四、关联高星技能上游仓库动态快照

| 开源仓库 | 实时星标 | 最近提交日期 | 开源协议 |
| :--- | :--- | :--- | :--- |
${repoRows}
`;
}

async function main() {
  const [incRaw, blogXml, guideHtml, upstreamRepos] = await Promise.all([
    fetchWithTimeout(GOOGLE_INCIDENTS_URL),
    fetchWithTimeout(GOOGLE_BLOG_RSS_URL),
    fetchWithTimeout(GOOGLE_SYSTEMS_GUIDE_URL),
    fetchUpstreamRepos()
  ]);

  const incidents = JSON.parse(incRaw);
  if (!Array.isArray(incidents) || incidents.length === 0) {
    throw new Error('Google incidents JSON returned empty array');
  }
  const blogs = parseBlogRss(blogXml);
  if (blogs.length === 0) {
    throw new Error('Google Search Central RSS returned 0 entries');
  }
  const rankingGuide = parseRankingHeadings(guideHtml);
  if (rankingGuide.active.length === 0) {
    throw new Error('Failed to parse active systems from ranking-systems-guide');
  }

  const mdContent = renderMarkdown({ incidents, blogs, rankingGuide, upstreamRepos });
  const jsonPayload = JSON.stringify({
    latestOfficialIncidentDate: toZhDate(incidents[0].begin),
    latestBlogDate: blogs[0].date,
    incidentCount: incidents.length,
    activeSystemsCount: rankingGuide.active.length,
    retiredSystemsCount: rankingGuide.retired.length,
    incidents: incidents.slice(0, 15).map((x) => ({
      id: x.id,
      service: x.service_name,
      title: x.external_desc,
      begin: x.begin,
      end: x.end || null,
      status: translateStatus(x)
    })),
    blogs,
    activeSystems: rankingGuide.active,
    retiredSystems: rankingGuide.retired,
    upstreamRepos
  }, null, 2) + '\n';

  if (CHECK_ONLY || DRY_RUN) {
    console.log(`DRY_RUN_OK incidents=${incidents.length} blogs=${blogs.length} activeSystems=${rankingGuide.active.length} upstreamRepos=${upstreamRepos.length}`);
    return;
  }

  await atomicWrite(OUT_MD, mdContent);
  await atomicWrite(OUT_JSON, jsonPayload);
  console.log(`SYNC_WRITTEN incidents=${incidents.length} blogs=${blogs.length} activeSystems=${rankingGuide.active.length} upstreamRepos=${upstreamRepos.length}`);
}

main().catch((err) => {
  console.error(`SYNC_FAILED: ${err.message}`);
  process.exit(1);
});
