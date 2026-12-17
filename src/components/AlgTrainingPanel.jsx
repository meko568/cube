import { useEffect, useRef, useState } from 'react';
import { ALGORITHM_SETS, formatTime } from '../lib/timer-core.js';
import { useHoldTimer } from '../lib/useHoldTimer.js';
import { useLiveElapsed } from '../lib/useLiveElapsed.js';
import { useMetronomeTicker } from '../lib/useMetronomeTicker.js';
import CubeAlgorithmPreview from './CubeAlgorithmPreview.jsx';

const SETS = Object.keys(ALGORITHM_SETS);

export default function AlgTrainingPanel({ learned, setLearned, algStats, setAlgStats, metronome }) {
  const [currentSet, setCurrentSet] = useState('pll');
  const algs = ALGORITHM_SETS[currentSet] || [];
  const [index, setIndex] = useState(0);
  const alg = algs[index] ? { ...algs[index], id: `${currentSet}-${index}` } : null;

  const [phase, setPhase] = useState('idle'); // idle, running, stopped
  const [startTime, setStartTime] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [history, setHistory] = useState([]); // { algId, algName, time, date }
  const [sessionStats, setSessionStats] = useState({ best: null, avg: null, count: 0 });
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const liveElapsed = useLiveElapsed(phase === 'running', startTime);
  useMetronomeTicker(metronome, phase === 'running');

  function startTimer() {
    setPhase('running');
    setStartTime(Date.now());
  }

  function stopTimer() {
    if (phaseRef.current !== 'running' || !alg) return;
    const time = Date.now() - startTime;
    setElapsedTime(time);
    setPhase('stopped');

    setAlgStats((prev) => {
      const stat = prev[alg.id] || { best: null, avg: null, attempts: 0, success: 0, times: [] };
      const times = [...stat.times, time];
      const best = stat.best == null || time < stat.best ? time : stat.best;
      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      return { ...prev, [alg.id]: { best, avg, attempts: stat.attempts + 1, success: stat.success + 1, times } };
    });
    setHistory((prev) => {
      const next = [{ algId: alg.id, algName: alg.name, time, date: Date.now() }, ...prev];
      return next.length > 50 ? next.slice(0, 50) : next;
    });
    setSessionStats((prev) => {
      const count = prev.count + 1;
      const best = prev.best == null || time < prev.best ? time : prev.best;
      return { best, avg: (prev.avg == null ? 0 : prev.avg * prev.count + time) / count, count };
    });
  }

  const { isReady, begin, end, cancel } = useHoldTimer(startTimer);

  function nextAlg() { setIndex((i) => Math.min(i + 1, algs.length - 1)); setPhase('idle'); setElapsedTime(0); cancel(); }
  function prevAlg() { setIndex((i) => Math.max(i - 1, 0)); setPhase('idle'); setElapsedTime(0); cancel(); }

  function pressStart() {
    if (phase === 'running') { stopTimer(); return; }
    if (phase === 'stopped') { setPhase('idle'); setElapsedTime(0); nextAlg(); return; }
    begin();
  }
  function pressEnd() { end(); }

  useEffect(() => {
    function onKeyDown(e) {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) pressStart(); }
      else if (e.key === 'ArrowRight') nextAlg();
      else if (e.key === 'ArrowLeft') prevAlg();
    }
    function onKeyUp(e) { if (e.code === 'Space') { e.preventDefault(); pressEnd(); } }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, index, algs.length, startTime]);

  function toggleLearned() {
    if (!alg) return;
    setLearned((prev) => {
      const next = new Set(prev);
      if (next.has(alg.id)) next.delete(alg.id); else next.add(alg.id);
      return next;
    });
  }

  const stats = alg ? (algStats[alg.id] || { best: null, avg: null, attempts: 0, success: 0 }) : { best: null, avg: null, attempts: 0, success: 0 };
  const isLearned = alg ? learned.has(alg.id) : false;
  const totalLearned = algs.filter((a, i) => learned.has(`${currentSet}-${i}`)).length;
  const progressPercent = algs.length ? Math.round((totalLearned / algs.length) * 100) : 0;

  let displayClass = 'timer-page__alg-display' + (isReady ? ' timer-page__display--ready' : '');
  let instruction = isReady ? 'Release to start' : 'Press and hold Space or click, then release to start';
  if (phase === 'running') { displayClass = 'timer-page__alg-display timer-page__display--running'; instruction = 'Press Space or click to stop'; }
  else if (phase === 'stopped') { instruction = 'Press Space or click for next algorithm'; }

  return (
    <div className="timer-page__mode-panel" data-mode="alg-training">
      <div className="timer-page__alg-main">
        <div className="timer-page__panel">
          <div className="timer-page__alg-header">
            <select className="timer-page__session-select" aria-label="Algorithm set" value={currentSet} onChange={(e) => { setCurrentSet(e.target.value); setIndex(0); setPhase('idle'); }}>
              {SETS.map((s) => <option key={s} value={s}>{s.toUpperCase()}</option>)}
            </select>
          </div>

          {alg && (
            <>
              <div className="timer-page__alg-info">
                <span className="timer-page__alg-badge">{alg.type.toUpperCase()}</span>
                <h3 className="timer-page__alg-name">{alg.name}</h3>
                <code className="timer-page__alg-algorithm">{alg.alg}</code>
              </div>
              <CubeAlgorithmPreview algorithm={alg.alg} title={`${alg.name} interactive cube`} />
              <div className="timer-page__alg-stats">
                <div className="timer-page__alg-stat">
                  <span className="timer-page__alg-stat-label">Best</span>
                  <span className="timer-page__alg-stat-value">{stats.best != null ? `${formatTime(stats.best).minutes}:${formatTime(stats.best).seconds}.${formatTime(stats.best).centiseconds}` : '—'}</span>
                </div>
                <div className="timer-page__alg-stat">
                  <span className="timer-page__alg-stat-label">Avg</span>
                  <span className="timer-page__alg-stat-value">{stats.avg != null ? `${formatTime(stats.avg).minutes}:${formatTime(stats.avg).seconds}.${formatTime(stats.avg).centiseconds}` : '—'}</span>
                </div>
                <div className="timer-page__alg-stat">
                  <span className="timer-page__alg-stat-label">Attempts</span>
                  <span className="timer-page__alg-stat-value">{stats.attempts}</span>
                </div>
                <div className="timer-page__alg-stat">
                  <span className="timer-page__alg-stat-label">Success</span>
                  <span className="timer-page__alg-stat-value">{stats.attempts ? `${Math.round((stats.success / stats.attempts) * 100)}%` : '—%'}</span>
                </div>
              </div>
              <div className="timer-page__alg-actions">
                <button className={'timer-page__btn' + (!isLearned ? ' timer-page__btn--primary' : '')} aria-pressed={isLearned} onClick={toggleLearned}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  {isLearned ? 'Mark Unlearned' : 'Mark Learned'}
                </button>
                <button className="timer-page__btn" aria-label="Next algorithm" onClick={nextAlg}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                  Next Algorithm
                </button>
                <button className="timer-page__btn" aria-label="Previous algorithm" onClick={prevAlg}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="19 3 5 12 19 21 19 3"/></svg>
                  Previous
                </button>
              </div>
            </>
          )}
        </div>

        <div className="timer-page__alg-timer-area">
          <div className="timer-page__alg-timer" role="timer" aria-live="polite" aria-label="Algorithm Timer">
            <div
              className={displayClass}
              tabIndex={0}
              role="button"
              onMouseDown={(e) => { e.preventDefault(); pressStart(); }}
              onMouseUp={pressEnd}
              onMouseLeave={pressEnd}
              onTouchStart={(e) => { e.preventDefault(); pressStart(); }}
              onTouchEnd={(e) => { e.preventDefault(); pressEnd(); }}
              onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); pressStart(); } }}
              onKeyUp={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pressEnd(); } }}
            >
              {phase === 'running' ? (
                <><span className="timer-page__minutes">{formatTime(liveElapsed).minutes}:{formatTime(liveElapsed).seconds}</span><span className="timer-page__decimal">.{formatTime(liveElapsed).centiseconds}</span></>
              ) : phase === 'stopped' ? (
                <><span className="timer-page__minutes">{formatTime(elapsedTime).minutes}:{formatTime(elapsedTime).seconds}</span><span className="timer-page__decimal">.{formatTime(elapsedTime).centiseconds}</span></>
              ) : '0.00'}
            </div>
            <p className="timer-page__instruction">{instruction}</p>
          </div>

          <div className="timer-page__alg-session-stats">
            <div className="timer-page__stat">
              <span className="timer-page__stat-label">Session Best</span>
              {sessionStats.best != null ? <span className="timer-page__stat-value">{formatTime(sessionStats.best).minutes}:{formatTime(sessionStats.best).seconds}.{formatTime(sessionStats.best).centiseconds}</span> : <span className="timer-page__stat-value timer-page__stat-value--empty">—</span>}
            </div>
            <div className="timer-page__stat">
              <span className="timer-page__stat-label">Session Avg</span>
              {sessionStats.avg != null ? <span className="timer-page__stat-value">{formatTime(sessionStats.avg).minutes}:{formatTime(sessionStats.avg).seconds}.{formatTime(sessionStats.avg).centiseconds}</span> : <span className="timer-page__stat-value timer-page__stat-value--empty">—</span>}
            </div>
            <div className="timer-page__stat">
              <span className="timer-page__stat-label">Total Drills</span>
              <span className="timer-page__stat-value">{sessionStats.count}</span>
            </div>
          </div>

          <div className="timer-page__alg-history" role="region" aria-label="Recent drills">
            <h3 className="timer-page__panel-title">Recent Drills</h3>
            <div className="timer-page__solve-list">
              {history.length === 0 ? (
                <div className="timer-page__empty-state"><p>No drills yet. Start practicing!</p></div>
              ) : history.slice(0, 10).map((h, i) => {
                const f = formatTime(h.time);
                return (
                  <div className="timer-page__solve-item" key={i}>
                    <span className="timer-page__solve-index">{i + 1}</span>
                    <span className="timer-page__solve-time">{h.algName}</span>
                    <span className="timer-page__solve-time">{f.minutes}:{f.seconds}.{f.centiseconds}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <aside className="timer-page__sidebar alg-sidebar" aria-label="Algorithm library">
        <div className="timer-page__panel">
          <h2 className="timer-page__panel-title">Algorithm Library</h2>
          <div className="timer-page__alg-library" role="listbox" aria-label="All algorithms in set">
            {algs.map((a, i) => {
              const id = `${currentSet}-${i}`;
              const isSel = i === index;
              const l = learned.has(id);
              return (
                <div
                  key={id}
                  className="timer-page__alg-library-item"
                  role="option"
                  aria-selected={isSel}
                  onClick={() => { setIndex(i); setPhase('idle'); }}
                >
                  <div className="timer-page__alg-library-info">
                    <span className="timer-page__alg-library-name">{a.name}</span>
                    <span className="timer-page__alg-library-algo">{a.alg}</span>
                  </div>
                  {l && (
                    <span className="timer-page__alg-library-learned">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> Learned
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="timer-page__panel">
          <h2 className="timer-page__panel-title">Progress</h2>
          <div className="timer-page__progress-overview">
            <div className="timer-page__progress-bar">
              <div className="timer-page__progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="timer-page__progress-text">
              {totalLearned} / {algs.length} learned ({progressPercent}%)
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
