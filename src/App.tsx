import { useNav, type PageId } from '@/nav/NavContext';
import NavBar from '@/nav/NavBar';
import HomePage from '@/pages/HomePage';
import TablesPage from '@/pages/TablesPage';
import VisualPage from '@/pages/VisualPage';
import PracticePage from '@/pages/PracticePage';
import GamesPage from '@/pages/GamesPage';
import ChampionChallengePage from '@/pages/ChampionChallengePage';
import AchievementsPage from '@/pages/AchievementsPage';
import { Sparkles, Heart } from 'lucide-react';

export default function App() {
  const { page } = useNav();

  return (
    <div className="flex min-h-screen flex-col bg-cloud-100">
      <NavBar />

      <main className="flex-1">
        {page === 'home' && <HomePage />}
        {page === 'tables' && <TablesPage />}
        {page === 'visual' && <VisualPage />}
        {page === 'practice' && <PracticePage />}
        {page === 'games' && <GamesPage />}
        {page === 'challenges' && <ChampionChallengePage />}
        {page === 'achievements' && <AchievementsPage />}
      </main>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-sky-600 to-sky-700 text-white">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15">
              <Sparkles className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-extrabold">Vương Quốc Bảng Nhân – Chia</p>
              <p className="font-body text-xs text-sky-100">Học vui mỗi ngày – Giỏi ngay phép tính</p>
            </div>
          </div>
          <p className="flex items-center gap-1.5 font-body text-xs text-sky-100">
            Làm với <Heart className="h-3.5 w-3.5 fill-sunshine-300 text-sunshine-300" /> cho các bé Việt Nam
          </p>
        </div>
      </div>
    </footer>
  );
}
