import { apiNotFoundPlugin } from './api-not-found.js';
import { defaultSourceRoot } from '../providers/common/source-root.js';
import { serverlessCoreProviderPlugins } from '../providers/serverless-core.js';

function isConfiguredEnv(value) {
  const text = String(value || '').trim();
  return text.length > 0 && !/^(your_|replace_|example|changeme)/i.test(text);
}

/** Health and capability-presence probe for hosted deployments (no secrets). */
export function apiHealthPlugin() {
  const handler = (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      });
      res.end(JSON.stringify({ error: 'Method Not Allowed' }));
      return;
    }
    const payload = {
      ok: true,
      runtime: process.env.VERCEL === '1' ? 'vercel' : 'node',
      capabilities: {
        googleMapsClient: isConfiguredEnv(process.env.GOOGLE_MAPS_API_KEY),
        googlePlacesServer: isConfiguredEnv(
          process.env.GOOGLE_MAPS_SERVER_API_KEY ||
            process.env.GOOGLE_MAPS_API_KEY,
        ),
        cesiumIon: isConfiguredEnv(process.env.CESIUM_ION_TOKEN),
        voice: isConfiguredEnv(process.env.OPENAI_API_KEY),
        vessels: isConfiguredEnv(process.env.AISSTREAM_API_KEY),
        fires: isConfiguredEnv(process.env.FIRMS_MAP_KEY),
        trafficLive: isConfiguredEnv(process.env.TOMTOM_API_KEY),
        openskyOAuth:
          isConfiguredEnv(process.env.OPENSKY_CLIENT_ID) &&
          isConfiguredEnv(process.env.OPENSKY_CLIENT_SECRET),
        launchLibraryToken: isConfiguredEnv(process.env.LL2_API_TOKEN),
      },
    };
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(req.method === 'HEAD' ? undefined : JSON.stringify(payload));
  };

  const install = (server) => {
    server.middlewares.use('/api/health', handler);
  };

  return {
    name: 'gev-api-health',
    configureServer: install,
    configurePreviewServer: install,
  };
}

/**
 * Reconstruct the original request path + query when Vercel rewrites `/api/...`
 * with `?__gev_route=...`.
 */
export function resolveOriginalRequestUrl(rawUrl) {
  const parsed = new URL(rawUrl || '/', 'http://localhost');
  const routed = parsed.searchParams.get('__gev_route');
  if (typeof routed === 'string' && routed.length > 0) {
    parsed.searchParams.delete('__gev_route');
    const pathname = routed.startsWith('/') ? routed : `/${routed}`;
    const query = parsed.searchParams.toString();
    return query ? `${pathname}?${query}` : pathname;
  }
  return `${parsed.pathname}${parsed.search}`;
}

function normalizePrefix(prefix) {
  const raw = String(prefix || '/');
  if (raw.length > 1 && raw.endsWith('/')) return raw.slice(0, -1);
  return raw || '/';
}

function matchPrefix(pathname, prefix) {
  if (prefix === '/') return pathname || '/';
  if (pathname === prefix) return '/';
  if (pathname.startsWith(`${prefix}/`)) {
    return pathname.slice(prefix.length) || '/';
  }
  return null;
}

/** Collect Connect-style middleware mounts from preview-enabled plugins only. */
export function collectPreviewRoutes(plugins) {
  const routes = [];
  const server = {
    httpServer: null,
    middlewares: {
      use(prefix, handler) {
        if (typeof prefix === 'function') {
          routes.push({ prefix: '/', handler: prefix });
          return;
        }
        if (typeof handler !== 'function') return;
        routes.push({ prefix: normalizePrefix(prefix), handler });
      },
    },
  };
  for (const plugin of plugins) {
    if (typeof plugin?.configurePreviewServer === 'function') {
      plugin.configurePreviewServer(server);
    }
  }
  return routes;
}

async function runConnectMiddleware(handler, req, res) {
  let advanced = false;
  let settled = false;
  return new Promise((resolve, reject) => {
    const finishListener = () => complete('handled');
    const cleanup = () => {
      res.removeListener?.('finish', finishListener);
      res.removeListener?.('close', finishListener);
    };
    const complete = (outcome) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(outcome);
    };
    const fail = (err) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(err);
    };
    const next = (err) => {
      advanced = true;
      if (err) fail(err);
      else complete('next');
    };

    res.once?.('finish', finishListener);
    res.once?.('close', finishListener);

    Promise.resolve()
      .then(() => handler(req, res, next))
      .then(() => {
        if (advanced || settled) return;
        if (res.writableEnded || typeof res.once !== 'function') {
          complete('handled');
        }
      })
      .catch(fail);
  });
}

/**
 * Wrap an ordered list of Vite provider plugins into a Node HTTP `(req, res)`
 * handler suitable for Vercel Serverless Functions.
 */
export function createMiddlewareDispatcher(plugins) {
  const routes = collectPreviewRoutes(plugins);

  return async function dispatchRequest(req, res) {
    const originalUrl = resolveOriginalRequestUrl(req.url);
    const parsedOriginal = new URL(originalUrl, 'http://localhost');

    try {
      for (const route of routes) {
        const mountedPathname = matchPrefix(
          parsedOriginal.pathname,
          route.prefix,
        );
        if (mountedPathname === null) continue;

        req.url = `${mountedPathname}${parsedOriginal.search}`;
        const outcome = await runConnectMiddleware(route.handler, req, res);
        if (outcome === 'handled' || res.writableEnded || res.headersSent) {
          return;
        }
        req.url = originalUrl;
      }

      if (!res.headersSent && !res.writableEnded) {
        res.writeHead(404, {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
        });
        res.end(JSON.stringify({ error: 'Unknown API route' }));
      }
    } catch {
      if (!res.headersSent && !res.writableEnded) {
        res.writeHead(500, {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
        });
        res.end(JSON.stringify({ error: 'Internal proxy error' }));
      }
    } finally {
      req.url = originalUrl;
    }
  };
}

/** Create the main Vercel API dispatcher (all data providers except WASM wind). */
export function createMainVercelHandler({
  sourceRoot = defaultSourceRoot,
} = {}) {
  return createMiddlewareDispatcher([
    ...serverlessCoreProviderPlugins({ sourceRoot }),
    apiHealthPlugin(),
    apiNotFoundPlugin(),
  ]);
}
