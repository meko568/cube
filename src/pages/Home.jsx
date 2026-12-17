import { Link } from 'react-router-dom';
import CubeCanvas from '../components/CubeCanvas.jsx';
import CountUp from '../components/CountUp.jsx';

const HERO_CUBE_OPTIONS = { cubieSize: 0.95, gap: 0.05, rotationDuration: 0.35, ambient: true };

export default function Home() {
  return (
    <>
      <section className="hero section--xl" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero__grid">
            <div className="hero__content">
              <span className="hero__badge badge badge--info">New: Algorithm 3D Visualizer</span>
              <h1 id="hero-title" className="hero__title display">Master the Cube</h1>
              <p className="hero__subtitle section__subtitle body-lg">Interactive 3D cube visualizations. Real-time algorithm playback. Progressive curriculum from first solve to world-class.</p>
              <div className="hero__cta flex gap-4">
                <Link to="/learn" className="btn btn--primary btn--lg">Start Learning</Link>
                <Link to="/beginner" className="btn btn--outline btn--lg">Beginner Method</Link>
                <Link to="/learn#interactive-cube-title" className="btn btn--outline btn--lg">Try Interactive Cube</Link>
              </div>
              <div className="hero__stats flex gap-8 mt-8">
                <div className="hero__stat">
                  <CountUp target={6} className="hero__stat-number display" />
                  <span className="hero__stat-label caption">Steps to Solve</span>
                </div>
                <div className="hero__stat">
                  <CountUp target={78} className="hero__stat-number display" />
                  <span className="hero__stat-label caption">Algorithms</span>
                </div>
                <div className="hero__stat">
                  <CountUp target={4} className="hero__stat-number display" />
                  <span className="hero__stat-label caption">Skill Levels</span>
                </div>
              </div>
            </div>

            <div className="hero__visual" aria-hidden="true">
              <div className="cube-canvas-wrapper">
                <CubeCanvas
                  className="cube-canvas"
                  ariaLabel="Interactive 3D Rubik's Cube"
                  options={HERO_CUBE_OPTIONS}
                  onClick={(engine) => engine && engine.scramble(12)}
                />
                <div className="cube-canvas__overlay">
                  <div className="cube-canvas__hint">
                    <kbd className="kbd">Drag</kbd> to rotate
                    <kbd className="kbd">Scroll</kbd> to zoom
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features section--lg section--alt" aria-labelledby="features-title">
        <div className="container">
          <header className="section__header">
            <h2 id="features-title" className="section__title">Why Cubit?</h2>
            <p className="section__subtitle">Built for how people actually learn — visual, interactive, and progressive.</p>
          </header>
          <div className="grid grid--3 stagger">
            <article className="feature-card card">
              <div className="feature-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M3 11h18M11 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 className="feature-card__title card__title">Algorithm 3D Visualizer</h3>
              <p className="feature-card__description card__description">Every algorithm renders as a live 3D cube. Watch moves execute in real-time, scrub through frame-by-frame, see exactly what each turn does.</p>
            </article>

            <article className="feature-card card">
              <div className="feature-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </div>
              <h3 className="feature-card__title card__title">Progressive Curriculum</h3>
              <p className="feature-card__description card__description">Four structured levels: Cube Parts &amp; Notation → Beginner (6 steps) → Advanced CFOP (F2L/OLL/PLL) → Pro (OH, BLD, Finger Tricks).</p>
            </article>

            <article className="feature-card card">
              <div className="feature-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="feature-card__title card__title">Smart Playback Controls</h3>
              <p className="feature-card__description card__description">Adjust speed (0.5×–2×), step forward/back, loop sections, auto-pause on complex triggers. Notation highlights sync with cube animation.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="curriculum section--lg" aria-labelledby="curriculum-title">
        <div className="container">
          <header className="section__header">
            <h2 id="curriculum-title" className="section__title">Learning Path</h2>
            <p className="section__subtitle">Choose your starting point or follow the complete journey.</p>
          </header>
          <div className="grid grid--4 stagger">
            {[
              { to: '/learn', num: '01', title: 'Learn', desc: 'Cube anatomy, notation reference, interactive 3D scene, practice drills.' },
              { to: '/beginner', num: '02', title: 'Beginner', desc: '6-step layer-by-layer method. Daisy → White Cross → Corners → Second Layer → Yellow Cross → PLL.' },
              { to: '/advanced', num: '03', title: 'Advanced', desc: 'Full CFOP: Cross optimization, 42 F2L cases, 57 OLL, 21 PLL. Algorithm library with 3D preview.' },
              { to: '/pro', num: '04', title: 'Pro', desc: 'Finger tricks, One-Handed, Blindfolded (3-Style), COLL/ZBLL, competition prep.' },
            ].map(c => (
              <Link key={c.to} to={c.to} className="curriculum-card card">
                <span className="curriculum-card__number caption">{c.num}</span>
                <h3 className="curriculum-card__title card__title">{c.title}</h3>
                <p className="curriculum-card__description card__description">{c.desc}</p>
                <span className="curriculum-card__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta section--xl section--alt" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-card card">
            <div className="cta-card__content">
              <h2 id="cta-title" className="cta-card__title">Ready for your first solve?</h2>
              <p className="cta-card__description">Start with the fundamentals — cube parts, notation, and your first algorithm — all with interactive 3D guidance.</p>
              <Link to="/learn" className="btn btn--primary btn--lg">Begin Learning Free</Link>
            </div>
            <div className="cta-card__visual" aria-hidden="true">
              <CubeCanvas
                className="cta-cube-canvas"
                ariaLabel="Animated Rubik's Cube"
                options={{ ...HERO_CUBE_OPTIONS }}
                onReady={(engine) => {
                  // Slightly slower ambient spin, matching the original cta-cube.js
                  const speed = 0.001;
                  engine._autoRotate = () => {
                    if (engine._ambientActive) engine.cubeGroup.rotation.y += speed;
                    return false;
                  };
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
