import { Sparkles, Moon, Sun } from 'lucide-react';
import type { Theme } from '@/lib/useTheme';
import { cx } from '@/lib/utils';

interface Props {
  title: string;
  subtitle?: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Header({ title, subtitle, theme, onToggleTheme }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-white/5 dark:bg-slate-950/80">
      <div className="mx-auto max-w-md px-5 pt-6 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <Sparkles size={16} className="drop-shadow-[0_0_6px_rgba(129,140,248,0.7)]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">Skill Path</span>
            </div>
            <h1 className="mt-1 truncate text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
            {subtitle && <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
          </div>
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className={cx(
              'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300',
              'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200',
              'dark:border-white/10 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-700/60'
            )}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
