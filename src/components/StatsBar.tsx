import { useEffect } from 'react';
import { useUserStore } from '../stores/userStore';

export function StatsBar() {
  const { profile, loadProfile } = useUserStore();

  useEffect(() => {
    if (!profile) loadProfile();
  }, [profile, loadProfile]);

  if (!profile) return null;

  const stats = [
    { label: 'Total XP', value: profile.xp_total.toLocaleString(), color: '#5E8B7E' },
    { label: 'Streak', value: `${profile.streak_days} days`, color: '#E8D5A0' },
    { label: 'Difficulty', value: profile.difficulty, color: '#A7C7E7' },
    { label: 'Freezes', value: `${profile.streak_freeze} left`, color: '#E8AEB1' }
  ];

  return (
    <div className="grid grid-4" style={{ gap: 16 }}>
      {stats.map(s => (
        <div key={s.label} className="card" style={{ padding: 16 }}>
          <div className="text-xs c-muted" style={{ marginBottom: 4 }}>{s.label}</div>
          <div className="text-lg fh font-bold" style={{ color: s.color }}>{s.value}</div>
        </div>
      ))}
    </div>
  );
}
