import { useEffect, useRef, useState } from 'react';

/** Re-renders at animation-frame rate while `running` is true, returning Date.now() - startTime. */
export function useLiveElapsed(running, startTime) {
  const [, setTick] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!running) return undefined;
    const loop = () => {
      setTick((t) => t + 1);
      frameRef.current = requestAnimationFrame(loop);
    };
    frameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameRef.current);
  }, [running]);

  return running ? Date.now() - startTime : 0;
}
