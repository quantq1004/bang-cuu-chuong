import { ArrowLeft, RotateCcw } from 'lucide-react';
import type { ReactNode } from 'react';

interface GameResult {
  score: number;
  total: number;
  stars: number;
  title: string;
}

interface GameShellProps {
  title: string;
  gradient: string;
  onExit: () => void;
  onRestart?: () => void;
  badge?: ReactNode;
  children: ReactNode;
  result?: GameResult | null;
  resultActions?: ReactNode;
}

export default function GameShell({ title, gradient, onExit, onRestart, badge, children, result, resultActions }: GameShellProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-12">
      {/* header bar */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 font-display text-sm font-bold text-cloud-500 shadow-kid-pop-sm transition hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.5} /> Trò khác
        </button>
        {badge}
        {onRestart && !result && (
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 font-display text-sm font-bold text-cloud-500 shadow-kid-pop-sm transition hover:-translate-y-0.5"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={2.5} /> Chơi lại
          </button>
        )}
      </div>

      {/* title */}
      <div className={`mb-4 rounded-kid bg-gradient-to-br ${gradient} px-5 py-3 text-center font-display text-xl font-extrabold text-white shadow-kid-pop-sm sm:text-2xl`}>
        {title}
      </div>

      {result ? (
        <ResultCard result={result} actions={resultActions} />
      ) : (
        children
      )}
    </div>
  );
}

function ResultCard({ result, actions }: { result: GameResult; actions?: ReactNode }) {
  const pct = result.total > 0 ? Math.round((result.score / result.total) * 100) : 0;
  return (
    <div className="mx-auto max-w-md rounded-kid-lg bg-white p-6 text-center shadow-kid-pop animate-bounce-in">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-sunshine-400 to-sunshine-500 text-white shadow-kid-pop">
        <span className="text-4xl">🏆</span>
      </div>
      <h3 className="mt-4 font-display text-2xl font-extrabold text-cloud-700">{result.title}</h3>
      <div className="mt-2 flex justify-center gap-1 text-3xl">
        {[1, 2, 3].map((s) => (
          <span key={s} className={s <= result.stars ? 'animate-pop-in' : 'opacity-20'} style={{ animationDelay: `${s * 120}ms` }}>
            ⭐
          </span>
        ))}
      </div>
      <p className="mt-3 font-body text-cloud-500">
        Điểm: <strong className="text-sky-600">{result.score}/{result.total}</strong> ({pct}%)
      </p>
      {actions && <div className="mt-5 flex justify-center gap-3">{actions}</div>}
    </div>
  );
}
