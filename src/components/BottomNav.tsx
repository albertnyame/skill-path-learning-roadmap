import { Layers, Compass, BarChart3 } from 'lucide-react';
import type { TabKey } from '@/types';
import { cx } from '@/lib/utils';

interface Props {
  active: TabKey;
  onChange: (t: TabKey) => void;
}

const ITEMS: { key: TabKey; label: string; icon: typeof Layers }[] = [
  { key: 'paths', label: 'My Paths', icon: Layers },
  { key: 'explore', label: 'Explore', icon: Compass },
  { key: 'stats', label: 'Stats', icon: BarChart3 },
];

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 pointer-events-none">
      <div className="mx-auto max-w-md px-3 pb-3">
        <div className="pointer-events-auto grid grid-cols-3 gap-1 rounded-2xl border border-slate-200 bg-white/90 p-1.5 shadow-2xl shadow-slate-300/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90 dark:shadow-black/40">
          {ITEMS.map(({ key, label, icon: Icon }) => {
            const isActive = active === key;
            return (
              <button
                key={key}
                onClick={() => onChange(key)}
                className={cx(
                  'relative flex flex-col items-center justify-center gap-1 rounded-xl py-2.5 transition-all duration-300',
                  isActive
                    ? 'bg-gradient-to-br from-indigo-500/20 to-cyan-500/15 text-slate-900 dark:text-white'
                    : 'text-slate-400 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                )}
              >
                {isActive && (
                  <span className="absolute top-1.5 h-1 w-1 rounded-full bg-cyan-500 dark:bg-cyan-400 shadow-[0_0_8px] shadow-cyan-400" />
                )}
                <Icon
                  size={20}
                  className={cx(isActive && 'drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]')}
                  strokeWidth={isActive ? 2.4 : 2}
                />
                <span className="text-[11px] font-medium tracking-wide">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
