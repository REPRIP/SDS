import { KnowledgeGraph } from '../components/KnowledgeGraph';

export function GraphPage() {
  return (
    <section className="page-section" style={{ minHeight: '100vh' }}>
      <div className="container">
        <div style={{ marginBottom: 40 }}>
          <div className="badge badge-sage" style={{ marginBottom: 16 }}>
            <span className="dot-xs bg-sage anim-pulse" style={{ borderRadius: '50%', display: 'inline-block' }} />
            Knowledge Map
          </div>
          <h1 className="fh font-bold text-3xl c-slate" style={{ marginBottom: 8 }}>Knowledge Graph</h1>
          <p className="c-muted text-sm" style={{ maxWidth: 448 }}>
            See how system design concepts connect. Drag nodes to explore relationships.
          </p>
        </div>
        <KnowledgeGraph />
      </div>
    </section>
  );
}
