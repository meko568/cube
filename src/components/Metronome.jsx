import { playMetronomeSound } from '../lib/timer-core.js';

const SOUNDS = ['click', 'beep', 'wood'];

export default function Metronome({ metronome, setMetronome }) {
  const { enabled, bpm, sound, volume, onlyDuringSolve } = metronome;

  return (
    <div className="timer-page__panel">
      <h2 className="timer-page__panel-title">Metronome</h2>
      <div className="timer-page__metronome">
        <div className="timer-page__metronome-header">
          <h3 className="timer-page__metronome-title">Metronome</h3>
          <label className="timer-page__toggle">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setMetronome((m) => ({ ...m, enabled: e.target.checked }))}
            />
            <span>On</span>
          </label>
        </div>
        <div className="timer-page__metronome-controls">
          <button
            className="timer-page__metronome-btn"
            aria-label="Slower"
            onClick={() => setMetronome((m) => ({ ...m, bpm: Math.max(60, m.bpm - 5) }))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" width="18" height="18">
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
          <input
            type="range"
            className="timer-page__metronome-slider"
            min="60"
            max="300"
            value={bpm}
            aria-label="BPM"
            onChange={(e) => setMetronome((m) => ({ ...m, bpm: parseInt(e.target.value, 10) }))}
          />
          <button
            className="timer-page__metronome-btn"
            aria-label="Faster"
            onClick={() => setMetronome((m) => ({ ...m, bpm: Math.min(300, m.bpm + 5) }))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" width="18" height="18">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
          <span className="timer-page__metronome-bpm">{bpm} BPM</span>
        </div>
        <div className="timer-page__metronome-sounds">
          {SOUNDS.map((s) => (
            <button
              key={s}
              className={'timer-page__metronome-sound-btn' + (sound === s ? ' timer-page__metronome-sound-btn--active' : '')}
              data-sound={s}
              onClick={() => { setMetronome((m) => ({ ...m, sound: s })); playMetronomeSound(s, volume); }}
            >
              {s[0].toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <label className="timer-page__metronome-volume">
          <span>Volume</span>
          <input
            type="range"
            min="0"
            max="100"
            value={Math.round(volume * 100)}
            onChange={(e) => setMetronome((m) => ({ ...m, volume: parseInt(e.target.value, 10) / 100 }))}
          />
        </label>
        <label className="timer-page__toggle">
          <input
            type="checkbox"
            checked={onlyDuringSolve}
            onChange={(e) => setMetronome((m) => ({ ...m, onlyDuringSolve: e.target.checked }))}
          />
          <span>Only during solve</span>
        </label>
      </div>
    </div>
  );
}
