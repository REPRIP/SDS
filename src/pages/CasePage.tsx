import { useParams, Link } from 'react-router-dom';
import { CasePlayer } from '../components/CasePlayer';
import { FeedbackPanel } from '../components/FeedbackPanel';
import { useCaseStore } from '../stores/caseStore';
import { useUserStore } from '../stores/userStore';
import { useEffect, useState } from 'react';

export function CasePage() {
  const { slug } = useParams<{ slug: string }>();
  const { caseData, currentNodeId, answers, reset } = useCaseStore();
  const { addXP } = useUserStore();
  const [completed, setCompleted] = useState(false);
  const [result, setResult] = useState<{ xp_earned: number; score: number } | null>(null);

  useEffect(() => {
    return () => { reset(); };
  }, [reset]);

  useEffect(() => {
    if (!caseData) return;
    const node = caseData.scenario.nodes[currentNodeId];
    if (node?.type === 'resolution' && !completed) {
      const { complete } = useCaseStore.getState();
      complete().then((res: any) => {
        setResult(res);
        if (res?.xp_earned) addXP(res.xp_earned);
        setCompleted(true);
      });
    }
  }, [currentNodeId, caseData, completed, addXP]);

  if (!slug) return <div className="container page-section"><p className="c-muted">Case not found.</p></div>;

  return (
    <section className="page-section" style={{ minHeight: '100vh' }}>
      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <Link to="/cases" className="btn-ghost text-xs" style={{ marginBottom: 16, display: 'inline-flex' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
            Back to Cases
          </Link>
        </div>

        {completed && result ? (
          <FeedbackPanel answers={answers} xpEarned={result.xp_earned} onClose={() => {}} />
        ) : (
          <CasePlayer slug={slug} />
        )}
      </div>
    </section>
  );
}
