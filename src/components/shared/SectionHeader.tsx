import type { ReactNode } from 'react';

interface SectionHeaderProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  gradient: string;
}

export default function SectionHeader({ icon, title, subtitle, gradient }: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-3 py-6 text-center">
      <div className={`grid h-16 w-16 place-items-center rounded-kid bg-gradient-to-br ${gradient} text-white shadow-kid-pop animate-pop-in`}>
        {icon}
      </div>
      <h1 className="animate-pop-in-delay font-display text-3xl font-extrabold text-cloud-700 sm:text-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="animate-pop-in-delay max-w-xl font-body text-base text-cloud-500 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
