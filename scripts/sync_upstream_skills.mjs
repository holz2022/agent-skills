#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(REPO_ROOT, 'upstream-sources.json');
const SKILLS_DIR = path.join(REPO_ROOT, 'skills');

const DRY_RUN = process.argv.includes('--dry-run') || process.argv.includes('--check');
const BOOTSTRAP_ONLY = process.argv.includes('--bootstrap-shas');
const modeArg = (process.argv.find((a) => a.startsWith('--mode=')) || '--mode=all').split('=')[1];

const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const GH_HEADERS = {
  accept: 'application/vnd.github+json',
  'user-agent': 'holz2022-agent-skills-upstream-sync/1.0',
  ...(TOKEN ? { authorization: `Bearer ${TOKEN}` } : {})
};

const SKIP_BASENAMES = new Set([
  '.git',
  '.gitignore',
  '.ds_store',
  '_meta.json',
  '_skillhub_meta.json',
  'thumbs.db',
  'node_modules',
  '__pycache__'
]);

const TEXT_EXTS = new Set(['.md', '.txt', '.json', '.html', '.css', '.js', '.mjs', '.ts', '.py', '.sh', '.yml', '.yaml', '.xml']);
const ABS_RE = new RegExp(`(${['file', ':///'].join('')}|[Cc]:\\\\Users|[Dd]:\\\\)`, 'g');
const SEC_RE = new RegExp(
  `(${['ghp_', 'github_pat_'].join('[A-Za-z0-9_]{10,}|')}[A-Za-z0-9_]{10,}|${'AIza'}[A-Za-z0-9_-]{10,}|${'sk-'}[A-Za-z0-9]{16,}|${'AKIA'}[0-9A-Z]{16})`,
  'g'
);

async function fetchJson(url, timeoutMs = 15000) {
  const res = await fetch(url, { headers: GH_HEADERS, signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchBuffer(url, timeoutMs = 20000) {
  const res = await fetch(url, {
    headers: { 'user-agent': GH_HEADERS['user-agent'], ...(TOKEN ? { authorization: `Bearer ${TOKEN}` } : {}) },
    signal: AbortSignal.timeout(timeoutMs)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function getSubpathLatestSha(repo, branch, subpath) {
  const pathParam = subpath === '.' ? '' : `&path=${encodeURIComponent(subpath)}`;
  const url = `https://api.github.com/repos/${repo}/commits?sha=${encodeURIComponent(branch)}${pathParam}&per_page=1`;
  const commits = await fetchJson(url);
  return commits?.[0]?.sha || null;
}

function normalizeSkillFrontmatter(txt, expectedName) {
  const fmMatch = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    throw new Error(`Missing YAML frontmatter in upstream SKILL.md for ${expectedName}`);
  }
  let fmBody = fmMatch[1];
  if (/^name:\s*.+$/m.test(fmBody)) {
    fmBody = fmBody.replace(/^name:\s*.+$/m, `name: ${expectedName}`);
  } else {
    fmBody = `name: ${expectedName}\n` + fmBody;
  }
  const descM = fmBody.match(/^description:\s*(.*)$/m);
  if (!descM || descM[1].trim().length < 15) {
    const multiM = fmBody.match(/^description:\s*[|>]-?\r?\n((?:[ \t]+.+\r?\n?)+)/m);
    if (multiM) {
      const joined = multiM[1]
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .join(' ')
        .replace(/"/g, "'");
      fmBody = fmBody.replace(multiM[0], `description: "${joined}"\n`);
    } else {
      throw new Error(`Invalid or short YAML description for ${expectedName}`);
    }
  }
  return `---\n${fmBody.trimEnd()}\n---` + txt.slice(fmMatch[0].length);
}

async function securityCheckDir(dir, source) {
  const expectedName = source.name;
  const skillMd = path.join(dir, 'SKILL.md');
  const mdText = await fs.readFile(skillMd, 'utf8');
  const normalized = normalizeSkillFrontmatter(mdText, expectedName);
  await fs.writeFile(skillMd, normalized, 'utf8');

  const dirResolved = path.resolve(dir);
  const subpathBase = source.subpath === '.' ? '' : source.subpath.replace(/\/+$/, '');

  async function walk(cur) {
    for (const ent of await fs.readdir(cur, { withFileTypes: true })) {
      const full = path.join(cur, ent.name);
      if (ent.isDirectory()) {
        await walk(full);
      } else {
        const ext = path.extname(ent.name).toLowerCase();
        if (!TEXT_EXTS.has(ext)) continue;
        let txt = await fs.readFile(full, 'utf8');
        if (SEC_RE.test(txt)) {
          SEC_RE.lastIndex = 0;
          throw new Error(`Secret pattern detected in ${path.relative(dir, full)}`);
        }
        SEC_RE.lastIndex = 0;
        if (ABS_RE.test(txt)) {
          ABS_RE.lastIndex = 0;
          throw new Error(`Absolute local path detected in ${path.relative(dir, full)}`);
        }
        ABS_RE.lastIndex = 0;
        if (ext === '.md') {
          let modified = false;
          const relDirPosix = path.relative(dirResolved, path.dirname(full)).replace(/\\/g, '/');
          const upstreamDirPosix = [subpathBase, relDirPosix].filter(Boolean).join('/');
          const matches = [...txt.matchAll(/\]\((\.[^)#]+)(#[^)]*)?\)/g)];
          for (const m of matches) {
            const rel = m[1];
            const hash = m[2] || '';
            if (!rel.startsWith('./') && !rel.startsWith('../')) continue;
            const target = path.resolve(path.dirname(full), rel);
            if (target.startsWith(dirResolved + path.sep) || target === dirResolved) {
              try {
                await fs.access(target);
              } catch {
                throw new Error(`Broken relative link in ${path.relative(dir, full)} -> ${rel}`);
              }
            } else {
              // Rewrite upstream monorepo sibling link to canonical GitHub blob URL
              const resolvedUpstream = path.posix.normalize(path.posix.join(upstreamDirPosix, rel));
              const ghUrl = `https://github.com/${source.repo}/blob/${source.branch}/${resolvedUpstream}${hash}`;
              txt = txt.replace(m[0], `](${ghUrl})`);
              modified = true;
            }
          }
          if (modified) await fs.writeFile(full, txt, 'utf8');
        }
      }
    }
  }
  await walk(dir);
}

async function syncOneSkill(source, repoTree, latestSha) {
  const prefix = source.subpath === '.' ? '' : `${source.subpath.replace(/\/+$/, '')}/`;
  const skipSet = new Set((source.skipFiles || []).map((s) => s.replace(/\\/g, '/')));
  const blobs = repoTree.filter((item) => {
    if (item.type !== 'blob') return false;
    if (prefix && !item.path.startsWith(prefix)) return false;
    const rel = prefix ? item.path.slice(prefix.length) : item.path;
    if (!rel || skipSet.has(rel)) return false;
    const parts = rel.split('/');
    if (parts.some((p) => SKIP_BASENAMES.has(p.toLowerCase()))) return false;
    // Skip huge binaries > 1MB
    if ((item.size || 0) > 1048576) return false;
    return true;
  });

  if (!blobs.some((b) => (prefix ? b.path.slice(prefix.length) : b.path) === 'SKILL.md')) {
    throw new Error(`No SKILL.md found in ${source.repo}:${source.subpath}`);
  }

  const stageDir = path.join(SKILLS_DIR, `.stage-${source.name}-${process.pid}`);
  await fs.rm(stageDir, { recursive: true, force: true });
  await fs.mkdir(stageDir, { recursive: true });

  try {
    // Download files in small parallel batches of 6
    for (let i = 0; i < blobs.length; i += 6) {
      await Promise.all(
        blobs.slice(i, i + 6).map(async (b) => {
          const rel = prefix ? b.path.slice(prefix.length) : b.path;
          const rawUrl = `https://raw.githubusercontent.com/${source.repo}/${latestSha}/${b.path.split('/').map(encodeURIComponent).join('/')}`;
          const buf = await fetchBuffer(rawUrl);
          const outPath = path.join(stageDir, ...rel.split('/'));
          await fs.mkdir(path.dirname(outPath), { recursive: true });
          await fs.writeFile(outPath, buf);
        })
      );
    }

    await securityCheckDir(stageDir, source);

    const targetDir = path.join(SKILLS_DIR, source.name);
    const backupDir = path.join(SKILLS_DIR, `.bak-${source.name}-${process.pid}`);
    await fs.rm(backupDir, { recursive: true, force: true });
    let hadTarget = false;
    try {
      await fs.access(targetDir);
      hadTarget = true;
      await fs.rename(targetDir, backupDir);
    } catch {
      // Fresh install
    }
    try {
      await fs.rename(stageDir, targetDir);
      if (hadTarget) await fs.rm(backupDir, { recursive: true, force: true });
    } catch (swapErr) {
      if (hadTarget) await fs.rename(backupDir, targetDir).catch(() => {});
      throw swapErr;
    }
    return blobs.length;
  } catch (err) {
    await fs.rm(stageDir, { recursive: true, force: true }).catch(() => {});
    throw err;
  }
}

async function main() {
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  const selected = manifest.sources.filter((s) => modeArg === 'all' || s.trust === modeArg);

  // Group by repo+branch to fetch Git Tree only once per repo
  const repoTrees = new Map();
  const uniqueRepos = [...new Set(selected.map((s) => `${s.repo}@${s.branch}`))];

  await Promise.all(
    uniqueRepos.map(async (key) => {
      const [repo, branch] = key.split('@');
      try {
        const treeRes = await fetchJson(`https://api.github.com/repos/${repo}/git/trees/${encodeURIComponent(branch)}?recursive=1`);
        repoTrees.set(key, treeRes.tree || []);
      } catch (err) {
        console.warn(`[warn] Failed to load tree for ${key}: ${err.message}`);
        repoTrees.set(key, null);
      }
    })
  );

  let checked = 0;
  let outdated = 0;
  let updated = 0;
  let blocked = 0;
  const changedNames = [];

  for (const s of selected) {
    checked += 1;
    const key = `${s.repo}@${s.branch}`;
    const tree = repoTrees.get(key);
    if (!tree) continue;

    let latestSha;
    try {
      latestSha = await getSubpathLatestSha(s.repo, s.branch, s.subpath);
    } catch (err) {
      console.warn(`[warn] Commit lookup failed for ${s.name}: ${err.message}`);
      continue;
    }
    if (!latestSha) continue;

    if (BOOTSTRAP_ONLY) {
      s.lastSyncedSha = latestSha;
      continue;
    }

    if (s.lastSyncedSha === latestSha) continue;
    outdated += 1;

    if (DRY_RUN) {
      console.log(`OUTDATED: ${s.name} (${s.repo}:${s.subpath}) ${s.lastSyncedSha?.slice(0, 7) || 'none'} -> ${latestSha.slice(0, 7)} [${s.trust}]`);
      continue;
    }

    try {
      const fileCount = await syncOneSkill(s, tree, latestSha);
      s.lastSyncedSha = latestSha;
      updated += 1;
      changedNames.push(s.name);
      console.log(`SYNCED: ${s.name} (${fileCount} files @ ${latestSha.slice(0, 7)})`);
    } catch (err) {
      blocked += 1;
      console.warn(`[security-or-integrity-blocked] ${s.name}: ${err.message}`);
    }
  }

  if (!DRY_RUN && (updated > 0 || BOOTSTRAP_ONLY)) {
    const tmp = `${MANIFEST_PATH}.tmp.${process.pid}`;
    await fs.writeFile(tmp, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    await fs.rename(tmp, MANIFEST_PATH);
  }

  console.log(
    `UPSTREAM_SYNC_DONE mode=${modeArg} dryRun=${DRY_RUN} bootstrap=${BOOTSTRAP_ONLY} checked=${checked} outdated=${outdated} updated=${updated} blocked=${blocked}${changedNames.length ? ' changed=' + changedNames.join(',') : ''}`
  );
}

main().catch((err) => {
  console.error(`UPSTREAM_SYNC_FAILED: ${err.message}`);
  process.exit(1);
});
