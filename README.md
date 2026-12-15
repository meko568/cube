# Cubit — React + Three.js rewrite

Full rewrite of the vanilla-JS cube site into a Vite + React + React Router
SPA, using the original `three.js` cube engine (now an npm dependency
instead of a CDN global) and the **original CSS unchanged** (`public/css/`
is a straight copy of your `css/` folder, linked from `index.html`), so the
visual design is preserved pixel-for-pixel.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve the production build locally
```

## What changed vs. the plain HTML/JS site

- **Home, Timer**: rebuilt as idiomatic React components/hooks (this is
  where your two reported problems lived — the cube and the timer — so
  these got a full, from-scratch React implementation rather than a
  wrapper around the old script).
  - `src/components/CubeCanvas.jsx` mounts/destroys a `CubeEngine`
    (the original `cube-engine.js`, now importing `three`/`gsap` from
    npm instead of `window.THREE`/`window.gsap`) on React's lifecycle —
    this is the fix for the cube that used to disappear: there's now
    exactly one place that constructs the engine, tied to mount/unmount,
    so there's no way to end up with a page that forgot to import it or
    that double-instantiates it.
  - `src/pages/Timer.jsx` + `ClassicPanel` / `AlgTrainingPanel` /
    `FriendRacePanel` reimplement all three timer modes with real React
    state, including the press-and-hold-to-ready mechanic (hold ≥400ms →
    turns green → release to start) that was missing before, and a
    friend-race mode where Q/P genuinely do something.
- **Learn, Beginner, Advanced, Pro**: these pages were not reported
  broken, and are large data-heavy pages (algorithm libraries, CFOP
  cases, etc.). To avoid re-typing hundreds of cases by hand and risking
  typos, their original markup is imported as a raw HTML string
  (`src/pages/content/*.html`, extracted from your `<main>` sections,
  with internal links repointed from `learn.html` etc. to the React
  Router paths `/learn` etc.) and mounted once per page visit. Their
  original scripts (`learn-cube.js`, `beginner-cube.js`,
  `advanced-cube.js`, `pro-cube.js`, `algo-search.js`) were converted
  from "run on `DOMContentLoaded`" into exported `init()`/`cleanup()`
  functions that a `useEffect` calls — same logic, same DOM
  manipulation, just wired into React's mount/unmount instead of a
  page-load event that only fires once per full page load (which
  doesn't happen in an SPA).
- **i18n.js** (the language switcher) was **not** ported — it was a
  layer of complexity unrelated to your two complaints, and porting it
  faithfully would have meant touching every page's text. The toggle in
  the navbar doesn't appear in this rewrite. Easy to add back if you
  want it; just say so.
- **Theme toggle & mobile nav** were rebuilt in `Layout.jsx` with React
  state instead of imperative DOM toggling.

## Known trade-off

`Learn`/`Beginner`/`Advanced`/`Pro` use `dangerouslySetInnerHTML` for
their main content instead of hand-converted JSX. This keeps every bit
of your original markup/design exactly as-is and avoids introducing new
typos across ~80KB of HTML, but it does mean those four pages aren't
"idiomatic React" the way Home/Timer are — they're the original
DOM-scripts running inside a React shell. If you'd like them fully
converted to native React components (props/state driving the
algorithm cards instead of imperative `appendChild`), that's a
follow-up job — say the word.

## Deploying

This is a client-side-routed SPA (`react-router-dom`'s `BrowserRouter`).
Vite's own `dev`/`preview` servers already fall back to `index.html` for
unknown paths, so `npm run dev`/`preview` just works. If you deploy the
`dist/` build to a plain static host, make sure it has an SPA fallback
rule (e.g. Netlify's `_redirects` with `/* /index.html 200`, or nginx's
`try_files $uri /index.html;`) or deep links like `/timer` will 404 on
refresh.
