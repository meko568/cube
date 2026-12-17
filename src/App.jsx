import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Learn from './pages/Learn.jsx';
import Beginner from './pages/Beginner.jsx';
import Advanced from './pages/Advanced.jsx';
import Pro from './pages/Pro.jsx';
import Timer from './pages/Timer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

export default function App() {
  return (
    // import.meta.env.BASE_URL mirrors vite.config.js's `base` (e.g. "/cube/"
    // on GitHub Pages, "/" everywhere else) so router paths line up with
    // wherever the app is actually served from.
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/beginner" element={<Beginner />} />
          {/* Common misspelling — send it to the real route instead of a blank page. */}
          <Route path="/begginer" element={<Navigate to="/beginner" replace />} />
          <Route path="/advanced" element={<Advanced />} />
          <Route path="/pro" element={<Pro />} />
          <Route path="/timer" element={<Timer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
