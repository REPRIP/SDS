import { useEffect, useState } from 'react';
import { CaseCardList } from '../components/CaseCardList';
import { api } from '../lib/api';
import type { Case } from '../lib/types';

export function CasesPage() {
  const [cases, setCases] = useState<Case[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const diff = filter === 'all' ? undefined : filter;
    api.getCases(diff).then(c => { setCases(c); setLoading(false); });
  }, [filter]);

  return (
    <section className="page-section" style={{ minHeight: '100vh' }}>
      <div className="container">
        <div style={{ marginBottom: 40 }}>
          <div className="badge badge-pink" style={{ marginBottom: 16 }}>
            <span className="dot-xs bg-pink anim-pulse" style={{ borderRadius: '50%', display: 'inline-block' }} />
            Active Incidents
          </div>
          <h1 className="fh font-bold text-3xl c-slate" style={{ marginBottom: 8 }}>Choose an Incident</h1>
          <p className="c-muted text-sm" style={{ maxWidth: 448 }}>
            Each incident teaches specific system design concepts through hands-on investigation.
          </p>
        </div>

        <div className="flex gap-2" style={{ marginBottom: 24 }}>
          {['all', 'beginner', 'intermediate', 'advanced'].map(d => (
            <button
              key={d}
              onClick={() => setFilter(d)}
              className={`tab ${filter === d ? 'tab-active' : ''}`}
            >
              {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="card card-body" style={{ textAlign: 'center', padding: 48 }}>
            <span className="text-sm c-muted">Loading incidents...</span>
          </div>
        ) : cases.length === 0 ? (
          <div className="card card-body" style={{ textAlign: 'center', padding: 48 }}>
            <span className="text-sm c-muted">No incidents found for this filter.</span>
          </div>
        ) : (
          <CaseCardList cases={cases} />
        )}
      </div>
    </section>
  );
}
