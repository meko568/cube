import { useEffect, useRef, useState } from 'react';
import { generateScramble, formatTime } from '../lib/timer-core.js';
import { useLiveElapsed } from '../lib/useLiveElapsed.js';
import { useMetronomeTicker } from '../lib/useMetronomeTicker.js';

const emptyStats = { best: null, avg: null, count: 0 };

function emptyPlayer(name) {
  return { name, phase: 'idle', startTime: 0, elapsedTime: 0, solves: [], stats: { ...emptyStats } };
}

export default function FriendRacePanel({ player1Name, setPlayer1Name, player2Name, setPlayer2Name, metronome }) {
  const [format, setFormat] = useState('single'); // single, ao5, ao12
  const [phase, setPhase] = useState('idle'); // idle, countdown, running, finished
  const [countdown, setCountdown] = useState(3);
  const [currentSolve, setCurrentSolve] = useState(0);
  const [scramble, setScramble] = useState('');
  const [p1, setP1] = useState(() => emptyPlayer(player1Name));
  const [p2, setP2] = useState(() => emptyPlayer(player2Name));
  const [results, setResults] = useState([]);

  const totalSolves = format === 'single' ? 1 : format === 'ao5' ? 5 : 12;
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const countdownRef = useRef(null);
  const p1Ref = useRef(p1); p1Ref.current = p1;
  const p2Ref = useRef(p2); p2Ref.current = p2;

  const live1 = useLiveElapsed(p1.phase === 'running', p1.startTime);
  const live2 = useLiveElapsed(p2.phase === 'running', p2.startTime);
  useMetronomeTicker(metronome, phase === 'running');

  useEffect(() => { setP1((p) => ({ ...p, name: player1Name })); }, [player1Name]);
  useEffect(() => { setP2((p) => ({ ...p, name: player2Name })); }, [player2Name]);

  function newRaceScramble() { setScramble(generateScramble('3x3')); }

  function startRace() {
    setP1(emptyPlayer(player1Name));
    setP2(emptyPlayer(player2Name));
    setResults([]);
    setCurrentSolve(0);
    newRaceScramble();
    runCountdown();
  }

  function clearCountdown() {
    if (countdownRef.current !== null) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
  }

  function runCountdown() {
    clearCountdown();
    setPhase('countdown');
    setCountdown(3);
    let n = 3;
    countdownRef.current = setInterval(() => {
      n -= 1;
      if (n > 0) {
        setCountdown(n);
      } else {
        clearCountdown();
        beginSolve();
      }
    }, 1000);
  }

  function beginSolve() {
    const now = Date.now();
    setPhase('running');
    setP1((p) => ({ ...p, phase: 'running', startTime: now }));
    setP2((p) => ({ ...p, phase: 'running', startTime: now }));
  }

  function stopPlayer(num) {
    const setP = num === 1 ? setP1 : setP2;
    const current = num === 1 ? p1Ref.current : p2Ref.current;
    if (current.phase !== 'running') return;
    const time = Date.now() - current.startTime;
    const solves = [...current.solves, { time, scramble, date: Date.now() }];
    const best = current.stats.best == null || time < current.stats.best ? time : current.stats.best;
    const avg = solves.reduce((a, b) => a + b.time, 0) / solves.length;
    setP((p) => ({ ...p, phase: 'stopped', elapsedTime: time, solves, stats: { best, avg, count: solves.length } }));
  }

  // Check if both players finished the current solve, then advance or finish.
  useEffect(() => {
    if (phase !== 'running') return;
    if (p1.phase === 'stopped' && p2.phase === 'stopped') {
      setResults((prev) => [...prev, { p1Name: p1.name, p2Name: p2.name, p1Time: p1.elapsedTime, p2Time: p2.elapsedTime, scramble }]);
      const next = currentSolve + 1;
      setCurrentSolve(next);
      if (next < totalSolves) {
        const id = setTimeout(() => {
          setP1((p) => ({ ...p, phase: 'idle' }));
          setP2((p) => ({ ...p, phase: 'idle' }));
          newRaceScramble();
          runCountdown();
        }, 2000);
        return () => clearTimeout(id);
      }
      setPhase('finished');
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p1.phase, p2.phase]);

  function resetRace() {
    clearCountdown();
    setPhase('idle');
    setCurrentSolve(0);
    setP1(emptyPlayer(player1Name));
    setP2(emptyPlayer(player2Name));
    setResults([]);
    newRaceScramble();
  }

  useEffect(() => { newRaceScramble(); }, []);

  useEffect(() => () => clearCountdown(), []);

  useEffect(() => {
    function onKeyDown(e) {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.code === 'KeyQ') { if (p1Ref.current.phase === 'running') stopPlayer(1); }
      else if (e.code === 'KeyP') { if (p2Ref.current.phase === 'running') stopPlayer(2); }
      else if (e.key === 'Escape') resetRace();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scramble]);

  const p1Avg = p1.solves.length ? p1.solves.reduce((a, b) => a + b.time, 0) / p1.solves.length : null;
  const p2Avg = p2.solves.length ? p2.solves.reduce((a, b) => a + b.time, 0) / p2.solves.length : null;
  const winner = p1Avg != null && p2Avg != null ? (p1Avg < p2Avg ? 1 : 2) : null;

  function renderPlayer(num, player, live, name, setName, stopKeyLabel) {
    let displayNode = '0.00';
    let displayClass = 'timer-page__race-display';
    let instruction = `Starts with countdown · ${stopKeyLabel} or click to stop`;
    if (player.phase === 'running') {
      const f = formatTime(live);
      displayNode = <><span className="timer-page__minutes">{f.minutes}:{f.seconds}</span><span className="timer-page__decimal">.{f.centiseconds}</span></>;
      displayClass += ' timer-page__display--running';
      instruction = 'Solving…';
    } else if (player.phase === 'stopped') {
      const f = formatTime(player.elapsedTime);
      displayNode = <><span className="timer-page__minutes">{f.minutes}:{f.seconds}</span><span className="timer-page__decimal">.{f.centiseconds}</span></>;
      instruction = 'Solve complete';
    }
    return (
      <div className="timer-page__race-player" data-player={num}>
        <div className="timer-page__race-player-header">
          <span className="timer-page__race-player-label">Player {num}</span>
          <input
            type="text"
            className="timer-page__race-player-name"
            placeholder={num === 1 ? "Your name" : "Friend's name"}
            value={name}
            maxLength={16}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="timer-page__race-timer-area">
          <div className="timer-page__race-scramble" role="region" aria-label="Scramble">
            <span className="timer-page__race-scramble-label">Scramble</span>
            <span>{scramble}</span>
          </div>
          <div className="timer-page__race-timer" role="timer" aria-live="polite" aria-label={`Player ${num} Timer`}>
            <div
              className={displayClass}
              tabIndex={0}
              role="button"
              onClick={() => { if (player.phase === 'running') stopPlayer(num); }}
              onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && player.phase === 'running') { e.preventDefault(); stopPlayer(num); } }}
            >
              {displayNode}
            </div>
            <p className="timer-page__race-instruction">{instruction}</p>
          </div>
          <div className="timer-page__race-stats" role="region" aria-label={`Player ${num} Statistics`}>
            <div className="timer-page__race-stat">
              <span className="timer-page__race-stat-label">Best</span>
              <span className="timer-page__race-stat-value">{player.stats.best != null ? `${formatTime(player.stats.best).minutes}:${formatTime(player.stats.best).seconds}.${formatTime(player.stats.best).centiseconds}` : '—'}</span>
            </div>
            <div className="timer-page__race-stat">
              <span className="timer-page__race-stat-label">Avg</span>
              <span className="timer-page__race-stat-value">{player.stats.avg != null ? `${formatTime(player.stats.avg).minutes}:${formatTime(player.stats.avg).seconds}.${formatTime(player.stats.avg).centiseconds}` : '—'}</span>
            </div>
            <div className="timer-page__race-stat">
              <span className="timer-page__race-stat-label">Solves</span>
              <span className="timer-page__race-stat-value">{player.stats.count}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="timer-page__mode-panel" data-mode="friend-race">
      <div className="timer-page__race-header">
        <h2 className="timer-page__race-title">Friend Race</h2>
        <div className="timer-page__race-controls">
          <select className="timer-page__race-format" aria-label="Race format" value={format} onChange={(e) => setFormat(e.target.value)} disabled={phase === 'running' || phase === 'countdown'}>
            <option value="single">Single Race</option>
            <option value="ao5">Best of 5 (Ao5)</option>
            <option value="ao12">Best of 12 (Ao12)</option>
          </select>
          {phase === 'idle' || phase === 'finished' ? (
            <button className="timer-page__btn timer-page__btn--primary" onClick={startRace}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Start Race
            </button>
          ) : (
            <button className="timer-page__btn" onClick={resetRace}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              Reset Race
            </button>
          )}
        </div>
      </div>

      <div className="timer-page__race-status" aria-live="polite">
        <span className="timer-page__race-status-text">
          {phase === 'idle' && 'Configure players and press Start Race'}
          {phase === 'countdown' && `Race starts in ${countdown}...`}
          {phase === 'running' && `Solve ${currentSolve + 1} of ${totalSolves}`}
          {phase === 'finished' && (winner ? `Race finished! Winner: ${winner === 1 ? p1.name : p2.name}` : 'Race finished! Tie')}
        </span>
      </div>

      {phase === 'countdown' && (
        <div className="timer-page__race-countdown" role="status" aria-live="assertive">
          <span className="timer-page__race-countdown-number">{countdown}</span>
        </div>
      )}

      {phase !== 'finished' ? (
        <div className="timer-page__race-split">
          {renderPlayer(1, p1, live1, player1Name, setPlayer1Name, <kbd>Q</kbd>)}
          {renderPlayer(2, p2, live2, player2Name, setPlayer2Name, <kbd>P</kbd>)}
        </div>
      ) : (
        <div className="timer-page__race-results">
          <h3 className="timer-page__panel-title">Race Results</h3>
          <div className="timer-page__race-results-content">
            {results.map((r, i) => {
              const f1 = formatTime(r.p1Time);
              const f2 = formatTime(r.p2Time);
              const w = r.p1Time < r.p2Time ? 1 : 2;
              return (
                <div className="timer-page__race-result-item" key={i}>
                  <span className="timer-page__race-result-rank">{i + 1}</span>
                  <span className="timer-page__race-result-name">{r.p1Name}</span>
                  <span className={'timer-page__race-result-time' + (w === 1 ? ' timer-page__race-result-time--winner' : '')}>{f1.minutes}:{f1.seconds}.{f1.centiseconds}</span>
                  <span className="timer-page__race-result-name">{r.p2Name}</span>
                  <span className={'timer-page__race-result-time' + (w === 2 ? ' timer-page__race-result-time--winner' : '')}>{f2.minutes}:{f2.seconds}.{f2.centiseconds}</span>
                </div>
              );
            })}
          </div>
          <button className="timer-page__btn timer-page__btn--primary" onClick={startRace}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            Race Again
          </button>
        </div>
      )}
    </div>
  );
}
