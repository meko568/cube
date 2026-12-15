// Pure, framework-agnostic helpers ported from the original vanilla js/timer.js.
// No DOM access here — React components own rendering; this module owns data.

export const ALGORITHM_SETS = {
  pll: [
    { name: "Aa Perm", alg: "R U' R U R U R U' R' U' R2", type: "pll" },
    { name: "Ab Perm", alg: "R2 U R U R' U' R' U' R' U R'", type: "pll" },
    { name: "Ua Perm", alg: "R U' R U R U R U' R' U' R2", type: "pll" },
    { name: "Ub Perm", alg: "R2 U R U R' U' R' U' R' U R'", type: "pll" },
    { name: "H Perm", alg: "M2 U M2 U2 M2 U M2", type: "pll" },
    { name: "Z Perm", alg: "M2 U M2 U M' U2 M2 U2 M'", type: "pll" },
    { name: "E Perm", alg: "R U' R' D R U R' D' R U R' D R U' R' D'", type: "pll" },
    { name: "T Perm", alg: "R U R' U' R' F R2 U' R' U' R U R' F'", type: "pll" },
    { name: "Y Perm", alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'", type: "pll" },
    { name: "Jb Perm", alg: "R U R' F' R U R' U' R' F R2 U' R' U'", type: "pll" },
    { name: "Ja Perm", alg: "R' U L' U2 R U' R' U2 R L U'", type: "pll" },
    { name: "Ra Perm", alg: "R U R' F' R U2 R' U2 R' F R U R U2 R' U'", type: "pll" },
    { name: "Rb Perm", alg: "R' U2 R U2 R' F R U R' U' R' F' R2 U'", type: "pll" },
    { name: "V Perm", alg: "R' U R' U' R' U' R' U R U R2 U R U'", type: "pll" },
    { name: "F Perm", alg: "R' U R U' R2 U' R' U' R U R' F' R U R' U' R' F R", type: "pll" },
    { name: "Gd Perm", alg: "R2 U R' U R' U' R U' R2 U' R' U R'", type: "pll" },
    { name: "Gc Perm", alg: "R2 U' R U' R U R' U R2 U R U' R'", type: "pll" },
    { name: "Ga Perm", alg: "R' U R' U' R' U' R' U R U R2 U R U'", type: "pll" },
    { name: "Gb Perm", alg: "R U' R U R U R U' R' U' R2 U' R' U'", type: "pll" },
    { name: "Nc Perm", alg: "R U R' U' R' F R2 U' R' U' R U R' F'", type: "pll" },
    { name: "Nb Perm", alg: "R' U L' U2 R U' R' U2 R L U'", type: "pll" },
  ],
  oll: [
    { name: "Sune", alg: "R U R' U R U2 R'", type: "oll" },
    { name: "Anti-Sune", alg: "R' U' R U' R' U2 R", type: "oll" },
    { name: "H", alg: "R U R' U R U' R' U R U2 R'", type: "oll" },
    { name: "Pi", alg: "R U2 R2 U' R2 U' R2 U2 R", type: "oll" },
    { name: "T", alg: "R U R' U' R' F R F'", type: "oll" },
    { name: "L", alg: "F R' F' R U R U' R'", type: "oll" },
    { name: "U", alg: "R U R' U R U2 R2 F R F'", type: "oll" },
  ],
  f2l: [
    { name: "Case 1", alg: "U R U' R'", type: "f2l" },
    { name: "Case 2", alg: "U' F' U F", type: "f2l" },
    { name: "Case 3", alg: "U R U2 R' U R U' R'", type: "f2l" },
    { name: "Case 4", alg: "U' F' U2 F U' F' U F", type: "f2l" },
  ],
  coll: [
    { name: "C1", alg: "R U R' U R U2 R'", type: "coll" },
    { name: "C2", alg: "R' U' R U' R' U2 R", type: "coll" },
  ],
  zbll: [],
  beginner: [
    { name: "Sexy Move", alg: "R U R' U'", type: "beginner" },
    { name: "Sledgehammer", alg: "R' F R F'", type: "beginner" },
    { name: "Right Insert", alg: "U R U' R' U' F' U F", type: "beginner" },
    { name: "Left Insert", alg: "U' L' U L U F U' F'", type: "beginner" },
    { name: "Sune", alg: "R U R' U R U2 R'", type: "beginner" },
    { name: "T-Perm", alg: "R U R' U' R' F R2 U' R' U' R U R' F'", type: "beginner" },
    { name: "Y-Perm", alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'", type: "beginner" },
  ],
};

const SCRAMBLERS = {
  "3x3": { moves: ["U", "D", "L", "R", "F", "B"], suffixes: ["", "'", "2"], length: 20 },
  "2x2": { moves: ["U", "D", "L", "R", "F", "B"], suffixes: ["", "'", "2"], length: 10 },
  "4x4": { moves: ["U", "D", "L", "R", "F", "B", "Uw", "Dw", "Lw", "Rw", "Fw", "Bw"], suffixes: ["", "'", "2"], length: 40 },
  pyraminx: { moves: ["U", "L", "R", "B", "u", "l", "r", "b"], suffixes: ["", "'"], length: 15 },
  megaminx: { moves: ["R", "D", "U", "R'", "D'", "U'", "R2", "D2", "U2"], suffixes: [""], length: 70 },
  skewb: { moves: ["R", "U", "L", "B"], suffixes: ["", "'"], length: 10 },
  sq1: { moves: ["(1,0)", "(0,1)", "(-1,0)", "(0,-1)", "(2,0)", "(0,2)", "(-2,0)", "(0,-2)"], suffixes: ["/"], length: 20 },
};

function getMoveAxis(move) {
  const base = move.replace(/[w2']*/g, "");
  const axes = { U: "UD", D: "UD", L: "LR", R: "LR", F: "FB", B: "FB", u: "UD", d: "UD", l: "LR", r: "LR", f: "FB", b: "FB" };
  return axes[base] || base;
}

export function generateScramble(puzzleType) {
  const config = SCRAMBLERS[puzzleType] || SCRAMBLERS["3x3"];
  const moves = [];
  let lastMove = null;
  let lastAxis = null;
  for (let i = 0; i < config.length; i++) {
    let move, axis, attempts = 0;
    do {
      const baseMove = config.moves[Math.floor(Math.random() * config.moves.length)];
      const suffix = config.suffixes[Math.floor(Math.random() * config.suffixes.length)];
      move = baseMove + suffix;
      axis = getMoveAxis(move);
      attempts++;
    } while ((axis === lastAxis || move === lastMove) && attempts < 10);
    moves.push(move);
    lastMove = move;
    lastAxis = axis;
  }
  return moves.join(" ");
}

export function formatTime(ms) {
  if (ms < 0) ms = 0;
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const centiseconds = Math.floor((ms % 1000) / 10);
  return { minutes, seconds: seconds.toString().padStart(2, "0"), centiseconds: centiseconds.toString().padStart(2, "0"), raw: ms };
}

export function formatInspection(ms) {
  return `${Math.ceil(ms / 1000)}s`;
}

export function calculateStats(solves) {
  if (solves.length === 0) return null;
  const validSolves = solves.filter(s => s.type !== "dnf");
  const times = validSolves.map(s => s.time);
  if (times.length === 0) return null;
  const sorted = [...times].sort((a, b) => a - b);
  const best = sorted[0];
  const mean = times.reduce((a, b) => a + b, 0) / times.length;
  function averageOf(n) {
    if (validSolves.length < n) return null;
    const recent = validSolves.slice(-n).map(s => s.time).sort((a, b) => a - b);
    const trimmed = recent.slice(1, -1);
    return trimmed.reduce((a, b) => a + b, 0) / trimmed.length;
  }
  return { best, mean, ao5: averageOf(5), ao12: averageOf(12), ao50: averageOf(50), count: solves.length };
}

export const STORAGE_KEY = "cubit_timer_data";

export function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data);
  } catch (e) {
    console.warn("Failed to load timer data:", e);
    return null;
  }
}

export function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Failed to save timer data:", e);
  }
}

// --- Metronome (Web Audio) ---
let audioContext = null;
function getAudioContext() {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  return audioContext;
}
export function playMetronomeSound(sound, volume) {
  const ctx = getAudioContext();
  if (ctx.state === "suspended") ctx.resume();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain); gain.connect(ctx.destination);
  gain.gain.value = volume;
  const now = ctx.currentTime;
  switch (sound) {
    case "beep": osc.type = "sine"; osc.frequency.value = 1000; gain.gain.setValueAtTime(volume, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1); osc.start(now); osc.stop(now + 0.12); break;
    case "wood": osc.type = "triangle"; osc.frequency.value = 400; gain.gain.setValueAtTime(volume * 0.8, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05); osc.start(now); osc.stop(now + 0.06); break;
    default: osc.type = "square"; osc.frequency.value = 800; gain.gain.setValueAtTime(volume, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02); osc.start(now); osc.stop(now + 0.03); break;
  }
}

export const READY_HOLD_MS = 400; // press-and-hold threshold before the timer arms ("ready")
