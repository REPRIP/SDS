import { useCaseStore } from '../stores/caseStore';
import type { ScenarioNode } from '../lib/types';

interface Props {
  node: ScenarioNode;
}

export function DecisionPanel({ node }: Props) {
  const { makeChoice, useHint, currentHint, hintsUsed, showResult, selectedChoiceId, nextNode } = useCaseStore();
  const choices = node.choices || [];
  const chosen = selectedChoiceId ? choices.find(c => c.id === selectedChoiceId) : null;
  const maxHints = node.hints?.length || 0;

  return (
    <>
      <div className="flex items-start gap-3">
        <span className="c-sage mt-1 shrink-0 text-sm">◆</span>
        <div>
          <div className="text-xs fh font-medium c-muted uppercase tracking-wide" style={{ marginBottom: 4 }}>
            Decision Point
          </div>
          <div className="text-sm fh font-medium c-slate">{node.prompt}</div>
        </div>
      </div>

      {node.hints && node.hints.length > 0 && (
        <div className="flex items-start gap-3">
          <span style={{ color: '#E8D5A0' }} className="mt-1 shrink-0 text-sm">💡</span>
          <div>
            <div className="text-xs fh font-medium c-muted uppercase tracking-wide" style={{ marginBottom: 8 }}>
              Hints ({hintsUsed}/{maxHints})
            </div>
            {currentHint && (
              <div className="anim-slide" style={{ marginBottom: 8 }}>
                <div
                  className="text-sm c-slate-light"
                  style={{
                    background: 'rgba(94,139,126,0.05)',
                    padding: '10px 14px',
                    borderRadius: 12,
                    borderLeft: '3px solid #5E8B7E'
                  }}
                >
                  {currentHint}
                </div>
              </div>
            )}
            {hintsUsed < maxHints && !showResult && (
              <button onClick={useHint} className="btn-ghost text-xs">
                Get Hint {hintsUsed < maxHints - 1 ? `(${maxHints - hintsUsed - 1} remaining)` : ''}
              </button>
            )}
          </div>
        </div>
      )}

      <div className="flex items-start gap-3">
        <span style={{ color: '#E8D5A0' }} className="mt-1 shrink-0 text-sm">▶</span>
        <div className="flex-1">
          <div className="text-xs fh font-medium c-muted uppercase tracking-wide" style={{ marginBottom: 12 }}>
            Investigate
          </div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            {choices.map(c => {
              let cls = 'choice';
              if (showResult && selectedChoiceId === c.id) {
                cls += c.correct_for.length > 0 ? ' choice-correct' : ' choice-wrong';
              } else if (showResult && c.correct_for.length > 0) {
                cls += ' choice-hint';
              }
              if (showResult) cls += ' choice-disabled';
              return (
                <button
                  key={c.id}
                  onClick={() => !showResult && makeChoice(c.id)}
                  className={cls}
                >
                  <span className="text-xs mono c-muted" style={{ display: 'block', marginBottom: 4 }}>
                    ${c.id}
                  </span>
                  <span className="text-sm fh font-medium c-slate">{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {showResult && chosen && (
        <div className={`result anim-fade ${chosen.correct_for.length > 0 ? 'result-correct' : 'result-wrong'}`}>
          <span
            className="shrink-0 text-lg"
            style={{ color: chosen.correct_for.length > 0 ? '#5E8B7E' : '#E8AEB1' }}
          >
            {chosen.correct_for.length > 0 ? '✓' : '✗'}
          </span>
          <div>
            <div
              className="text-sm fh font-semibold"
              style={{ marginBottom: 4, color: chosen.correct_for.length > 0 ? '#5E8B7E' : '#E8AEB1' }}
            >
              {chosen.correct_for.length > 0 ? 'Correct!' : 'Not quite'}
            </div>
            <p className="text-sm c-slate-light leading-relaxed">
              {chosen.correct_for.length > 0
                ? 'Good investigation. This was the right area to focus on.'
                : 'Not the root cause, but good to rule out. Consider what else could cause these symptoms.'}
            </p>
          </div>
        </div>
      )}

      {showResult && (
        <div style={{ paddingTop: 8 }}>
          <button onClick={nextNode} className="btn btn-primary btn-sm">
            Continue
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </>
  );
}
