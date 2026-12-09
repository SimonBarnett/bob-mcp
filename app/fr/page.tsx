import { headers } from 'next/headers';
import { BobHero } from '../../components/BobHero';
import { Mermaid } from '../../components/Mermaid';
import { SiteFrame } from '../../components/SiteFrame';
import { catalogPublicOrigin } from '../../lib/public-origin';

export const dynamic = 'force-dynamic';

const FLOW = `flowchart TD
  offer[Jeeves offers the feature request] --> ack[Seat ACK]
  ack --> tests[Tests first, then the change]
  tests --> pr[One pull request]
  pr --> done[DONE on the shop channel]
  pr -.-> never[The implementer does not merge]`;

export default function Page() {
  const h = headers();
  const origin = catalogPublicOrigin({
    host: h.get('host'),
    forwardedHost: h.get('x-forwarded-host'),
    proto: h.get('x-forwarded-proto'),
  });
  return (
    <SiteFrame host="bob-mcp.ntsa.uk" tagline="Feature request" github="https://github.com/SimonBarnett/bob-mcp">
      <BobHero origin={origin} current="fr" />
      <div className="section-title"><h2>FR</h2><span>Feature request</span></div>
      <p className="lede">
        A feature request is implementation work. The seat opens one pull request and reports DONE.
        Merge waits for a different seat.
      </p>
      <Mermaid title="Feature request" chart={FLOW} />
    </SiteFrame>
  );
}
