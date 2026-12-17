import { useCallback, useEffect, useRef, useState } from 'react';
import CubeCanvas from './CubeCanvas.jsx';

/** Interactive setup-state cube for an algorithm: drag to inspect and play it move-by-move. */
export default function CubeAlgorithmPreview({ algorithm, title = 'Interactive algorithm cube' }) {
  const engineRef = useRef(null);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const moves = algorithm.trim().split(/\\s+/).filter(Boolean);

  const loadSetup = useCallback((engine, value) => {
    if (!engine || !value) return;
    engine.stop();
    engine.setupCase(value);
    setPlaying(false);
    setStep(0);
  }, []);

  const handleReady = useCallback((engine) => {
    engineRef.current = engine;
    loadSetup(engine, algorithm);
  }, [algorithm, loadSetup]);

  useEffect(() => {
    loadSetup(engineRef.current, algorithm);
  }, [algorithm, loadSetup]);

  useEffect(() => {
    engineRef.current?.setSpeed(speed);
  }, [speed]);

  const playTo = useCallback((target, shouldPlay = false) => {
    const engine = engineRef.current;
    if (!engine || !algorithm) return;
    engine.stop();
    engine.setupCase(algorithm);
    engine.setSpeed(speed);
    setStep(0);
    setPlaying(shouldPlay);

    let index = 0;
    const advance = () => {
      if (index >= target) {
        setStep(index);
        setPlaying(false);
        return;
      }
      const move = moves[index++];
      engine.rotateFace(move, () => {
        setStep(index);
        advance();
      });
    };
    advance();
  }, [algorithm, moves, speed]);

  function play() {
    if (!playing) playTo(moves.length, true);
  }

  function reset() {
    loadSetup(engineRef.current, algorithm);
  }

  function stepForward() {
    if (!playing && step < moves.length) playTo(step + 1, false);
  }

  function stepBackward() {
    if (!playing && step > 0) playTo(step - 1, false);
  }

  return (
    <section className="timer-page__cube-preview" aria-label={title}>
      <div className="timer-page__cube-preview-canvas">
        <CubeCanvas
          className="timer-page__cube-preview-canvas-element"
          ariaLabel={title}
          options={{ cubieSize: 0.95, gap: 0.05, rotationDuration: 0.35, ambient: false }}
          onReady={handleReady}
        />
      </div>
      <div className="timer-page__cube-preview-content">
        <p className="timer-page__cube-preview-step" aria-live="polite">
          Move {step} of {moves.length}{step > 0 ? ` · ${moves[step - 1]}` : ' · Setup position'}
        </p>
        <div className="timer-page__cube-preview-notation" aria-label="Algorithm moves">
          {moves.map((move, index) => (
            <span key={`${index}-${move}`} className={index < step ? 'is-complete' : index === step ? 'is-current' : ''}>{move}</span>
          ))}
        </div>
        <div className="timer-page__cube-preview-controls">
          <button type="button" className="timer-page__btn" onClick={stepBackward} disabled={playing || step === 0}>← Step back</button>
          <button type="button" className="timer-page__btn" onClick={stepForward} disabled={playing || step >= moves.length}>Step forward →</button>
          <button type="button" className="timer-page__btn timer-page__btn--primary" onClick={play} disabled={playing}>▶ Play all</button>
          <button type="button" className="timer-page__btn" onClick={reset}>↺ Reset</button>
          <label className="timer-page__cube-speed">Speed
            <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
              <option value="0.5">0.5×</option><option value="1">1×</option><option value="1.5">1.5×</option><option value="2">2×</option>
            </select>
          </label>
        </div>
        <p className="timer-page__cube-preview-hint">Drag the cube to inspect every face. Step through the algorithm or play it from the setup position.</p>
      </div>
    </section>
  );
}
