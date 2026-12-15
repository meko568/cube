import { useEffect } from 'react';
import { withBase } from '../lib/with-base.js';
import html from './content/beginner.html?raw';
import { initBeginnerCube } from '../lib/beginner-cube.js';
import { initLearnCube } from '../lib/learn-cube.js';

export default function Beginner() {
  useEffect(() => {
    // Same order as the original <script> tags: beginner-cube.js, then learn-cube.js.
    const cleanup1 = initBeginnerCube();
    const cleanup2 = initLearnCube();
    return () => {
      cleanup1 && cleanup1();
      cleanup2 && cleanup2();
    };
  }, []);

  // eslint-disable-next-line react/no-danger
  return <div dangerouslySetInnerHTML={{ __html: withBase(html) }} />;
}
