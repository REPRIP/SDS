import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const profile = useUserStore(s => s.profile);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const linkClass = (path: string) =>
    `text-sm font-medium c-muted${location.pathname === path ? ' c-sage' : ''}`;

  return (
    <div style={{ position: 'fixed', top: 16, left: 0, right: 0, zIndex: 50, padding: '0 24px', pointerEvents: 'none' }}>
      <nav
        className={`container transition-all ${scrolled ? 'ios-dock' : ''}`}
        style={{ pointerEvents: 'auto', padding: '0 24px', borderRadius: 32, background: scrolled ? undefined : 'transparent' }}
      >
        <div className="flex items-center justify-between" style={{ height: 64 }}>
          <Link to="/" className="fh font-semibold text-lg c-slate tracking-tight">
            System Design Simplified
          </Link>
          <div className="flex items-center gap-8">
            <Link to="/cases" className={linkClass('/cases')}>Incidents</Link>
            <Link to="/graph" className={linkClass('/graph')}>Knowledge</Link>
            <Link to="/dashboard" className={linkClass('/dashboard')}>Dashboard</Link>
            <div className="flex items-center gap-2">
              {profile && (
                <span className="text-xs badge badge-sage">
                  {profile.xp_total} XP
                </span>
              )}
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                {profile?.display_name || 'Engineer'}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
