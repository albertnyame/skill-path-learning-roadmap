import { useState } from 'react';
import type { AccentKey, Milestone } from '@/types';
import { accent } from '@/lib/accents';
import { cx, uid } from '@/lib/utils';
import { X, Plus } from 'lucide-react';

interface Props {
  accentKey: AccentKey;
  onClose: () => void;
  onAdd: (m: Milestone) => void;
}

export default function AddMilestone({ accentKey, onClose, onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [hours, setHours] = useState(4);
  const [desc, setDesc] = useState('');
  const a = accent(accentKey);
  const valid = title.trim().length > 0;

  function submit() {
    if (!valid) return;
    onAdd({
      id: uid('m'),
      title: title.trim(),
      description: desc.trim() || 'A new milestone in your path.',
      estimatedHours: Math.max(1, hours),
      status: 'locked',
      completedAt: null,
      subSkills: [],
      resources: [],
    });
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm dark:bg-black/60" onClick={onClose} />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-md rounded-t-3xl border border-slate-200 bg-white p-5 pb-8 dark:border-white/10 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Add milestone</h2>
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
              placeholder="e.g. Testing & CI"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500/50 dark:border-white/10 dark:bg-slate-800/50 dark:text-white dark:placeholder-slate-500"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Description (optional)</label>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={2}
              placeholder="What will you learn in this milestone?"
              className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500/50 dark:border-white/10 dark:bg-slate-800/50 dark:text-white dark:placeholder-slate-500"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Estimated hours</label>
            <input
              type="number"
              min={1}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-indigo-500/50 dark:border-white/10 dark:bg-slate-800/50 dark:text-white"
            />
          </div>
          <button
            disabled={!valid}
            onClick={submit}
            className={cx(
              'flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-all',
              valid ? cx('bg-gradient-to-r text-white', a.gradient) : 'cursor-not-allowed bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
            )}
          >
            <Plus size={16} /> Add milestone
          </button>
        </div>
      </div>
    </div>
  );
}
