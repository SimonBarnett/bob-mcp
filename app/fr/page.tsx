import { Mermaid } from '../../components/Mermaid';
import { SiteFrame } from '../../components/SiteFrame';

const FLOW = `flowchart TD
  offer[Jeeves offers the feature request] --> ack[Seat ACK]
  ack --> tests[Tests first, then the change]
  tests --> pr[One pull request]
  pr --> done[DONE on the shop channel]
  pr -.-> never[The implementer does not merge]`;

export default function Page() {
  return (
    <SiteFrame host="bob-mcp.ntsa.uk" tagline="Feature request" github="https://github.com/SimonBarnett/bob-mcp">
      <h1>FR</h1>
      <p className="lede">
        A feature request is implementation work. The seat opens one pull request and reports DONE.
        Merge waits for a different seat.
      </p>
      <Mermaid title="Feature request" chart={FLOW} />
      <p><a href="/">Back to Bob MCP</a></p>
    </SiteFrame>
  );
}
