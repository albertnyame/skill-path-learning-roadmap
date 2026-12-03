import { useEffect, useState } from 'react';
import type { AccentKey, Milestone, Status } from '@/types';
import { accent } from '@/lib/accents';
import { cx, subskillProgress, statusLabel } from '@/lib/utils';
import { X, Clock, CheckCircle2, Play, Lock, ExternalLink, Circle, CheckCircle, Target } from 'lucide-react';

interface Props {
  milestone: Milestone | null;
  accentKey: AccentKey;
  onClose: () => void;
  onStatusChange: (status: Status) => void;
  onToggleSub: (subId: string) => void;
}

const STATUS_OPTIONS: { key: Status; label: string; icon: typeof CheckCircle2 }[] = [
  { key: 'locked', label: 'Locked', icon: Lock },
  { key: 'in_progress', label: 'In Progress', icon: Play },
  { key: 'completed', label: 'Completed', icon: CheckCircle2 },
];

export default function MilestoneDrawer({ milestone, accentKey, onClose, onStatusChange, onToggleSub }: Props) {
  const [render, setRender] = useState(false);
  const open = !!milestone;

  useEffect(() => {
    if (open) {
      const t = requestAnimationFrame(() => setRender(true));
      return () => cancelAnimationFrame(t);
    }
    setRender(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!milestone) return null;
  const a = accent(accentKey);
  const sp = subskillProgress(milestone);

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className={cx('absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 dark:bg-black/60', render ? 'opacity-100' : 'opacity-0')}
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        className={cx(
          'absolute inset-x-0 bottom-0 mx-auto max-w-md rounded-t-3xl border bg-white shadow-2xl transition-transform duration-300 ease-out',
          'border-slate-200 dark:border-white/10 dark:bg-slate-900',
          render ? 'translate-y-0' : 'translate-y-full',
          'max-h-[88vh] overflow-y-auto'
        )}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-3xl border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur dark:border-white/5 dark:bg-slate-900/95">
          <div className="mx-auto h-1.5 w-10 rounded-full bg-slate-300 absolute left-1/2 top-2 -translate-x-1/2 dark:bg-slate-700" />
          <span className={cx('rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider', a.bgSoft, a.text)}>
            Milestone
          </span>
          <button onClick={onClose} className="ml-auto rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/5 dark:hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 pb-8 pt-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{milestone.title}</h2>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{milestone.description}</p>

          {/* Stats row */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-white/5 dark:bg-slate-800/40">
              <Clock size={15} className="mx-auto text-slate-400" />
              <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{milestone.estimatedHours}h</div>
              <div className="text-[10px] text-slate-400 dark:text-slate-500">Estimate</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-white/5 dark:bg-slate-800/40">
              <Target size={15} className="mx-auto text-slate-400" />
              <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{sp.done}/{sp.total || 0}</div>
              <div className="text-[10px] text-slate-400 dark:text-slate-500">Sub-skills</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-white/5 dark:bg-slate-800/40">
              <CheckCircle2 size={15} className={cx('mx-auto', milestone.status === 'completed' ? 'text-emerald-500 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500')} />
              <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white">{statusLabel(milestone.status)}</div>
              <div className="text-[10px] text-slate-400 dark:text-slate-500">Status</div>
            </div>
          </div>

          {/* Status selector */}
          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Status</h3>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {STATUS_OPTIONS.map(({ key, label, icon: Icon }) => {
                const sel = milestone.status === key;
                const color = key === 'completed' ? 'text-emerald-500 dark:text-emerald-400' : key === 'in_progress' ? a.text : '';
                return (
                  <button
                    key={key}
                    onClick={() => onStatusChange(key)}
                    className={cx(
                      'flex flex-col items-center gap-1.5 rounded-xl border py-3 text-xs font-medium transition-all duration-200',
                      sel
                        ? key === 'completed'
                          ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 shadow-[0_0_14px] shadow-emerald-500/20'
                          : cx('border-transparent', a.bg, 'text-white shadow-[0_0_14px]', a.glow)
                        : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:border-white/10 dark:bg-slate-800/40 dark:text-slate-400 dark:hover:border-white/20 dark:hover:text-slate-200'
                    )}
                  >
                    <Icon size={18} className={cx(!sel && color)} />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-skills */}
          {milestone.subSkills.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Sub-skills</h3>
              <ul className="mt-2 space-y-1.5">
                {milestone.subSkills.map((s) => (
                  <li key={s.id}>
                    <button
                      onClick={() => onToggleSub(s.id)}
                      className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition-colors hover:border-slate-300 dark:border-white/5 dark:bg-slate-800/30 dark:hover:border-white/15"
                    >
                      {s.done ? (
                        <CheckCircle size={18} className="shrink-0 text-emerald-500 dark:text-emerald-400" />
                      ) : (
                        <Circle size={18} className="shrink-0 text-slate-300 dark:text-slate-500" />
                      )}
                      <span className={cx('text-sm', s.done ? 'text-slate-400 line-through dark:text-slate-400' : 'text-slate-800 dark:text-slate-200')}>{s.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Resources */}
          {milestone.resources.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Learning resources</h3>
              <ul className="mt-2 space-y-1.5">
                {milestone.resources.map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-white/5 dark:bg-slate-800/30 dark:hover:border-white/20 dark:hover:bg-slate-800/60"
                    >
                      <span className="text-sm text-slate-800 dark:text-slate-200">{r.title}</span>
                      <ExternalLink size={16} className="shrink-0 text-slate-400 dark:text-slate-500" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
