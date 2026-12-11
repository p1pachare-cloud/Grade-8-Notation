import { STORY_PANELS, STATIONS } from '../src/data/storyContent.js';
import { PHRASES } from './generate_audio.js';

const titles = new Set([
  ...STORY_PANELS.map((p) => p.title),
  ...STATIONS.map((s) => s.name),
  ...STATIONS.map((s) => s.tag),
  'Cosmic Scale Explorers',
]);

for (const { text } of PHRASES) {
  if (titles.has(text)) {
    console.error(`[audio:verify] Title found in narration phrases: ${text}`);
    process.exit(1);
  }
}

console.log(`[audio:verify] Verified ${PHRASES.length} narration phrases. 0 titles included.`);

