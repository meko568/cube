import { useEffect, useRef, useState } from 'react';
import { generateScramble, formatTime } from '../lib/timer-core.js';
import { useLiveElapsed } from '../lib/useLiveElapsed.js';
import { useMetronomeTicker } from '../lib/useMetronomeTicker.js';

function emptyPlayer() {
  // phase: idle -> running -> finished. Each player owns this independently;
  // neither one waits on, or is started/stopped by, the other.
  return { phase: 'idle', startTime: 0, elapsedTime: 0 };
}

export default function FriendRacePanel({ player1Name, setPlayer1Name, player2Name, setPlayer2Name, metronome, onBack }) {
  const [scramble, setScramble] = useState('');
  const [p1, setP1] = useState(emptyPlayer);
  const [p2, setP2] = useState(emptyPlayer);
  // Score is intentionally NOT reset by New Battle — only a fresh mount of
  // this panel (i.e. leaving Friend Race via Back) starts it back at 0 - 0.
  const [score, setScore] = useState({ p1: 0, p2: 0 });

  const p1Ref = useRef(p1); p1Ref.current = p1;
  const p2Ref = useRef(p2); p2Ref.current = p2;

  const live1 = useLiveElapsed(p1.phase === 'running', p1.startTime);
  const live2 = useLiveElapsed(p2.phase === 'running', p2.startTime);
  useMetronomeTicker(metronome, p1.phase === 'running' || p2.phase === 'running');

  // Full-screen takeover: hide the site chrome and stop page scrolling for
  // as long as this panel is mounted. Removed automatically on unmount
  // (i.e. when Back returns Timer.jsx to the classic mode), so no race
  // state or CSS can leak back onto the normal timer page.
  useEffect(() => {
    document.body.classList.add('friend-race-active');
    return () => document.body.classList.remove('friend-race-active');
  }, []);

  function newScramble() {
    setScramble(generateScramble('3x3'));
  }

  useEffect(() => { newScramble(); }, []);

  function startPlayer(num) {
    const current = num === 1 ? p1Ref.current : p2Ref.current;
    const setP = num === 1 ? setP1 : setP2;
    if (current.phase !== 'idle') return;
    setP((p) => ({ ...p, phase: 'running', startTime: Date.now() }));
  }

  function stopPlayer(num) {
    const current = num === 1 ? p1Ref.current : p2Ref.current;
    const setP = num === 1 ? setP1 : setP2;
    if (current.phase !== 'running') return;
    const time = Date.now() - current.startTime;
    setP((p) => ({ ...p, phase: 'finished', elapsedTime: time }));
  }

  // Once BOTH players have a finished time, score the battle exactly once.
  const bothFinished = p1.phase === 'finished' && p2.phase === 'finished';
  const scoredRef = useRef(false);
  useEffect(() => {
    if (!bothFinished) { scoredRef.current = false; return; }
    if (scoredRef.current) return;
    scoredRef.current = true;
    if (p1.elapsedTime < p2.elapsedTime) {
      setScore((s) => ({ ...s, p1: s.p1 + 1 }));
    } else if (p2.elapsedTime < p1.elapsedTime) {
      setScore((s) => ({ ...s, p2: s.p2 + 1 }));
    }
    // A tie adds to neither player's score.
  }, [bothFinished, p1.elapsedTime, p2.elapsedTime]);

  function newBattle() {
    setP1(emptyPlayer());
    setP2(emptyPlayer());
    newScramble();
    // Score is deliberately left untouched here.
  }

  useEffect(() => {
    function onKeyDown(e) {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.code === 'KeyQ') {
        if (p1Ref.current.phase === 'idle') startPlayer(1);
        else if (p1Ref.current.phase === 'running') stopPlayer(1);
      } else if (e.code === 'KeyP') {
        if (p2Ref.current.phase === 'idle') startPlayer(2);
        else if (p2Ref.current.phase === 'running') stopPlayer(2);
      } else if (e.key === 'Escape') {
        onBack();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function renderPlayer(num, player, live, name, setName, stopKeyLabel) {
    const other = num === 1 ? p2 : p1;
    let displayNode = '0.00';
    let displayClass = 'race__display';
    let statusText = `Press Start when you're ready · ${stopKeyLabel} also works`;
    let resultClass = '';

    if (player.phase === 'running') {
      const f = formatTime(live);
      displayNode = <><span className="race__minutes">{f.minutes}:{f.seconds}</span><span className="race__decimal">.{f.centiseconds}</span></>;
      displayClass += ' race__display--running';
      statusText = `Solving… press ${stopKeyLabel} or tap the time to stop`;
    } else if (player.phase === 'finished') {
      const f = formatTime(player.elapsedTime);
      displayNode = <><span className="race__minutes">{f.minutes}:{f.seconds}</span><span className="race__decimal">.{f.centiseconds}</span></>;

      if (other.phase !== 'finished') {
        statusText = 'Waiting for your friend…';
      } else if (player.elapsedTime === other.elapsedTime) {
        statusText = "IT'S A TIE";
      } else if (player.elapsedTime < other.elapsedTime) {
        statusText = 'YOU WIN';
        resultClass = ' race__status--win';
      } else {
        const behind = ((player.elapsedTime - other.elapsedTime) / 1000).toFixed(2);
        statusText = `YOU LOSE — ${behind}s behind`;
        resultClass = ' race__status--lose';
      }
    }

    return (
      <div className="race__player" data-player={num}>
        <div className="race__player-head">
          <span className="race__player-label">Player {num}</span>
          <input
            type="text"
            className="race__player-name"
            placeholder={num === 1 ? 'Your name' : "Friend's name"}
            value={name}
            maxLength={16}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="race__scramble" role="region" aria-label={`Scramble for player ${num}`}>
          <span className="race__scramble-label">Scramble</span>
          <span className="race__scramble-text">{scramble}</span>
        </div>

        <div className="race__timer-area">
          <div
            className={displayClass}
            role="timer"
            aria-live="polite"
            aria-label={`Player ${num} timer`}
            tabIndex={0}
            onClick={() => {
              if (player.phase === 'idle') startPlayer(num);
              else if (player.phase === 'running') stopPlayer(num);
            }}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              if (player.phase === 'idle') startPlayer(num);
              else if (player.phase === 'running') stopPlayer(num);
            }}
          >
            {displayNode}
          </div>
          <p className={'race__status' + resultClass} aria-live="polite">{statusText}</p>
          {player.phase === 'idle' && (
            <button type="button" className="race__btn race__btn--start" onClick={() => startPlayer(num)}>
              Start
            </button>
          )}
          {player.phase === 'running' && (
            <button type="button" className="race__btn race__btn--stop" onClick={() => stopPlayer(num)}>
              Stop
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="race" data-mode="friend-race">
      {renderPlayer(1, p1, live1, player1Name, setPlayer1Name, 'Q')}

      <div className="race__mid">
        <button type="button" className="race__btn race__btn--back" onClick={onBack}>← Back</button>
        <div className="race__score" aria-live="polite">
          <span>SCORE</span>
          <strong>{score.p1} – {score.p2}</strong>
        </div>
        <button type="button" className="race__btn race__btn--primary" onClick={newBattle}>↻ New Battle</button>
      </div>

      {renderPlayer(2, p2, live2, player2Name, setPlayer2Name, 'P')}
    </div>
  );
}
