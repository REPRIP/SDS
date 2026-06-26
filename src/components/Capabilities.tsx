const CAPS = [
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 2v20M2 12h20M7 7l10 10M17 7L7 17" className="anim-pulse" /></svg>, title: 'Generate', desc: 'Every learning session begins with a new production incident, generated from real-world failure patterns.' },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="10" className="anim-pulse" /><circle cx="12" cy="12" r="4" /></svg>, title: 'Investigate', desc: 'Inspect metrics, logs, and architecture one decision at a time. No guessing — just engineering.' },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8-8-3.6-8-8z" strokeDasharray="4 4" className="anim-pulse" /><path d="M12 8v8M8 12h8" /></svg>, title: 'Reflect', desc: 'Every decision explains the reasoning, trade-offs, and what actually happened at companies like yours.' },
  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><rect x="4" y="4" width="16" height="16" rx="2" className="anim-pulse" /><path d="M8 12h8M12 8v8" /></svg>, title: 'Connect', desc: 'Knowledge grows into a living architecture graph. See how concepts relate in real systems.' }
];

export function Capabilities() {
  return (
    <section id="capabilities" style={{ paddingLeft: 24, paddingRight: 24, paddingTop: 80, paddingBottom: 80 }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: 56 }}>
          <h2 className="fh font-bold text-3xl c-slate" style={{ marginBottom: 12 }}>How It Works</h2>
          <p className="c-muted text-sm" style={{ maxWidth: 448, margin: '0 auto' }}>
            From incident to insight — a loop designed for engineers who build at scale.
          </p>
        </div>
        <div className="grid grid-4" style={{ gap: 20 }}>
          {CAPS.map((c, i) => (
            <div key={c.title} className={`card card-hover glass-panel p-4 anim-fade d${i + 1}`}>
              <div
                className="bg-sage-10 flex items-center justify-center"
                style={{ width: 48, height: 48, borderRadius: 12, fontSize: 22, marginBottom: 16 }}
              >
                {c.icon}
              </div>
              <h3 className="fh font-semibold text-lg c-slate" style={{ marginBottom: 8 }}>{c.title}</h3>
              <p className="text-sm c-slate-light leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
