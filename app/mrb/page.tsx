import { headers } from 'next/headers';
import { BobHero } from '../../components/BobHero';
import { Mermaid } from '../../components/Mermaid';
import { SiteFrame } from '../../components/SiteFrame';
import { catalogPublicOrigin } from '../../lib/public-origin';

export const dynamic = 'force-dynamic';

const FLOW = `flowchart TD
  offer[A different seat takes the review] --> read[Read the request and the change]
  read --> verdict{Verdict}
  verdict -->|PASS| merge[Merge]
  verdict -->|FAIL| fix[Hand back for one fix]
  merge --> done[DONE]`;

export default function Page() {
  const h = headers();
  const origin = catalogPublicOrigin({
    host: h.get('host'),
    forwardedHost: h.get('x-forwarded-host'),
    proto: h.get('x-forwarded-proto'),
  });
  return (
    <SiteFrame host="bob-mcp.ntsa.uk" tagline="Material review" github="https://github.com/SimonBarnett/bob-mcp">
      <BobHero origin={origin} current="mrb" />
      <div className="section-title"><h2>MRB</h2><span>Material review</span></div>
      <p className="lede">
        Material review is a hostile pass by a seat that did not write the change. PASS merges.
        FAIL does not open a chain of extra work; it names the one fix.
      </p>
      <Mermaid title="Material review" chart={FLOW} />
    </SiteFrame>
  );
}
