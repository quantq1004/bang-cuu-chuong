import { useNav } from '@/nav/NavContext';
import { useSound } from '@/nav/useSound';
import { NAV_ITEMS } from '@/nav/navItems';
import { ArrowRight } from 'lucide-react';

export default function FeatureGrid() {
  const { navigate } = useNav();
  const play = useSound();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mb-8 text-center">
        <h2 className="font-display text-3xl font-extrabold text-sky-700 sm:text-4xl">
          Khám phá Vương Quốc
        </h2>
        <p className="mt-2 font-body text-lg text-cloud-500">
          Chọn một vùng đất để bắt đầu hành trình nhé!
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {NAV_ITEMS.filter((item) => item.id !== 'home').map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => { play('whoosh'); navigate(item.id); }}
              style={{ animationDelay: `${idx * 70}ms` }}
              className="group animate-pop-in relative flex flex-col items-center gap-3 overflow-hidden rounded-kid border-2 border-white bg-white p-5 shadow-kid-pop-sm transition-all hover:-translate-y-1 hover:shadow-kid-pop"
            >
              <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-kid-pop-sm transition group-hover:scale-110 group-hover:rotate-6`}>
                <Icon className="h-7 w-7" strokeWidth={2.5} />
              </div>
              <span className="font-display text-base font-bold text-cloud-700 sm:text-lg">
                {item.label}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-sky-500 opacity-0 transition group-hover:opacity-100">
                Vào thôi <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r ${item.color} opacity-70`} />
            </button>
          );
        })}
      </div>
    </section>
  );
}
