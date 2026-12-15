import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Not wrapped in <React.StrictMode> on purpose: several ported page
// scripts (advanced-cube.js, pro-cube.js, beginner-cube.js) build their
// DOM imperatively (appendChild) the first time they run against markup
// injected via dangerouslySetInnerHTML. StrictMode's dev-only double
// effect invocation would double-render those grids; it has no effect
// on the production build either way.
createRoot(document.getElementById('root')).render(<App />);
