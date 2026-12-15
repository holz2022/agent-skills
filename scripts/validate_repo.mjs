#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, '..');

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir) {
  const out = [];
  for (const ent of await fs.readdir(dir, { withFileTypes: true })) {
    if (ent.name === '.git' || ent.name === 'node_modules') continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...(await listFiles(full)));
    else out.push(full);
  }
  return out;
}

async function main() {
  const reg = JSON.parse(await fs.readFile(path.join(REPO, 'registry.json'), 'utf8'));
  const mkt = JSON.parse(await fs.readFile(path.join(REPO, '.claude-plugin', 'marketplace.json'), 'utf8'));
  const regSkills = reg.skills || [];
  const mktSkills = mkt.plugins?.[0]?.skills || [];

  const dirs = (await fs.readdir(path.join(REPO, 'skills'), { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  const regNames = regSkills.map((s) => s.name).sort();
  const mktNames = mktSkills.map((s) => path.basename(s)).sort();

  if (JSON.stringify(dirs) !== JSON.stringify(regNames) || JSON.stringify(dirs) !== JSON.stringify(mktNames)) {
    throw new Error(`Skill mismatch: dirs=${dirs.length}, reg=${regNames.length}, mkt=${mktNames.length}`);
  }

  let yamlOk = 0;
  for (const d of dirs) {
    const mdPath = path.join(REPO, 'skills', d, 'SKILL.md');
    const txt = await fs.readFile(mdPath, 'utf8');
    const fmMatch = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) throw new Error(`Missing YAML frontmatter in ${d}`);
    const nameMatch = fmMatch[1].match(/^name:\s*(.+)$/m);
    const descMatch = fmMatch[1].match(/^description:\s*(.*)$/m);
    const yName = nameMatch?.[1]?.trim().replace(/^["']|["']$/g, '');
    if (yName !== d) throw new Error(`YAML name "${yName}" != "${d}"`);
    // Support folded/literal YAML block scalars (description: >- / |) in addition to inline values.
    let desc = descMatch?.[1]?.trim() || '';
    if (/^[>|][-+]?$/.test(desc)) {
      const fmLines = fmMatch[1].split(/\r?\n/);
      const start = fmLines.findIndex((l) => /^description:/.test(l));
      const block = [];
      for (let i = start + 1; i < fmLines.length; i += 1) {
        const l = fmLines[i];
        if (/^\s+\S/.test(l)) block.push(l.trim());
        else if (l.trim() === '') continue;
        else break;
      }
      desc = block.join(' ');
    }
    if (desc.length < 15) throw new Error(`Invalid description in ${d}`);
    yamlOk += 1;
  }

  const cats = {};
  for (const s of regSkills) cats[s.category] = (cats[s.category] || 0) + 1;
  const idxHtml = await fs.readFile(path.join(REPO, 'index.html'), 'utf8');
  const expectedBtns = {
    all: regSkills.length,
    'seo-growth': cats['seo-growth'] || 0,
    'ecom-social': cats['ecom-social'] || 0,
    'sales-team': cats['sales-team'] || 0,
    engineering: cats.engineering || 0
  };
  for (const [k, cnt] of Object.entries(expectedBtns)) {
    const re = new RegExp(`data-cat-btn="${k}"[^>]*>[^<]*\\(${cnt}\\)`);
    if (!re.test(idxHtml)) throw new Error(`Filter button count mismatch in index.html for ${k}=${cnt}`);
  }

  // Template placeholders such as `file:///{artifact_dir}` are not real local paths, so exclude them.
  const absRe = new RegExp(`(${['file', ':///(?!\\{)'].join('')}|[Cc]:\\\\Users|[Dd]:\\\\)`, 'g');
  const secRe = new RegExp(
    `(${['ghp_', 'github_pat_'].join('[A-Za-z0-9_]{10,}|')}[A-Za-z0-9_]{10,}|${'AIza'}[A-Za-z0-9_-]{10,}|${'sk-'}[A-Za-z0-9]{16,}|${'AKIA'}[0-9A-Z]{16})`,
    'g'
  );
  const mdRelRe = /\]\((\.[^)#]+)/g;
  const htmlRelRe = /href="(\.[^"?#$]+)"/g;

  let absHits = 0;
  let secretHits = 0;
  let relChecked = 0;
  const relBroken = [];

  for (const f of await listFiles(REPO)) {
    const ext = path.extname(f).toLowerCase();
    if (!['.md', '.txt', '.json', '.html', '.css', '.js', '.mjs', '.yml', '.yaml'].includes(ext)) continue;
    const text = await fs.readFile(f, 'utf8');
    absHits += (text.match(absRe) || []).length;
    secretHits += (text.match(secRe) || []).length;
    if (['.mjs', '.js'].includes(ext)) continue;
    const relMatches = [...text.matchAll(mdRelRe), ...text.matchAll(htmlRelRe)];
    for (const m of relMatches) {
      const rel = m[1];
      if (!rel.startsWith('./') && !rel.startsWith('../')) continue;
      relChecked += 1;
      const target = path.resolve(path.dirname(f), rel);
      if (!(await exists(target))) relBroken.push(`${path.relative(REPO, f)} -> ${rel}`);
    }
  }

  console.log(`VALIDATE_OK skills=${yamlOk} cats=${JSON.stringify(cats)} abs=${absHits} rel=${relChecked} broken=${relBroken.length} secrets=${secretHits}`);
  if (absHits > 0 || secretHits > 0 || relBroken.length > 0) {
    if (relBroken.length) console.error('BROKEN_LINKS:', relBroken);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`VALIDATE_FAILED: ${err.message}`);
  process.exit(1);
});
