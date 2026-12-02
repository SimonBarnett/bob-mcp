import assert from 'node:assert/strict';
import test from 'node:test';
import { catalogPublicOrigin } from '../lib/public-origin.ts';
import { handleMcp, listedToolNames } from '../lib/mcp.ts';

test('origin is bob-mcp.ntsa.uk', () => {
  assert.equal(catalogPublicOrigin(), 'https://bob-mcp.ntsa.uk');
});

test('DAG tools are listed', () => {
  assert.deepEqual(listedToolNames(), [
    'list_catalog',
    'get_skill',
    'resolve_skills',
    'get_dag_index',
    'get_dag_node',
    'get_skill_dag',
  ]);
});

test('initialize and resolve bob-job-loop', async () => {
  const init = await handleMcp({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} });
  assert.equal(init.result.protocolVersion, '2024-11-05');
  assert.equal(init.result.serverInfo.name, 'bob-mcp');
  const listed = await handleMcp({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.ok(listed.result.tools.some((t) => t.name === 'resolve_skills'));
  const catalog = await handleMcp({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: { name: 'list_catalog', arguments: {} },
  });
  const skills = JSON.parse(catalog.result.content[0].text).skills;
  assert.ok(skills.some((s) => s.name === 'bobiverse-bob-worker'));
  const resolved = await handleMcp({
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: { name: 'resolve_skills', arguments: { name: 'bob-job-loop' } },
  });
  const order = JSON.parse(resolved.result.content[0].text).order;
  assert.equal(order.at(-1), 'bob-job-loop');
  assert.ok(order.includes('bob-token-handoff'));
});
