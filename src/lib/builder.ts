import type { Milestone, Status } from '@/types';
import { uid } from './utils';

export interface MilestoneSeed {
  title: string;
  description: string;
  estimatedHours: number;
  subSkills: string[];
  resources: { title: string; url: string }[];
  status?: Status;
}

let seq = 0;
export function mk(seed: MilestoneSeed): Milestone {
  const status = seed.status ?? 'locked';
  seq += 1;
  return {
    id: `m${seq}_${Math.random().toString(36).slice(2, 6)}`,
    title: seed.title,
    description: seed.description,
    estimatedHours: seed.estimatedHours,
    status,
    completedAt: status === 'completed' ? Date.now() : null,
    subSkills: seed.subSkills.map((label) => ({ id: uid('sub'), label, done: status === 'completed' })),
    resources: seed.resources,
  };
}

export function mks(seeds: MilestoneSeed[]): Milestone[] {
  return seeds.map(mk);
}
