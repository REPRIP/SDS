import { useEffect } from 'react';
import { useCaseStore } from '../stores/caseStore';
import { NarrativePanel } from './NarrativePanel';
import { DecisionPanel } from './DecisionPanel';

interface CasePlayerProps {
  slug: string;
}

export function CasePlayer({ slug }: CasePlayerProps) {
  const { caseData, currentNodeId, loading, loadCase } = useCaseStore();

  useEffect(() => {
    loadCase(slug);
  }, [slug, loadCase]);

  if (loading || !caseData) {
    return (
      <div className="card" style={{ maxWidth: 672, margin: '0 auto' }}>
        <div className="card-body" style={{ textAlign: 'center', padding: 48 }}>
          <div className="text-sm c-muted">Loading incident...</div>
        </div>
      </div>
    );
  }

  const node = caseData.scenario.nodes[currentNodeId];
  if (!node) {
    return (
      <div className="card" style={{ maxWidth: 672, margin: '0 auto' }}>
        <div className="card-body" style={{ textAlign: 'center', padding: 48 }}>
          <div className="text-sm c-muted">Case not found.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden" style={{ maxWidth: 672, margin: '0 auto' }}>
      <div className="card-header">
        <div className="flex" style={{ gap: 6 }}>
          <span className="dot bg-pink" />
          <span className="dot" style={{ background: '#E8D5A0' }} />
          <span className="dot bg-sage" />
        </div>
        <span className="text-xs c-muted mono ml-1">{caseData.title}</span>
        <span
          className="ml-auto text-xs fh font-medium px-3 rounded-full py-1"
          style={
            node.type !== 'resolution'
              ? { background: 'rgba(232,174,177,0.1)', color: '#E8AEB1' }
              : { background: 'rgba(94,139,126,0.1)', color: '#5E8B7E' }
          }
        >
          {node.type !== 'resolution' ? 'Active' : 'Resolved'}
        </span>
      </div>
      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {node.type === 'scenario' && <NarrativePanel node={node} />}
        {node.type === 'decision' && <DecisionPanel node={node} />}
        {node.type === 'observation' && <NarrativePanel node={node} />}
        {node.type === 'resolution' && <NarrativePanel node={node} />}
      </div>
    </div>
  );
}
