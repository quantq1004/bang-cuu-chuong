import { Cloud, Star } from 'lucide-react';

export default function SkyBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* sun glow */}
      <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-sunshine-300/50 blur-3xl" />
      <div className="absolute -left-24 top-20 h-64 w-64 rounded-full bg-sky-300/40 blur-3xl" />

      {/* drifting clouds */}
      <div className="absolute left-0 top-0 w-[200%] h-full animate-drift">
        <Cloud className="absolute left-[8%] top-[14%] h-14 w-14 fill-white/85 text-white/0" />
        <Cloud className="absolute left-[28%] top-[8%] h-20 w-20 fill-white/80 text-white/0" />
        <Cloud className="absolute left-[52%] top-[18%] h-16 w-16 fill-white/75 text-white/0" />
        <Cloud className="absolute left-[72%] top-[10%] h-24 w-24 fill-white/85 text-white/0" />
        <Cloud className="absolute left-[58%] top-[58%] h-16 w-16 fill-white/70 text-white/0" />
        <Cloud className="absolute left-[88%] top-[40%] h-20 w-20 fill-white/80 text-white/0" />
      </div>

      {/* sparkles */}
      <Star className="absolute left-[20%] top-[35%] h-5 w-5 animate-sparkle fill-sunshine-300 text-sunshine-300" />
      <Star className="absolute left-[78%] top-[28%] h-4 w-4 animate-sparkle fill-berry-300 text-berry-300 [animation-delay:0.3s]" />
      <Star className="absolute left-[45%] top-[68%] h-4 w-4 animate-sparkle fill-leaf-300 text-leaf-300 [animation-delay:0.6s]" />
      <Star className="absolute left-[88%] top-[72%] h-5 w-5 animate-sparkle fill-sunshine-300 text-sunshine-300 [animation-delay:0.9s]" />
    </div>
  );
}
