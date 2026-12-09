import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalog = path.join(root, 'catalog');
const sources = [
  path.join(root, 'skills'),
  'C:/Users/Administrator/.grok/skills',
  'C:/Users/Administrator/AppData/Local/Temp/bobiverse-weights/bob/.grok/skills',
  'C:/Users/Administrator/AppData/Local/Temp/bobiverse-weights/bob/agents/worker/.grok/skills',
];

function isBob(name) {
  return name.startsWith('bob-') || name.startsWith('bobiverse-bob');
}

function frontmatter(text) {
  if (!text.startsWith('---')) return {};
  const end = text.indexOf('\n---', 3);
  if (end < 0) return {};
  const block = text.slice(3, end);
  const name = (block.match(/^name:\s*(\S+)/m) || [])[1] || '';
  let description = '';
  const lines = block.split('\n');
  const start = lines.findIndex((line) => line.startsWith('description:'));
  if (start >= 0) {
    const first = lines[start].replace(/^description:\s*>?-?\s*/, '').trim();
    const parts = first ? [first] : [];
    for (let i = start + 1; i < lines.length; i += 1) {
      if (!/^\s/.test(lines[i])) break;
      parts.push(lines[i].trim());
    }
    description = parts.join(' ').replace(/\s+/g, ' ').trim();
  }
  const deps = [];
  const depBlock = block.match(/^depends_on:\s*\[([^\]]*)\]/m);
  if (depBlock) {
    for (const part of depBlock[1].split(',')) {
      const id = part.replace(/['"]/g, '').trim();
      if (id) deps.push(id);
    }
  }
  return { name, description, deps };
}

function titleOf(text, fallback) {
  const line = text.split('\n').find((l) => l.startsWith('# '));
  return line ? line.slice(2).trim() : fallback;
}

const anySource = sources.some((src) => fs.existsSync(src));
if (!anySource && fs.existsSync(path.join(catalog, 'bob-job-loop', 'SKILL.md'))) {
  console.log('catalog already vendored; skip sync');
  process.exit(0);
}

const chosen = new Map();
for (const src of sources) {
  if (!fs.existsSync(src)) continue;
  for (const name of fs.readdirSync(src)) {
    if (!isBob(name)) continue;
    const skill = path.join(src, name, 'SKILL.md');
    if (!fs.existsSync(skill)) continue;
    const text = fs.readFileSync(skill, 'utf8');
    if (/github_pat_[A-Za-z0-9_]{10,}|ghp_[A-Za-z0-9]{20,}/.test(text)) {
      console.error('skip secret-shaped', name);
      continue;
    }
    if (!chosen.has(name)) chosen.set(name, text);
  }
}

fs.mkdirSync(catalog, { recursive: true });
for (const name of fs.readdirSync(catalog)) {
  fs.rmSync(path.join(catalog, name), { recursive: true, force: true });
}

const records = [];
for (const [name, text] of [...chosen.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  const fm = frontmatter(text);
  const id = fm.name || name;
  const dir = path.join(catalog, id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'SKILL.md'), text);
  const meta = { name: id, title: titleOf(text, id), description: fm.description };
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta, null, 2) + '\n');
  records.push({ id, description: fm.description, deps: fm.deps, text });
}

const ids = new Set(records.map((r) => r.id));
const edges = [];
const seen = new Set();
function add(from, to) {
  if (!ids.has(from) || !ids.has(to) || from === to) return;
  const key = `${from}->${to}`;
  if (seen.has(key)) return;
  seen.add(key);
  edges.push({ from: `skill:${from}`, to: `skill:${to}`, rel: 'depends_on' });
}
for (const rec of records) {
  for (const dep of rec.deps || []) add(rec.id, dep);
  const hay = rec.description || '';
  for (const other of ids) {
    if (other === rec.id) continue;
    const re = new RegExp(`(^|[^a-z0-9-])${other.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9-]|$)`);
    if (re.test(hay)) add(rec.id, other);
  }
}
const dag = {
  nodes: [...ids].sort().map((id) => ({ id: `skill:${id}` })),
  edges,
};
fs.mkdirSync(path.join(root, 'data'), { recursive: true });
fs.writeFileSync(path.join(root, 'data', 'dag.json'), JSON.stringify(dag, null, 2) + '\n');
console.log(`catalog ${records.length} skills, ${edges.length} edges`);
