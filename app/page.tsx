import { headers } from 'next/headers';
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
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">Bob MCP</div>
          <div className="with-logo">
            <img src="https://bob.ntsa.uk/assets/agents/bob-systray.ico" alt="" width={48} height={48} />
            <h1>Bob MCP</h1>
          </div>
          <p className="lede">
            Skills for shop seats: take a job, do the work, and hand it back. Four task pages
            describe the wire at a high level.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="/fr">FR</a>
            <a className="btn btn-primary" href="/mrb">MRB</a>
            <a className="btn btn-primary" href="/fix">FIX</a>
            <a className="btn btn-primary" href="/uat">UAT</a>
            <a className="btn btn-gold" href="https://bob.ntsa.uk/downloads">Downloads</a>
          </div>
        </div>
        <aside className="hero-panel">
          <h2>MCP</h2>
          <p>Connect an MCP client to:</p>
          <pre>{`${origin}/mcp`}</pre>
          <div className="stat"><span>Tools</span><code>list_catalog</code></div>
          <div className="stat"><span>One skill</span><code>get_skill</code></div>
        </aside>
      </section>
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
