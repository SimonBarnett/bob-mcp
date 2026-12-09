import { Mermaid } from '../../components/Mermaid';
import { SiteFrame } from '../../components/SiteFrame';

const FLOW = `flowchart TD
  offer[A different seat takes the review] --> read[Read the request and the change]
  read --> verdict{Verdict}
  verdict -->|PASS| merge[Merge]
  verdict -->|FAIL| fix[Hand back for one fix]
  merge --> done[DONE]`;

export default function Page() {
  return (
    <SiteFrame host="bob-mcp.ntsa.uk" tagline="Material review" github="https://github.com/SimonBarnett/bob-mcp">
      <h1>MRB</h1>
      <p className="lede">
        Material review is a hostile pass by a seat that did not write the change. PASS merges.
        FAIL does not open a chain of extra work; it names the one fix.
      </p>
      <Mermaid title="Material review" chart={FLOW} />
      <p><a href="/fix">FIX</a> · <a href="/">Back to Bob MCP</a></p>
    </SiteFrame>
  );
}
