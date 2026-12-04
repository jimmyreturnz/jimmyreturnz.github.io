import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ASSETS = resolve(process.cwd(), '../assets');
export const hasAsset = (path: string) => existsSync(resolve(ASSETS, path));

export function audioSources(base: string) {
  return [
    { file: `audio/${base}.m4a`, type: 'audio/mp4' },
    { file: `audio/${base}.opus`, type: 'audio/ogg; codecs=opus' },
    { file: `audio/${base}.mp3`, type: 'audio/mpeg' },
  ].filter((s) => hasAsset(s.file)).map((s) => ({ src: `/${s.file}`, type: s.type }));
}
