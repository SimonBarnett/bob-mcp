# bob-mcp

Public Bob skill DAG. `GET/POST https://bob-mcp.ntsa.uk/mcp` (JSON-RPC `2024-11-05`).

Tools: `list_catalog`, `get_skill`, `resolve_skills`, `get_dag_index`, `get_dag_node`, `get_skill_dag`.

Skills are copied from the bob skill books (`bob-*` and `bobiverse-bob*`). `npm run sync-catalog` rebuilds `catalog/` and `data/dag.json`. Hosted on Amplify (`WEB_COMPUTE`) in eu-west-2.
