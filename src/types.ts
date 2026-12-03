export type Status = 'completed' | 'in_progress' | 'locked';

export interface Resource {
  title: string;
  url: string;
}

export interface SubSkill {
  id: string;
  label: string;
  done: boolean;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  status: Status;
  subSkills: SubSkill[];
  resources: Resource[];
  completedAt?: number | null;
}

export interface SkillPath {
  id: string;
  title: string;
  category: string;
  description: string;
  accent: AccentKey;
  milestones: Milestone[];
  createdAt: number;
  isCustom?: boolean;
}

export type AccentKey = 'indigo' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'violet';

export type TabKey = 'paths' | 'explore' | 'stats';
