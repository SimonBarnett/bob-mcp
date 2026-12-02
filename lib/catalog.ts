import fs from 'node:fs';
import path from 'node:path';

export type SkillMeta = {
  name: string;
  title?: string;
  description?: string;
};

export type SkillRecord = {
  id: string;
  meta: SkillMeta;
  skillMd: string;
};

export type DagEdge = { from: string; to: string; rel: string };

export type DagFile = { nodes: { id: string }[]; edges: DagEdge[] };

export function catalogRoot(): string {
  return path.join(process.cwd(), 'catalog');
}

export function dagPath(): string {
  return path.join(process.cwd(), 'data', 'dag.json');
}

export function listSkills(): SkillRecord[] {
  const root = catalogRoot();
  if (!fs.existsSync(root)) return [];
  const skills: SkillRecord[] = [];
  for (const name of fs.readdirSync(root)) {
    const dir = path.join(root, name);
    if (!fs.statSync(dir).isDirectory()) continue;
    const metaPath = path.join(dir, 'meta.json');
    const skillPath = path.join(dir, 'SKILL.md');
    if (!fs.existsSync(metaPath) || !fs.existsSync(skillPath)) continue;
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as SkillMeta;
    skills.push({
      id: meta.name || name,
      meta,
      skillMd: fs.readFileSync(skillPath, 'utf8'),
    });
  }
  skills.sort((a, b) => a.id.localeCompare(b.id));
  return skills;
}

export function getSkill(name?: string): SkillRecord | null {
  const all = listSkills();
  if (!name) return all.length === 1 ? all[0] : null;
  const key = name.trim().toLowerCase();
  return all.find((s) => s.id.toLowerCase() === key) || null;
}

export function readDag(): DagFile {
  const p = dagPath();
  if (!fs.existsSync(p)) return { nodes: [], edges: [] };
  return JSON.parse(fs.readFileSync(p, 'utf8')) as DagFile;
}

export function requiredSkillIds(skillId: string): string[] {
  const from = `skill:${skillId}`;
  const out: string[] = [];
  for (const e of readDag().edges || []) {
    if (e.from === from && e.rel === 'depends_on' && String(e.to || '').startsWith('skill:')) {
      out.push(String(e.to).slice('skill:'.length));
    }
  }
  return out;
}

/** Closure of depends_on, dependencies first, then the requested ids. */
export function resolveSkills(names: string[]): { ok: true; order: string[] } | { ok: false; error: string } {
  const known = new Set(listSkills().map((s) => s.id));
  const want = names.map((n) => n.trim()).filter(Boolean);
  for (const n of want) {
    if (!known.has(n)) return { ok: false, error: `unknown skill '${n}'` };
  }
  const order: string[] = [];
  const seen = new Set<string>();
  const stack = new Set<string>();
  function visit(id: string): string | null {
    if (seen.has(id)) return null;
    if (stack.has(id)) return null;
    stack.add(id);
    for (const dep of requiredSkillIds(id)) {
      if (!known.has(dep)) continue;
      const err = visit(dep);
      if (err) return err;
    }
    stack.delete(id);
    seen.add(id);
    order.push(id);
    return null;
  }
  for (const id of want) {
    const err = visit(id);
    if (err) return { ok: false, error: err };
  }
  return { ok: true, order };
}
