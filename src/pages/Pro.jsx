import { useEffect } from 'react';
import { withBase } from '../lib/with-base.js';
import html from './content/pro.html?raw';
import { initProCube, cleanupProCube } from '../lib/pro-cube.js';

export default function Pro() {
  useEffect(() => {
    initProCube();
    return () => cleanupProCube();
  }, []);

  // eslint-disable-next-line react/no-danger
  return <div dangerouslySetInnerHTML={{ __html: withBase(html) }} />;
}
