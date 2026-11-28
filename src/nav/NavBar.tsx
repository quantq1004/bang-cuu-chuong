import { useState } from 'react';
import { Volume2, VolumeX, Menu, X, Sparkles } from 'lucide-react';
import { useNav, type PageId } from '@/nav/NavContext';
import { NAV_ITEMS } from '@/nav/navItems';
import { useSound } from '@/nav/useSound';

export default function NavBar() {
  const { page, navigate, soundOn, toggleSound } = useNav();
  const play = useSound();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (id: PageId) => {
    play('whoosh');
    navigate(id);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* decorative top strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-sky-400 via-sunshine-400 to-berry-400" />

      <nav className="bg-white/90 backdrop-blur-md shadow-kid-pop-sm border-b-2 border-sky-100">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="flex h-16 items-center justify-between gap-2">
            {/* Logo */}
            <button
              onClick={() => go('home')}
              className="group flex items-center gap-2 rounded-full pl-1 pr-3 py-1 transition hover:bg-sky-50"
              aria-label="Về trang chủ"
            >
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-kid-pop-sm transition group-hover:rotate-6">
                <Sparkles className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="font-display text-base font-extrabold text-sky-700">
                  Vương Quốc
                </span>
                <span className="font-display text-[11px] font-bold text-tangerine-500">
                  Bảng Nhân – Chia
                </span>
              </span>
            </button>

            {/* Desktop nav */}
            <ul className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = page === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => go(item.id)}
                      className={[
                        'group flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition-all',
                        active
                          ? `bg-gradient-to-br ${item.color} text-white shadow-kid-pop-sm scale-105`
                          : 'text-cloud-600 hover:bg-sky-50 hover:text-sky-700',
                      ].join(' ')}
                    >
                      <Icon className="h-4 w-4 transition group-hover:scale-110" strokeWidth={2.5} />
                      <span>{item.shortLabel}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Sound toggle + mobile menu button */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => { toggleSound(); play('pop'); }}
                className="grid h-10 w-10 place-items-center rounded-full bg-sky-100 text-sky-700 shadow-kid-inset transition hover:bg-sky-200 active:scale-95"
                aria-label={soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
                title={soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
              >
                {soundOn ? <Volume2 className="h-5 w-5" strokeWidth={2.5} /> : <VolumeX className="h-5 w-5" strokeWidth={2.5} />}
              </button>

              <button
                onClick={() => { setMenuOpen((o) => !o); play('click'); }}
                className="grid h-10 w-10 place-items-center rounded-full bg-sky-100 text-sky-700 shadow-kid-inset transition hover:bg-sky-200 active:scale-95 lg:hidden"
                aria-label="Mở menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="h-5 w-5" strokeWidth={2.5} /> : <Menu className="h-5 w-5" strokeWidth={2.5} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown */}
        <div
          className={[
            'overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden',
            menuOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0',
          ].join(' ')}
        >
          <ul className="mx-3 mb-3 grid grid-cols-2 gap-2 rounded-kid bg-white p-3 shadow-kid-pop border-2 border-sky-100">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = page === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => go(item.id)}
                    className={[
                      'flex w-full items-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-bold transition',
                      active
                        ? `bg-gradient-to-br ${item.color} text-white shadow-kid-pop-sm`
                        : 'bg-sky-50 text-cloud-600 hover:bg-sky-100',
                    ].join(' ')}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                    <span className="truncate">{item.shortLabel}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
