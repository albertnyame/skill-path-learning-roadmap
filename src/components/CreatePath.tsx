import { useState } from 'react';
import type { AccentKey, SkillPath } from '@/types';
import { ACCENTS, accent } from '@/lib/accents';
import { cx, uid } from '@/lib/utils';
import { X, Plus, Trash2, Check } from 'lucide-react';

interface Props {
  onClose: () => void;
  onCreate: (path: SkillPath) => void;
}

const ACCENT_KEYS = Object.keys(ACCENTS) as AccentKey[];

export default function CreatePath({ onClose, onCreate }: Props) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Custom');
  const [description, setDescription] = useState('');
  const [accentKey, setAccentKey] = useState<AccentKey>('indigo');
  const [milestones, setMilestones] = useState([
    { id: uid('m'), title: '', hours: 4 },
    { id: uid('m'), title: '', hours: 6 },
  ]);

  const valid = title.trim().length > 0 && milestones.some((m) => m.title.trim().length > 0);

  function update(id: string, patch: Partial<{ title: string; hours: number }>) {
    setMilestones((ms) => ms.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }
  function add() {
    setMilestones((ms) => [...ms, { id: uid('m'), title: '', hours: 4 }]);
  }
  function remove(id: string) {
    setMilestones((ms) => (ms.length > 1 ? ms.filter((m) => m.id !== id) : ms));
  }

  function submit() {
    if (!valid) return;
    const path: SkillPath = {
      id: uid('path'),
      title: title.trim(),
      category: category.trim() || 'Custom',
      description: description.trim() || 'A custom skill path you created.',
      accent: accentKey,
      createdAt: Date.now(),
      isCustom: true,
      milestones: milestones
        .filter((m) => m.title.trim())
        .map((m, idx) => ({
          id: m.id,
          title: m.title.trim(),
          description: `Stage ${idx + 1} of ${title.trim()}.`,
          estimatedHours: Math.max(1, Number(m.hours) || 4),
          status: idx === 0 ? ('in_progress' as const) : ('locked' as const),
          completedAt: null,
          subSkills: [],
          resources: [],
        })),
    };
    onCreate(path);
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm dark:bg-black/60" onClick={onClose} />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl border border-slate-200 bg-white p-5 pb-8 dark:border-white/10 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Create a skill path</h2>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/5 dark:hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Machine Learning Path"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-indigo-500/50 dark:border-white/10 dark:bg-slate-800/50 dark:text-white dark:placeholder-slate-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Category</label>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Custom"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500/50 dark:border-white/10 dark:bg-slate-800/50 dark:text-white dark:placeholder-slate-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Accent</label>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {ACCENT_KEYS.map((k) => {
                  const a = accent(k);
                  return (
                    <button
                      key={k}
                      onClick={() => setAccentKey(k)}
                      className={cx(
                        'h-9 w-9 rounded-lg border-2 transition-all',
                        accentKey === k ? 'scale-110 border-slate-900 dark:border-white/80' : 'border-transparent opacity-60 hover:opacity-100',
                        a.solid
                      )}
                      aria-label={a.label}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will this path help you learn?"
              rows={2}
              className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500/50 dark:border-white/10 dark:bg-slate-800/50 dark:text-white dark:placeholder-slate-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Milestones</label>
              <button onClick={add} className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300">
                <Plus size={14} /> Add
              </button>
            </div>
            <div className="mt-2 space-y-2">
              {milestones.map((m, i) => (
                <div key={m.id} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-white/10 dark:bg-slate-800/40">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-200 text-xs font-bold text-slate-500 dark:bg-slate-700 dark:text-slate-300">{i + 1}</span>
                  <input
                    value={m.title}
                    onChange={(e) => update(m.id, { title: e.target.value })}
                    placeholder={`Milestone ${i + 1} title`}
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white dark:placeholder-slate-500"
                  />
                  <input
                    type="number"
                    min={1}
                    value={m.hours}
                    onChange={(e) => update(m.id, { hours: Number(e.target.value) })}
                    className="w-16 rounded-md bg-white px-2 py-1.5 text-center text-xs text-slate-900 outline-none focus:ring-1 focus:ring-indigo-500/40 dark:bg-slate-900/60 dark:text-white"
                  />
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">hrs</span>
                  {milestones.length > 1 && (
                    <button onClick={() => remove(m.id)} className="rounded-md p-1.5 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 dark:text-slate-500 dark:hover:text-rose-400">
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            disabled={!valid}
            onClick={submit}
            className={cx(
              'flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-all',
              valid ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-indigo-500/30' : 'cursor-not-allowed bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
            )}
          >
            <Check size={16} /> Create path
          </button>
        </div>
      </div>
    </div>
  );
}
