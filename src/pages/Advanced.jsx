import { useEffect } from 'react';
import { withBase } from '../lib/with-base.js';
import html from './content/advanced.html?raw';
import { initAdvancedCube, cleanupAdvancedCube } from '../lib/advanced-cube.js';
import { initAlgoSearch } from '../lib/algo-search.js';

export default function Advanced() {
  useEffect(() => {
    // Order matters: algo-search indexes the cards advanced-cube just rendered.
    initAdvancedCube();
    const cleanupSearch = initAlgoSearch();
    return () => {
      cleanupSearch && cleanupSearch();
      cleanupAdvancedCube();
    };
  }, []);

  // eslint-disable-next-line react/no-danger
  return <div dangerouslySetInnerHTML={{ __html: withBase(html) }} />;
}
