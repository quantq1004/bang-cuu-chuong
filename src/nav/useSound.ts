import { useCallback } from 'react';
import { useNav } from '@/nav/NavContext';

type SoundName = 'click' | 'pop' | 'whoosh' | 'success' | 'select';

let audioCtx: AudioContext | null = null;
function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', delay = 0, volume = 0.18) {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const start = ctx.currentTime + delay;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

const sounds: Record<SoundName, () => void> = {
  click: () => playTone(520, 0.12, 'triangle', 0, 0.14),
  pop: () => { playTone(440, 0.08, 'sine', 0, 0.16); playTone(660, 0.1, 'sine', 0.05, 0.14); },
  whoosh: () => playTone(300, 0.22, 'sine', 0, 0.08),
  success: () => { playTone(523, 0.12, 'triangle', 0); playTone(659, 0.12, 'triangle', 0.1); playTone(784, 0.18, 'triangle', 0.2); },
  select: () => { playTone(392, 0.1, 'triangle', 0); playTone(587, 0.14, 'triangle', 0.08); },
};

export function useSound() {
  const { soundOn } = useNav();
  return useCallback(
    (name: SoundName) => {
      if (!soundOn) return;
      try {
        sounds[name]?.();
      } catch {
        /* audio not available */
      }
    },
    [soundOn],
  );
}
