import { useRef, useState, useCallback } from 'react';
import { READY_HOLD_MS } from './timer-core.js';

/**
 * Press-and-hold-to-ready mechanic shared by the Classic and
 * Algorithm Training timers: hold the control for READY_HOLD_MS to
 * arm it (turns green), release while armed to fire onStart().
 */
export function useHoldTimer(onStart) {
  const [isReady, setIsReady] = useState(false);
  const holdingRef = useRef(false);
  const timeoutRef = useRef(null);

  const begin = useCallback(() => {
    if (holdingRef.current) return;
    holdingRef.current = true;
    setIsReady(false);
    timeoutRef.current = setTimeout(() => setIsReady(true), READY_HOLD_MS);
  }, []);

  const end = useCallback(() => {
    if (!holdingRef.current) return;
    clearTimeout(timeoutRef.current);
    holdingRef.current = false;
    setIsReady((ready) => {
      if (ready) onStart();
      return false;
    });
  }, [onStart]);

  const cancel = useCallback(() => {
    clearTimeout(timeoutRef.current);
    holdingRef.current = false;
    setIsReady(false);
  }, []);

  return { isReady, begin, end, cancel };
}
