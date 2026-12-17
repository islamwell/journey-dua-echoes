import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  PALM_STORAGE_KEY,
  freshProgress,
  localDay,
  parseProgress,
  recordActivity,
  rotateForDay,
  type PalmProgress,
} from "./core";
import type { PalmSceneId } from "./scenes";

interface PalmProgressContextValue {
  progress: PalmProgress;
  ready: boolean;
  /** Records genuine reading or playing activity; the pure rules ignore duplicates. */
  noteActivity: () => void;
  /** Picks any unlocked background scene immediately for today. */
  selectScene: (id: PalmSceneId) => void;
}

interface PalmActionsContextValue {
  ready: boolean;
  /** Records genuine reading or playing activity; the pure rules ignore duplicates. */
  noteActivity: () => void;
}

interface PalmRewardContextValue {
  reward: PalmSceneId | null;
  dismissReward: () => void;
}

const PalmProgressContext = createContext<PalmProgressContextValue | null>(null);
const PalmActionsContext = createContext<PalmActionsContextValue | null>(null);
const PalmRewardContext = createContext<PalmRewardContextValue | null>(null);

export function usePalmProgress(): PalmProgressContextValue {
  const context = useContext(PalmProgressContext);
  if (!context) throw new Error("usePalmProgress must be used inside PalmProgressProvider");
  return context;
}

export function usePalmActions(): PalmActionsContextValue {
  const context = useContext(PalmActionsContext);
  if (!context) throw new Error("usePalmActions must be used inside PalmProgressProvider");
  return context;
}

export function usePalmReward(): PalmRewardContextValue {
  const context = useContext(PalmRewardContext);
  if (!context) throw new Error("usePalmReward must be used inside PalmProgressProvider");
  return context;
}

function readSaved(): PalmProgress {
  try {
    const raw = localStorage.getItem(PALM_STORAGE_KEY);
    return rotateForDay(parseProgress(raw ? JSON.parse(raw) : null), localDay(new Date()));
  } catch {
    return rotateForDay(freshProgress(), localDay(new Date()));
  }
}

export function PalmProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<PalmProgress>(freshProgress);
  const [ready, setReady] = useState(false);
  const [reward, setReward] = useState<PalmSceneId | null>(null);
  const progressRef = useRef(progress);

  const commit = useCallback((next: PalmProgress) => {
    if (next === progressRef.current) return;
    progressRef.current = next;
    setProgress(next);
  }, []);

  useEffect(() => {
    commit(readSaved());
    setReady(true);
  }, [commit]);

  useEffect(() => {
    if (!ready) return;
    if (document.documentElement.dataset["palmScene"] !== progress.currentScene) {
      document.documentElement.dataset["palmScene"] = progress.currentScene;
    }
    try {
      localStorage.setItem(PALM_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // If storage is unavailable, progress still works for this visit.
    }
  }, [progress, ready]);

  // Rotate shortly after local midnight even if the app remains open.
  useEffect(() => {
    if (!ready) return;
    const timer = window.setInterval(() => {
      const next = rotateForDay(progressRef.current, localDay(new Date()));
      if (next !== progressRef.current) commit(next);
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [commit, ready]);

  const noteActivity = useCallback(() => {
    if (!ready) return;
    const result = recordActivity(progressRef.current, localDay(new Date()));
    commit(result.progress);
    const unlocked = result.newlyUnlocked[result.newlyUnlocked.length - 1];
    if (unlocked) setReward(unlocked.id);
  }, [commit, ready]);

  const dismissReward = useCallback(() => setReward(null), []);
  const selectScene = useCallback(
    (id: PalmSceneId) => {
      const current = progressRef.current;
      if (current.currentScene === id) return;
      commit({ ...current, currentScene: id, rotationDay: localDay(new Date()) });
    },
    [commit],
  );

  const progressValue = useMemo(
    () => ({ progress, ready, noteActivity, selectScene }),
    [progress, ready, noteActivity, selectScene],
  );
  const actionsValue = useMemo(() => ({ ready, noteActivity }), [ready, noteActivity]);
  const rewardValue = useMemo(() => ({ reward, dismissReward }), [reward, dismissReward]);

  return (
    <PalmActionsContext.Provider value={actionsValue}>
      <PalmProgressContext.Provider value={progressValue}>
        <PalmRewardContext.Provider value={rewardValue}>{children}</PalmRewardContext.Provider>
      </PalmProgressContext.Provider>
    </PalmActionsContext.Provider>
  );
}
