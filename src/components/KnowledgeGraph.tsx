import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { useUserStore } from '../stores/userStore';

function masteryColor(mastery: number): string {
  if (mastery > 0.8) return '#5E8B7E';
  if (mastery > 0.3) return '#E8D5A0';
  if (mastery > 0) return '#A7C7E7';
  return '#D4D3D0';
}

function masteryLabel(mastery: number): string {
  if (mastery > 0.8) return 'Mastered';
  if (mastery > 0.3) return 'Learning';
  if (mastery > 0) return 'Touched';
  return 'Locked';
}

interface NodeDatum {
  id: string;
  name: string;
  category: string;
  mastery: number;
  icon: string;
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
}

export function KnowledgeGraph() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { graphData, loadGraph } = useUserStore();
  const [selected, setSelected] = useState<NodeDatum | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  useEffect(() => {
    loadGraph();
  }, [loadGraph]);

  useEffect(() => {
    const handleResize = () => {
      const w = Math.min(800, window.innerWidth - 48);
      setDimensions({ width: w, height: Math.min(500, w * 0.6) });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!graphData || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const { width, height } = dimensions;
    const nodes: NodeDatum[] = graphData.nodes.map(n => ({ ...n, mastery: n.mastery ?? 0 }));

    const edges: { source: string; target: string }[] = graphData.edges.map(e => ({
      source: typeof e.source === 'string' ? e.source : (e.source as any).id,
      target: typeof e.target === 'string' ? e.target : (e.target as any).id
    }));

    const simulation = d3.forceSimulation(nodes as any)
      .force('link', d3.forceLink(edges as any).id((d: any) => d.id).distance(120))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(40));

    const defs = svg.append('defs');
    defs.append('filter').attr('id', 'glow')
      .append('feGaussianBlur').attr('stdDeviation', 4).attr('result', 'blur');

    const g = svg.append('g');

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.2, 4])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });
      
    svg.call(zoom as any);
    // Double click to reset zoom
    svg.on('dblclick.zoom', null); 

    const linkSel = g.append('g')
      .selectAll('line')
      .data(edges)
      .join('line')
      .attr('class', 'kg-edge');

    const nodeSel = g.append('g')
      .selectAll('g')
      .data(nodes)
      .join('g')
      .attr('class', 'kg-node')
      .call(d3.drag<any, NodeDatum>()
        .on('start', (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x; d.fy = d.y;
        })
        .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y; })
        .on('end', (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null; d.fy = null;
        })
      )
      .on('click', (_, d) => setSelected(d));

    nodeSel.append('circle')
      .attr('r', (d: NodeDatum) => 16 + d.mastery * 8)
      .attr('fill', (d: NodeDatum) => masteryColor(d.mastery))
      .attr('opacity', 0.9)
      .attr('stroke', (d: NodeDatum) => d.mastery > 0.8 ? '#5E8B7E' : 'transparent')
      .attr('stroke-width', (d: NodeDatum) => d.mastery > 0.8 ? 2 : 0);

    nodeSel.append('text')
      .text((d: NodeDatum) => d.name)
      .attr('text-anchor', 'middle')
      .attr('dy', (d: NodeDatum) => 16 + d.mastery * 8 + 14)
      .attr('font-size', 10)
      .attr('font-family', 'Inter, sans-serif')
      .attr('fill', '#4A5E68')
      .attr('font-weight', 500);

    simulation.on('tick', () => {
      linkSel
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);
      nodeSel.attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    return () => { simulation.stop(); };
  }, [graphData, dimensions]);

  if (!graphData) {
    return <div className="card card-body" style={{ textAlign: 'center', padding: 48 }}><span className="text-sm c-muted">Loading knowledge graph...</span></div>;
  }

  return (
    <div>
      <div className="card overflow-hidden">
        <div className="card-header">
          <span className="text-sm fh font-semibold c-slate">Knowledge Graph</span>
          <div className="ml-auto flex gap-3">
            <span className="flex items-center gap-1"><span className="dot-xs" style={{ background: '#5E8B7E' }} /><span className="text-xs c-muted">Mastered</span></span>
            <span className="flex items-center gap-1"><span className="dot-xs" style={{ background: '#E8D5A0' }} /><span className="text-xs c-muted">Learning</span></span>
            <span className="flex items-center gap-1"><span className="dot-xs" style={{ background: '#A7C7E7' }} /><span className="text-xs c-muted">Touched</span></span>
            <span className="flex items-center gap-1"><span className="dot-xs" style={{ background: '#D4D3D0' }} /><span className="text-xs c-muted">Locked</span></span>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <svg
            ref={svgRef}
            width={dimensions.width}
            height={dimensions.height}
            style={{ display: 'block', margin: '0 auto' }}
          />
        </div>
      </div>

      {selected && (
        <div className="card anim-fade" style={{ marginTop: 16, maxWidth: 400, margin: '16px auto 0' }}>
          <div className="card-body">
            <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
              <span className="dot" style={{ background: masteryColor(selected.mastery), width: 16, height: 16 }} />
              <div>
                <div className="text-sm fh font-semibold c-slate">{selected.name}</div>
                <div className="text-xs c-muted">{selected.category} • {masteryLabel(selected.mastery)}</div>
              </div>
            </div>
            <div className="progress-bar" style={{ marginBottom: 8 }}>
              <div className="progress-fill" style={{ width: `${selected.mastery * 100}%`, background: masteryColor(selected.mastery) }} />
            </div>
            <div className="text-xs c-muted">{Math.round(selected.mastery * 100)}% mastery</div>
          </div>
        </div>
      )}
    </div>
  );
}
