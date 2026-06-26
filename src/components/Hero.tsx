import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative overflow-hidden" style={{ paddingTop: 128, paddingBottom: 80, paddingLeft: 24, paddingRight: 24 }}>
      <div className="pointer-events-none" style={{ position: 'absolute', inset: 0, transform: `translateY(${scrollY * 0.4}px)`, transition: 'transform 0.1s ease-out' }}>
        <div className="blob blob-sage" style={{ top: 60, right: '15%', width: 280, height: 280, animationDelay: '0s', transform: `translate(${mousePos.x * -2}px, ${mousePos.y * -2}px)`, transition: 'transform 0.2s ease-out' }} />
        <div className="blob blob-blue" style={{ bottom: 40, left: '10%', width: 256, height: 256, animationDelay: '2s', transform: `translate(${mousePos.x * 2.5}px, ${mousePos.y * 2.5}px)`, transition: 'transform 0.2s ease-out' }} />
        <div className="blob blob-pink" style={{ top: 120, left: '25%', width: 192, height: 192, animationDelay: '4s', transform: `translate(${mousePos.x * 1.5}px, ${mousePos.y * 1.5}px)`, transition: 'transform 0.2s ease-out' }} />
      </div>
      <div className="container relative flex flex-wrap items-center justify-between gap-12" style={{ zIndex: 10 }}>
        <div style={{ maxWidth: 600, flex: '1 1 400px' }}>
          <div className="badge badge-sage anim-fade d1" style={{ marginBottom: 24 }}>
            <span className="dot-xs bg-sage anim-pulse" style={{ borderRadius: '50%', display: 'inline-block' }} />
            System Design, Through Incidents
          </div>
          <h1 className="fh font-bold text-5xl c-slate tracking-tight anim-fade d2" style={{ marginBottom: 20, lineHeight: 1.1 }}>
            Think Like the<br />
            <span className="c-sage">Engineer On Call</span>
          </h1>
          <p className="text-lg c-slate-light leading-relaxed anim-fade d3" style={{ marginBottom: 32, maxWidth: 512 }}>
            Learn system design through interactive production incidents inspired by real engineering failures at the world's largest platforms.
          </p>
          <div className="flex items-center gap-4 anim-fade d3">
            <Link to="/cases" className="btn btn-primary">
              Start Solving
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>
            </Link>
            <Link to="/graph" className="btn btn-secondary">Explore Knowledge</Link>
          </div>
        </div>

        {/* Hero incident card */}
        <div className="anim-fade d4" style={{ maxWidth: 420, flex: '1 1 350px' }}>
          <div className="card glass-panel overflow-hidden">
            <div className="card-header">
              <div className="flex" style={{ gap: 6 }}>
                <span className="dot bg-pink" />
                <span className="dot" style={{ background: '#E8D5A0' }} />
                <span className="dot bg-sage" />
              </div>
              <span className="text-xs c-muted mono ml-1">Incident #043</span>
            </div>
            <div className="card-body">
              <div className="flex items-center gap-2" style={{ marginBottom: 12 }}>
                <span className="dot-sm bg-pink anim-pulse" style={{ borderRadius: '50%', display: 'inline-block' }} />
                <span className="text-xs fh font-medium c-pink">P1 — Payment Latency</span>
              </div>
              <p className="text-sm c-slate-light leading-relaxed" style={{ marginBottom: 16 }}>
                Payment endpoint p99 latency spiked from 42ms to 840ms. 12% of checkout requests are timing out across all regions.
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="badge badge-sage" style={{ fontSize: 11 }}>~investigate</span>
                <span className="badge badge-warm" style={{ fontSize: 11 }}>4 hypotheses</span>
                <span className="badge badge-warm" style={{ fontSize: 11 }}>database, cache, network</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
