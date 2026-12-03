import type { AccentKey } from '@/types';

export interface AccentTheme {
  key: AccentKey;
  label: string;
  text: string;
  bg: string;
  bgSoft: string;
  border: string;
  ring: string;
  glow: string;
  gradient: string;
  solid: string;
  dot: string;
}

export const ACCENTS: Record<AccentKey, AccentTheme> = {
  indigo: {
    key: 'indigo',
    label: 'Indigo',
    text: 'text-indigo-400',
    bg: 'bg-indigo-500',
    bgSoft: 'bg-indigo-500/10',
    border: 'border-indigo-500/40',
    ring: 'ring-indigo-500/40',
    glow: 'shadow-indigo-500/40',
    gradient: 'from-indigo-500 to-blue-500',
    solid: 'bg-indigo-500',
    dot: 'bg-indigo-400',
  },
  cyan: {
    key: 'cyan',
    label: 'Cyan',
    text: 'text-cyan-400',
    bg: 'bg-cyan-500',
    bgSoft: 'bg-cyan-500/10',
    border: 'border-cyan-500/40',
    ring: 'ring-cyan-500/40',
    glow: 'shadow-cyan-500/40',
    gradient: 'from-cyan-500 to-teal-500',
    solid: 'bg-cyan-500',
    dot: 'bg-cyan-400',
  },
  emerald: {
    key: 'emerald',
    label: 'Emerald',
    text: 'text-emerald-400',
    bg: 'bg-emerald-500',
    bgSoft: 'bg-emerald-500/10',
    border: 'border-emerald-500/40',
    ring: 'ring-emerald-500/40',
    glow: 'shadow-emerald-500/40',
    gradient: 'from-emerald-500 to-teal-500',
    solid: 'bg-emerald-500',
    dot: 'bg-emerald-400',
  },
  amber: {
    key: 'amber',
    label: 'Amber',
    text: 'text-amber-400',
    bg: 'bg-amber-500',
    bgSoft: 'bg-amber-500/10',
    border: 'border-amber-500/40',
    ring: 'ring-amber-500/40',
    glow: 'shadow-amber-500/40',
    gradient: 'from-amber-500 to-orange-500',
    solid: 'bg-amber-500',
    dot: 'bg-amber-400',
  },
  rose: {
    key: 'rose',
    label: 'Rose',
    text: 'text-rose-400',
    bg: 'bg-rose-500',
    bgSoft: 'bg-rose-500/10',
    border: 'border-rose-500/40',
    ring: 'ring-rose-500/40',
    glow: 'shadow-rose-500/40',
    gradient: 'from-rose-500 to-pink-500',
    solid: 'bg-rose-500',
    dot: 'bg-rose-400',
  },
  violet: {
    key: 'violet',
    label: 'Violet',
    text: 'text-violet-400',
    bg: 'bg-violet-500',
    bgSoft: 'bg-violet-500/10',
    border: 'border-violet-500/40',
    ring: 'ring-violet-500/40',
    glow: 'shadow-violet-500/40',
    gradient: 'from-violet-500 to-purple-500',
    solid: 'bg-violet-500',
    dot: 'bg-violet-400',
  },
};

export const accent = (k: AccentKey) => ACCENTS[k] ?? ACCENTS.indigo;
