import { EXPLORE_TEMPLATES } from '@/lib/templates';
import { accent } from '@/lib/accents';
import { cx } from '@/lib/utils';
import { Check, Plus, Clock, Layers } from 'lucide-react';
import type { AccentKey } from '@/types';

interface Props {
  addedTitles: Set<string>;
  onAdd: (templateIndex: number) => void;
}

export default function Explore({ addedTitles, onAdd }: Props) {
  return (
    <div className="mx-auto max-w-md px-5 pb-28 pt-5">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Curated roadmaps you can add to your paths with one tap. Each comes pre-loaded with milestones, sub-skills, and resources.
      </p>

      <div className="mt-5 space-y-4">
        {EXPLORE_TEMPLATES.map((tpl, i) => {
          const a = accent(tpl.accent as AccentKey);
          const added = addedTitles.has(tpl.title);
          return (
            <article key={tpl.title} className={cx('relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-slate-900/60')}>
              <div className={cx('absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-10 blur-2xl dark:opacity-20', a.solid)} />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className={cx('rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider', a.bgSoft, a.text)}>
                    {tpl.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-400">
                    <Layers size={12} /> {tpl.milestones.length} milestones
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{tpl.title}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{tpl.description}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {tpl.milestones.slice(0, 4).map((m) => (
                    <span key={m.id} className="rounded-md border border-slate-200 bg-slate-100 px-2 py-1 text-[10px] text-slate-500 dark:border-white/5 dark:bg-slate-800/50 dark:text-slate-400">
                      {m.title}
                    </span>
                  ))}
                  {tpl.milestones.length > 4 && (
                    <span className="rounded-md px-2 py-1 text-[10px] text-slate-400 dark:text-slate-500">+{tpl.milestones.length - 4} more</span>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Clock size={12} /> {tpl.milestones.reduce((s, m) => s + m.estimatedHours, 0)}h total
                  </span>
                  <button
                    disabled={added}
                    onClick={() => onAdd(i)}
                    className={cx(
                      'inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200',
                      added
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                        : cx('bg-gradient-to-r text-white hover:shadow-lg', a.gradient, a.glow)
                    )}
                  >
                    {added ? <><Check size={15} /> Added</> : <><Plus size={15} /> Add path</>}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
