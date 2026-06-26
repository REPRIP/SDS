import { StatsBar } from '../components/StatsBar';
import { ContributionGraph } from '../components/ContributionGraph';
import { useUserStore } from '../stores/userStore';
import { useEffect } from 'react';

export function DashboardPage() {
  const { loadProfile, loadActivity } = useUserStore();

  useEffect(() => {
    loadProfile();
    loadActivity();
  }, [loadProfile, loadActivity]);

  return (
    <section className="page-section" style={{ minHeight: '100vh' }}>
      <div className="container">
        <div style={{ marginBottom: 40 }}>
          <div className="badge badge-warm" style={{ marginBottom: 16 }}>
            <span className="dot-xs bg-sage anim-pulse" style={{ borderRadius: '50%', display: 'inline-block' }} />
            Your Progress
          </div>
          <h1 className="fh font-bold text-3xl c-slate" style={{ marginBottom: 8 }}>Dashboard</h1>
          <p className="c-muted text-sm" style={{ maxWidth: 448 }}>
            Track your learning journey and system design mastery.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <StatsBar />
          <ContributionGraph />
        </div>
      </div>
    </section>
  );
}
