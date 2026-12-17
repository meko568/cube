import { useEffect, useRef, useState } from 'react';
import { generateScramble, formatTime, formatInspection, calculateStats } from '../lib/timer-core.js';
import { useHoldTimer } from '../lib/useHoldTimer.js';
import { useLiveElapsed } from '../lib/useLiveElapsed.js';
import { useMetronomeTicker } from '../lib/useMetronomeTicker.js';
import Metronome from './Metronome.jsx';
import CubeCanvas from './CubeCanvas.jsx';

const PUZZLES = ['3x3', '2x2', '4x4', '5x5', '6x6', '7x7', 'pyraminx', 'megaminx', 'skewb', 'sq1', 'clock'];

export default function ClassicPanel({
  solves, setSolves, puzzle, setPuzzle, inspectionEnabled, metronome, setMetronome,
}) {
  const [phase, setPhase] = useState('idle'); // idle, inspection, running, stopped
  const [scramble, setScramble] = useState(() => generateScramble(puzzle));
  const [startTime, setStartTime] = useState(0);
  const [inspectionStart, setInspectionStart] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const scrambleCubeRef = useRef(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const liveSolveElapsed = useLiveElapsed(phase === 'running', startTime);
  const liveInspectionElapsed = useLiveElapsed(phase === 'inspection', inspectionStart);
  const inspectionRemaining = Math.max(0, 15000 - liveInspectionElapsed);

  useMetronomeTicker(metronome, phase === 'running' || (phase === 'inspection' && !metronome.onlyDuringSolve));

  function newScramble(forPuzzle = puzzle) {
    setScramble(generateScramble(forPuzzle));
  }

  function applyScrambleToCube(engine, value = scramble) {
    if (!engine || !value) return;
    engine.stop();
    engine.reset();
    value.split(/\s+/).filter(Boolean).forEach((move) => engine.rotateFace(move));
  }

  function startSolve() {
    setPhase('running');
    setStartTime(Date.now());
  }

  function stopSolve() {
    if (phaseRef.current !== 'running') return;
    const time = Date.now() - startTime;
    setElapsedTime(time);
    setPhase('stopped');
    setSolves((prev) => {
      const next = [{ time, scramble, puzzle, date: Date.now(), type: 'normal' }, ...prev];
      return next.length > 1000 ? next.slice(0, 1000) : next;
    });
  }

  // Auto-start the solve once inspection time runs out.
  useEffect(() => {
    if (phase === 'inspection' && inspectionRemaining <= 0) startSolve();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, inspectionRemaining]);

  const { isReady, begin, end, cancel } = useHoldTimer(startSolve);

  function pressStart() {
    if (phase === 'running') { stopSolve(); return; }
    if (phase === 'stopped') { newScramble(); setPhase('idle'); setElapsedTime(0); return; }
    if (phase === 'idle' && inspectionEnabled) {
      setPhase('inspection');
      setInspectionStart(Date.now());
      return;
    }
    begin(); // idle w/o inspection, or already in inspection: hold to arm, release to start
  }

  function pressEnd() {
    end();
  }

  function cancelTimer() {
    cancel();
    if (phase === 'inspection' || phase === 'running') {
      setPhase('idle');
      setElapsedTime(0);
      newScramble();
    }
  }

  // Global Space-bar + Escape handling for this panel.
  useEffect(() => {
    function onKeyDown(e) {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) pressStart(); }
      else if (e.key === 'Escape') cancelTimer();
    }
    function onKeyUp(e) {
      if (e.code === 'Space') { e.preventDefault(); pressEnd(); }
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, inspectionEnabled, scramble, puzzle, startTime, inspectionStart]);


  useEffect(() => {
    if (puzzle === '3x3' && scrambleCubeRef.current) applyScrambleToCube(scrambleCubeRef.current, scramble);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scramble, puzzle]);

  const stats = calculateStats(solves);

  let displayText = '0.00';
  let displayClass = 'timer-page__display';
  let instruction = 'Press and hold Space or click, then release to start';
  if (isReady) displayClass += ' timer-page__display--ready';
  if (phase === 'inspection') {
    displayText = formatInspection(inspectionRemaining);
    displayClass += ' timer-page__display--inspection';
    instruction = isReady ? 'Release to start' : `Inspection: ${formatInspection(inspectionRemaining)} remaining — hold to start early`;
  } else if (phase === 'running') {
    const f = formatTime(liveSolveElapsed);
    displayText = null;
    displayClass = 'timer-page__display timer-page__display--running';
    instruction = 'Press Space or click to stop';
    var runningMarkup = f;
  } else if (phase === 'stopped') {
    var stoppedMarkup = formatTime(elapsedTime);
    instruction = 'Press Space or click for next scramble';
  } else if (isReady) {
    instruction = 'Release to start';
  }

  function deleteSolve(index) {
    setSolves((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="timer-page__mode-panel" data-mode="classic">
      <div className="timer-page__timer-area">
        <div className="timer-page__scramble-block">
          <div className="timer-page__scramble" role="region" aria-label="Scramble">
            <span className="timer-page__scramble-label">Scramble · {puzzle}</span>
            <span>{scramble}</span>
          </div>
          {puzzle === '3x3' ? (
            <div className="timer-page__scramble-preview">
              <CubeCanvas className="timer-page__scramble-cube" ariaLabel="3D cube showing the current scramble" options={{ cubieSize: 0.95, gap: 0.05, rotationDuration: 0.12, ambient: false }} onReady={(engine) => { scrambleCubeRef.current = engine; applyScrambleToCube(engine); }} />
              <span>Scramble position · drag to inspect all faces</span>
            </div>
          ) : (
            <p className="timer-page__scramble-preview-note">3D scramble preview is currently available for 3×3.</p>
          )}
        </div>

        <div className="timer-page__timer" role="timer" aria-live="polite" aria-label="Timer">
          <div
            className={displayClass}
            tabIndex={0}
            role="button"
            aria-label="Press and hold Space or click to start timer"
            onMouseDown={(e) => { e.preventDefault(); pressStart(); }}
            onMouseUp={pressEnd}
            onMouseLeave={pressEnd}
            onTouchStart={(e) => { e.preventDefault(); pressStart(); }}
            onTouchEnd={(e) => { e.preventDefault(); pressEnd(); }}
            onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); pressStart(); } }}
            onKeyUp={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pressEnd(); } }}
          >
            {phase === 'running' ? (
              <><span className="timer-page__minutes">{runningMarkup.minutes}:{runningMarkup.seconds}</span><span className="timer-page__decimal">.{runningMarkup.centiseconds}</span></>
            ) : phase === 'stopped' ? (
              <><span className="timer-page__minutes">{stoppedMarkup.minutes}:{stoppedMarkup.seconds}</span><span className="timer-page__decimal">.{stoppedMarkup.centiseconds}</span></>
            ) : (
              displayText
            )}
          </div>
          <p className="timer-page__instruction">{instruction}</p>
        </div>

        <div className="timer-page__stats" role="region" aria-label="Statistics">
          {[
            ['Best', stats?.best], ['Ao5', stats?.ao5], ['Ao12', stats?.ao12], ['Ao50', stats?.ao50], ['Mean', stats?.mean],
          ].map(([label, value]) => (
            <div className="timer-page__stat" key={label}>
              <span className="timer-page__stat-label">{label}</span>
              {value != null ? (
                <span className="timer-page__stat-value">{formatTime(value).minutes}:{formatTime(value).seconds}<span className="timer-page__decimal">.{formatTime(value).centiseconds}</span></span>
              ) : (
                <span className="timer-page__stat-value timer-page__stat-value--empty">—</span>
              )}
            </div>
          ))}
          <div className="timer-page__stat">
            <span className="timer-page__stat-label">Solves</span>
            <span className="timer-page__stat-value">{solves.length}</span>
          </div>
        </div>
      </div>

      <aside className="timer-page__sidebar" aria-label="Session controls">
        <div className="timer-page__panel">
          <h2 className="timer-page__panel-title">Session</h2>
          <select
            className="timer-page__session-select"
            aria-label="Select session"
            value={puzzle}
            onChange={(e) => { setPuzzle(e.target.value); newScramble(e.target.value); }}
          >
            {PUZZLES.map((p) => <option key={p} value={p}>{p === 'sq1' ? 'Square-1' : p[0].toUpperCase() + p.slice(1)}</option>)}
          </select>
        </div>

        <div className="timer-page__panel">
          <h2 className="timer-page__panel-title">Scramble</h2>
          <div className="timer-page__scramble-type">
            <span className="timer-page__scramble-label">{puzzle}</span>
            <button className="timer-page__scramble-btn" aria-label="Generate new scramble" onClick={() => newScramble()}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
              </svg>
              New Scramble
            </button>
          </div>
        </div>

        <div className="timer-page__panel">
          <h2 className="timer-page__panel-title">Last 10 Solves</h2>
          <div className="timer-page__solve-list" role="list" aria-label="Recent solves">
            {solves.length === 0 ? (
              <div className="timer-page__empty-state">
                <p>No solves yet. Start your first solve!</p>
              </div>
            ) : solves.slice(0, 10).map((solve, index) => {
              const f = formatTime(solve.time);
              return (
                <div className="timer-page__solve-item" key={index}>
                  <span className="timer-page__solve-index">{index + 1}</span>
                  <span className="timer-page__solve-time">{f.minutes}:{f.seconds}.{f.centiseconds}</span>
                  <button className="timer-page__solve-delete" aria-label="Delete solve" onClick={() => deleteSolve(index)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <Metronome metronome={metronome} setMetronome={setMetronome} />
      </aside>
    </div>
  );
}
