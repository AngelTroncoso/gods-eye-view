# Deploying God's Eye View on Vercel

God's Eye View runs on Vercel out of the box with **zero API keys required** for the baseline globe (Esri World Imagery + keyless terrain + OSM fallback, flights, military traffic, satellites, earthquakes, CCTV, ALPR, radio, transit, bikeshare, OSRM directions, launches, wind, weather, and cyclones).

## How the Vercel architecture works

- **Static frontend (`dist/`):** Built by `npm run build` (`vite build`), serving the CesiumJS globe, 3D aircraft models, bundled datasets, and event packs.
- **Serverless API proxy (`api/dispatch.js` & `api/wind-dispatch.js`):**
  - Uses only **2 Vercel Serverless Functions** (compatible with both **Hobby Free** and **Pro** plans).
  - `api/dispatch.js` mounts the Connect-compatible data provider middlewares (`server/providers/serverless-core.js`), `/api/health`, and the `/api` 404 fallback — deliberately excluding dev-only `/api/setup/*` (`Provider Settings`).
  - `api/wind-dispatch.js` isolates `/api/wind` and the ~40 MB `@meri-imperiumi/eccodes-wasm` GRIB2 decoder so all other API routes keep fast cold starts.
  - Ephemeral disk caches (`.gev-cache`) and voice debug logs (`.gev-logs`) automatically route to `os.tmpdir()` (`/tmp`) when `VERCEL=1`, or `GEV_CACHE_DIR` / `GEV_LOG_DIR` if overridden.
  - Rate limiting (`GEV_RATELIMIT_OPENAI_PER_MIN`, `GEV_RATELIMIT_GOOGLE_PER_MIN`) reads Vercel's edge-verified `x-vercel-forwarded-for` / `x-real-ip` headers so per-visitor limits work behind the Vercel proxy.

## 1. Deploy via CLI or GitHub

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FAngelTroncoso%2Fgods-eye-view)

Or with Vercel CLI:

```bash
npm ci
npx vercel
npx vercel --prod
```

Recommended Vercel Project Settings:
- **Node.js Version:** `24.x` (matches CI and `package.json` `engines`).
- **Framework Preset:** `Vite` (detected automatically via `vercel.json`).

## 2. Optional Environment Variables on Vercel

Add any optional keys in **Vercel Project → Settings → Environment Variables**:

| Variable | Scope | Notes |
| --- | --- | --- |
| `CESIUM_ION_TOKEN` | Build + Runtime | Free `assets:read` token for ion-hosted Google 3D Tiles & World Terrain. **Restrict allowed URLs** to your Vercel domain. Requires a redeploy after changing. |
| `GOOGLE_MAPS_API_KEY` | Build + Runtime | Browser-exposed Map Tiles / Geocoding key. **Restrict HTTP referrers** to `https://your-app.vercel.app/*` and set Google Cloud billing alerts. Requires a redeploy after changing. |
| `GOOGLE_MAPS_SERVER_API_KEY` | Runtime only | Optional IP/API-restricted Google key used server-side for Places & Street View fallback. |
| `OPENAI_API_KEY` | Runtime only | Enables `GEV MIC` Realtime voice control and HUD AI summaries. **Strongly recommended:** set `GEV_RATELIMIT_OPENAI_PER_MIN=30` and OpenAI platform usage limits on public deployments. |
| `AISSTREAM_API_KEY` | Runtime only | Enables live global AIS vessel snapshots via bounded burst collection per refresh window. |
| `FIRMS_MAP_KEY` | Runtime only | Enables NASA FIRMS 24h active fire detections. |
| `TOMTOM_API_KEY` | Runtime only | Enables live TomTom traffic flow speeds & congestion coloring (`TOMTOM_DAILY_TILE_BUDGET` defaults to `6000`). |
| `OPENSKY_CLIENT_ID` / `OPENSKY_CLIENT_SECRET` | Runtime only | Higher OpenSky polling credits (falls back to anonymous + `adsb.lol` automatically when unset or rate-limited). |
| `LL2_API_TOKEN` | Runtime only | Higher Launch Library 2 quota. |
| `GEV_RATELIMIT_OPENAI_PER_MIN` | Runtime only | Per-IP requests/min guard on `/api/realtime/token` & `/api/openai/hud-summary` (recommended: `10`–`30` on public Vercel apps). |
| `GEV_RATELIMIT_GOOGLE_PER_MIN` | Runtime only | Per-IP requests/min guard on `/api/google/*` (recommended: `30`–`60` on public Vercel apps). |

> [!WARNING]
> Because a public Vercel URL is reachable from the internet, **never deploy `OPENAI_API_KEY` or metered `GOOGLE_MAPS_API_KEY` without provider-side spending caps, URL referrer restrictions, and `GEV_RATELIMIT_*` throttles** (or Vercel Deployment Protection / Authentication). See [SECURITY.md](../SECURITY.md).

## 3. Health Check

After deploying, verify the deployment and see which capabilities are active (boolean presence only, never secrets):

```text
GET https://your-deployment.vercel.app/api/health
```
