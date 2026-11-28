interface ProgressBarProps {
  current: number;
  total: number;
  gradient?: string;
}

export default function ProgressBar({ current, total, gradient = 'from-sky-400 to-sky-500' }: ProgressBarProps) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-cloud-200 shadow-kid-inset">
        <div
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${gradient} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="font-display text-sm font-bold text-cloud-600 tabular-nums">
        {current}/{total}
      </span>
    </div>
  );
}
