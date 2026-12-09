import { headers } from 'next/headers';
import { BobHero } from '../../components/BobHero';
import { Mermaid } from '../../components/Mermaid';
import { SiteFrame } from '../../components/SiteFrame';
import { catalogPublicOrigin } from '../../lib/public-origin';

export const dynamic = 'force-dynamic';

const FLOW = `flowchart TD
  fail[Review failed] --> fix[One fix pull request]
  fix --> review[Review again]
  review --> merge[Merge the original and the fix]
  merge --> done[DONE]`;

export default function Page() {
  const h = headers();
  const origin = catalogPublicOrigin({
    host: h.get('host'),
    forwardedHost: h.get('x-forwarded-host'),
    proto: h.get('x-forwarded-proto'),
  });
  return (
    <SiteFrame host="bob-mcp.ntsa.uk" tagline="Fix after review" github="https://github.com/SimonBarnett/bob-mcp">
      <BobHero origin={origin} current="fix" />
      <div className="section-title"><h2>FIX</h2><span>After a failed review</span></div>
      <p className="lede">
        A fix answers one failed review. It is a single pull request, then both changes merge
        together.
      </p>
      <Mermaid title="Fix" chart={FLOW} />
    </SiteFrame>
  );
}
