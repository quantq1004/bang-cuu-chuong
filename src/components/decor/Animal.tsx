import type { ReactNode } from 'react';

export type AnimalKind = 'rabbit' | 'fox' | 'bear' | 'owl';

interface AnimalProps {
  kind: AnimalKind;
  className?: string;
  float?: boolean;
}

/** Simple geometric cartoon animal faces built with divs. */
export default function Animal({ kind, className = '', float = true }: AnimalProps) {
  return (
    <div className={`relative ${float ? 'animate-float' : ''} ${className}`} aria-hidden>
      {renderAnimal(kind)}
    </div>
  );
}

function renderAnimal(kind: AnimalKind): ReactNode {
  switch (kind) {
    case 'rabbit':
      return (
        <div className="relative h-24 w-24">
          {/* ears */}
          <div className="absolute left-3 top-0 h-16 w-6 rotate-[-8deg] rounded-full bg-white shadow-kid-inset">
            <div className="absolute inset-1 rounded-full bg-berry-200" />
          </div>
          <div className="absolute right-3 top-0 h-16 w-6 rotate-[8deg] rounded-full bg-white shadow-kid-inset">
            <div className="absolute inset-1 rounded-full bg-berry-200" />
          </div>
          {/* head */}
          <div className="absolute bottom-0 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-white shadow-kid-pop-sm">
            <Eyes className="bg-cloud-800" top="42%" />
            <Cheeks className="bg-berry-300/70" />
            <div className="absolute left-1/2 top-[55%] h-2.5 w-3 -translate-x-1/2 rounded-full bg-berry-400" />
          </div>
        </div>
      );
    case 'fox':
      return (
        <div className="relative h-24 w-24">
          {/* ears */}
          <div className="absolute left-1 top-0 h-10 w-10 rotate-[-20deg] rounded-t-full bg-tangerine-500 shadow-kid-inset" />
          <div className="absolute right-1 top-0 h-10 w-10 rotate-[20deg] rounded-t-full bg-tangerine-500 shadow-kid-inset" />
          {/* head */}
          <div className="absolute bottom-0 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-tangerine-400 shadow-kid-pop-sm">
            <Eyes className="bg-cloud-800" top="38%" />
            <Cheeks className="bg-berry-300/70" />
            {/* white snout */}
            <div className="absolute left-1/2 top-[48%] h-9 w-12 -translate-x-1/2 rounded-full bg-white">
              <div className="absolute left-1/2 top-1 h-2.5 w-3 -translate-x-1/2 rounded-full bg-cloud-800" />
            </div>
          </div>
        </div>
      );
    case 'bear':
      return (
        <div className="relative h-24 w-24">
          {/* ears */}
          <div className="absolute left-0 top-2 h-9 w-9 rounded-full bg-tangerine-700 shadow-kid-inset">
            <div className="absolute inset-1.5 rounded-full bg-tangerine-500" />
          </div>
          <div className="absolute right-0 top-2 h-9 w-9 rounded-full bg-tangerine-700 shadow-kid-inset">
            <div className="absolute inset-1.5 rounded-full bg-tangerine-500" />
          </div>
          {/* head */}
          <div className="absolute bottom-0 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-tangerine-600 shadow-kid-pop-sm">
            {/* muzzle */}
            <div className="absolute left-1/2 top-[50%] h-10 w-14 -translate-x-1/2 rounded-full bg-tangerine-300">
              <div className="absolute left-1/2 top-1.5 h-2.5 w-3 -translate-x-1/2 rounded-full bg-cloud-800" />
            </div>
            <Eyes className="bg-white" top="36%" />
            <Cheeks className="bg-berry-300/60" />
          </div>
        </div>
      );
    case 'owl':
      return (
        <div className="relative h-24 w-24">
          {/* ear tufts */}
          <div className="absolute left-3 top-0 h-7 w-5 rotate-[-12deg] rounded-t-full bg-leaf-600" />
          <div className="absolute right-3 top-0 h-7 w-5 rotate-[12deg] rounded-t-full bg-leaf-600" />
          {/* head/body */}
          <div className="absolute bottom-0 left-1/2 h-20 w-20 -translate-x-1/2 rounded-[45%] bg-gradient-to-b from-leaf-400 to-leaf-600 shadow-kid-pop-sm">
            {/* big eyes */}
            <div className="absolute left-1.5 top-[28%] grid h-9 w-9 place-items-center rounded-full bg-white shadow-kid-inset">
              <div className="relative h-4 w-4 rounded-full bg-cloud-800">
                <div className="absolute left-1 top-1 h-1.5 w-1.5 rounded-full bg-white" />
              </div>
            </div>
            <div className="absolute right-1.5 top-[28%] grid h-9 w-9 place-items-center rounded-full bg-white shadow-kid-inset">
              <div className="relative h-4 w-4 rounded-full bg-cloud-800">
                <div className="absolute left-1 top-1 h-1.5 w-1.5 rounded-full bg-white" />
              </div>
            </div>
            {/* beak */}
            <div className="absolute left-1/2 top-[58%] h-3 w-4 -translate-x-1/2 rounded-b-md bg-sunshine-500" />
          </div>
        </div>
      );
  }
}

function Eyes({ className, top }: { className: string; top: string }) {
  return (
    <>
      <div className={`absolute left-[26%] h-3 w-3 rounded-full ${className}`} style={{ top }} />
      <div className={`absolute right-[26%] h-3 w-3 rounded-full ${className}`} style={{ top }} />
    </>
  );
}

function Cheeks({ className }: { className: string }) {
  return (
    <>
      <div className={`absolute left-[14%] top-[60%] h-3 w-4 rounded-full ${className}`} />
      <div className={`absolute right-[14%] top-[60%] h-3 w-4 rounded-full ${className}`} />
    </>
  );
}
