import os from 'node:os';
import path from 'node:path';

/**
 * Resolve a writable cache directory.
 *
 * Local runs keep `.gev-cache` under `process.cwd()` to preserve existing
 * disk-cache expectations. Serverless hosts (such as Vercel, where `/var/task`
 * is read-only) fall back to the OS temp directory unless `GEV_CACHE_DIR`
 * overrides the location explicitly.
 *
 * @param {...string} subpaths
 * @returns {string}
 */
export function resolveCacheDir(...subpaths) {
  const override = String(process.env.GEV_CACHE_DIR || '').trim();
  const base = override
    ? path.resolve(override)
    : process.env.VERCEL === '1'
      ? path.join(os.tmpdir(), 'gev-cache')
      : path.join(process.cwd(), '.gev-cache');
  return path.join(base, ...subpaths);
}

/**
 * Resolve a writable debug-log directory.
 *
 * @param {string} sourceRoot
 * @returns {string}
 */
export function resolveLogDir(sourceRoot = process.cwd()) {
  const override = String(process.env.GEV_LOG_DIR || '').trim();
  if (override) return path.resolve(override);
  if (process.env.VERCEL === '1') {
    return path.join(os.tmpdir(), 'gev-logs');
  }
  return path.join(sourceRoot, '.gev-logs');
}
