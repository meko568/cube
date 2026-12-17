import { useEffect, useRef } from 'react';
import { withBase } from '../lib/with-base.js';
import html from './content/learn.html?raw';
import { initLearnCube } from '../lib/learn-cube.js';

export default function Learn() {
  const containerRef = useRef(null);

  useEffect(() => {
    const cleanup = initLearnCube();
    if (window.location.hash) {
      requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    return cleanup;
  }, []);

  // eslint-disable-next-line react/no-danger
  return <div ref={containerRef} dangerouslySetInnerHTML={{ __html: withBase(html) }} />;
}
