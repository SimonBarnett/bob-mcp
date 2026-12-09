import { Mermaid } from '../../components/Mermaid';
import { SiteFrame } from '../../components/SiteFrame';

const FLOW = `flowchart TD
  fail[Review failed] --> fix[One fix pull request]
  fix --> review[Review again]
  review --> merge[Merge the original and the fix]
  merge --> done[DONE]`;

export default function Page() {
  return (
    <SiteFrame host="bob-mcp.ntsa.uk" tagline="Fix after review" github="https://github.com/SimonBarnett/bob-mcp">
      <h1>FIX</h1>
      <p className="lede">
        A fix answers one failed review. It is a single pull request, then both changes merge
        together.
      </p>
      <Mermaid title="Fix" chart={FLOW} />
      <p><a href="/mrb">MRB</a> · <a href="/">Back to Bob MCP</a></p>
    </SiteFrame>
  );
}
