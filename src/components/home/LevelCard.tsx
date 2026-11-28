import { useNav, type GradeLevel } from '@/nav/NavContext';
import { useSound } from '@/nav/useSound';
import Animal, { type AnimalKind } from '@/components/decor/Animal';
import { ArrowRight } from 'lucide-react';

interface LevelCardProps {
  grade: Exclude<GradeLevel, null>;
  title: string;
  subtitle: string;
  animal: AnimalKind;
  gradient: string;
  accent: string;
  ring: string;
}

export default function LevelCard({
  grade,
  title,
  subtitle,
  animal,
  gradient,
  accent,
  ring,
}: LevelCardProps) {
  const { selectGrade, navigate, grade: current } = useNav();
  const play = useSound();
  const active = current === grade;

  const handleSelect = () => {
    play('select');
    selectGrade(grade);
    navigate('tables');
  };

  return (
    <button
      onClick={handleSelect}
      className={[
        'group relative flex w-full flex-col items-center overflow-hidden rounded-kid-lg p-6 text-center shadow-kid-pop transition-all duration-300',
        'hover:-translate-y-1.5 hover:shadow-float active:translate-y-0',
        `bg-gradient-to-br ${gradient}`,
        active ? `ring-4 ${ring}` : '',
      ].join(' ')}
    >
      {/* decorative blobs */}
      <div className={`pointer-events-none absolute -left-8 -top-8 h-28 w-28 rounded-full bg-white/20 blur-xl`} />
      <div className={`pointer-events-none absolute -bottom-10 -right-6 h-32 w-32 rounded-full bg-white/15 blur-xl`} />

      <div className="relative z-10 flex flex-col items-center gap-3">
        <Animal kind={animal} className="drop-shadow-lg transition group-hover:scale-110 group-hover:rotate-3" />
        <div className="flex flex-col gap-1">
          <span className="font-display text-2xl font-extrabold text-white text-shadow-kid sm:text-3xl">
            {title}
          </span>
          <span className={`font-display text-lg font-bold ${accent} text-white/90`}>
            {subtitle}
          </span>
        </div>
        <span className="mt-1 inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2 font-display text-base font-bold text-cloud-700 shadow-kid-pop-sm transition group-hover:gap-3 group-hover:bg-white">
          Bắt đầu nào
          <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" strokeWidth={2.5} />
        </span>
      </div>
    </button>
  );
}
