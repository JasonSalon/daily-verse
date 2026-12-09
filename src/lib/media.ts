// Wind loops live on Cloudflare R2 so git/Netlify stay light.
export const WIND_BASE =
  'https://pub-d5bb6b4a5d4d4279adf3230a03e344aa.r2.dev/public';

export const windUrl = (scene: string, size: string) =>
  `${WIND_BASE}/${scene}-wind-${size}.mp4`;
