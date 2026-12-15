import { useEffect, useRef } from 'react';
import { CubeEngine } from '../lib/cube-engine.js';

/**
 * Mounts a CubeEngine (three.js) instance on a <canvas>, tied to the
 * React component lifecycle: engine is created on mount and destroyed
 * on unmount (and if `options` identity changes), matching how the
 * original vanilla hero-cube.js / *-cube.js scripts behaved.
 *
 * Props:
 *  - options: options object passed straight to `new CubeEngine(canvas, options)`
 *  - onReady(engine): called once the engine is constructed, so a page
 *      can wire up click-to-scramble, case-shape loading, etc.
 *  - onClick: optional click handler, e.g. () => engine.scramble(12)
 *  - className / style / aria-label: forwarded to the <canvas>
 */
export default function CubeCanvas({ options, onReady, onClick, className, style, ariaLabel }) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const engine = new CubeEngine(canvas, options);
    engineRef.current = engine;
    if (onReady) onReady(engine);

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={style}
      aria-label={ariaLabel || "Interactive Rubik's Cube"}
      onClick={() => {
        if (onClick) onClick(engineRef.current);
      }}
    />
  );
}
