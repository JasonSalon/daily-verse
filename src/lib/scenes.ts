// Each scene ships as public/<name>-<size>.jpg in 9x16, 3x4, 4x3 and 16x9.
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

// Consecutive local days get consecutive scenes, so the background changes every day.
export const sceneFor = (date: Date, skip: number) =>
  SCENES[(Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5) + skip) % SCENES.length];
