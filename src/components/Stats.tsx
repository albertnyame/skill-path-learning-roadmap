import type { SkillPath } from '@/types';
import { accent } from '@/lib/accents';
import { cx, computeStreak, pathProgress, totalHours } from '@/lib/utils';
import { Flame, Clock, Target, TrendingUp, Trophy, CheckCircle2, BookOpen, Award } from 'lucide-react';

interface Props {
  paths: SkillPath[];
}

function StatTile({ icon: Icon, label, value, sub, color }: { icon: typeof Flame; label: string; value: string; sub?: string; color: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/60">
      <div className="flex items-center gap-2">
        <span className={cx('flex h-9 w-9 items-center justify-center rounded-lg', color)}>
          <Icon size={18} />
        </span>
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">{label}</span>
      </div>
      <div className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
      {sub && <div className="text-xs text-slate-400 dark:text-slate-500">{sub}</div>}
    </div>
  );
}

export default function Stats({ paths }: Props) {
  const streak = computeStreak(paths);
  let totalDone = 0, totalMilestones = 0, totalLogged = 0, totalEstimated = 0, totalSubs = 0, totalSubsDone = 0;
  for (const p of paths) {
    const pr = pathProgress(p);
    totalDone += pr.done;
    totalMilestones += pr.total;
    const h = totalHours(p);
    totalLogged += h.logged;
    totalEstimated += h.estimated;
    for (const m of p.milestones) {
      totalSubs += m.subSkills.length;
      totalSubsDone += m.subSkills.filter((s) => s.done).length;
    }
  }
  const overall = totalMilestones ? Math.round((totalDone / totalMilestones) * 100) : 0;
  const ringCirc = 2 * Math.PI * 52;
  const ringOffset = ringCirc - (overall / 100) * ringCirc;

  return (
    <div className="mx-auto max-w-md px-5 pb-28 pt-5">
      {/* Overall ring */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-100 p-6 dark:border-white/10 dark:from-slate-900/80 dark:to-slate-900/40">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="relative flex items-center gap-5">
          <div className="relative h-32 w-32 shrink-0">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgb(226,232,240)" strokeWidth="10" className="dark:[stroke:rgb(30,41,59)]" />
              <circle
                cx="60" cy="60" r="52" fill="none" stroke="url(#grad)" strokeWidth="10" strokeLinecap="round"
                strokeDasharray={ringCirc} strokeDashoffset={ringOffset}
                style={{ transition: 'stroke-dashoffset 0.8s ease' }}
              />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">{overall}%</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500">complete</span>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Overall progress</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {totalDone} of {totalMilestones} milestones completed across {paths.length} paths.
            </p>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <Trophy size={15} className="text-amber-500 dark:text-amber-400" />
              <span className="text-slate-600 dark:text-slate-300">{totalLogged}h logged of {totalEstimated}h planned</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stat grid */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <StatTile icon={Flame} label="Current streak" value={`${streak.current}d`} sub={`Best: ${streak.best}d`} color="bg-orange-500/15 text-orange-500 dark:text-orange-400" />
        <StatTile icon={Clock} label="Hours logged" value={`${totalLogged}h`} sub={`of ${totalEstimated}h`} color="bg-cyan-500/15 text-cyan-500 dark:text-cyan-400" />
        <StatTile icon={CheckCircle2} label="Milestones" value={`${totalDone}`} sub={`of ${totalMilestones}`} color="bg-emerald-500/15 text-emerald-500 dark:text-emerald-400" />
        <StatTile icon={Target} label="Sub-skills" value={`${totalSubsDone}`} sub={`of ${totalSubs}`} color="bg-indigo-500/15 text-indigo-500 dark:text-indigo-400" />
      </div>

      {/* Per-path breakdown */}
      <div className="mt-6">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <TrendingUp size={16} className="text-indigo-500 dark:text-indigo-400" /> Path breakdown
        </h3>
        <div className="mt-3 space-y-3">
          {paths.map((p) => {
            const a = accent(p.accent);
            const pr = pathProgress(p);
            const h = totalHours(p);
            return (
              <div key={p.id} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900/60">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <BookOpen size={15} className={a.text} /> {p.title}
                  </span>
                  <span className={cx('text-sm font-bold', a.text)}>{pr.percent}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className={cx('h-full rounded-full bg-gradient-to-r transition-all duration-500', a.gradient)} style={{ width: `${pr.percent}%` }} />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{pr.done}/{pr.total} milestones</span>
                  <span className="inline-flex items-center gap-1"><Clock size={11} /> {h.logged}/{h.estimated}h</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement banner */}
      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-orange-500/5 p-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500 dark:text-amber-400">
          <Award size={22} />
        </span>
        <div>
          <div className="font-semibold text-amber-700 dark:text-amber-200">{totalDone === 0 ? 'Start your journey' : totalDone >= totalMilestones ? 'All milestones complete!' : `${totalDone} milestone${totalDone > 1 ? 's' : ''} down`}</div>
          <div className="text-xs text-amber-700/70 dark:text-amber-200/70">
            {totalDone === 0 ? 'Complete your first milestone to begin a streak.' : streak.current > 0 ? `You're on a ${streak.current}-day streak. Keep it up!` : 'Complete a milestone today to start a streak.'}
          </div>
        </div>
      </div>
    </div>
  );
}
