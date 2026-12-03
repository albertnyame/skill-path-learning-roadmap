
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { AccentKey, Milestone, SkillPath, Status, TabKey } from '@/types';
import { defaultPaths } from '@/lib/defaults';
import { EXPLORE_TEMPLATES } from '@/lib/templates';
import { useLocalStorage } from '@/lib/storage';
import { useTheme } from '@/lib/useTheme';
import { uid } from '@/lib/utils';

import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import PathCard from '@/components/PathCard';
import PathTimeline from '@/components/PathTimeline';
import MilestoneDrawer from '@/components/MilestoneDrawer';
import Explore from '@/components/Explore';
import Stats from '@/components/Stats';
import CreatePath from '@/components/CreatePath';
import AddMilestone from '@/components/AddMilestone';
import ToastView, { type Toast } from '@/components/Toast';

import { Plus, GraduationCap } from 'lucide-react';

const INIT_KEY = 'skillpath.initialized.v2';
const PATHS_KEY = 'skillpath.paths.v2';

export default function App() {
  const [paths, setPaths] = useLocalStorage<SkillPath[]>(PATHS_KEY, []);
  const [init, setInit] = useLocalStorage<boolean>(INIT_KEY, false);
  const { theme, toggle: toggleTheme } = useTheme();

  useEffect(() => {
    if (!init) {
      setPaths(defaultPaths());
      setInit(true);
    }
  }, [init, setPaths, setInit]);

  const [tab, setTab] = useState<TabKey>('paths');
  const [openPathId, setOpenPathId] = useState<string | null>(null);
  const [drawerMilestone, setDrawerMilestone] = useState<Milestone | null>(null);
  const [drawerPathId, setDrawerPathId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [addingMilestone, setAddingMilestone] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);

  const openPath = useMemo(() => paths.find((p) => p.id === openPathId) ?? null, [paths, openPathId]);
  const drawerPath = useMemo(() => paths.find((p) => p.id === drawerPathId) ?? null, [paths, drawerPathId]);

  const showToast = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
  }, []);

  const patchPath = useCallback(
    (id: string, fn: (p: SkillPath) => SkillPath) => {
      setPaths((prev) => prev.map((p) => (p.id === id ? fn(p) : p)));
    },
    [setPaths]
  );

  const handleStatusChange = useCallback(
    (status: Status) => {
      if (!drawerMilestone || !drawerPathId) return;
      const id = drawerMilestone.id;
      patchPath(drawerPathId, (p) => ({
        ...p,
        milestones: p.milestones.map((m) =>
          m.id === id
            ? {
                ...m,
                status,
                completedAt: status === 'completed' ? (m.completedAt ?? Date.now()) : null,
                subSkills: status === 'completed' ? m.subSkills.map((s) => ({ ...s, done: true })) : m.subSkills,
              }
            : m
        ),
      }));
      if (status === 'completed') showToast(`Milestone complete — ${drawerMilestone.title}!`);
      else if (status === 'in_progress') showToast(`Marked "${drawerMilestone.title}" as in progress`);
      setDrawerMilestone((prev) =>
        prev
          ? {
              ...prev,
              status,
              completedAt: status === 'completed' ? (prev.completedAt ?? Date.now()) : null,
              subSkills: status === 'completed' ? prev.subSkills.map((s) => ({ ...s, done: true })) : prev.subSkills,
            }
          : null
      );
    },
    [drawerMilestone, drawerPathId, patchPath, showToast]
  );

  const handleToggleSub = useCallback(
    (subId: string) => {
      if (!drawerMilestone || !drawerPathId) return;
      const mId = drawerMilestone.id;
      patchPath(drawerPathId, (p) => ({
        ...p,
        milestones: p.milestones.map((m) =>
          m.id === mId
            ? {
                ...m,
                subSkills: m.subSkills.map((s) => (s.id === subId ? { ...s, done: !s.done } : s)),
                status: !m.subSkills.find((s) => s.id === subId)?.done && m.subSkills.every((s) => s.id === subId || s.done)
                  ? 'completed'
                  : m.subSkills.some((s) => s.done)
                  ? 'in_progress'
                  : m.status,
              }
            : m
        ),
      }));
      setDrawerMilestone((prev) =>
        prev
          ? {
              ...prev,
              subSkills: prev.subSkills.map((s) => (s.id === subId ? { ...s, done: !s.done } : s)),
            }
          : null
      );
    },
    [drawerMilestone, drawerPathId, patchPath]
  );

  const handleAddTemplate = useCallback(
    (idx: number) => {
      const tpl = EXPLORE_TEMPLATES[idx];
      const cloned: SkillPath = {
        ...tpl,
        id: uid('path'),
        createdAt: Date.now(),
        milestones: tpl.milestones.map((m) => ({
          ...m,
          id: uid('m'),
          subSkills: m.subSkills.map((s) => ({ ...s, id: uid('sub') })),
        })),
      };
      setPaths((prev) => [...prev, cloned]);
      showToast(`Added "${tpl.title}" to your paths`);
    },
    [setPaths, showToast]
  );

  const handleCreatePath = useCallback(
    (path: SkillPath) => {
      setPaths((prev) => [...prev, path]);
      setCreating(false);
      setOpenPathId(path.id);
      setTab('paths');
      showToast(`Created "${path.title}"`);
    },
    [setPaths, showToast]
  );

  const handleAddMilestone = useCallback(
    (m: Milestone) => {
      if (!openPathId) return;
      patchPath(openPathId, (p) => ({ ...p, milestones: [...p.milestones, m] }));
      setAddingMilestone(false);
      showToast(`Added milestone "${m.title}"`);
    },
    [openPathId, patchPath, showToast]
  );

  const handleDeletePath = useCallback(() => {
    if (!openPathId) return;
    const title = openPath?.title ?? 'Path';
    setPaths((prev) => prev.filter((p) => p.id !== openPathId));
    setOpenPathId(null);
    showToast(`Deleted "${title}"`);
  }, [openPathId, openPath?.title, setPaths, showToast]);

  const addedTitles = useMemo(() => new Set(paths.map((p) => p.title)), [paths]);

  const headerInfo = useMemo<{ title: string; subtitle?: string }>(() => {
    if (openPath) return { title: openPath.title, subtitle: `${openPath.milestones.length} milestones` };
    if (tab === 'paths') return { title: 'My Skill Paths', subtitle: `${paths.length} active ${paths.length === 1 ? 'path' : 'paths'}` };
    if (tab === 'explore') return { title: 'Explore Roadmaps', subtitle: 'Curated learning paths' };
    return { title: 'Stats', subtitle: 'Your learning analytics' };
  }, [openPath, tab, paths.length]);

  const drawerAccent: AccentKey = drawerPath?.accent ?? 'indigo';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-600/5 blur-3xl dark:bg-indigo-600/10" />
        <div className="absolute top-1/3 -right-32 h-72 w-72 rounded-full bg-cyan-500/5 blur-3xl dark:bg-cyan-500/10" />
      </div>

      <div className="relative">
        <Header title={headerInfo.title} subtitle={headerInfo.subtitle} theme={theme} onToggleTheme={toggleTheme} />

        <main className="pt-2">
          {tab === 'paths' && !openPath && (
            <div className="mx-auto max-w-md px-5 pb-28 pt-4">
              {paths.length === 0 ? (
                <div className="mt-16 flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500 dark:text-indigo-400">
                    <GraduationCap size={30} />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">No paths yet</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Create your first skill path or explore curated roadmaps.</p>
                  <button onClick={() => setCreating(true)} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white">
                    <Plus size={16} /> Create a path
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {paths.map((p) => (
                    <PathCard key={p.id} path={p} onOpen={setOpenPathId} />
                  ))}
                  <button
                    onClick={() => setCreating(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 py-4 text-sm font-medium text-slate-500 transition-colors hover:border-indigo-500/40 hover:text-indigo-500 dark:border-white/15 dark:text-slate-400 dark:hover:text-indigo-300"
                  >
                    <Plus size={16} /> Create new path
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === 'paths' && openPath && (
            <PathTimeline
              path={openPath}
              onBack={() => setOpenPathId(null)}
              onSelect={(m) => {
                setDrawerPathId(openPath.id);
                setDrawerMilestone(m);
              }}
              onAddMilestone={() => setAddingMilestone(true)}
              onDelete={handleDeletePath}
            />
          )}

          {tab === 'explore' && <Explore addedTitles={addedTitles} onAdd={handleAddTemplate} />}
          {tab === 'stats' && <Stats paths={paths} />}
        </main>
      </div>

      <BottomNav
        active={tab}
        onChange={(t) => {
          setTab(t);
          setOpenPathId(null);
        }}
      />

      {/* FAB for creating path — only on paths list */}
      {tab === 'paths' && !openPath && (
        <button
          onClick={() => setCreating(true)}
          className="fixed bottom-24 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/40 transition-transform hover:scale-105 active:scale-95"
          aria-label="Create path"
        >
          <Plus size={24} />
        </button>
      )}

      <MilestoneDrawer
        milestone={drawerMilestone}
        accentKey={drawerAccent}
        onClose={() => setDrawerMilestone(null)}
        onStatusChange={handleStatusChange}
        onToggleSub={handleToggleSub}
      />

      {creating && <CreatePath onClose={() => setCreating(false)} onCreate={handleCreatePath} />}
      {addingMilestone && openPath && (
        <AddMilestone accentKey={openPath.accent} onClose={() => setAddingMilestone(false)} onAdd={handleAddMilestone} />
      )}

      <ToastView toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
