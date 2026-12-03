import type { Milestone, SkillPath } from '@/types';

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

export function pathProgress(p: SkillPath): { percent: number; done: number; total: number } {
  const total = p.milestones.length;
  const done = p.milestones.filter((m) => m.status === 'completed').length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { percent, done, total };
}

export function totalHours(p: SkillPath): { logged: number; estimated: number } {
  let logged = 0;
  let estimated = 0;
  for (const m of p.milestones) {
    estimated += m.estimatedHours || 0;
    if (m.status === 'completed') logged += m.estimatedHours || 0;
  }
  return { logged, estimated };
}

export function subskillProgress(m: Milestone): { done: number; total: number } {
  const total = m.subSkills.length;
  const done = m.subSkills.filter((s) => s.done).length;
  return { done, total };
}

export function uid(prefix = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-4)}`;
}

export function computeStreak(paths: SkillPath[]): { current: number; best: number } {
  const days = new Set<string>();
  for (const p of paths) {
    for (const m of p.milestones) {
      if (m.status === 'completed' && m.completedAt) {
        days.add(new Date(m.completedAt).toDateString());
      }
    }
  }
  if (days.size === 0) return { current: 0, best: 0 };

  const sorted = Array.from(days)
    .map((d) => new Date(d).getTime())
    .sort((a, b) => a - b);

  let best = 1;
  let run = 1;
  for (let i = 1; i < sorted.length; i++) {
    const gap = Math.round((sorted[i] - sorted[i - 1]) / 86400000);
    if (gap === 1) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 1;
    }
  }

  // current streak: count back from today
  const today = new Date().setHours(0, 0, 0, 0);
  let current = 0;
  let cursor = today;
  while (days.has(new Date(cursor).toDateString())) {
    current += 1;
    cursor -= 86400000;
  }

  return { current, best };
}

export function statusLabel(s: Milestone['status']): string {
  if (s === 'completed') return 'Completed';
  if (s === 'in_progress') return 'In Progress';
  return 'Locked';
}
