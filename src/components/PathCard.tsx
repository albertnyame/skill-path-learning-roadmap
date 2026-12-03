import type { SkillPath } from '@/types';
import { accent } from '@/lib/accents';
import { cx, pathProgress, totalHours } from '@/lib/utils';
import { ChevronRight, Clock, CheckCircle2, Lock, Play } from 'lucide-react';

interface Props {
  path: SkillPath;
  onOpen: (id: string) => void;
}

export default function PathCard({ path, onOpen }: Props) {
  const a = accent(path.accent);
  const { percent, done, total } = pathProgress(path);
  const { logged, estimated } = totalHours(path);

  return (
    <button
      onClick={() => onOpen(path.id)}
      className={cx(
        'group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300',
        'border-slate-200 bg-white hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-300/40',
        'dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-white/20 dark:hover:shadow-black/30'
      )}
    >
      <div className={cx('absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-30 dark:opacity-20 dark:group-hover:opacity-40', a.solid)} />

      <div className="relative flex items-center justify-between">
        <span className={cx('rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider', a.bgSoft, a.text)}>
          {path.category}
        </span>
        <ChevronRight size={18} className="text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300" />
      </div>

      <h3 className="relative mt-3 text-lg font-bold text-slate-900 dark:text-white">{path.title}</h3>
      <p className="relative mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{path.description}</p>

      <div className="relative mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400">{done}/{total} milestones</span>
          <span className={cx('font-semibold', a.text)}>{percent}%</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className={cx('h-full rounded-full bg-gradient-to-r transition-all duration-500', a.gradient)}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <div className="relative mt-4 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <Clock size={13} /> {logged}/{estimated}h
        </span>
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 size={13} /> {done} done
        </span>
        <span className="inline-flex items-center gap-1">
          <Play size={13} /> {total - done} left
        </span>
      </div>
    </button>
  );
}

export function MilestoneStatusIcon({ status, accentText }: { status: SkillPath['milestones'][number]['status']; accentText?: string }) {
  if (status === 'completed') return <CheckCircle2 size={18} className="text-emerald-500 dark:text-emerald-400" />;
  if (status === 'in_progress') return <Play size={16} className={accentText ?? 'text-indigo-500 dark:text-indigo-400'} fill="currentColor" />;
  return <Lock size={16} className="text-slate-400 dark:text-slate-500" />;
}
