import { Mermaid } from '../../components/Mermaid';
import { SiteFrame } from '../../components/SiteFrame';

const FLOW = `flowchart TD
  gate[Issues closed and pull requests merged] --> uat[One UAT for the whole repo]
  uat --> gaps{Gaps against the vision?}
  gaps -->|yes| frs[One feature request per gap]
  gaps -->|no| release[Update the docs and make a release]`;

export default function Page() {
  return (
    <SiteFrame host="bob-mcp.ntsa.uk" tagline="Repo acceptance" github="https://github.com/SimonBarnett/bob-mcp">
      <h1>UAT</h1>
      <p className="lede">
        Acceptance is once per repository, after the queue for that repo is clear. Gaps become
        new feature requests. A clean pass updates the docs and cuts a release.
      </p>
      <Mermaid title="Acceptance" chart={FLOW} />
      <p><a href="/">Back to Bob MCP</a></p>
    </SiteFrame>
  );
}
