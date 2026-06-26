import { Link } from 'react-router-dom';
import type { Case } from '../lib/types';

interface Props {
  cases: Case[];
}

const difficultyColor: Record<string, { bg: string; text: string }> = {
  beginner: { bg: 'rgba(94,139,126,0.1)', text: '#5E8B7E' },
  intermediate: { bg: 'rgba(167,199,231,0.15)', text: '#6B9FD4' },
  advanced: { bg: 'rgba(232,174,177,0.1)', text: '#E8AEB1' }
};

export function CaseCardList({ cases }: Props) {
  return (
    <div className="grid grid-2" style={{ gap: 20 }}>
      {cases.map(c => {
        const color = difficultyColor[c.difficulty] || difficultyColor.beginner;
        const concepts = c.concept_ids.slice(0, 3);
        return (
          <Link
            key={c.id}
            to={`/case/${c.slug}`}
            className="card card-hover"
            style={{ padding: 0, overflow: 'hidden' }}
          >
            <div className="flex items-center justify-between" style={{ padding: '14px 20px', borderBottom: '1px solid #F0EFED' }}>
              <div className="flex items-center gap-3">
                <div className="flex" style={{ gap: 6 }}>
                  <span className="dot bg-pink" />
                  <span className="dot" style={{ background: '#E8D5A0' }} />
                  <span className="dot bg-sage" />
                </div>
                <span className="text-sm fh font-medium c-slate">{c.title}</span>
              </div>
              <span
                className="badge"
                style={{ background: color.bg, color: color.text }}
              >
                {c.difficulty}
              </span>
            </div>
            <div style={{ padding: '14px 20px' }}>
              <div className="text-xs c-muted" style={{ marginBottom: 8 }}>
                ~{c.estimated_min} min • {c.concept_ids.length} concepts
              </div>
              <div className="flex gap-2 flex-wrap">
                {concepts.map(concept => (
                  <span key={concept} className="badge badge-warm" style={{ fontSize: 11 }}>
                    {concept}
                  </span>
                ))}
                {c.concept_ids.length > 3 && (
                  <span className="badge badge-warm" style={{ fontSize: 11 }}>
                    +{c.concept_ids.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
