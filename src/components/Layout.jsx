import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { safeGet, safeSet } from '../lib/safe-storage.js';

const NAV_LINKS = [
  { to: '/learn', label: 'Learn' },
  { to: '/beginner', label: 'Beginner' },
  { to: '/advanced', label: 'Advanced' },
  { to: '/pro', label: 'Pro' },
  { to: '/timer', label: 'Timer' },
];

function useTheme() {
  const [theme, setTheme] = useState(() => safeGet('cubit_theme') || 'dark');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    safeSet('cubit_theme', theme);
  }, [theme]);
  return [theme, setTheme];
}

export default function Layout() {
  const [theme, setTheme] = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(false);
  const mobileNavRef = useRef(null);
  const mobileOpenFrame = useRef(null);
  const hasOpenedMobileNav = useRef(false);

  useEffect(() => {
    document.body.classList.toggle('nav-open', mobileOpen);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen || !hasOpenedMobileNav.current) return undefined;

    const panel = mobileNavRef.current?.querySelector('.mobile-nav__panel');
    if (!panel) {
      setMobileVisible(false);
      return undefined;
    }

    let hidden = false;
    const hideNav = (event) => {
      if (event && (event.target !== panel || event.propertyName !== 'transform')) return;
      if (hidden) return;
      hidden = true;
      window.clearTimeout(hideTimeout);
      panel.removeEventListener('transitionend', hideNav);
      setMobileVisible(false);
    };
    const hideTimeout = window.setTimeout(() => hideNav(), 400);
    panel.addEventListener('transitionend', hideNav);

    return () => {
      window.clearTimeout(hideTimeout);
      panel.removeEventListener('transitionend', hideNav);
    };
  }, [mobileOpen]);

  useEffect(() => () => {
    if (mobileOpenFrame.current !== null) {
      window.cancelAnimationFrame(mobileOpenFrame.current);
    }
  }, []);

  function openMobileNav() {
    if (mobileOpen || mobileOpenFrame.current !== null) return;
    setMobileVisible(true);
    mobileOpenFrame.current = window.requestAnimationFrame(() => {
      const panel = mobileNavRef.current?.querySelector('.mobile-nav__panel');
      if (panel) void panel.offsetWidth;
      hasOpenedMobileNav.current = true;
      setMobileOpen(true);
      mobileOpenFrame.current = null;
    });
  }

  function closeMobileNav() {
    if (mobileOpenFrame.current !== null) {
      window.cancelAnimationFrame(mobileOpenFrame.current);
      mobileOpenFrame.current = null;
      setMobileVisible(false);
    }
    setMobileOpen(false);
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>

      <header className="navbar" role="banner">
        <div className="container navbar__inner">
          <Link to="/" className="navbar__brand" aria-label="Cubit — Home">
            <svg className="navbar__logo" viewBox="0 0 32 32" fill="none" aria-hidden="true" width="32" height="32">
              <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2"/>
              <path d="M4 12h24M4 20h24M12 4v24M20 4v24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className="navbar__title">Cubit</span>
          </Link>

          <nav className="navbar__nav" role="navigation" aria-label="Main navigation">
            <ul className="navbar__list">
              {NAV_LINKS.map(l => (
                <li key={l.to}>
                  <NavLink to={l.to} className={({ isActive }) => 'navbar__link' + (isActive ? ' navbar__link--active' : '')}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <button
              className="navbar__burger"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobileNav"
              onClick={openMobileNav}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" width="22" height="22">
                <path d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
            <button
              className="theme-toggle"
              aria-label="Toggle theme"
              aria-pressed={theme === 'light'}
              onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
            >
              <svg className="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" width="20" height="20">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
              </svg>
              <svg className="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" width="20" height="20">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-nav${mobileOpen ? ' is-open' : ''}`}
        id="mobileNav"
        ref={mobileNavRef}
        hidden={!mobileVisible}
      >
        <div className="mobile-nav__backdrop" onClick={closeMobileNav} />
        <nav className="mobile-nav__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-nav__head">
            <Link to="/" className="mobile-nav__brand" onClick={closeMobileNav}>
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" width="24" height="24">
                <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2"/>
                <path d="M4 12h24M4 20h24M12 4v24M20 4v24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span>Cubit</span>
            </Link>
            <button className="mobile-nav__close" aria-label="Close menu" onClick={closeMobileNav}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" width="22" height="22">
                <path d="M6 6l12 12M18 6L6 18"/>
              </svg>
            </button>
          </div>
          <ul className="mobile-nav__list">
            <li><Link to="/" className="mobile-nav__link" onClick={closeMobileNav}>Home</Link></li>
            {NAV_LINKS.map(l => (
              <li key={l.to}>
                <Link to={l.to} className="mobile-nav__link" onClick={closeMobileNav}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <main id="main" role="main">
        <Outlet />
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <Link to="/" className="footer__logo" aria-label="Cubit — Home">
                <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" width="32" height="32">
                  <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2"/>
                  <path d="M4 12h24M4 20h24M12 4v24M20 4v24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span>Cubit</span>
              </Link>
              <p className="footer__tagline">Interactive Rubik's Cube learning for every level.</p>
            </div>
            <nav className="footer__nav" aria-label="Footer navigation">
              <div className="footer__nav-group">
                <h4 className="footer__nav-title caption">Learn</h4>
                <ul className="footer__nav-list">
                  <li><Link to="/learn" className="footer__nav-link">Cube Parts &amp; Notation</Link></li>
                  <li><Link to="/beginner" className="footer__nav-link">Beginner Method</Link></li>
                  <li><Link to="/advanced" className="footer__nav-link">Advanced CFOP</Link></li>
                  <li><Link to="/pro" className="footer__nav-link">Pro Techniques</Link></li>
                </ul>
              </div>
              <div className="footer__nav-group">
                <h4 className="footer__nav-title caption">Resources</h4>
                <ul className="footer__nav-list">
                  <li><Link to="/timer" className="footer__nav-link">Practice Timer</Link></li>
                </ul>
              </div>
            </nav>
          </div>
          <div className="footer__bottom">
            <p className="footer__copyright">© 2025 Cubit. Built for cubers, by cubers.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
