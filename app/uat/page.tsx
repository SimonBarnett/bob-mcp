import { headers } from 'next/headers';
import { BobHero } from '../../components/BobHero';
import { Mermaid } from '../../components/Mermaid';
import { SiteFrame } from '../../components/SiteFrame';
import { catalogPublicOrigin } from '../../lib/public-origin';

export const dynamic = 'force-dynamic';

const FLOW = `flowchart TD
  gate[Issues closed and pull requests merged] --> uat[One UAT for the whole repo]
  uat --> gaps{Gaps against the vision?}
  gaps -->|yes| frs[One feature request per gap]
  gaps -->|no| release[Update the docs and make a release]`;

export default function Page() {
  const h = headers();
  const origin = catalogPublicOrigin({
    host: h.get('host'),
    forwardedHost: h.get('x-forwarded-host'),
    proto: h.get('x-forwarded-proto'),
  });
  return (
    <SiteFrame host="bob-mcp.ntsa.uk" tagline="Repo acceptance" github="https://github.com/SimonBarnett/bob-mcp">
      <BobHero origin={origin} current="uat" />
      <div className="section-title"><h2>UAT</h2><span>Once per repository</span></div>
      <p className="lede">
        Acceptance is once per repository, after the queue for that repo is clear. Gaps become
        new feature requests. A clean pass updates the docs and cuts a release.
      </p>
      <Mermaid title="Acceptance" chart={FLOW} />
    </SiteFrame>
  );
}
