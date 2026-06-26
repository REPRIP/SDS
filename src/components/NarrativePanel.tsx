import { useCaseStore } from '../stores/caseStore';
import type { ScenarioNode } from '../lib/types';

interface Props {
  node: ScenarioNode;
}

export function NarrativePanel({ node }: Props) {
  const { nextNode } = useCaseStore();
  const isResolution = node.type === 'resolution';

  return (
    <>
      <div className="flex items-start gap-3">
        <span className="c-pink mt-1 shrink-0 text-sm">●</span>
        <div>
          <div className="text-xs fh font-medium c-muted uppercase tracking-wide" style={{ marginBottom: 4 }}>
            Status
          </div>
          <div className="text-sm fh font-medium c-slate">
            {isResolution ? `Incident Resolved` : 'Investigating...'}
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <span className="c-sage mt-1 shrink-0 text-sm">◆</span>
        <div>
          <div className="text-xs fh font-medium c-muted uppercase tracking-wide" style={{ marginBottom: 4 }}>
            {isResolution ? 'Summary' : 'Description'}
          </div>
          <p className="text-sm c-slate-light leading-relaxed">{node.narrative}</p>
        </div>
      </div>

      {node.dashboard && (
        <div className="flex items-start gap-3">
          <span style={{ color: '#E8D5A0' }} className="mt-1 shrink-0 text-sm">▶</span>
          <div className="flex-1">
            <div className="text-xs fh font-medium c-muted uppercase tracking-wide" style={{ marginBottom: 8 }}>
              Dashboard
            </div>
            <pre
              className="mono text-xs"
              style={{
                background: '#2F3E46',
                color: '#A7C7E7',
                padding: 16,
                borderRadius: 12,
                overflow: 'auto',
                lineHeight: 1.6
              }}
            >
              {node.dashboard}
            </pre>
          </div>
        </div>
      )}

      {node.concepts_taught && (
        <div className="flex items-start gap-3">
          <span className="c-sage mt-1 shrink-0 text-sm">◆</span>
          <div>
            <div className="text-xs fh font-medium c-muted uppercase tracking-wide" style={{ marginBottom: 8 }}>
              Concepts Learned
            </div>
            <div className="flex gap-2 flex-wrap">
              {node.concepts_taught.map(c => (
                <span key={c} className="badge badge-sage">{c}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {node.xp_earned !== undefined && (
        <div className="flex items-start gap-3">
          <span className="c-sage mt-1 shrink-0 text-sm">◆</span>
          <div>
            <div className="text-xs fh font-medium c-muted uppercase tracking-wide" style={{ marginBottom: 4 }}>
              XP Earned
            </div>
            <div className="text-lg fh font-bold c-sage">+{node.xp_earned} XP</div>
          </div>
        </div>
      )}

      {isResolution ? (
        <div style={{ paddingTop: 8 }}>
          <a href="/cases" className="btn btn-primary btn-sm">Back to Cases</a>
        </div>
      ) : (
        <div style={{ paddingTop: 8 }}>
          <button onClick={nextNode} className="btn btn-primary btn-sm">
            Continue Investigation
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </>
  );
}
