import { useState, useEffect, useRef } from 'react';

interface CountdownProps {
  /** total seconds */
  seconds: number;
  onExpire: () => void;
  paused?: boolean;
  /** key to reset the timer */
  resetKey?: string | number;
}

export default function Countdown({ seconds, onExpire, paused = false, resetKey }: CountdownProps) {
  const remainingRef = useRef(seconds);
  const [, force] = useState(0);
  const expiredRef = useRef(false);

  useEffect(() => {
    remainingRef.current = seconds;
    expiredRef.current = false;
    force((n) => n + 1);
  }, [seconds, resetKey]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      if (expiredRef.current) return;
      remainingRef.current -= 1;
      if (remainingRef.current <= 0) {
        remainingRef.current = 0;
        expiredRef.current = true;
        onExpire();
      }
      force((n) => n + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [paused, onExpire]);

  const r = remainingRef.current;
  const mm = String(Math.floor(r / 60)).padStart(2, '0');
  const ss = String(r % 60).padStart(2, '0');
  const danger = r <= 10;

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-lg font-extrabold tabular-nums shadow-kid-pop-sm transition',
        danger ? 'bg-berry-100 text-berry-600 animate-pulse-soft' : 'bg-white text-cloud-600',
      ].join(' ')}
    >
      ⏱ {mm}:{ss}
    </span>
  );
}
