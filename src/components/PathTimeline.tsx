import type { SkillPath, Milestone } from '@/types';
import { accent } from '@/lib/accents';
import { cx, pathProgress, totalHours, subskillProgress } from '@/lib/utils';
import { ArrowLeft, Clock, CheckCircle2, Play, Lock, Plus, ChevronRight } from 'lucide-react';

interface Props {
  path: SkillPath;
  onBack: () => void;
  onSelect: (m: Milestone) => void;
  onAddMilestone: () => void;
  onDelete: () => void;
}

export default function PathTimeline({ path, onBack, onSelect, onAddMilestone, onDelete }: Props) {
  const a = accent(path.accent);
  const { percent, done, total } = pathProgress(path);
  const { logged, estimated } = totalHours(path);

  return (
    <div className="mx-auto max-w-md px-5 pb-28">
      <button
        onClick={onBack}
        className="mt-4 inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <ArrowLeft size={16} /> All paths
      </button>

      {/* Path hero */}
      <div className={cx('relative mt-4 overflow-hidden rounded-2xl border p-5', a.border, a.bgSoft)}>
        <div className={cx('absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-15 dark:opacity-25 blur-3xl', a.solid)} />
        <div className="relative">
          <span className={cx('rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider', a.bgSoft, a.text)}>
            {path.category}
          </span>
          <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{path.title}</h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300/90">{path.description}</p>

          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-300">{done}/{total} milestones</span>
            <span className={cx('font-bold', a.text)}>{percent}%</span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-900/70">
            <div className={cx('h-full rounded-full bg-gradient-to-r transition-all duration-700', a.gradient)} style={{ width: `${percent}%` }} />
          </div>
          <div className="mt-3 flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1"><Clock size={13} /> {logged}/{estimated}h logged</span>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative mt-7">
        <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-slate-200 via-slate-200 to-transparent dark:from-slate-700 dark:via-slate-700 dark:to-transparent" />
        <ul className="space-y-3">
          {path.milestones.map((m, idx) => {
            const completed = m.status === 'completed';
            const active = m.status === 'in_progress';
            const locked = m.status === 'locked';
            const sp = subskillProgress(m);
            return (
              <li key={m.id} className="relative pl-12">
                {/* Node */}
                <div
                  className={cx(
                    'absolute left-0 top-3 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300',
                    completed && 'border-emerald-500/60 bg-emerald-500/15 shadow-[0_0_18px] shadow-emerald-500/30',
                    active && cx('border-transparent', a.bg, 'shadow-[0_0_20px]', a.glow, 'animate-pulse-glow'),
                    locked && 'border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-900'
                  )}
                >
                  {completed ? (
                    <CheckCircle2 size={18} className="text-emerald-500 dark:text-emerald-400" />
                  ) : active ? (
                    <Play size={16} className="text-white" fill="currentColor" />
                  ) : (
                    <Lock size={15} className="text-slate-400 dark:text-slate-500" />
                  )}
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-slate-500 border border-slate-200 dark:bg-slate-950 dark:text-slate-400 dark:border-slate-700">
                    {idx + 1}
                  </span>
                </div>

                {/* Card */}
                <button
                  onClick={() => onSelect(m)}
                  className={cx(
                    'w-full rounded-xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5',
                    completed && 'border-emerald-500/30 bg-emerald-500/5',
                    active && cx('border-slate-300 bg-white dark:border-white/15 dark:bg-slate-900/80'),
                    locked && 'border-slate-200 bg-white/60 hover:border-slate-300 dark:border-white/5 dark:bg-slate-900/40 dark:hover:border-white/15'
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={cx('font-semibold', completed ? 'text-emerald-600 dark:text-emerald-300' : active ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300')}>
                      {m.title}
                    </h3>
                    <ChevronRight size={16} className="mt-1 shrink-0 text-slate-400 dark:text-slate-500" />
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{m.description}</p>
                  <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1"><Clock size={12} /> {m.estimatedHours}h</span>
                    {sp.total > 0 && (
                      <span className={cx('inline-flex items-center gap-1', completed && 'text-emerald-600 dark:text-emerald-400')}>
                        <CheckCircle2 size={12} /> {sp.done}/{sp.total} sub-skills
                      </span>
                    )}
                    {active && <span className={cx('font-semibold', a.text)}>In Progress</span>}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={onAddMilestone}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-white/25 dark:hover:text-white"
        >
          <Plus size={16} /> Add milestone
        </button>
        {path.isCustom && (
          <button
            onClick={onDelete}
            className="rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-500/10 dark:text-rose-300"
          >
            Delete path
          </button>
        )}
      </div>
    </div>
  );
}
