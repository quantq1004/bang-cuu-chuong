/**
 * LocalStorage-backed progress tracking for VƯƠNG QUỐC BẢNG NHÂN – CHIA.
 * No login required — all data lives in the browser.
 */

export type TableMode = 'nhan' | 'chia';

export interface TableRecord {
  bestScore: number; // best recap score out of 5
  attempts: number;
  lastPlayed: number; // timestamp
}

export interface LevelRecord {
  bestScore: number;
  attempts: number;
  bestStars: number;
}

export interface GameRecord {
  bestScore: number;
  plays: number;
  lastPlayed: number;
}

export interface Progress {
  tables: Record<string, TableRecord>; // key: `${mode}-${n}`
  levels: Record<number, LevelRecord>; // key: levelId 1-4
  games: Record<string, GameRecord>; // key: game id
  championBest: { score: number; pct: number; rank: string } | null;
  totalStars: number;
  certificates: string[]; // earned certificate ids
  updatedAt: number;
}

const STORAGE_KEY = 'vqbn-progress-v1';

const EMPTY: Progress = {
  tables: {},
  levels: {},
  games: {},
  championBest: null,
  totalStars: 0,
  certificates: [],
  updatedAt: 0,
};

export function loadProgress(): Progress {
  if (typeof window === 'undefined') return { ...EMPTY };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return { ...EMPTY, ...parsed, tables: parsed.tables ?? {}, levels: parsed.levels ?? {}, games: parsed.games ?? {}, certificates: parsed.certificates ?? [] };
  } catch {
    return { ...EMPTY };
  }
}

export function saveProgress(p: Progress) {
  if (typeof window === 'undefined') return;
  try {
    p.updatedAt = Date.now();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    /* storage full or unavailable */
  }
}

export function resetProgress(): Progress {
  const fresh = { ...EMPTY };
  saveProgress(fresh);
  return fresh;
}

// --- helpers to update specific sections ---

export function tableKey(mode: TableMode, n: number): string {
  return `${mode}-${n}`;
}

export function recordTableResult(prev: Progress, mode: TableMode, n: number, score: number): Progress {
  const key = tableKey(mode, n);
  const existing = prev.tables[key];
  const next: Progress = {
    ...prev,
    tables: {
      ...prev.tables,
      [key]: {
        bestScore: Math.max(existing?.bestScore ?? 0, score),
        attempts: (existing?.attempts ?? 0) + 1,
        lastPlayed: Date.now(),
      },
    },
  };
  saveProgress(next);
  return next;
}

export function recordLevelResult(prev: Progress, levelId: number, score: number, stars: number): Progress {
  const existing = prev.levels[levelId];
  const next: Progress = {
    ...prev,
    levels: {
      ...prev.levels,
      [levelId]: {
        bestScore: Math.max(existing?.bestScore ?? 0, score),
        attempts: (existing?.attempts ?? 0) + 1,
        bestStars: Math.max(existing?.bestStars ?? 0, stars),
      },
    },
    totalStars: prev.totalStars + stars,
  };
  saveProgress(next);
  return next;
}

export function recordGameResult(prev: Progress, gameId: string, score: number): Progress {
  const existing = prev.games[gameId];
  const next: Progress = {
    ...prev,
    games: {
      ...prev.games,
      [gameId]: {
        bestScore: Math.max(existing?.bestScore ?? 0, score),
        plays: (existing?.plays ?? 0) + 1,
        lastPlayed: Date.now(),
      },
    },
  };
  saveProgress(next);
  return next;
}

export function addStars(prev: Progress, stars: number): Progress {
  const next: Progress = { ...prev, totalStars: prev.totalStars + stars };
  saveProgress(next);
  return next;
}

export function recordChampion(prev: Progress, score: number, pct: number, rank: string): Progress {
  const best = prev.championBest;
  const next: Progress = {
    ...prev,
    championBest: best && best.pct >= pct ? best : { score, pct, rank },
  };
  saveProgress(next);
  return next;
}

export function addCertificate(prev: Progress, certId: string): Progress {
  if (prev.certificates.includes(certId)) return prev;
  const next: Progress = { ...prev, certificates: [...prev.certificates, certId] };
  saveProgress(next);
  return next;
}

// --- rank helpers ---

export interface RankDef {
  min: number; // minimum percentage
  title: string;
  emoji: string;
  gradient: string;
}

export const CHAMPION_RANKS: RankDef[] = [
  { min: 90, title: 'Nhà Vô Địch', emoji: '👑', gradient: 'from-sunshine-400 to-tangerine-500' },
  { min: 75, title: 'Chiến Binh', emoji: '⚔️', gradient: 'from-berry-400 to-berry-600' },
  { min: 60, title: 'Hiệp Sĩ', emoji: '🛡️', gradient: 'from-sky-400 to-sky-600' },
  { min: 40, title: 'Thám Hiểm', emoji: '🧭', gradient: 'from-leaf-400 to-leaf-600' },
  { min: 0, title: 'Tân Binh', emoji: '🌱', gradient: 'from-cloud-400 to-cloud-500' },
];

export function getRank(pct: number): RankDef {
  return CHAMPION_RANKS.find((r) => pct >= r.min) ?? CHAMPION_RANKS[CHAMPION_RANKS.length - 1];
}

// --- star badge milestones ---

export interface StarBadge {
  threshold: number;
  title: string;
  emoji: string;
  gradient: string;
}

export const STAR_BADGES: StarBadge[] = [
  { threshold: 5, title: 'Ngôi Sao Khởi Đầu', emoji: '⭐', gradient: 'from-sky-400 to-sky-500' },
  { threshold: 10, title: 'Ngôi Sao Vươn Lên', emoji: '🌟', gradient: 'from-leaf-400 to-leaf-500' },
  { threshold: 20, title: 'Ngôi Sao Bừng Sáng', emoji: '✨', gradient: 'from-sunshine-400 to-sunshine-500' },
  { threshold: 30, title: 'Ngôi Sao Rực Rỡ', emoji: '💫', gradient: 'from-tangerine-400 to-tangerine-500' },
];
