import { Link } from 'react-router-dom';

export function DeepDive() {
  return (
    <section className="relative overflow-hidden" style={{ paddingTop: 80, paddingBottom: 120, paddingLeft: 24, paddingRight: 24 }}>
      <div className="container relative" style={{ zIndex: 10 }}>
        <div className="card glass-panel overflow-hidden" style={{ padding: '64px 40px', textAlign: 'center' }}>
          <div className="badge badge-blue anim-fade d1" style={{ marginBottom: 24, display: 'inline-flex' }}>
            <span className="dot-xs bg-blue anim-pulse" style={{ borderRadius: '50%', display: 'inline-block' }} />
            Architecture Deep Dive
          </div>
          
          <h2 className="fh font-bold text-4xl c-slate tracking-tight anim-fade d2" style={{ marginBottom: 24, maxWidth: 640, margin: '0 auto 24px' }}>
            Beyond the surface level. <br/>
            <span className="c-blue">Understand the why.</span>
          </h2>
          
          <p className="text-lg c-slate-light leading-relaxed anim-fade d3" style={{ marginBottom: 40, maxWidth: 640, margin: '0 auto 40px' }}>
            Traditional learning treats system design as static boxes. System Design Simplified simulates the chaos of production, forcing you to navigate trade-offs, cascading failures, and distributed consensus in real-time.
          </p>
          
          <div className="flex justify-center items-center gap-6 anim-fade d4 flex-wrap">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B9FD4" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              <span className="font-medium c-slate">Live Telemetry</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8AEB1" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
              <span className="font-medium c-slate">Root Cause Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5E8B7E" strokeWidth="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg>
              <span className="font-medium c-slate">Architecture Graph</span>
            </div>
          </div>
          
          <div className="anim-fade d5" style={{ marginTop: 48 }}>
            <Link to="/graph" className="btn btn-secondary">
              View Knowledge Graph
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative surreal background for this section */}
      <div className="pointer-events-none" style={{ position: 'absolute', inset: 0 }}>
        <div className="blob blob-blue" style={{ top: '20%', left: '-10%', width: 400, height: 400, animationDelay: '1s' }} />
        <div className="blob blob-pink" style={{ bottom: '-10%', right: '-5%', width: 300, height: 300, animationDelay: '3s' }} />
      </div>
    </section>
  );
}
