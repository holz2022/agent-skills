#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

const GOOGLE_REF_DIR = path.join(REPO_ROOT, 'skills', 'google-search-algorithm-guide', 'references');
const GOOGLE_OUT_MD = path.join(GOOGLE_REF_DIR, 'google-official-updates.md');
const GOOGLE_OUT_JSON = path.join(GOOGLE_REF_DIR, 'upstream-sync-status.json');

const MULTI_REF_DIR = path.join(REPO_ROOT, 'skills', 'global-ads-social-algorithms', 'references');
const MULTI_OUT_MD = path.join(MULTI_REF_DIR, 'platform-live-updates.md');
const MULTI_OUT_JSON = path.join(MULTI_REF_DIR, 'platform-sync-snapshot.json');

const DRY_RUN = process.argv.includes('--dry-run');
const CHECK_ONLY = process.argv.includes('--check');

const FEEDS = {
  googleIncidents: 'https://status.search.google.com/incidents.json',
  googleSearchBlog: 'https://feeds.feedburner.com/blogspot/amDG',
  googleRankingGuide: 'https://developers.google.com/search/docs/appearance/ranking-systems-guide?hl=en',
  googleAdsProduct: 'https://blog.google/products/ads-commerce/rss/',
  googleAdsApiNotes: 'https://developers.google.com/google-ads/api/docs/release-notes',
  metaNewsroom: 'https://about.fb.com/news/feed/',
  metaEngineering: 'https://engineering.fb.com/feed/',
  instagramNews: 'https://about.fb.com/news/category/instagram/feed/',
  socialMediaToday: 'https://www.socialmediatoday.com/feeds/news/',
  hootsuiteBlog: 'https://blog.hootsuite.com/feed/',
  sproutSocialBlog: 'https://sproutsocial.com/insights/feed/'
};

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
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchWithTimeout(url, extraHeaders = {}, timeoutMs = 25000) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      'user-agent': 'Mozilla/5.0 (compatible; holz2022-agent-skills-sync/2.0)',
      ...extraHeaders
    }
  });
  if (!res.ok) {
    throw new Error(`Fetch failed (${res.status}) for ${url}`);
  }
  return res.text();
}

async function safeFetch(url, fallbackValue = null) {
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      return await fetchWithTimeout(url);
    } catch (err) {
      if (attempt === 2) {
        console.warn(`[warn] Optional feed degraded for ${url}: ${err.message}`);
        return fallbackValue;
      }
    }
  }
  return fallbackValue;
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

function parseXmlFeed(xmlText, limit = 12) {
  if (!xmlText) return [];
  const entries = [...xmlText.matchAll(/<entry>([\s\S]*?)<\/entry>|<item>([\s\S]*?)<\/item>/g)];
  return entries
    .slice(0, limit)
    .map((m) => {
      const block = m[1] || m[2];
      const title = decodeXml((block.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1]);
      const rawDate =
        (block.match(/<published>(.*?)<\/published>|<updated>(.*?)<\/updated>|<pubDate>(.*?)<\/pubDate>/) || [])
          .slice(1)
          .find(Boolean) || '';
      const link =
        (block.match(/<link[^>]+href="([^"]+)"|<link>(.*?)<\/link>/) || []).slice(1).find(Boolean) || '';
      return {
        date: toZhDate(rawDate.trim()),
        title,
        link: decodeXml(link)
      };
    })
    .filter((x) => x.title && x.link);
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
    if (inRetired) retired.push({ id, label });
    else active.push({ id, label });
  }
  return { active, retired };
}

function parseGoogleAdsReleases(htmlText) {
  if (!htmlText) return [];
  const items = [];
  for (const m of htmlText.matchAll(/<h[23][^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h[23]>/g)) {
    const id = m[1].trim();
    const heading = decodeXml(m[2].replace(/<[^>]+>/g, ''));
    const dateMatch = heading.match(/^(v\d+(?:\.\d+)?)\s*\((\d{4}-\d{2}-\d{2})\)/i);
    if (dateMatch) {
      items.push({
        version: dateMatch[1],
        date: dateMatch[2],
        title: heading,
        link: `${FEEDS.googleAdsApiNotes}#${id}`
      });
    }
    if (items.length >= 8) break;
  }
  return items;
}

function filterByPlatform(items, pattern, maxCount = 8) {
  const out = [];
  const seen = new Set();
  for (const item of items) {
    if (!pattern.test(item.title) || seen.has(item.link)) continue;
    seen.add(item.link);
    out.push(item);
    if (out.length >= maxCount) break;
  }
  return out;
}

async function fetchUpstreamRepos() {
  const headers = { accept: 'application/vnd.github+json' };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) headers.authorization = `Bearer ${token}`;

  let prevMap = {};
  try {
    const prev = JSON.parse(await fs.readFile(GOOGLE_OUT_JSON, 'utf8'));
    for (const r of prev.upstreamRepos || []) prevMap[r.repo] = r;
  } catch {
    // First run has no previous cache.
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
      console.warn(`[warn] Skipping GitHub API refresh for ${repo}: ${err.message}`);
      if (prevMap[repo]) results.push(prevMap[repo]);
    }
  }
  return results;
}

function renderGoogleMarkdown({ incidents, blogs, rankingGuide, upstreamRepos }) {
  const latestIncidentDate = incidents[0] ? toZhDate(incidents[0].begin) : 'N/A';
  const latestBlogDate = blogs[0] ? blogs[0].date : 'N/A';

  const incidentRows = incidents
    .slice(0, 15)
    .map((item) => {
      const start = toZhDate(item.begin);
      const end = item.end ? toZhDate(item.end) : '进行中 / 待结束';
      const statusZh = translateStatus(item);
      const summary = decodeXml(item.most_recent_update?.text || '').slice(0, 110);
      const link = item.uri ? `https://status.search.google.com/${item.uri}` : 'https://status.search.google.com/';
      return `| **${item.external_desc}** | ${item.service_name} | ${start} → ${end} | ${statusZh} | [${summary}...](${link}) |`;
    })
    .join('\n');

  const blogRows = blogs.map((b) => `| ${b.date} | [${b.title}](${b.link}) |`).join('\n');
  const activeList = rankingGuide.active.map((x) => `\`#${x.id}\` (${x.label})`).join(' · ');
  const retiredList = rankingGuide.retired.map((x) => `\`#${x.id}\` (${x.label})`).join(' · ');
  const repoRows = upstreamRepos
    .map((r) => `| [\`${r.repo}\`](${r.url}) | ${r.stars ?? '-'} | ${r.pushedAt} | ${r.license} |`)
    .join('\n');

  return `# 谷歌搜索官方更新追踪与上游技能动态（自动同步档）

> **说明**：本文件由仓内自动化脚本 \`scripts/sync_all_algorithms.mjs\`（搭配云端定期工作流）从谷歌搜索官方接口直拉生成。内容仅依据上游官方事件变动而刷新，无上游新增时保持零噪点。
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

function renderMultiPlatformMarkdown({
  googleAdsProduct,
  googleAdsReleases,
  metaNews,
  metaEng,
  instagramNews,
  tiktokTracked,
  linkedinTracked
}) {
  const tableOrEmpty = (rows, emptyMsg) =>
    rows.length ? rows : `| - | ${emptyMsg} |`;

  const gaProdRows = tableOrEmpty(
    googleAdsProduct.slice(0, 8).map((x) => `| ${x.date} | [${x.title}](${x.link}) |`).join('\n'),
    '暂无新增官方产品博客条目'
  );
  const gaRelRows = tableOrEmpty(
    googleAdsReleases.slice(0, 6).map((x) => `| ${x.date} | [${x.title}](${x.link}) |`).join('\n'),
    '暂无新增接口版本条目'
  );
  const metaEngRows = tableOrEmpty(
    metaEng.slice(0, 8).map((x) => `| ${x.date} | [${x.title}](${x.link}) |`).join('\n'),
    '暂无新增广告与机器学习工程文章'
  );
  const metaNewsRows = tableOrEmpty(
    metaNews.slice(0, 8).map((x) => `| ${x.date} | [${x.title}](${x.link}) |`).join('\n'),
    '暂无新增官方新闻室公告'
  );
  const igRows = tableOrEmpty(
    instagramNews.slice(0, 8).map((x) => `| ${x.date} | [${x.title}](${x.link}) |`).join('\n'),
    '暂无新增官方公告'
  );
  const ttRows = tableOrEmpty(
    tiktokTracked.map((x) => `| ${x.date} | [${x.title}](${x.link}) |`).join('\n'),
    '本期行业监测流中暂无新增 TikTok 专属动态'
  );
  const liRows = tableOrEmpty(
    linkedinTracked.map((x) => `| ${x.date} | [${x.title}](${x.link}) |`).join('\n'),
    '本期行业监测流中暂无新增领英专属动态'
  );

  return `# 全平台广告与社媒实时更新追踪日志（Facebook / Instagram / TikTok / LinkedIn / Google Ads）

> **同步来源与诚实口径说明**：由 \`scripts/sync_all_algorithms.mjs\` 与云端定时工作流自动抓取。
> - **官方一手直连**：Google Ads 产品博客与接口发布说明、Meta 新闻室、Meta 工程博客（含广告排序大模型更新）、Instagram 官方新闻专栏。
> - **合规公开行业追踪流**：由于 TikTok 与 LinkedIn 官方博客未开放通用公开 RSS 接口且限制自动爬虫，同步器通过公开合规的行业快讯聚合源按平台关键词精准过滤归档，并在对应章节明确标注信源出处。

---

## 一、Google Ads（谷歌广告产品与接口官方动态）

### 1. Google Ads & Commerce 官方产品博客
| 发布日期 (UTC) | 官方标题与链接 |
| :--- | :--- |
${gaProdRows}

### 2. Google Ads API 官方版本发布记录
| 发布日期 | 版本与说明链接 |
| :--- | :--- |
${gaRelRows}

---

## 二、Facebook & Meta Ads（Meta 工程技术与官方新闻室）

### 1. Engineering at Meta（含广告检索与排序模型更新）
| 发布日期 (UTC) | 官方工程文章标题与链接 |
| :--- | :--- |
${metaEngRows}

### 2. Meta 官方新闻室全平台公告
| 发布日期 (UTC) | 官方公告标题与链接 |
| :--- | :--- |
${metaNewsRows}

---

## 三、Instagram（照片墙与 Reels 官方动态）

| 发布日期 (UTC) | Instagram 官方公告与功能更新 |
| :--- | :--- |
${igRows}

---

## 四、TikTok（行业监测聚合追踪流）

| 发布日期 (UTC) | 行业资讯与平台机制变动（来源：Social Media Today / Hootsuite / Sprout Social） |
| :--- | :--- |
${ttRows}

---

## 五、LinkedIn（领英行业监测聚合追踪流）

| 发布日期 (UTC) | 行业资讯与平台数据变动（来源：Social Media Today / Hootsuite / Sprout Social） |
| :--- | :--- |
${liRows}
`;
}

async function main() {
  const [
    incRaw,
    blogXml,
    guideHtml,
    gaProductXml,
    gaRelHtml,
    metaNewsXml,
    metaEngXml,
    igXml,
    smtXml,
    hootXml,
    sproutXml,
    upstreamRepos
  ] = await Promise.all([
    fetchWithTimeout(FEEDS.googleIncidents),
    fetchWithTimeout(FEEDS.googleSearchBlog),
    fetchWithTimeout(FEEDS.googleRankingGuide),
    safeFetch(FEEDS.googleAdsProduct),
    safeFetch(FEEDS.googleAdsApiNotes),
    safeFetch(FEEDS.metaNewsroom),
    safeFetch(FEEDS.metaEngineering),
    safeFetch(FEEDS.instagramNews),
    safeFetch(FEEDS.socialMediaToday),
    safeFetch(FEEDS.hootsuiteBlog),
    safeFetch(FEEDS.sproutSocialBlog),
    fetchUpstreamRepos()
  ]);

  const incidents = JSON.parse(incRaw);
  if (!Array.isArray(incidents) || incidents.length === 0) {
    throw new Error('Google incidents JSON returned empty array');
  }
  const blogs = parseXmlFeed(blogXml, 12);
  if (blogs.length === 0) {
    throw new Error('Google Search Central RSS returned 0 entries');
  }
  const rankingGuide = parseRankingHeadings(guideHtml);
  if (rankingGuide.active.length === 0) {
    throw new Error('Failed to parse active systems from ranking-systems-guide');
  }

  let prevMulti = {};
  try {
    prevMulti = JSON.parse(await fs.readFile(MULTI_OUT_JSON, 'utf8'));
  } catch {
    // First run has no previous snapshot.
  }
  const keepOrPrev = (fresh, prev) => (fresh.length > 0 ? fresh : Array.isArray(prev) ? prev : []);

  const googleAdsProduct = keepOrPrev(parseXmlFeed(gaProductXml, 12), prevMulti.googleAdsProduct);
  const googleAdsReleases = keepOrPrev(parseGoogleAdsReleases(gaRelHtml), prevMulti.googleAdsReleases);
  const metaNews = keepOrPrev(parseXmlFeed(metaNewsXml, 10), prevMulti.metaNews);
  const metaEng = keepOrPrev(parseXmlFeed(metaEngXml, 10), prevMulti.metaEng);
  const instagramNews = keepOrPrev(parseXmlFeed(igXml, 10), prevMulti.instagramNews);

  const industryPool = [
    ...parseXmlFeed(smtXml, 25),
    ...parseXmlFeed(hootXml, 20),
    ...parseXmlFeed(sproutXml, 15)
  ];
  const tiktokTracked = keepOrPrev(filterByPlatform(industryPool, /\bTikTok\b/i, 8), prevMulti.tiktokTracked);
  const linkedinTracked = keepOrPrev(filterByPlatform(industryPool, /\bLinkedIn\b/i, 8), prevMulti.linkedinTracked);

  const googleMd = renderGoogleMarkdown({ incidents, blogs, rankingGuide, upstreamRepos });
  const googleJson =
    JSON.stringify(
      {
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
      },
      null,
      2
    ) + '\n';

  const multiMd = renderMultiPlatformMarkdown({
    googleAdsProduct,
    googleAdsReleases,
    metaNews,
    metaEng,
    instagramNews,
    tiktokTracked,
    linkedinTracked
  });
  const multiJson =
    JSON.stringify(
      {
        counts: {
          googleAdsProduct: googleAdsProduct.length,
          googleAdsReleases: googleAdsReleases.length,
          metaNews: metaNews.length,
          metaEng: metaEng.length,
          instagramNews: instagramNews.length,
          tiktokTracked: tiktokTracked.length,
          linkedinTracked: linkedinTracked.length
        },
        googleAdsProduct: googleAdsProduct.slice(0, 8),
        googleAdsReleases: googleAdsReleases.slice(0, 6),
        metaEng: metaEng.slice(0, 8),
        metaNews: metaNews.slice(0, 8),
        instagramNews: instagramNews.slice(0, 8),
        tiktokTracked,
        linkedinTracked
      },
      null,
      2
    ) + '\n';

  if (CHECK_ONLY || DRY_RUN) {
    console.log(
      `DRY_RUN_OK googleIncidents=${incidents.length} googleAds=${googleAdsProduct.length}+${googleAdsReleases.length} meta=${metaNews.length}+${metaEng.length} ig=${instagramNews.length} tiktok=${tiktokTracked.length} linkedin=${linkedinTracked.length}`
    );
    return;
  }

  await Promise.all([
    atomicWrite(GOOGLE_OUT_MD, googleMd),
    atomicWrite(GOOGLE_OUT_JSON, googleJson),
    atomicWrite(MULTI_OUT_MD, multiMd),
    atomicWrite(MULTI_OUT_JSON, multiJson)
  ]);
  console.log(
    `SYNC_ALL_WRITTEN googleIncidents=${incidents.length} googleAds=${googleAdsProduct.length}+${googleAdsReleases.length} meta=${metaNews.length}+${metaEng.length} ig=${instagramNews.length} tiktok=${tiktokTracked.length} linkedin=${linkedinTracked.length}`
  );
}

main().catch((err) => {
  console.error(`SYNC_FAILED: ${err.message}`);
  process.exit(1);
});
