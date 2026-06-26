import type { Answer } from '../lib/types';

interface Props {
  answers: Answer[];
  xpEarned: number;
  onClose: () => void;
}

export function FeedbackPanel({ answers, xpEarned, onClose }: Props) {
  const correct = answers.filter(a => a.correct).length;
  const total = answers.length;
  const score = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <div className="card" style={{ maxWidth: 672, margin: '0 auto' }}>
      <div className="card-header">
        <span className="text-sm fh font-semibold c-slate">Incident Complete</span>
        <span className="ml-auto badge badge-sage">+{xpEarned} XP</span>
      </div>
      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="flex items-center gap-4">
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(94,139,126,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="fh font-bold text-2xl c-sage">{score}%</span>
          </div>
          <div>
            <div className="text-sm fh font-medium c-slate">{correct}/{total} correct decisions</div>
            <div className="text-xs c-muted">Time: {Math.round(answers.reduce((a, b) => a + b.time_ms, 0) / 1000)}s</div>
          </div>
        </div>

        <div>
          <div className="text-xs fh font-medium c-muted uppercase tracking-wide" style={{ marginBottom: 8 }}>
            Decision Log
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {answers.map((a, i) => (
              <div
                key={i}
                className="flex items-center gap-2"
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: a.correct ? 'rgba(94,139,126,0.05)' : 'rgba(232,174,177,0.05)'
                }}
              >
                <span style={{ color: a.correct ? '#5E8B7E' : '#E8AEB1', fontSize: 14 }}>
                  {a.correct ? '✓' : '✗'}
                </span>
                <span className="text-xs mono c-muted">Step {i + 1}</span>
                <span className="text-xs c-slate-light">{a.choice_id}</span>
              </div>
            ))}
          </div>
        </div>

        <button onClick={onClose} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
          Back to Cases
        </button>
      </div>
    </div>
  );
}
