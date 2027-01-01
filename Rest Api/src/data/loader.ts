import { promises as fs, existsSync } from 'fs';
import path from 'path';

/**
 * Single source of truth for every dataset: the repo-root folders
 * (Airports/, Airlines/, ...). In dev (ts-node / ts-jest) the file resolves
 * from src/data; `npm run build` copies it to dist/data and that wins.
 */
export function resolveDataFile(rootRelPath: string, destFileName: string, envVar: string): string {
  const candidates = [
    process.env[envVar],
    path.join(__dirname, destFileName),
    path.join(__dirname, '..', '..', '..', rootRelPath),
  ].filter(Boolean) as string[];
  return candidates.find((p) => existsSync(p)) ?? candidates[0];
}

/** Returns a memoized loader that parses the dataset once, then caches it. */
export function loadJson<T>(rootRelPath: string, destFileName: string, envVar: string): () => Promise<T> {
  let cache: T | null = null;
  return async () => {
    if (cache) return cache;
    const raw = await fs.readFile(resolveDataFile(rootRelPath, destFileName, envVar), 'utf8');
    cache = JSON.parse(raw) as T;
    return cache;
  };
}
