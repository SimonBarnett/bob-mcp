import { headers } from 'next/headers';
import { BobHero } from '../components/BobHero';
import { Mermaid } from '../components/Mermaid';
import { SiteFrame } from '../components/SiteFrame';
import { SkillGroups } from '../components/SkillGroups';
import { listSkills } from '../lib/catalog';
import { catalogPublicOrigin } from '../lib/public-origin';

export const dynamic = 'force-dynamic';

const FLOW = `flowchart LR
  bored[Seat is idle] --> offer[Jeeves offers one job]
  offer --> ack[ACK]
  ack --> work[FR, MRB, FIX, or UAT]
  work --> done[DONE]`;

function groupOf(id: string): string {
  if (id.includes('job-') || id.includes('mrb') || id.includes('spec') || id.includes('build') || id.includes('token')) return 'Jobs';
  if (id.includes('irc') || id.includes('ear') || id.includes('digest')) return 'IRC and ear';
  if (id.includes('tray') || id.includes('shop') || id.includes('worker') || id.includes('seat') || id.includes('fleet')) return 'Shop seats';
  return 'Chair and setup';
}

export default function Page() {
  const h = headers();
  const origin = catalogPublicOrigin({
    host: h.get('host'),
    forwardedHost: h.get('x-forwarded-host'),
    proto: h.get('x-forwarded-proto'),
  });
  const skills = listSkills();
  return (
    <SiteFrame host="bob-mcp.ntsa.uk" tagline="Bob worker skills" github="https://github.com/SimonBarnett/bob-mcp">
      <BobHero origin={origin} />
      <div className="section-title"><h2>Shop loop</h2><span>High level</span></div>
      <Mermaid title="Bob shop loop" chart={FLOW} />
      <div className="section-title"><h2>Skills ({skills.length})</h2><span>By category</span></div>
      <SkillGroups skills={skills} groupOf={groupOf} order={['Jobs', 'Shop seats', 'IRC and ear', 'Chair and setup']} />
      <div className="section-title"><h2>Downloads</h2></div>
      <p>
        Bob ear and the other fleet installers are on <a href="https://bob.ntsa.uk/downloads">bob.ntsa.uk/downloads</a>.
      </p>
    </SiteFrame>
  );
}
