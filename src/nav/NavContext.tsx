import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type PageId =
  | 'home'
  | 'tables'
  | 'visual'
  | 'practice'
  | 'games'
  | 'challenges'
  | 'achievements';

export type GradeLevel = 'lop-2' | 'lop-3' | null;

interface NavContextValue {
  page: PageId;
  grade: GradeLevel;
  soundOn: boolean;
  navigate: (page: PageId) => void;
  selectGrade: (grade: GradeLevel) => void;
  toggleSound: () => void;
}

const NavContext = createContext<NavContextValue | null>(null);

export function NavProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageId>('home');
  const [grade, setGrade] = useState<GradeLevel>(null);
  const [soundOn, setSoundOn] = useState(true);

  const navigate = useCallback((next: PageId) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectGrade = useCallback((next: GradeLevel) => setGrade(next), []);
  const toggleSound = useCallback(() => setSoundOn((s) => !s), []);

  return (
    <NavContext.Provider value={{ page, grade, soundOn, navigate, selectGrade, toggleSound }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error('useNav must be used within NavProvider');
  return ctx;
}
