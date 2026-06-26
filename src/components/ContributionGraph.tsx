import { useEffect, useRef } from 'react';
import { useUserStore } from '../stores/userStore';

export function ContributionGraph() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { activity, loadActivity } = useUserStore();

  useEffect(() => {
    loadActivity();
  }, [loadActivity]);

  useEffect(() => {
    if (!svgRef.current || activity.length === 0) return;

    const svg = svgRef.current;
    const cellSize = 13;
    const cellGap = 3;
    const weeks = 13;
    const days = 7;
    const width = weeks * (cellSize + cellGap);
    const height = days * (cellSize + cellGap);

    svg.setAttribute('width', String(width + 30));
    svg.setAttribute('height', String(height + 24));

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', 'translate(24, 0)');

    const recent = activity.slice(-weeks * 7);
    recent.forEach((day, i) => {
      const week = Math.floor(i / 7);
      const dow = i % 7;
      const x = week * (cellSize + cellGap);
      const y = dow * (cellSize + cellGap);

      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', String(x));
      rect.setAttribute('y', String(y));
      rect.setAttribute('width', String(cellSize));
      rect.setAttribute('height', String(cellSize));
      rect.setAttribute('rx', '3');
      rect.setAttribute('ry', '3');

      let level = 0;
      if (day.cases_solved >= 3) level = 4;
      else if (day.cases_solved === 2) level = 3;
      else if (day.cases_solved === 1) level = 2;
      else if (day.xp_earned > 0) level = 1;

      const colors = ['#F0EFED', 'rgba(94,139,126,0.2)', 'rgba(94,139,126,0.4)', 'rgba(94,139,126,0.6)', '#5E8B7E'];
      rect.setAttribute('fill', colors[level]);

      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = `${day.activity_date}: ${day.cases_solved} cases, ${day.xp_earned} XP`;
      rect.appendChild(title);

      g.appendChild(rect);
    });

    svg.innerHTML = '';
    svg.appendChild(g);
  }, [activity]);

  if (activity.length === 0) return null;

  const totalCases = activity.reduce((a, b) => a + b.cases_solved, 0);
  const totalXP = activity.reduce((a, b) => a + b.xp_earned, 0);

  return (
    <div className="card">
      <div className="card-header">
        <span className="text-sm fh font-semibold c-slate">Activity</span>
        <span className="ml-auto text-xs c-muted">{totalCases} cases • {totalXP} XP</span>
      </div>
      <div className="card-body" style={{ display: 'flex', justifyContent: 'center' }}>
        <svg ref={svgRef} />
      </div>
    </div>
  );
}
