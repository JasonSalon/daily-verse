import type { Verse } from '@/data/verses';

// Each scene ships as:
//   public/<name>-<size>.jpg          (still / poster)
//   public/<name>-wind-<size>.mp4     (looping breeze)
// Light scenes switch the UI to dark ink via the .scene-light class in index.css.
export type Scene = { name: string; light: boolean };

export const SCENES: Scene[] = [
  { name: 'painted-meadow', light: true },
  { name: 'painted-path', light: true },
  { name: 'painted-shepherd', light: true },
  { name: 'painted-boat', light: true },
  { name: 'painted-olive', light: true },
  { name: 'painted-harvest', light: true }
];

/** Keyword themes → scene index. First match wins (more specific themes first). */
const THEMES: { keys: string[]; index: number }[] = [
  { keys: ['shepherd', 'sheep', 'flock', 'pasture', 'lamb'], index: 2 },
  { keys: ['fishers', 'fisherman', 'fishes', 'boat', 'ship', 'ships', 'sea', 'seas', 'waters', 'storm', 'tempest'], index: 3 },
  { keys: ['olive', 'gethsemane', 'olives'], index: 4 },
  {
    keys: ['harvest', 'wheat', 'reap', 'reaper', 'sow', 'sower', 'seed', 'dove', 'holy ghost', 'spirit of god'],
    index: 5
  },
  {
    keys: ['cross', 'crucify', 'crucified', 'calvary', 'golgotha', 'blood of', 'rose again'],
    index: 0
  },
  {
    keys: ['path', 'paths', 'way', 'walk', 'walketh', 'follow', 'lead', 'leadeth', 'guide', 'footsteps'],
    index: 1
  },
  { keys: ['garden', 'tree', 'trees', 'branch', 'vine', 'vineyard'], index: 4 },
  { keys: ['flower', 'flowers', 'lily', 'lilies', 'field', 'fields', 'grass'], index: 0 }
];

function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Best-matching scene index for a verse; falls back to a stable hash. */
export function sceneIndexForVerse(verse: Pick<Verse, 'ref' | 'text'>): number {
  const hay = `${verse.ref} ${verse.text}`.toLowerCase();
  const hit = THEMES.find(t => t.keys.some(k => hay.includes(k)));
  if (hit) return hit.index;
  return hash(verse.ref) % SCENES.length;
}

/** Scene for today’s verse; `skip` cycles wallpapers from that match. */
export const sceneFor = (verse: Pick<Verse, 'ref' | 'text'>, skip = 0) =>
  SCENES[(sceneIndexForVerse(verse) + skip) % SCENES.length];
