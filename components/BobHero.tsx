const JOBS = [
  { href: '/fr', label: 'FR', id: 'fr' },
  { href: '/mrb', label: 'MRB', id: 'mrb' },
  { href: '/fix', label: 'FIX', id: 'fix' },
  { href: '/uat', label: 'UAT', id: 'uat' },
];

export function BobHero({ origin, current }: { origin: string; current?: string }) {
  return (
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
          {JOBS.map((job) => (
            <a
              key={job.id}
              className="btn btn-primary"
              href={job.href}
              aria-current={current === job.id ? 'page' : undefined}
            >
              {job.label}
            </a>
          ))}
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
  );
}
