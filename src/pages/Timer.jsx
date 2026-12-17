import { useEffect, useRef, useState } from 'react';
import ClassicPanel from '../components/ClassicPanel.jsx';
import AlgTrainingPanel from '../components/AlgTrainingPanel.jsx';
import FriendRacePanel from '../components/FriendRacePanel.jsx';
import { loadFromStorage, saveToStorage } from '../lib/timer-core.js';

const MODES = [
  {
    id: 'classic',
    label: 'Classic Timer',
    desc: 'Standard speedcubing timer with inspection',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
  },
  {
    id: 'alg-training',
    label: 'Algorithm Training',
    desc: 'Practice OLL, PLL, F2L algorithms with drills',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
  },
  {
    id: 'friend-race',
    label: 'Friend Race',
    desc: 'Split-screen dual timer for local competition',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
];

export default function Timer() {
  const initial = loadFromStorage() || {};

  const [mode, setMode] = useState('classic');
  const [solves, setSolves] = useState(initial.solves || []);
  const [puzzle, setPuzzle] = useState(initial.puzzle || '3x3');
  const [inspectionEnabled, setInspectionEnabled] = useState(initial.inspectionEnabled ?? true);
  const [focusMode, setFocusMode] = useState(initial.focusMode ?? true);
  const [metronome, setMetronome] = useState(initial.metronome || { enabled: false, bpm: 120, sound: 'click', volume: 0.5, onlyDuringSolve: true });
  const [learned, setLearned] = useState(() => new Set(initial.learned || []));
  const [algStats, setAlgStats] = useState(initial.algStats || {});
  const [player1Name, setPlayer1Name] = useState(initial.player1Name || 'Player 1');
  const [player2Name, setPlayer2Name] = useState(initial.player2Name || 'Player 2');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const currentMode = MODES.find((m) => m.id === mode) || MODES[0];

  // Close the mode dropdown on outside click or Escape, like a real dropdown.
  useEffect(() => {
    if (!dropdownOpen) return undefined;
    function onClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    }
    function onKey(e) { if (e.key === 'Escape') setDropdownOpen(false); }
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    saveToStorage({
      solves, puzzle, inspectionEnabled, focusMode, metronome,
      learned: Array.from(learned), algStats, player1Name, player2Name,
    });
  }, [solves, puzzle, inspectionEnabled, focusMode, metronome, learned, algStats, player1Name, player2Name]);

  return (
    <div className="timer-page" data-focus={focusMode ? 'on' : 'off'}>
      {mode !== 'friend-race' && <h1 className="timer-page__title">Timer</h1>}
      {mode !== 'friend-race' && <div className="timer-page__controls">
        <label className="timer-page__toggle">
          <input type="checkbox" checked={inspectionEnabled} onChange={(e) => setInspectionEnabled(e.target.checked)} />
          <span>15s Inspection</span>
        </label>
        <label className="timer-page__toggle">
          <input type="checkbox" checked={focusMode} onChange={(e) => setFocusMode(e.target.checked)} />
          <span>Focus Mode</span>
        </label>

        <div ref={dropdownRef} style={{ position: 'relative' }}>
          <button
            className="timer-page__btn"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            aria-controls="modeList"
            onClick={() => setDropdownOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="9" rx="1"/><rect x="3" y="15" width="7" height="9" rx="1"/><rect x="14" y="15" width="7" height="9" rx="1"/>
            </svg>
            <span>{currentMode.label}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
          <div className="timer-page__mode-dropdown" id="modeList" role="listbox" aria-label="Timer modes" hidden={!dropdownOpen}>
            {MODES.map((m) => (
              <div
                key={m.id}
                className="timer-page__mode-option"
                data-mode={m.id}
                role="option"
                aria-selected={mode === m.id}
                tabIndex={0}
                onClick={() => { setMode(m.id); setDropdownOpen(false); }}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setMode(m.id); setDropdownOpen(false); } }}
              >
                {m.icon}
                <span>{m.label}</span>
                <span className="timer-page__mode-desc">{m.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>}

      <div className={'timer-page__main' + (mode === 'friend-race' ? ' timer-page__main--race' : '')} id="timerMain">
        {mode === 'classic' && (
          <ClassicPanel
            solves={solves}
            setSolves={setSolves}
            puzzle={puzzle}
            setPuzzle={setPuzzle}
            inspectionEnabled={inspectionEnabled}
            metronome={metronome}
            setMetronome={setMetronome}
          />
        )}
        {mode === 'alg-training' && (
          <AlgTrainingPanel
            learned={learned}
            setLearned={setLearned}
            algStats={algStats}
            setAlgStats={setAlgStats}
            metronome={metronome}
          />
        )}
        {mode === 'friend-race' && (
          <FriendRacePanel
            player1Name={player1Name}
            setPlayer1Name={setPlayer1Name}
            player2Name={player2Name}
            setPlayer2Name={setPlayer2Name}
            metronome={metronome}
            onBack={() => setMode('classic')}
          />
        )}
      </div>
    </div>
  );
}
