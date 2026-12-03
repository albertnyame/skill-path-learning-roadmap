import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { cx } from '@/lib/utils';

export interface Toast {
  id: number;
  message: string;
}

interface Props {
  toast: Toast | null;
  onDismiss: () => void;
}

export default function ToastView({ toast, onDismiss }: Props) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (toast) {
      setShow(true);
      const t = setTimeout(() => {
        setShow(false);
        setTimeout(onDismiss, 300);
      }, 2600);
      return () => clearTimeout(t);
    }
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[60] flex justify-center px-4">
      <div
        className={cx(
          'pointer-events-auto flex items-center gap-3 rounded-2xl border bg-white/95 px-4 py-3 shadow-2xl backdrop-blur-xl transition-all duration-300',
          'border-emerald-500/30 dark:border-emerald-500/30 dark:bg-slate-900/95',
          show ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
        )}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500 dark:text-emerald-400">
          <CheckCircle2 size={18} className="drop-shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
        </span>
        <span className="text-sm font-medium text-slate-900 dark:text-white">{toast.message}</span>
        <button onClick={() => { setShow(false); setTimeout(onDismiss, 200); }} className="ml-1 text-slate-400 hover:text-slate-900 dark:text-slate-500 dark:hover:text-white">
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
