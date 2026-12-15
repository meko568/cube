import { useEffect } from 'react';
import { playMetronomeSound } from './timer-core.js';

/** Starts/stops the metronome's interval as settings or solving-state change. */
export function useMetronomeTicker(metronome, isSolving) {
  const { enabled, onlyDuringSolve, bpm, sound, volume } = metronome;
  useEffect(() => {
    if (!enabled) return undefined;
    if (onlyDuringSolve && !isSolving) return undefined;
    const interval = 60000 / bpm;
    playMetronomeSound(sound, volume);
    const id = setInterval(() => playMetronomeSound(sound, volume), interval);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, onlyDuringSolve, bpm, sound, volume, isSolving]);
}
