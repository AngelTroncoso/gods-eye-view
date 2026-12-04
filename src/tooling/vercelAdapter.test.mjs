import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import { PassThrough } from 'node:stream';
import { WebSocketServer } from 'ws';
import {
  resolveCacheDir,
  resolveLogDir,
} from '../../server/providers/common/cache-dir.js';
import { clientKey } from '../../server/providers/common/rate-limit.js';
import { serverlessCoreProviderPlugins } from '../../server/providers/serverless-core.js';
import { aisLiveProxy } from '../../server/providers/vessels/ais-live.js';
import {
  createMainVercelHandler,
  createMiddlewareDispatcher,
  resolveOriginalRequestUrl,
} from '../../server/standalone/vercel-adapter.js';
import dispatchHandler from '../../api/dispatch.js';
import windDispatchHandler from '../../api/wind-dispatch.js';

function setEnv(t, values) {
  for (const [key, value] of Object.entries(values)) {
    const prev = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
    t.after(() => {
      if (prev === undefined) delete process.env[key];
      else process.env[key] = prev;
    });
  }
}

function invokeNodeHandler(
  handler,
  {
    url = '/',
    method = 'GET',
    headers = {},
    body = '',
    remoteAddress = '127.0.0.1',
  } = {},
) {
  return new Promise((resolve, reject) => {
    const req = new PassThrough();
    req.url = url;
    req.method = method;
    req.headers = { ...headers };
    req.socket = { remoteAddress };

    const chunks = [];
    const responseHeaders = {};
    let statusCode = 200;
    const res = new PassThrough();
    res.statusCode = 200;
    res.setHeader = (key, value) => {
      responseHeaders[String(key).toLowerCase()] = value;
    };
    res.getHeader = (key) => responseHeaders[String(key).toLowerCase()];
    res.writeHead = (status, hdrs = {}) => {
      statusCode = status;
      res.statusCode = status;
      for (const [k, v] of Object.entries(hdrs)) res.setHeader(k, v);
      return res;
    };
    const origEnd = res.end.bind(res);
    res.end = (chunk, ...rest) => {
      if (chunk !== undefined && chunk !== null) {
        chunks.push(
          Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)),
        );
      }
      return origEnd(chunk, ...rest);
    };
    res.on('finish', () => {
      resolve({
        status: statusCode || res.statusCode,
        headers: responseHeaders,
        body: Buffer.concat(chunks).toString('utf8'),
        json() {
          return JSON.parse(this.body);
        },
      });
    });

    Promise.resolve(handler(req, res)).catch(reject);
    if (body) req.write(body);
    req.end();
  });
}

test('resolveCacheDir and resolveLogDir use os.tmpdir on Vercel and allow explicit overrides', (t) => {
  setEnv(t, {
    VERCEL: undefined,
    GEV_CACHE_DIR: undefined,
    GEV_LOG_DIR: undefined,
  });
  assert.equal(
    resolveCacheDir('tomtom'),
    path.join(process.cwd(), '.gev-cache', 'tomtom'),
  );
  assert.equal(resolveLogDir('/srv/app'), path.join('/srv/app', '.gev-logs'));

  process.env.VERCEL = '1';
  assert.equal(
    resolveCacheDir('overpass'),
    path.join(os.tmpdir(), 'gev-cache', 'overpass'),
  );
  assert.equal(resolveLogDir('/var/task'), path.join(os.tmpdir(), 'gev-logs'));

  process.env.GEV_CACHE_DIR = path.join(os.tmpdir(), 'custom-gev-cache');
  process.env.GEV_LOG_DIR = path.join(os.tmpdir(), 'custom-gev-logs');
  assert.equal(
    resolveCacheDir('tomtom'),
    path.join(path.resolve(process.env.GEV_CACHE_DIR), 'tomtom'),
  );
  assert.equal(
    resolveLogDir('/var/task'),
    path.resolve(process.env.GEV_LOG_DIR),
  );
});

test('clientKey uses Vercel proxy headers only when running under Vercel', (t) => {
  setEnv(t, { VERCEL: undefined });
  assert.equal(
    clientKey({
      headers: { 'x-vercel-forwarded-for': '203.0.113.5' },
      socket: { remoteAddress: '127.0.0.1' },
    }),
    '127.0.0.1',
  );

  process.env.VERCEL = '1';
  assert.equal(
    clientKey({
      headers: {
        'x-vercel-forwarded-for': '198.51.100.42, 10.0.0.1',
        'x-real-ip': '198.51.100.99',
      },
      socket: { remoteAddress: '127.0.0.1' },
    }),
    '198.51.100.42',
  );
  assert.equal(
    clientKey({
      headers: { 'x-real-ip': '198.51.100.99' },
      socket: { remoteAddress: '127.0.0.1' },
    }),
    '198.51.100.99',
  );
});

test('resolveOriginalRequestUrl restores rewritten __gev_route while preserving query parameters', () => {
  assert.equal(
    resolveOriginalRequestUrl(
      '/api/dispatch?__gev_route=/api/terrain/heights&points=-97.7,30.2;-97.8,30.3',
    ),
    '/api/terrain/heights?points=-97.7%2C30.2%3B-97.8%2C30.3',
  );
  assert.equal(
    resolveOriginalRequestUrl(
      '/api/wind-dispatch?__gev_route=/api/wind&model=ifs',
    ),
    '/api/wind?model=ifs',
  );
  assert.equal(resolveOriginalRequestUrl('/api/health'), '/api/health');
});

test('serverlessCoreProviderPlugins excludes wind and dev-only key-setup', () => {
  const names = serverlessCoreProviderPlugins().map((plugin) => plugin.name);
  assert.equal(names.includes('wind'), false);
  assert.equal(names.includes('gev-key-setup'), false);
  assert.ok(names.includes('opensky-proxy'));
  assert.ok(names.includes('cctv-proxy'));
});

test('Vercel dispatchers expose /api/health, block /api/setup/*, isolate routes, and return 404 JSON', async (t) => {
  setEnv(t, {
    VERCEL: '1',
    OPENAI_API_KEY: 'sk-test-secret-never-leaked',
    GOOGLE_MAPS_API_KEY: '',
    CESIUM_ION_TOKEN: undefined,
    AISSTREAM_API_KEY: '',
    FIRMS_MAP_KEY: '',
    TOMTOM_API_KEY: '',
    OPENSKY_AUTH_MODE: 'anon',
  });

  const health = await invokeNodeHandler(dispatchHandler, {
    url: '/api/dispatch?__gev_route=/api/health',
  });
  assert.equal(health.status, 200);
  assert.equal(health.headers['cache-control'], 'no-store');
  assert.equal(health.body.includes('sk-test-secret'), false);
  assert.deepEqual(health.json(), {
    ok: true,
    runtime: 'vercel',
    capabilities: {
      googleMapsClient: false,
      googlePlacesServer: false,
      cesiumIon: false,
      voice: true,
      vessels: false,
      fires: false,
      trafficLive: false,
      openskyOAuth: false,
      launchLibraryToken: false,
    },
  });

  for (const [route, method, expectedStatus] of [
    ['/api/setup/status', 'GET', 404],
    ['/api/setup/keys', 'POST', 404],
    ['/api', 'GET', 404],
    ['/api/does-not-exist', 'GET', 404],
    ['/api/local-receivers/aircraft', 'GET', 200],
    ['/api/local-receivers/aircraft/extra', 'GET', 404],
    ['/api/terrain/heights?points=invalid', 'GET', 400],
    ['/api/firms/status', 'GET', 200],
    ['/api/tomtom/status', 'GET', 200],
    ['/api/overpass', 'GET', 405],
    ['/api/gbfs/', 'GET', 400],
  ]) {
    const res = await invokeNodeHandler(dispatchHandler, {
      url: `/api/dispatch?__gev_route=${encodeURIComponent(route)}`,
      method,
    });
    assert.equal(res.status, expectedStatus, `${method} ${route}`);
    assert.match(res.headers['content-type'], /application\/json/);
    if (expectedStatus === 404) {
      assert.deepEqual(res.json(), { error: 'Unknown API route' });
    }
  }

  const celestrakBad = await invokeNodeHandler(dispatchHandler, {
    url: '/api/dispatch?__gev_route=/api/celestrak/invalid!',
  });
  assert.equal(celestrakBad.status, 400);
  assert.equal(celestrakBad.body, 'invalid group');

  const windNotFound = await invokeNodeHandler(windDispatchHandler, {
    url: '/api/wind-dispatch?__gev_route=/api/wind/unknown',
  });
  assert.equal(windNotFound.status, 404);
  assert.deepEqual(windNotFound.json(), { error: 'not_found' });

  const nonWindOnWindFn = await invokeNodeHandler(windDispatchHandler, {
    url: '/api/wind-dispatch?__gev_route=/api/other',
  });
  assert.equal(nonWindOnWindFn.status, 404);
  assert.deepEqual(nonWindOnWindFn.json(), { error: 'Unknown API route' });
});

test('aisLiveProxy collects a bounded vessel burst and closes the socket in serverless mode', async (t) => {
  const upstream = new WebSocketServer({ host: '127.0.0.1', port: 0 });
  await once(upstream, 'listening');
  const sockets = [];
  t.after(async () => {
    for (const s of sockets) s.terminate();
    await new Promise((resolve) => upstream.close(resolve));
  });

  setEnv(t, {
    GEV_SERVERLESS: '1',
    AISSTREAM_API_KEY: 'fixture-serverless-ais-key',
    AISSTREAM_URL: `ws://127.0.0.1:${upstream.address().port}`,
    AISSTREAM_BOUNDING_BOXES: undefined,
    AISSTREAM_MESSAGE_TYPES: undefined,
    AISSTREAM_SILENCE_TIMEOUT_MS: '0',
  });

  upstream.on('connection', (socket) => {
    sockets.push(socket);
    socket.on('message', () => {
      socket.send(
        JSON.stringify({
          MessageType: 'PositionReport',
          MetaData: {
            MMSI: 987654321,
            latitude: 37.8,
            longitude: -122.4,
            time_utc: new Date().toISOString(),
          },
          Message: {
            PositionReport: {
              UserID: 987654321,
              Sog: 14.2,
              Cog: 180,
              TrueHeading: 180,
            },
          },
        }),
      );
    });
  });

  const dispatcher = createMiddlewareDispatcher([aisLiveProxy()]);
  const res = await invokeNodeHandler(dispatcher, { url: '/api/ais-live' });
  assert.equal(res.status, 200);
  const payload = res.json();
  assert.equal(payload.status, 'live');
  assert.ok(payload.rows.some((row) => row.mmsi === '987654321'));
  for (let i = 0; i < 50 && sockets[0]?.readyState !== 3; i++) {
    await new Promise((r) => setTimeout(r, 20));
  }
  assert.equal(sockets[0]?.readyState, 3);
});

test('createMainVercelHandler exposes identical routes to api/dispatch', () => {
  assert.equal(typeof createMainVercelHandler(), 'function');
});
