import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  type Progress,
  loadProgress,
  resetProgress as resetStorage,
  recordTableResult as doTable,
  recordLevelResult as doLevel,
  recordGameResult as doGame,
  recordChampion as doChampion,
  addCertificate as doCert,
  addStars as doStars,
  type TableMode,
} from '@/utils/progress';

interface ProgressContextValue {
  progress: Progress;
  recordTable: (mode: TableMode, n: number, score: number) => void;
  recordLevel: (levelId: number, score: number, stars: number) => void;
  recordGame: (gameId: string, score: number) => void;
  recordChampion: (score: number, pct: number, rank: string) => void;
  addCertificate: (certId: string) => void;
  addStars: (stars: number) => void;
  reset: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());

  // sync across tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'vqbn-progress-v1') setProgress(loadProgress());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const recordTable = useCallback((mode: TableMode, n: number, score: number) => {
    setProgress((prev) => doTable(prev, mode, n, score));
  }, []);
  const recordLevel = useCallback((levelId: number, score: number, stars: number) => {
    setProgress((prev) => doLevel(prev, levelId, score, stars));
  }, []);
  const recordGame = useCallback((gameId: string, score: number) => {
    setProgress((prev) => doGame(prev, gameId, score));
  }, []);
  const recordChampion = useCallback((score: number, pct: number, rank: string) => {
    setProgress((prev) => doChampion(prev, score, pct, rank));
  }, []);
  const addCertificate = useCallback((certId: string) => {
    setProgress((prev) => doCert(prev, certId));
  }, []);
  const addStars = useCallback((stars: number) => {
    setProgress((prev) => doStars(prev, stars));
  }, []);
  const reset = useCallback(() => {
    setProgress(resetStorage());
  }, []);

  return (
    <ProgressContext.Provider value={{ progress, recordTable, recordLevel, recordGame, recordChampion, addCertificate, addStars, reset }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
