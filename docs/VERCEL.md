# Desplegar God's Eye View en Vercel

God's Eye View funciona en Vercel desde el primer momento con **cero claves API requeridas** para el globo base (imágenes satelitales Esri World Imagery + terreno sin clave + respaldo OSM, vuelos, tráfico militar, satélites, terremotos, cámaras CCTV, ALPR, radio, transporte público, bicicletas compartidas, rutas OSRM, lanzamientos espaciales, viento, clima observado y ciclones), y arranca directamente con la interfaz **100 % en español**.

## Cómo funciona la arquitectura en Vercel

- **Frontend estático (`dist/`):** Generado con `npm run build` (`vite build`), sirviendo el globo CesiumJS, modelos 3D de aeronaves, conjuntos de datos locales y paquetes de eventos.
- **Proxy API serverless (`api/dispatch.js` y `api/wind-dispatch.js`):**
  - Utiliza únicamente **2 Funciones Serverless de Vercel** (compatible tanto con el plan **Hobby gratuito** como con **Pro**).
  - `api/dispatch.js` monta los middlewares de proveedores de datos compatibles con Connect (`server/providers/serverless-core.js`), `/api/health` y la respuesta 404 para `/api/*`, excluyendo deliberadamente las rutas exclusivas de desarrollo `/api/setup/*` (`Configuración de proveedores`).
  - `api/wind-dispatch.js` aísla `/api/wind` y el decodificador GRIB2 `@meri-imperiumi/eccodes-wasm` (~40 MB) para que el resto de las rutas API mantengan arranques en frío rápidos.
  - Las cachés efímeras en disco (`.gev-cache`) y los registros de depuración de voz (`.gev-logs`) se redirigen automáticamente a `os.tmpdir()` (`/tmp`) cuando `VERCEL=1`, o a `GEV_CACHE_DIR` / `GEV_LOG_DIR` si se especifican manualmente.
  - El límite de tasa (`GEV_RATELIMIT_OPENAI_PER_MIN`, `GEV_RATELIMIT_GOOGLE_PER_MIN`) lee las cabeceras verificadas por el edge de Vercel (`x-vercel-forwarded-for` / `x-real-ip`) para aplicar límites por visitante detrás del proxy de Vercel.

## 1. Desplegar mediante CLI o GitHub

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FAngelTroncoso%2Fgods-eye-view)

O usando Vercel CLI:

```bash
npm ci
npx vercel
npx vercel --prod
```

Configuración recomendada en el proyecto de Vercel:
- **Versión de Node.js:** `24.x` (coincide con CI y `engines` en `package.json`).
- **Framework Preset:** `Vite` (detectado automáticamente mediante `vercel.json`).

## 2. Variables de entorno opcionales en Vercel

Agrega cualquier clave opcional en **Vercel Project → Settings → Environment Variables**:

| Variable | Ámbito | Notas |
| --- | --- | --- |
| `CESIUM_ION_TOKEN` | Build + Runtime | Token gratuito `assets:read` para Google 3D Tiles alojados en ion y terreno mundial. **Restringe las URLs permitidas** a tu dominio de Vercel. Requiere redesplegar tras cambiarla. |
| `GOOGLE_MAPS_API_KEY` | Build + Runtime | Clave de Map Tiles / Geocoding expuesta al navegador. **Restringe los referrers HTTP** a `https://tu-app.vercel.app/*` y configura alertas de facturación en Google Cloud. Requiere redesplegar tras cambiarla. |
| `GOOGLE_MAPS_SERVER_API_KEY` | Solo Runtime | Clave opcional de Google restringida por IP/API usada en el servidor para Places y el respaldo de Street View. |
| `OPENAI_API_KEY` | Solo Runtime | Activa el control por voz en tiempo real (`GEV MIC`) en español y los resúmenes IA en español del HUD. **Muy recomendable:** configura `GEV_RATELIMIT_OPENAI_PER_MIN=30` y topes de uso en la plataforma de OpenAI en despliegues públicos. |
| `AISSTREAM_API_KEY` | Solo Runtime | Activa instantáneas globales en vivo de embarcaciones AIS mediante ráfagas acotadas en cada ventana de actualización. |
| `FIRMS_MAP_KEY` | Solo Runtime | Activa detecciones de incendios activos de las últimas 24 h desde NASA FIRMS. |
| `TOMTOM_API_KEY` | Solo Runtime | Activa velocidades reales de tráfico de TomTom y colores de congestión (`TOMTOM_DAILY_TILE_BUDGET` usa `6000` por defecto). |
| `OPENSKY_CLIENT_ID` / `OPENSKY_CLIENT_SECRET` | Solo Runtime | Mayores créditos de consulta para OpenSky (vuelve automáticamente al modo anónimo + `adsb.lol` si no están definidos o si se alcanza el límite). |
| `LL2_API_TOKEN` | Solo Runtime | Mayor cuota de consultas en Launch Library 2. |
| `GEV_RATELIMIT_OPENAI_PER_MIN` | Solo Runtime | Límite por IP (peticiones/min) para `/api/realtime/token` y `/api/openai/hud-summary` (recomendado: `10`–`30` en apps públicas en Vercel). |
| `GEV_RATELIMIT_GOOGLE_PER_MIN` | Solo Runtime | Límite por IP (peticiones/min) para `/api/google/*` (recomendado: `30`–`60` en apps públicas en Vercel). |

> [!WARNING]
> Dado que una URL pública de Vercel es accesible desde internet, **nunca despliegues `OPENAI_API_KEY` o `GOOGLE_MAPS_API_KEY` con facturación sin topes de gasto en el proveedor, restricciones por referrer HTTP y límites `GEV_RATELIMIT_*`** (o Vercel Deployment Protection / Authentication). Consulta [SECURITY.md](../SECURITY.md).

## 3. Verificación de estado (Health Check)

Después de desplegar, verifica la instancia y comprueba qué capacidades están activas (solo presencia booleana, nunca secretos):

```text
GET https://tu-despliegue.vercel.app/api/health
```
