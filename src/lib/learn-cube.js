/**
 * Cube Master — Interactive Cube
 * Powers every `[data-interactive-cube]` canvas (learn.html, beginner.html).
 * Face/slice buttons trigger rotations, x/y/z buttons rotate the viewpoint,
 * and Scramble/Reset act on their own scene. Drill algorithm buttons
 * (.drill-card__btn) play on the page's first cube.
 */

import { CubeEngine } from './cube-engine.js';

// Converted from the original DOMContentLoaded auto-run into an explicit
// init()/cleanup() pair so a React page can call it in a useEffect, once
// its markup (rendered via dangerouslySetInnerHTML) is actually mounted.
export function initLearnCube() {
  const canvases = document.querySelectorAll('canvas[data-interactive-cube], #learn-cube-canvas');
  if (!canvases.length) return () => {};

  const engines = [];
  // Built alongside `engines` below instead of calling `.map()` on
  // `canvases` afterward — `canvases` is a NodeList (from
  // querySelectorAll), and NodeList has no `.map()`. Calling it threw
  // a TypeError that aborted this whole function before it returned its
  // cleanup callback, which was the root cause of the black screens on
  // both /learn and /beginner (initBeginnerCube also calls this): with no
  // cleanup returned, CubeEngine instances were never destroy()'d on
  // unmount, so their WebGL contexts leaked. Browsers cap live WebGL
  // contexts (~16); once that cap was hit, the browser silently force-lost
  // the oldest contexts, and any canvas using one of those just renders
  // black from then on.
  const canvasEnginePairs = [];

  canvases.forEach((canvas) => {
    const engine = new CubeEngine(canvas, {
      cubieSize: 0.95,
      gap: 0.05,
      rotationDuration: 0.35,
      ambient: false,
    });
    engines.push(engine);
    canvasEnginePairs.push([canvas, engine]);

    // Scope the controls to this cube's wrapper so multiple cubes on one
    // page each get their own buttons. The control groups live INSIDE
    // .cube-scene-wrapper but OUTSIDE .cube-scene (grid layout), so the
    // wrapper is the correct scope.
    const scene = canvas.closest('.cube-scene-wrapper')
      || canvas.closest('.cube-scene')
      || document;

    // Face + slice move buttons
    scene.querySelectorAll('.cube-btn[data-move]').forEach((btn) => {
      btn.addEventListener('click', () => engine.rotateFace(btn.dataset.move));
    });

    // Whole-cube rotation buttons (x / y / z) — viewpoint change only
    scene.querySelectorAll('.cube-btn[data-rotate]').forEach((btn) => {
      btn.addEventListener('click', () => engine.rotateWholeCube(btn.dataset.rotate));
    });

    // Scramble / Reset
    const scrambleBtn = scene.querySelector('.cube-scene__actions [data-action="scramble"]')
      || document.getElementById('scrambleBtn');
    const resetBtn = scene.querySelector('.cube-scene__actions [data-action="reset"]')
      || document.getElementById('resetBtn');
    if (scrambleBtn) scrambleBtn.addEventListener('click', () => engine.scramble(20));
    if (resetBtn) resetBtn.addEventListener('click', () => engine.reset());
  });

  // "Try on Cube" takes the learner to the interactive cube, then plays
  // the selected drill on that exact canvas after it has scrolled into view.
  const engineByCanvas = new Map(canvasEnginePairs);
  const pendingDrillTimers = new Set();
  const drillButtons = document.querySelectorAll('.drill-card__btn[data-algo]');
  const onTryAlgorithm = (btn) => {
    const target = document.getElementById('learn-cube-canvas') || canvases[0];
    const engine = engineByCanvas.get(target) || engines[0];
    const heading = document.getElementById('interactive-cube-title');

    if (heading) {
      const hash = '#interactive-cube-title';
      if (window.location.hash !== hash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
      }
      heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (target) {
      target.closest('.cube-scene-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (!engine) return;
    engine.stop();
    engine.reset();
    const timer = window.setTimeout(() => {
      pendingDrillTimers.delete(timer);
      engine.stop();
      engine.reset();
      playAlgorithm(engine, btn.dataset.algo);
    }, 450);
    pendingDrillTimers.add(timer);
  };

  drillButtons.forEach((btn) => {
    const handler = () => onTryAlgorithm(btn);
    btn.addEventListener('click', handler);
    btn._tryCubeHandler = handler;
  });

  function playAlgorithm(engine, algoString) {
    if (!engine) return;
    const moves = algoString.trim().split(/\s+/).filter(Boolean);
    let index = 0;

    const playNext = () => {
      if (index >= moves.length) return;
      const move = moves[index++];
      engine.rotateFace(move, playNext);
    };

    playNext();
  }

  return () => {
    drillButtons.forEach((btn) => {
      if (btn._tryCubeHandler) {
        btn.removeEventListener('click', btn._tryCubeHandler);
        delete btn._tryCubeHandler;
      }
    });
    pendingDrillTimers.forEach((timer) => window.clearTimeout(timer));
    engines.forEach((e) => e.destroy());
  };
}
