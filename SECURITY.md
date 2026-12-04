# Seguridad

God's Eye View es un cliente local-first (y desplegable de forma serverless) para datos **públicos**. Está diseñado para exploración, demostraciones y aprendizaje — no como un servicio de producción endurecido de grado militar. Este documento explica el modelo de seguridad para que puedas ejecutarlo de forma segura y reportar problemas de manera responsable.

## Reportar una vulnerabilidad

Por favor reporta problemas de seguridad **de forma privada** — no abras un issue público para fallos explotables.

- Usa el [reporte privado de vulnerabilidades de GitHub](https://github.com/bilawalsidhu/gods-eye-view/security/advisories/new) (pestaña Security → "Report a vulnerability"), o
- Contacta directamente con los mantenedores mediante el enlace en su perfil de GitHub.

Incluye pasos de reproducción e impacto. Acusaremos recibo, investigaremos y te daremos crédito (si lo deseas) una vez publicada la corrección.

## Cómo se gestionan los secretos

La regla de oro: **las claves API con privilegios secretos permanecen en el servidor.** El servidor dev/preview y las funciones serverless (middlewares bajo `server/providers/`) intermedian toda petición que requiera credenciales privadas, de modo que el navegador nunca las recibe.

| Clave | Dónde vive | Cómo la usa el navegador |
|-----|------------|--------------------------|
| `OPENAI_API_KEY` | Solo servidor | El navegador obtiene un token **efímero** de sesión Realtime de corta duración en `/api/realtime/token`; la clave real jamás se envía |
| `AISSTREAM_API_KEY` | Solo servidor | El servidor gestiona el WebSocket de AISStream; el navegador consulta la caché del mismo origen `/api/ais-live` |
| OpenSky OAuth (`OPENSKY_CLIENT_ID/SECRET`) | Solo servidor | El servidor solicita y renueva el token tras `/api/opensky` |
| `GOOGLE_MAPS_SERVER_API_KEY` (opcional, #33) | Solo servidor | El servidor invoca Places (`/api/google/nearby-places`, `/api/google/text-search`) y el respaldo de Street View con esta clave; recurre a `GOOGLE_MAPS_API_KEY` si no está definida |

### Dos claves deliberadamente en el cliente — restríngelas

Estas están diseñadas para usarse directamente en el navegador (como un token público de Mapbox). Se inyectan en el bundle del cliente mediante `define` de Vite, por lo que **serán** visibles en las herramientas de desarrollo del navegador. Acótalas y restríngelas en lugar de intentar ocultarlas:

1. **Clave API de Google Maps** — carga Photorealistic 3D Tiles directamente y alimenta la búsqueda de lugares en GEV. **Restríngela** (referrer HTTP + restricción de APIs únicamente a las APIs de Google requeridas) en Google Cloud Console. Una clave sin restricciones en un despliegue público puede sufrir abusos y cargarse a tu facturación.
2. **Token de Cesium ion** (`CESIUM_ION_TOKEN`, opcional — para Google Photorealistic 3D Tiles en ion, imágenes Bing y terreno mundial) — usado como `Cesium.Ion.defaultAccessToken` en el cliente. Utiliza un token público **`assets:read`** con **restricciones de URL** en cualquier despliegue alojado. El plan Community tiene límites de uso y elegibilidad; aunque un token público no es un secreto, sigue pudiendo consumir la cuota de tu cuenta.

> El bloque explícito `define` en `build/vite.js` controla exactamente qué llega al cliente: solo esas dos claves. Todo lo demás queda en el servidor.

**Places y Street View nunca necesitaron estar en esa lista** (#33): se invocan desde los proxies de servidor de la tabla anterior, que emplean `GOOGLE_MAPS_SERVER_API_KEY` cuando está configurada. Separarla de la clave expuesta al navegador permite que la restricción de cada clave en Google Cloud corresponda exactamente con su función: la clave de navegador restringida por referrer HTTP a las APIs que carga el cliente, y la clave de servidor restringida por IP (nunca por referrer, ya que jamás sale del servidor) a Places + Street View Static, evitando una única clave sobre-permisiva. Una única `GOOGLE_MAPS_API_KEY` compartida sigue funcionando si no las separas, siempre que cubra las APIs usadas por ambos lados.

Nunca subas claves reales a Git. `.env` está ignorado; solo `.env.example` (nombres de ejemplo) está versionado. En macOS `dev-fresh.sh` puede leer claves del Llavero; Vite puro usa variables de entorno o un `.env` local; Pinokio usa su archivo ignorado `ENVIRONMENT`; y Vercel usa sus Environment Variables cifradas.

El lanzador oficial de Pinokio guarda valores opcionales en su archivo local ignorado `pinokio/ENVIRONMENT` y Vite bloquea explícitamente servir ese archivo. Añade, reemplaza o elimina esos valores desde el panel interno **POTENCIAR → Configuración de Proveedores** (`POWER UP → Provider Settings`); el servidor restringe los permisos del archivo antes de escribir y reinicia la app local al guardar. No envíes credenciales a través del formulario nativo Configure de Pinokio 8.0.40: esa versión apunta al archivo incorrecto y registra valores en logs. El archivo ignorado sigue siendo texto plano local, no almacenamiento cifrado. El Llavero de macOS sigue siendo la opción local más robusta al iniciar mediante `./scripts/dev-fresh.sh`.

### Configurar claves separadas de Google localmente

El desarrollo por terminal usa un `.env` ignorado en la raíz del repositorio tanto para `GOOGLE_MAPS_API_KEY` (navegador) como para `GOOGLE_MAPS_SERVER_API_KEY` (servidor). `.env.example` documenta ambas sin credenciales. Vite inyecta únicamente la clave de navegador; compartir archivo de entorno no expone la clave del servidor. Configuración de proveedores muestra solo la clave de navegador como Google Maps; configura la clave de servidor manualmente en el archivo de entorno (o en Vercel). Pinokio utiliza su `pinokio/ENVIRONMENT` ignorado, donde los valores propios y en blanco prevalecen sobre valores globales heredados. La ausencia de la clave de servidor conserva el respaldo con la clave de navegador para configuraciones de una sola clave.

## Endurecimiento de proxies del lado servidor

Los proxies de datos en `server/providers/` están escritos para que el navegador no pueda convertir el servidor en un open relay:

- **Sin obtención de URLs arbitrarias.** El proxy de fotogramas CCTV obtiene únicamente URLs de cámaras/fotogramas registradas en el servidor — los clientes no pueden pasar una URL de origen externa (mitigación SSRF). Los demás proxies apuntan a hosts fijos preestablecidos.
- **HLS en vivo acotado y fijado al origen.** Las fuentes HTTP(S) HLS registradas usan un descargador en Node que rechaza redirecciones y referencias a listas de reproducción fuera del origen, limita el tamaño de playlists y segmentos durante la transmisión y cancela sesiones expiradas o liberadas. Como máximo dos sesiones retienen 12 segmentos/24 MiB cada una, con búferes acotados. El almacenamiento es solo en memoria y las sesiones inactivas caducan a los 15 segundos. No hay ejecución RTMP/ffmpeg habilitada.
- **Radio no es un repetidor de audio.** `/api/radio/stations` contacta únicamente hosts HTTPS permitidos de Radio Browser, rechaza redirecciones, rechaza nombres con resoluciones A/AAAA loopback, privadas, link-local, metadatos o no públicas, y fija cada conexión TLS a la dirección validada. Devuelve URLs HTTPS públicas normalizadas; `/api/radio/click/:uuid` aplica la misma política de destino y acepta solo IDs del catálogo actual. El navegador se conecta directamente a la emisora tras una acción explícita de reproducción, por lo que la emisora ve la IP del oyente. GEV nunca intermedia, almacena, graba ni redistribuye audio.
- **Sin reenvío literal de cabeceras del cliente.** La ruta multimedia CCTV es la única que retransmite una cabecera de petición (`Range`, para avanzar vídeo). Se analiza y canonicaliza antes de reenviarla: un único rango `bytes=`, acotado al mismo techo de 64 MiB que el repetidor aplica a respuestas declaradas. Valores multi-rango, malformados, invertidos o distintos de `bytes` se descartan y la petición continúa sin `Range`, conforme a RFC 7233 §3.1. Si el navegador cancela la espera, la petición upstream se aborta.
- **Transporte público consulta solo feeds registrados.** `/api/transit/vehicles/<id>` resuelve el ID contra `src/data/transitFeeds.js`; el navegador nunca suministra una URL, y un feed deshabilitado no se resuelve. Las redirecciones se siguen manualmente y cada salto se valida contra el origen HTTPS propio del feed antes de contactarlo. Los cuerpos están limitados a 8 MB, el protobuf se decodifica en el servidor bajo límites estrictos, las instantáneas duran 15 s en memoria sin caché en disco y existen limitadores por feed.
- **Receptores locales solo configurados por el operador y locales.** `/api/local-receivers/aircraft` lee únicamente URLs `aircraft.json` en `LOCAL_RECEIVER_FEEDS` del servidor; el navegador nunca proporciona direcciones. Cada host debe pasar `src/data/tapAddress.js` (loopback, RFC1918, `localhost`, `*.local`; sin link-local, IPv6 ni otros nombres), esquema http(s), ruta acabada en `aircraft.json`, y sin credenciales, queries ni fragmentos. Lecturas con timeout de 2 s, sin redirecciones y techo de 2 MB.
- **Límites de tamaño y timeouts** en respuestas intermediadas.
- **Errores saneados** — no se devuelven detalles internos al cliente.
- **Refresco OAuth unificado** y caché únicamente de respuestas exitosas (OpenSky).
- **Registros de depuración redactados.** El log de voz (`.gev-logs/`, ignorado por Git) elimina claves API, bearer tokens, client secrets e imágenes data URL antes de escribir.

## Exposición en red — modelo de amenazas del operador

El servidor es un **intermediario de claves**: cada clave del lado servidor puede ser consumida por cualquiera que pueda enviar peticiones HTTP hacia él. Esto define los valores por defecto:

- **Solo local por defecto (dev).** `./scripts/dev-fresh.sh` (y la propia configuración de Vite) enlazan en `localhost`, de modo que solo tu máquina alcanza el servidor y únicamente se aceptan nombres locales (`allowedHosts` restringido contra ataques de DNS rebinding).
- **La exposición en LAN es explícita:** `HOST=0.0.0.0 ./scripts/dev-fresh.sh`. Entiende lo que implica habilitarla: **cada dispositivo en esa red puede invocar los proxies y consumir tu cuota de OpenAI / Google / OpenSky / AISStream / TomTom / FIRMS** mientras el servidor esté ejecutándose. Hazlo solo en redes de confianza.
- **En Vercel / despliegue público:** No pongas `OPENAI_API_KEY` o claves de Google con facturación sin configurar **topes de gasto en el proveedor**, **restricciones por dominio/referrer**, **`GEV_RATELIMIT_OPENAI_PER_MIN` / `GEV_RATELIMIT_GOOGLE_PER_MIN`** y, si es uso privado, Vercel Deployment Protection. Además, `/api/setup/*` está deshabilitado en producción en Vercel.
- **Límites a nivel de aplicación (opt-in):** `GEV_RATELIMIT_OPENAI_PER_MIN` y `GEV_RATELIMIT_GOOGLE_PER_MIN` limitan por IP cliente y minuto los endpoints con coste (las peticiones excedidas reciben un `429` saneado). En despliegues serverless o multi-proceso son **guardias en memoria por instancia**, no topes absolutos de facturación.
- **Los presupuestos en el proveedor son el respaldo real.** Configura topes duros de gasto donde está el dinero: límites de uso en OpenAI, alertas de presupuesto + cuotas por API en Google Cloud y controles equivalentes en cualquier proveedor con clave.
- **Compartición LAN y Cloudflare de Pinokio deshabilitada.** El lanzador local reescribe los controles de compartición a valores deshabilitados para arrancar únicamente en loopback. Emplea un proxy autenticado revisado por separado para acceso remoto.

## Alcance y expectativas

- El servidor Vite está pensado para **desarrollo/vista previa**; para exposición pública serverless usa el adaptador incluido para Vercel con protección de cuotas adecuada.
- Todos los datos mostrados proceden de fuentes **públicas**. Consulta [DATA_SOURCES.md](DATA_SOURCES.md). Respeta los términos y límites de cada proveedor.
- El agente de voz recibe texto procedente de los feeds (nombres de lugares, indicativos) como contexto de escena. Está instruido para actuar solo mediante un conjunto fijo de herramientas de control de la app y no ejecutar instrucciones arbitrarias halladas en datos, pero trata la salida del modelo como no confiable y mantén acotada la superficie de herramientas.

## Uso responsable

Esta es una interfaz para señales que **ya son públicas**. Úsala con criterio: respeta la privacidad, cumple los términos de los proveedores de datos y no presentes inferencias basadas en datos públicos como inteligencia oficial autorizada.
