import { getSkill, listSkills, readDag, requiredSkillIds, resolveSkills } from './catalog';
import { catalogPublicOrigin } from './public-origin';

const PROTOCOL = '2024-11-05';
const SERVER = { name: 'bob-mcp', version: '1' };

const TOOLS = [
  {
    name: 'list_catalog',
    description: 'List Bob skills published on bob-mcp.ntsa.uk.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'get_skill',
    description: 'Return one SKILL.md plus required[] from the skill DAG.',
    inputSchema: {
      type: 'object',
      properties: { name: { type: 'string' }, skill: { type: 'string' } },
      additionalProperties: false,
    },
  },
  {
    name: 'resolve_skills',
    description: 'Return the depends_on closure for the named skills, dependencies first.',
    inputSchema: {
      type: 'object',
      properties: { skills: { type: 'array', items: { type: 'string' } }, name: { type: 'string' } },
      additionalProperties: false,
    },
  },
  {
    name: 'get_dag_index',
    description: 'Return skill DAG nodes and depends_on edges.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'get_dag_node',
    description: 'Return one skill node and its depends_on edges.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string' }, name: { type: 'string' } },
      additionalProperties: false,
    },
  },
  {
    name: 'get_skill_dag',
    description: 'Return one skill, its required skills, and the edges that touch it.',
    inputSchema: {
      type: 'object',
      properties: { name: { type: 'string' } },
      additionalProperties: false,
    },
  },
] as const;

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type, authorization, mcp-session-id, mcp-protocol-version',
};

function textResult(text: string) {
  return { content: [{ type: 'text', text }] };
}

function jsonResult(obj: unknown) {
  return textResult(JSON.stringify(obj, null, 2));
}

function skillArg(args: Record<string, unknown>): string | undefined {
  for (const key of ['name', 'skill', 'id']) {
    if (typeof args[key] === 'string' && args[key]) return String(args[key]);
  }
  return undefined;
}

function callTool(name: string, args: Record<string, unknown> | undefined) {
  const a = args || {};
  if (name === 'list_catalog') {
    return jsonResult({
      skills: listSkills().map((s) => ({
        name: s.id,
        title: s.meta.title || s.id,
        description: s.meta.description || '',
      })),
    });
  }
  if (name === 'get_skill') {
    const skill = getSkill(skillArg(a));
    if (!skill) return { isError: true, ...textResult('unknown skill') };
    return jsonResult({
      name: skill.id,
      title: skill.meta.title || skill.id,
      description: skill.meta.description || '',
      skillMd: skill.skillMd,
      required: requiredSkillIds(skill.id),
    });
  }
  if (name === 'resolve_skills') {
    const names = Array.isArray(a.skills) ? a.skills.map(String) : skillArg(a) ? [skillArg(a)!] : [];
    const resolved = resolveSkills(names);
    if (!resolved.ok) return { isError: true, ...textResult(resolved.error) };
    return jsonResult({ order: resolved.order });
  }
  if (name === 'get_dag_index') return jsonResult(readDag());
  if (name === 'get_dag_node' || name === 'get_skill_dag') {
    const id = skillArg(a);
    const skill = getSkill(id);
    if (!skill) return { isError: true, ...textResult('unknown skill') };
    const node = `skill:${skill.id}`;
    const edges = readDag().edges.filter((e) => e.from === node || e.to === node);
    return jsonResult({
      id: skill.id,
      title: skill.meta.title || skill.id,
      required: requiredSkillIds(skill.id),
      edges,
    });
  }
  return { isError: true, ...textResult(`unknown tool '${name}'`) };
}

export function listedToolNames(): string[] {
  return TOOLS.map((t) => t.name);
}

export async function handleMcp(body: unknown, origin = catalogPublicOrigin()): Promise<unknown | null> {
  if (!body || typeof body !== 'object') {
    return { jsonrpc: '2.0', error: { code: -32600, message: 'invalid request' }, id: null };
  }
  const req = body as { id?: unknown; method?: string; params?: unknown };
  const id = 'id' in req ? req.id : null;
  const method = String(req.method || '');
  if (id == null && method.startsWith('notifications/')) return null;
  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: PROTOCOL,
        capabilities: { tools: {} },
        serverInfo: SERVER,
        instructions: `Bob skill DAG at ${origin}/mcp. Tools: list_catalog, get_skill, resolve_skills, get_dag_index, get_dag_node, get_skill_dag.`,
      },
    };
  }
  if (method === 'notifications/initialized' || method === 'initialized') return null;
  if (method === 'ping') return { jsonrpc: '2.0', id, result: {} };
  if (method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
  if (method === 'tools/call') {
    const params = (req.params || {}) as { name?: string; arguments?: Record<string, unknown> };
    return { jsonrpc: '2.0', id, result: callTool(String(params.name || ''), params.arguments) };
  }
  return { jsonrpc: '2.0', id, error: { code: -32601, message: `method not found: ${method}` } };
}
