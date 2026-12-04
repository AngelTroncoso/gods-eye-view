<div align="center">

# 🌐 God's Eye View

[![CI](https://github.com/bilawalsidhu/gods-eye-view/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/bilawalsidhu/gods-eye-view/actions/workflows/ci.yml) [![Reached #1 on GitHub Trending](https://img.shields.io/badge/%231_GitHub_Trending-thank_you!-F0A63C?style=flat-square&logo=github)](https://x.com/bilawalsidhu/status/2093798887815348521)

### Un simulador de satélite espía en tu navegador — hasta que te das cuenta de que las fuentes son públicas y los datos son reales.

Globo 3D fotorrealista. Aeronaves en vivo, embarcaciones, satélites, terremotos, tráfico y cámaras públicas. Control por voz manos libres impulsado por un agente IA en tiempo real **con interfaz completa en español** y despliegue listo para Vercel.

_Ningún lugar queda fuera de alcance._

![HUD orbital, globo en directo rastreado, terreno FLIR — ahora OPEN SOURCE](docs/media/hero-open-source-reveal.gif)

<a href="https://www.youtube.com/@bilawalsidhu">
  <img src="docs/media/youtube-popular-videos.png" alt="Serie de vídeos God's Eye View en YouTube" width="100%">
</a>

▶️ **Del proyecto detrás de la serie viral God's Eye View** _(anteriormente WorldView)_ — [5M+ en YouTube](https://youtube.com/playlist?list=PL6qSg2I-7_koPbDnSMo0QeeHX_RknA2uv&si=nBGYMoHWQw41v93Q) · [25M+ en todas las redes](https://www.google.com/search?q=god%27s+eye+view)

🏆 **Alcanzó el #1 en GitHub Trending, tanto diario como semanal · Agosto 2026**

**[#8 Producto del Día](https://www.producthunt.com/products/god-s-eye-view?launch=god-s-eye-view)** · Impulsado por Chris Messina, creador del hashtag

_“bastante genial”_ — [Brendan Eich](https://x.com/BrendanEich/status/2094592096401490266), creador de JavaScript y cofundador de Mozilla y Brave · Destacado en **[Pinokio](https://pinokio.co/posts/01m1m4p9xxm3qw7dnnpj2wr93g)**

⚡ **Empieza sin claves API.** Instálalo con [Pinokio](https://pinokio.co/apps/github-com-bilawalsidhu-gods-eye-view), ejecútalo localmente desde el terminal o despliégalo directamente en [Vercel](docs/VERCEL.md). Agrega claves opcionales dentro de la aplicación o en las Variables de Entorno de Vercel. **[→ Inicio rápido](#inicio-rapido)**

</div>

---

<div align="center">

**[Inicio rápido](#inicio-rapido) · [Desplegar en Vercel](docs/VERCEL.md) · [Primeros cinco minutos](#primeros-cinco-minutos) · [Habla con él](#habla-con-el) · [Qué hay en el globo](#que-hay-en-el-globo) · [Bajo el capó](#bajo-el-capo) · [Claves y costes](#claves-y-costes) · [Contribuir](CONTRIBUTING.md)**

</div>

---

## 🌍 Por qué existe esto

God's Eye View reúne señales públicas en un solo globo explorable. Sigue el mundo en directo. Háblale. Ponlo a prueba. Amplíalo.

Los transpondedores de vuelo, balizas marítimas, elementos orbitales, sismógrafos y cámaras públicas ya nos cuentan muchísimo sobre el mundo. God's Eye View los coloca en el mismo escenario, para que puedas pasar de una vista global a una aeronave, embarcación o calle individual. Se ejecuta en tu navegador en español, con código fuente que puedes inspeccionar y ampliar.

> La mitad de la magia es que parece una cabina de mando clasificada. La otra mitad es que cada línea de código es inspeccionable.

La mayoría de los feeds son en directo o se actualizan con regularidad. El tráfico se simula a lo largo de carreteras reales usando datos agregados de flujo. Las orientaciones de cámaras CCTV y las trayectorias de lanzamiento de cohetes son estimaciones aproximadas.

Comienza con las fuentes de datos incluidas y luego añade las tuyas. Cada capa es un módulo independiente.

---

## 🎛️ Qué hace esta herramienta

- **🛩️ Vista de cabina:** Viaja dentro de un vuelo rastreado — la cámara mantiene el terreno bajo ti hasta aterrizar.
- **📡 Contactos:** Una lista de 250 km con todo lo que está cerca de tu objetivo — salta entre aeronaves en vivo y entra directo a cualquier cabina.
- **🎯 Clic para seguir cualquier cosa:** La cámara se fija, traza una estela que se desvanece, muestra metadatos completos — y un incendio o embarcación rastreada te entrega a la cámara pública en vivo más cercana en un clic.
- **🖊️ Pizarra por voz:** Dicta anotaciones sobre el mundo — polígonos de contorno reales, marcas y rutas.
- **🛫 Hangar 3D:** Modelos reales de aeronaves por clase — 787, ATR-72, Citation, Bell 206, MQ-9 — y un contacto seguido cambia de glifo a modelo 3D conforme te acercas.
- **🎨 Modos de sensor (Reskin reality):** Shaders GLSL de sensores sobre el globo normal — CRT, NVG (visión nocturna), FLIR/térmico, Noir y Nieve.
- **🟩 Superposición de detección:** Cuadros delimitadores en pantalla e identificadores sobre todo lo visible.
- **🎖️ HUD militar:** Pantalla táctica frontal con telemetría estilo inteligencia.
- **🌐 Contexto global:** Prepara el panorama situacional completo con un solo interruptor — y recupera tu vista exacta al salir.
- **🎥 Director de escena:** Graba recorridos cinematográficos de cámara para clips y demostraciones.
- **🔗 Compartir enlaces:** Cámara, estilo visual, capas e incluso el objetivo seguido se serializan en una URL — un objetivo en vivo es un relevo directo, no un marcador estático.
- **🏠 Reiniciar globo:** Un control — o una frase — para volver a la Tierra completa.
- **🌦️ Clima:** Anima pronósticos de viento GFS o ECMWF, reproduce radar de lluvia observado, nubes satelitales y rayos en una sola línea temporal, y sigue trayectorias de ciclones NHC/CPHC. Sin clave requerida.
- **📷 Cámaras ALPR mapeadas:** Ubicaciones de cámaras lectoras de matrículas etiquetadas en OpenStreetMap, cargadas ciudad por ciudad. Solo ubicaciones y etiquetas; sin clave requerida.
- **🔭 Pases satelitales:** Pregunta por voz cuándo vuelve a pasar sobre ti cualquier satélite cargado: horas de salida, cenit y puesta, y si será visible.
- **🔎 Respuestas de analista:** Cuenta, filtra y clasifica satélites, centros de datos y presas por voz, junto a vuelos, barcos, incendios y terremotos; las respuestas indican cuando un feed está obsoleto o usando respaldo.
- **🧭 Inclinar y Norte arriba:** Alterna entre vista vertical hacia abajo y oblicua de 35°, o alinea el norte arriba, manteniendo centrado el objetivo seguido.
- **🔍 Búsqueda sin clave:** Escribe coordenadas o una ciudad/punto de referencia integrado para volar allí sin peticiones de red; otros lugares usan Google si está configurado, y después Photon y Nominatim.
- **📦 Escenas compartibles:** Importa, previsualiza y comparte escenas del Director como archivos o paquetes, con anclajes de cámara, movimientos y paquetes de datos.
- **🌊 Escena de la inundación en Nepal:** Reproduce la inundación de Bhote Koshi: trayectoria del aluvión, fuentes de testigos e imágenes de antes y después (los datos incluidos son no comerciales; consulta [DATA_SOURCES.md](DATA_SOURCES.md)).

---

<div align="center">

[![Vídeo de YouTube sobre el lanzamiento open source de God's Eye View](https://img.youtube.com/vi/GRJaKcXZS94/maxresdefault.jpg)](https://www.youtube.com/watch?v=GRJaKcXZS94)

▶️ **[Recorrido completo en YouTube por todas las funciones](https://www.youtube.com/watch?v=GRJaKcXZS94)**

</div>

<a id="inicio-rapido"></a>

## ⚡ Inicio rápido

**Comienza sin cuentas ni claves API.** Cualquiera de las rutas abre la misma aplicación con imágenes satelitales de Esri y terreno sin clave. OSM entra como respaldo automático si Esri no responde. Vuelos, tráfico militar, satélites, terremotos, cámaras públicas, radio y lanzamientos funcionan sin claves.

Para 3D fotorrealista, agrega un **token de Cesium ion** (uso personal y no comercial elegible) o una **clave de Google Maps** para la ruta directa con facturación y búsqueda de lugares de Google. Aplican los términos y cuotas de cada proveedor. Añade claves desde el panel **POTENCIAR** (`POWER UP`) de la app o en las variables de entorno de Vercel; [Claves y costes](#claves-y-costes) explica las opciones.

### Ruta 1 — Un clic, sin terminal

1. Instala o actualiza [Pinokio](https://desktop.pinokio.co/) a la versión **8.2 o posterior**.
2. Abre [God's Eye View en Pinokio](https://pinokio.co/apps/github-com-bilawalsidhu-gods-eye-view).
3. Haz clic en **Install** y luego en **Start**.

Disponible en **Windows, macOS y Linux**. El instalador configura las dependencias fijadas, busca un puerto local libre y abre la aplicación.

**¿Lo intentaste antes y falló la instalación?** Actualiza Pinokio e inténtalo de nuevo. La versión 8.2 corrige el problema de instalación del lanzador; [detalles del mantenedor de Pinokio](https://pinokio.co/posts/01m1m4p9xxm3qw7dnnpj2wr93g).

### Ruta 2 — Terminal / agente de desarrollo

Usa **Node.js 24.x (24.14.0 o posterior) o 26.x**. `npm run doctor` advierte sobre Node 25 al estar fuera de soporte.

```bash
git clone https://github.com/AngelTroncoso/gods-eye-view.git
cd gods-eye-view
npm ci
npm run doctor
npm run dev
```

Abre **`http://localhost:4173`**. Elige **Contactos en vivo**, **Misiones espaciales**, **Entorno** o **Explorar manualmente** en el panel de bienvenida.

<details>
<summary>Rendimiento de arranque</summary>

Una captura puntual en M5/Chrome midió un arranque en frío mediano de 1,86 segundos. Es una referencia comparativa, no una garantía para tu equipo o conexión. Consulta [docs/PERFORMANCE.md](docs/PERFORMANCE.md).

</details>

**Atajo para macOS:** `./scripts/dev-fresh.sh` limpia la caché de Vite y carga automáticamente las claves guardadas en el Llavero de macOS. También arranca sin claves.

### Ruta 3 — Desplegar en Vercel (serverless)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FAngelTroncoso%2Fgods-eye-view)

God's Eye View incluye `vercel.json` y dos despachadores serverless ligeros (`api/dispatch.js` y `api/wind-dispatch.js`, compatibles con Vercel Hobby y Pro) que sirven el globo compilado con Vite (`dist/`) junto con todas las rutas proxy de datos, `/api/health`, caché efímera en `/tmp` y capturas acotadas de AISStream — dejando deshabilitada en producción la escritura local de claves en `Configuración de proveedores`.

```bash
npx vercel --prod
```

Agrega claves opcionales en **Vercel Project → Settings → Environment Variables** (recuerda configurar `GEV_RATELIMIT_*`, cuotas en el proveedor y restricciones por referrer HTTP antes de hacer público un despliegue con claves de pago, y redespliega tras cambiar `GOOGLE_MAPS_API_KEY` o `CESIUM_ION_TOKEN`). Guía completa en [docs/VERCEL.md](docs/VERCEL.md).

<a id="configurar-claves"></a>

### Luego poténcialo — dentro de la app, no editando archivos

Las claves son mejoras opcionales, nunca requisitos previos. Cuando quieras activar una, haz clic en el chip **POTENCIAR** (`POWER UP`) en la esquina inferior derecha: **Configuración de Proveedores** lista todas las claves compatibles, qué activan y dónde obtenerlas. Pega tu clave, pulsa **GUARDAR CLAVES** y la aplicación se reinicia con la nueva capacidad activa. Una vez configurado todo, el chip pasa a **POTENCIADO** (`POWERED UP`) — y si un diseño compacto lo oculta, `?setup=1` vuelve a abrir el panel.

- **Dónde se guardan las claves:** En Pinokio → archivo ignorado `pinokio/ENVIRONMENT`; en clon por terminal → `.env` en la raíz del repositorio. En ambos casos se restringen permisos solo al propietario _antes_ de escribir un secreto. Son archivos locales en texto plano excluidos de Git; la app usa tus claves únicamente para comunicarse con los proveedores.
- **Las claves que ya tienes siguen siendo tuyas:** Los valores de tu shell o del Llavero de macOS figuran como _Configurada externamente_ y son de solo lectura en el panel.
- **Qué conseguir primero:** El token gratuito de [Cesium ion](https://cesium.com/ion) (uso personal no comercial elegible; sujeto a términos y cuotas vigentes) para 3D fotorrealista y terreno mundial; una clave de Google Maps solo para la ruta directa con facturación y búsqueda de lugares de Google; OpenAI cuando quieras hablar con el mundo. Mapa completo y costes en [Claves y costes](#claves-y-costes).

<details>
<summary>Versiones anteriores de Pinokio y almacenamiento de credenciales</summary>

No introduzcas credenciales en el panel nativo **Configure** de Pinokio 8.0.40: esa versión no guarda correctamente este archivo anidado y registra los valores enviados. Usa en su lugar **POTENCIAR → Configuración de Proveedores** dentro de GEV. En macOS, el Llavero mediante `./scripts/dev-fresh.sh` sigue siendo la opción más robusta.

</details>

El servidor local escucha únicamente en **localhost** en ambas rutas locales, y Configuración de proveedores solo acepta peticiones desde tu propia máquina. Las claves de navegador (Google Maps, Cesium ion) deben restringirse en sus proveedores — [SECURITY.md](SECURITY.md) explica cómo hacerlo junto con las reglas de compartición en LAN y Vercel.

---

<a id="primeros-cinco-minutos"></a>

## 🕐 Los primeros cinco minutos

Elige una misión inicial o prueba estos pasos en orden. Los GIFs muestran Google Photorealistic 3D; tu mapa base inicial dependerá de las claves configuradas.

1. **Ilumina el cielo.** Elige la misión **Contactos en vivo** (o activa **Vuelos** tú mismo) — miles de aeronaves en tiempo real moviéndose con telemetría auténtica y la malla de detección leyendo la escena. Haz clic en una: la cámara se fija, dibuja una estela y abre su ficha táctica.
2. **Toma los mandos.** Pulsa **CABINA** en el avión seguido y vuela con él hasta abajo mientras cambias de sensor en pleno vuelo: de visión nocturna NVG a térmico FLIR Ironbow.

![Viajando en vista de cabina sobre un vuelo real mientras se alternan sensores](docs/media/06-cockpit-ar.gif)

3. **Desciende sobre un aeropuerto activo.** Busca un aeropuerto y baja hasta las calles de rodaje con modelos **3D** activados — contactos apoyados en tierra, estelas de rodaje y toda la plataforma operando en tiempo real.

![Descendiendo desde vista aérea de aeropuerto hasta pistas de rodaje con modelos 3D](docs/media/start-here/airport-ground-traffic-google-3d.gif)

4. **Mira a través de una cámara pública.** Activa **Cámaras** sobre Austin, Londres, California, Finlandia o Delaware (vídeo en vivo). No son simples incrustaciones web — se proyectan _dentro_ de la ciudad 3D. Cambia cobertura a **CAMPO VISUAL** y cada cámara dibujará su volumen estimado de cobertura.

![Sumergiéndose en un cruce de Austin con cámara pública proyectada en 3D](docs/media/03-austin-cctv.gif)

5. **Sigue algo en órbita.** Activa **Satélites** y haz clic en la EEI (`ISS`) — orbitarás junto a ella con su anillo orbital completo.

![Siguiendo a la ISS a lo largo de su trayectoria orbital sobre Ucrania](docs/media/14-iss-over-ukraine.gif)

6. **Cambia la óptica.** Pulsa `1`–`7` — CRT, NVG, FLIR — y todo el planeta en tiempo real se renderiza mediante un sensor distinto.

![Alternando un globo en vivo entre CRT, FLIR y NVG de forma continua](docs/media/01-style-sweep.gif)

7. **Háblale** _(requiere clave OpenAI)_: _"Llévame a LAX y selecciona el avión en vuelo más cercano."_
8. **Vuelve a casa.** Pulsa **Reiniciar globo** — o di simplemente _"aleja a vista de globo completo."_

**Teclado:** `1`–`7` estilos visuales · `H` HUD · `D` detección · `C` cabina · `` ` `` FPS · `Esc` salir. Pellizca en el trackpad para hacer zoom.

---

## 🛩️ La Cabina (Cockpit)

> Todo avión debería dejarte hacer esto.

Modo cabina en tiempo real construido sobre datos reales de vuelo: la cámara viaja con tu contacto manteniendo el terreno real debajo durante todo el descenso — los filtros visuales viajan contigo, y **Contactos** mantiene la lista de 250 km a un clic para saltar de una aeronave a otra directamente a su cabina.

![Saltando entre vuelos reales y entrando directamente en su vista de cabina](docs/media/12-switch-aircraft-cockpit.gif)

La cabina incluye incluso su propia franja de briefing: señales cercanas en vivo, titulares regionales y clima local real — con un modo opcional **WX** que renderiza nubes volumétricas basadas en observaciones reales alrededor de tu aeronave.

![Contacto militar real recorrido en modos Normal, NVG y FLIR Ironbow con detección densa](docs/media/start-here/military-cockpit-dense-google-3d.gif)

_Por qué existe el modo cabina: vas a bordo de un avión real sobre terreno real — y tú eliges con qué sensor ves el mundo._

---

<a id="habla-con-el"></a>

## 🎙️ Habla con él

> La voz necesita una **clave de OpenAI**. Sin ella toda la aplicación funciona con normalidad — el botón de micrófono simplemente indicará que la voz no está disponible. La misma clave alimenta el **Resumen IA del HUD**: un texto breve de cinco palabras en español estilo inteligencia que se regenera al moverte.

Haz clic en **GEV MIC**, concede permiso al micrófono y habla en español (o en inglés). Es mucho más que un mando a distancia por voz:

- **🧠 Sabe qué está viendo.** El agente consulta el contexto vivo de la escena antes de responder — coordenadas, calles, capas activas y escala de vista. Pregunta _"¿qué ciudad es esta?"_ en pleno vuelo y te responderá con precisión.
- **🎯 Preguntas sobre entidades.** Haz clic en cualquier avión, barco o centro de datos y pregunta _"¿qué es esto?"_. Responde usando telemetría real del objeto.
- **👁️ Comprensión visual.** A nivel de calle analiza una captura del visor para identificar letreros legibles y edificios, con instrucciones estrictas de no inventar etiquetas.
- **🎬 Encuadre cinematográfico.** _"Muéstrame los aviones sobre mí"_ retrocede la cámara, la inclina y encuadra el tráfico aéreo como un director de cine.
- **🔒 Honesto y seguro.** El agente solo confirma acciones completadas con éxito. Tu `OPENAI_API_KEY` jamás llega al navegador; el cliente solo recibe un token efímero de sesión.

Veintinueve herramientas, cuatro funciones clave:

**🎥 Dirígelo** — verbos de operador de cámara/dron:

> 🗣️ _"Llévame a Tokio."_ · _"Orbita lentamente alrededor de esta zona."_ · _"Traza la ruta a pie del Capitolio a Zilker Park."_ → _"Vuela la ruta que acabamos de dibujar."_ · _"Aleja a vista de globo."_

**🖊️ Anótalo** — una pizarra sobre el mundo real:

> 🗣️ _"Marca el contorno del estado de Texas."_ · _"Anota el Capitolio de Texas y sus jardines"_ — dibuja el **polígono de contorno real**, no un círculo. · _"¿Qué distancia hay de la Torre Eiffel al Museo del Louvre?"_ — aparece una flecha conectora y te dice la distancia. Todo persiste hasta que dices _"limpia el mapa."_

**✍️ O dibújalo tú mismo** — MOSTRAR ▸ **Dibujar**: elige Área, Línea o Pin, haz clic en los vértices sobre el mundo real, doble clic para terminar y etiquétalo. La misma pizarra, la misma persistencia, sin necesidad de micrófono.

![Zilker Park y Lady Bird Lake dibujándose como anotaciones vectoriales persistentes por voz](docs/media/01-voice-annotate-zilker.gif)

![Medición de distancia dictada por voz cruzando un aeropuerto inspeccionada desde órbita](docs/media/04-airport-distance.gif)

**🔎 Consúltalo** — preguntas de analista sobre las capas vivas:

> 🗣️ _"¿Cuántos vuelos hay ahora sobre Texas?"_ · _"¿Qué barcos se dirigen a Oakland?"_ · _"¿Cuál es el incendio más grande cerca de Los Ángeles?"_ · _"¿Hay algo volando por encima de cuarenta mil pies?"_ · _"¿Cuándo pasa de nuevo la ISS sobre mí?"_ · _"¿Cuántos centros de datos hay en vista?"_

**🎛️ Opéralo** — toda la consola sin usar las manos:

> 🗣️ _"Cambia a visión nocturna y activa la capa de vuelos."_ · _"Activa los campos visuales de las cámaras."_ · _"Pon una radio de noticias cerca de Austin."_ · _"Sigue ese avión."_ → _"Entra en cabina."_

**Y comandos rápidos** — una frase cada uno:

> 🗣️ _"Muéstrame la infraestructura global."_ · _"Reproduce Vigilancia Orbital."_ (escena cinematográfica completa) · _"Pon densidad de detección al cincuenta por ciento."_ · _"Siguiente contacto — solo helicópteros."_ · _"Muéstrame misiones espaciales."_ · _"Cambia a OSM."_ · _"Enfoca un poco más la imagen."_ · _"Cambia al diseño táctico."_ · _"¿Qué capas están activas ahora?"_

![El globo poblándose con emisoras de radio mundiales como capa en vivo](docs/media/15-global-radio-layer.gif)

_Pide radio cerca de cualquier lugar y el globo empieza a emitir — cada emisora está geolocalizada para poder volar hasta ella._

---

<a id="que-hay-en-el-globo"></a>

## 🛰️ Qué hay en el globo

Diecinueve capas y fuentes de mapas. **Diecisiete tienen acceso sin clave.** Algunas ofrecen capacidades adicionales con una clave de proveedor. (🟢 sin clave · 🟡 clave gratuita · 🔴 de pago por uso.)

| Capa                         | Qué obtienes                                                                                                                                                                                                                                                     | Fuente                                  | Acceso                                                                                           |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 🗺️ **Pila de mapas**         | Imágenes satelitales Esri, Google Photorealistic 3D, OSM y pilas adicionales en Cesium ion                                                                                                                                                                      | Esri / Google / Ion / OSM               | 🟢 Esri satélite + OSM · 🟡 Google 3D vía ion + terreno mundial · 🔴 Google directo + búsqueda  |
| ✈️ **Vuelos en vivo**        | 11 000+ aeronaves en vivo + historial de ruta                                                                                                                                                                                                                    | OpenSky + adsb.lol                      | 🟢 (🟡 opcional para mayor cuota de consultas)                                                   |
| 🎖️ **Vuelos militares**      | Tráfico militar ADS-B resaltado en ámbar                                                                                                                                                                                                                         | adsb.lol                                | 🟢                                                                                               |
| 🚢 **Barcos en vivo**        | Miles de embarcaciones en todo el mundo                                                                                                                                                                                                                          | AISStream                               | 🟡                                                                                               |
| 🛰️ **Satélites**             | Catálogo de 838 objetos codificados por color y clase con leyenda en vivo — el chip **DENSO** añade toda la constelación Starlink                                                                                                                                  | CelesTrak                               | 🟢                                                                                               |
| 🌍 **Terremotos**            | Actividad sísmica global de las últimas 24 h                                                                                                                                                                                                                     | USGS                                    | 🟢                                                                                               |
| 🚗 **Tráfico**               | Vehículos simulados sobre carreteras OSM. Con TomTom, velocidades de flujo en vivo controlan la simulación y colores de congestión por debajo de ~8 km; las posiciones individuales no son observaciones en tiempo real                                          | TomTom + OSM                            | 🟢 simulación · 🟡 velocidades reales                                                            |
| 📹 **Malla CCTV**            | ~3 600 cámaras públicas proyectadas _en_ el espacio 3D — Austin · Texas (TxDOT) · California (Caltrans) · Londres (TfL) · Ontario (511) · Finlandia (Fintraffic) · Columbia Británica (DriveBC) · Estonia · Delaware (vídeo vivo DelDOT) · NSW · Calgary. Posiciones publicadas; orientaciones calibrables con gizmo en la escena | APIs municipales/estatales               | 🟢                                                                                               |
| 📷 **Cámaras ALPR mapeadas** | Ubicaciones de cámaras lectoras de matrículas etiquetadas por OpenStreetMap, cargadas por ciudad con **MOSTRAR CERCANAS**. Solo ubicaciones y etiquetas: sin matrículas ni vídeo                                                                                       | OpenStreetMap (incl. mapa DeFlock)      | 🟢                                                                                               |
| 📻 **Radio**                 | Radio mundial geolocalizada con **sintonizador analógico** — desliza la aguja entre hasta 750 emisoras y el globo vuela a cada estación                                                                                                                          | Radio Browser / emisoras                | 🟢                                                                                               |
| 🚌 **Transporte público**    | Autobuses, tranvías, metros, trenes y ferris en vivo con reproducción interpolada, estelas y etiquetas por modo — Boston, Austin, Minneapolis, Helsinki, Países Bajos, Noruega, Sureste de Queensland                                                               | Feeds GTFS-Realtime de operadores       | 🟢                                                                                               |
| 🚲 **Bicis compartidas**     | Disponibilidad de estaciones en tiempo real                                                                                                                                                                                                                      | GBFS                                    | 🟢                                                                                               |
| 🧭 **Direcciones / Rutas**   | Haz clic en A y B sobre el globo para trazar una ruta en coche, a pie o en bici sobre el terreno con indicaciones paso a paso — y luego haz VOLAR la cámara por ella. Sin clave, sin geocodificador, sin micrófono                                               | OSRM sobre servidores FOSSGIS (OSM)     | 🟢                                                                                               |
| 🔥 **Incendios activos**     | Detecciones en directo de NASA FIRMS de las últimas 24 h                                                                                                                                                                                                         | NASA FIRMS                              | 🟡                                                                                               |
| 🚀 **Misiones espaciales**   | Lanzamientos en ventana móvil de 30 días con carga útil, etapas y recuperación                                                                                                                                                                                   | Launch Library 2                        | 🟢 (🟡 token opcional amplía límite)                                                             |
| 🎖️ **Instalaciones mapeadas**| Contexto de emplazamientos militares visibles desde mapeo comunitario — incompleto por naturaleza y etiquetado como tal                                                                                                                                          | OpenStreetMap                           | 🟢                                                                                               |
| 🌬️ **Viento**                | Pronóstico animado de viento a 10 m con campo cromático opcional de velocidad, temperatura o presión y lectura en el centro del mapa                                                                                                                               | NOAA GFS / ECMWF IFS                    | 🟢                                                                                               |
| 🌦️ **Clima observado**       | Radar de lluvia (EE. UU. continental), nubes satelitales (GOES regional o infrarrojo global) y densidad de rayos (Américas y Pacífico) en una única línea temporal                                                                                                  | NOAA nowCOAST                           | 🟢                                                                                               |
| 🌀 **Ciclones**              | Posiciones de aviso, trayectorias pronosticadas y conos de incertidumbre en Atlántico y Pacífico Norte oriental/central                                                                                                                                            | NOAA NHC / CPHC                         | 🟢                                                                                               |

**Clima sin clave.** **Viento** anima el flujo previsto a 10 m de NOAA GFS o ECMWF IFS, con campo de color opcional y lectura en el centro del mapa. **Radar de lluvia**, **Nubes satelitales** y **Densidad de rayos** son observaciones reales sobre una misma línea temporal en el panel **CLIMA** (retroceder, **Reproducir**, **Más reciente**); **Avisos de ciclones** traza posiciones, rutas y conos de NHC y CPHC.

En la aplicación, **Capas de datos** organiza todo en Movimiento, Cámaras, Infraestructura, Eventos, Clima y Utilidades.

**La escalera de mapas base — qué ofrece cada nivel:**

| Tienes                         | El globo que obtienes                                                                                                                                                  |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🟢 Nada                        | Mapa satelital Esri World Imagery + terreno sin clave en 2D. OSM toma el relevo automáticamente si Esri no responde; si falla el terreno el globo sigue sin él       |
| 🟡 Un token gratuito Cesium ion| **Ciudades Google Photorealistic 3D** y terreno mundial — uso personal no comercial elegible; aplican términos y cuotas vigentes de ion                                 |
| 🔴 Clave de Google Maps        | El mismo 3D directo desde Google, además de búsqueda de lugares de Google — ruta con facturación habilitada y consumo medido                                           |

![Ascenso reconstruido de un Falcon 9 elevándose y curvándose hacia su órbita proyectada](docs/media/08-falcon9-replay.gif)

_La capa Misiones espaciales reproduciendo un ascenso de Falcon 9 — etiquetado como `ESTIMACIÓN RECONSTRUIDA`, regulable entre 0.25×–4×._

**También en el globo:** superposiciones de barrios · efecto opcional de nubes WX en cabina. **Infraestructura estática incluida:** Centros de datos (4 351), Presas (704) y Cables submarinos (712).

![Sumergiéndose en las Bahamas y revelando rutas etiquetadas de cables submarinos](docs/media/09-undersea-cables.gif)

**¿Echas en falta una capa?** Abre un issue — o añádela y envía tu PR.

---

## 🎖️ Misiones de campo

Cuando domines lo básico, prueba estas misiones:

| Misión                              | Cómo hacerlo                                                                                                                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **🚁 Pregunta al planeta**          | _"¿Por qué vuelan en círculos todos estos helicópteros militares?"_ Selecciona una traza militar — reconstruye silenciosamente ~24 h de historial real — y observa qué ha estado haciendo en bucles 3D apilados. |
| **✈️ Aproximación final**           | Haz clic para seguir un avión de línea alineándose con la pista, entra en **cabina** y aterriza con él.                                                                                                |
| **🌃 Guardia nocturna**             | Vuela a tu propia ciudad, cambia a **NVG** y deja que la malla de detección y el HUD lean la escena.                                                                                                   |
| **🚢 Escala en puerto**             | Activa Barcos sobre el puerto de Long Beach. Haz clic en un petrolero para ver su ficha y estela — luego pulsa **MÁS CERCANA** en el panel CCTV para mirar la misma zona desde una cámara pública.          |
| **📻 Tokio FM**                     | Orbita Shibuya con la capa **Radio** activada — desliza la aguja del sintonizador analógico: cada posición se acopla a una emisora real y el globo vuela hacia quien está emitiendo.                      |
| **🔥 Línea de fuego**               | FIRMS sobre California. Haz clic en una detección — la cámara desciende sobre ella — revisa su intensidad y pulsa **MÁS CERCANA** en el panel CCTV para verla desde tierra.                               |
| **🚶 Pide una ruta a pie** _🎙️_    | Dile al mundo adónde quieres ir y observa una ruta real por calles trazarse en la ciudad 3D — luego _"vuélala"_: giros inclinados y cámara adelantándose como un plano de dron.                        |
| **📏 Mide de LAX a DFW** _🎙️_      | _"¿Qué distancia hay de LAX a DFW?"_ — una flecha cruza el país, la distancia aparece en pantalla y los extremos quedan anclados al terreno real al orbitar.                                             |
| **🚀 Repetición de lanzamiento**    | Abre **Misiones espaciales**, elige un lanzamiento de los últimos 30 días y sigue la cuenta regresiva hasta la órbita — ajusta la velocidad de 0.25× a 4×.                                               |
| **🪦 Recorre el cementerio aéreo**  | Desciende desde escala regional hasta hileras detalladas de aeronaves retiradas.                                                                                                                       |
| **🏗️ Orbita Tres Gargantas**        | Inspecciona la presa y su entorno — luego activa **Presas** para localizar 703 más en el mundo.                                                                                                         |

_🎙️ = misiones por voz — requieren clave OpenAI._

![Resolviendo la ruta reciente de un helicóptero en bucles 3D apilados sobre el terreno](docs/media/07-helicopter-loops.gif)

_Pregunta al planeta: las últimas ~24 horas reales de un contacto militar convertidas en bucles 3D apilados._

![Pidiendo una ruta a pie y volando el recorrido generado por la ciudad 3D](docs/media/10-walking-route-flythrough.gif)

_"Traza la ruta a pie… ahora vuélala" — giros suaves con la cámara guiando el trazado como un dron._

![Descendiendo desde vista regional hasta hileras de aeronaves retiradas](docs/media/08-boneyard.gif)

_Recorre el cementerio aéreo: hileras de fuselajes retirados visibles en 3D._

---

<a id="bajo-el-capo"></a>

## 🔧 Bajo el capó

Cómo procesa el globo los datos en vivo:

- **Iconos estables en el mundo.** Aeronaves y barcos apuntan hacia su _rumbo real en el mundo_ desde cualquier ángulo de cámara — seguidos o libres, en picado o mirando al horizonte — mediante proyección de rumbo por fotograma en espacio de pantalla. Sin giros falsos ni bloqueos al visor.
- **Movimiento fluido sobre datos espaciados.** Los feeds llegan cada 15–30 s; el globo renderiza un intervalo por detrás del tiempo real e interpola entre posiciones conocidas. El cálculo por estima cubre los huecos.
- **Satélites honestos.** Propagación SGP4 con anillos orbitales fijados a sus satélites mediante realineación GMST — sin deriva ni parpadeos por segundo.
- **Alineado al terreno real.** Las alturas de las entidades están alineadas para trabajar con Google 3D Tiles, de modo que las aeronaves estacionan sobre plataformas y las cámaras se ubican en esquinas reales en lugar de flotar.
- **Caché y presupuestos de petición.** Un gobernador de créditos de OpenSky, presupuesto diario de teselas de TomTom y TLEs cacheados en disco (o `/tmp` en Vercel) reducen peticiones redundantes.
- **Credenciales en el servidor.** Toda API que usa una clave privada (OpenAI, AISStream, OpenSky OAuth, fotogramas CCTV) pasa por un proxy de servidor endurecido contra SSRF, con límites de respuesta y errores saneados. Las únicas claves visibles en el navegador son Google Maps y Cesium ion (restringibles por dominio).
- **Sin framework.** JavaScript Vanilla, **CesiumJS** y **Vite** — más **Google Photorealistic 3D Tiles**, **OpenAI Realtime API** en español y capa de traducción automática `es-ES` sobre el runtime sin romper pruebas.

```
api/
├── dispatch.js             # Función API principal de Vercel (excluye WASM de viento y setup dev)
└── wind-dispatch.js        # Función API aislada en Vercel para /api/wind (ecCodes WASM)
server/
├── providers/              # Proxies API en Node (OpenSky, AIS, FIRMS, CCTV, Wind, OpenAI, …)
│   ├── common/             # Límites HTTP compartidos, rutas /tmp en Vercel y límite por IP
│   ├── openai/             # Prompts e instrucciones en español + herramientas Realtime
│   └── serverless-core.js  # Ensamblaje de proveedores para entornos serverless
└── standalone/
    └── vercel-adapter.js   # Despachador estilo Connect + endpoint /api/health
src/
├── main.js                 # Arranque: localización española, Google 3D Tiles y capas
├── standalone/
│   └── i18nEs.js           # Motor de localización en español para UI, HUD y paneles
├── ui.js                   # Interfaz en tiempo de ejecución — paneles, HUD, estilos
├── hud.js                  # HUD táctico + resumen IA en español de la escena
├── keySetup.js             # Panel POTENCIAR — claves locales (solo servidor dev)
├── mapStackController.js   # Cambio de mapas base — Google 3D / Esri / OSM / pilas de ion
├── voice/                  # Sesión OpenAI Realtime + 29 herramientas de voz
├── layers/                 # Componentes de capas — clima, viento, ciclones, transporte, ALPR, …
├── data/                   # Un módulo por capa + orquestación + almacén de contexto
│   ├── iconOrientation.js  # Rumbo proyectado en pantalla y recorte por horizonte
│   └── local_data/         # Conjuntos de datos integrados (atribución por carpeta)
└── scenes/                 # Director cinematográfico de escenas
```

Consulta [`docs/CURRENT-STATE.md`](docs/CURRENT-STATE.md) como referencia autorizada del runtime.

---

<a id="claves-y-costes"></a>

## 🔑 Claves API

🟢 **Sin clave** · 🟡 **Clave gratuita** · 🔴 **De pago por uso**

Usa **POTENCIAR → Configuración de Proveedores** (`POWER UP → Provider Settings`) para añadir claves en local, o las Variables de Entorno en Vercel. Ninguna clave es obligatoria para comenzar. Consulta [cómo configurarlas](#configurar-claves).

No hace falta clave para Viento, Radar de lluvia, Nubes satelitales, Densidad de rayos, Avisos de ciclones, Cámaras ALPR mapeadas, Transporte público, Rutas, Vídeo en directo de Delaware ni búsqueda por coordenadas o lugares integrados.

### Elige las capacidades que quieras

Seis claves principales. Cuatro disponen de nivel gratuito y dos 🔴 son de pago por consumo:

|     | Clave           | Para qué sirve                                                                                                                                                                        | Dónde obtenerla                                                                                                                                                    |
| --- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 🟡  | **Cesium ion**  | 🗺️ Google Photorealistic 3D, terreno mundial y pilas adicionales en ion. El plan gratuito Community es válido para uso personal no comercial elegible con cuotas aplicables            | [cesium.com/ion](https://cesium.com/ion) — usa un token público `assets:read` y revisa [precios/elegibilidad](https://cesium.com/platform/cesium-ion/pricing/)      |
| 🔴  | **Google Maps** | Google Photorealistic 3D directo + búsqueda de lugares de Google ([Map Tiles API](https://developers.google.com/maps/documentation/tile))                                             | [Google Cloud Console](https://console.cloud.google.com/) — restríngela por URL                                                                                    |
| 🔴  | **OpenAI**      | 🎙️ Experiencia de voz en español + resumen IA del HUD. El modelo mini funciona bien; el estándar es más inteligente. ¿Quieres Gemini u otro proveedor? Los PRs son bienvenidos        | [platform.openai.com](https://platform.openai.com) — de pago por uso, consulta los costes abajo                                                                     |
| 🟡  | **AISStream**   | 🚢 Embarcaciones globales en tiempo real                                                                                                                                              | [aisstream.io](https://aisstream.io) — registro gratuito                                                                                                           |
| 🟡  | **NASA FIRMS**  | 🔥 Detección de incendios activos en tiempo real                                                                                                                                      | [firms.modaps.eosdis.nasa.gov](https://firms.modaps.eosdis.nasa.gov/api/map_key/) — gratuita                                                                       |
| 🟡  | **TomTom**      | 🚦 Velocidades reales de flujo y colores de congestión para la capa de tráfico                                                                                                        | [developer.tomtom.com](https://developer.tomtom.com) — nivel gratuito disponible                                                                                   |

![Sumergiéndose desde congestión urbana en directo hacia una cámara pública en el cruce](docs/media/05-traffic-to-cctv.gif)

_Lo que aporta la clave de TomTom: densidad real de tráfico en hora punta — y de ahí directo a la cámara de la intersección._

### Extra opcional

|     | Clave                | Para qué sirve                                                         | Dónde obtenerla                                    |
| --- | -------------------- | ---------------------------------------------------------------------- | -------------------------------------------------- |
| 🟡  | **OpenSky**          | ✈️ Más créditos para consultas de vuelos (🟢 anónimo funciona sin ella)| [opensky-network.org](https://opensky-network.org) |
| 🟡  | **Launch Library 2** | 🚀 Mayor margen de peticiones de misiones espaciales (🟢 va sin ella)  | [thespacedevs.com](https://thespacedevs.com)       |

`npm run doctor` informa sobre el estado de Node/npm, las rutas principales de proveedores y dónde se encontró cada clave configurada sin imprimir valores secretos.

<details>
<summary>Configuración avanzada: variables de entorno y Llavero de macOS</summary>

Para servidores sin interfaz gráfica, agentes o scripts automatizados:

```bash
# Pon claves en .env (consulta .env.example), o pásalas como variables de entorno:
OPENAI_API_KEY="…" AISSTREAM_API_KEY="…" npm run dev -- --host localhost --port 4173

# En macOS, guárdalas en el Llavero y dev-fresh.sh las leerá automáticamente:
security add-generic-password -U -s "google-maps-api" -a "api-key" -w
security add-generic-password -U -s "openai-api"      -a "api-key" -w
security add-generic-password -U -s "aisstream-api"   -a "api-key" -w
security add-generic-password -U -s "firms-map"       -a "map-key" -w
security add-generic-password -U -s "cesium-ion"      -a "token"   -w
```

OpenSky puede funcionar anónimamente (`OPENSKY_AUTH_MODE=anon`) o importar credenciales OAuth con `./scripts/opensky-import-client.sh /ruta/a/credentials.json`.

</details>

<details>
<summary>Cámaras de vídeo en directo (HLS)</summary>

Las fuentes CCTV con `"feedType": "hls"` y una URL HTTP(S) `.m3u8` registrada se reproducen mediante `hls.js` cargado bajo demanda y compartido entre el plano 3D y el panel. DelDOT utiliza sus enlaces HLS HTTPS oficiales (desactívalo con `CCTV_DELDOT_ENABLED=0`).

El servidor permite dos sesiones simultáneas. Cada una conserva como máximo 12 segmentos y 24 MiB en memoria; descargas individuales limitadas a 4 MiB y 10 segundos. Sin archivos temporales ni procesos `ffmpeg`. Se rechazan redirecciones, referencias fuera de origen, listas cifradas y segmentos no MPEG-TS. Los flujos RTMP puros no están soportados.

</details>

### 💸 Coste real estimado

Cifras orientativas reales — consulta siempre las páginas de precios de cada proveedor:

|                                | Realidad de costes                                                                                                                                                                                                                                 |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **🟢 La mayoría de capas**     | **$0, sin registro.** OpenSky anónimo, USGS, CelesTrak, adsb.lol, CCTV municipales, Radio Browser, GBFS, Launch Library 2, transporte público, OSRM, clima NOAA y ECMWF, mapeo ALPR en OpenStreetMap y datasets locales.                           |
| **🟡 Nivel clave gratuita**    | **$0 con registro.** AISStream, FIRMS, TomTom, OpenSky y Cesium ion para uso personal/no comercial elegible. Aplican cuotas y elegibilidad del proveedor.                                                                                           |
| **🗺️ Google 3D Tiles**         | **Gratis con cuenta Cesium ion Community elegible dentro de su cuota; de pago por uso mediante clave directa de Google.** Usa la vía directa si necesitas búsqueda Google Places o despliegue comercial, y configura alertas de presupuesto.        |
| **🔴 Voz con OpenAI**          | **La única que cuesta dinero real — y la app la controla por ti.** El audio en tiempo real cuesta unos céntimos por minuto activo. Incluye indicador de gasto en directo junto al micro, selector STD/MINI, aviso en $2 y **tope duro de $5**.       |

La ruta directa 3D de Google ofrece una capa gratuita generosa mensual (las primeras 1 000 sesiones mensuales de Photorealistic 3D Tiles suelen estar bonificadas). Aun así requiere facturación habilitada: restringe siempre la clave por referrer y activa alertas de presupuesto en Google Cloud.

### 🧗 Suelo bajo a propósito

Todo lo anterior conforma una base deliberadamente accesible para probar inteligencia geoespacial, GEOINT y OSINT sin pasar por equipos comerciales. Y al mismo tiempo verás el techo natural: el AIS terrestre se apaga en mitad del océano y el AIS satelital cuesta dinero; imágenes de muy alta resolución, SAR o feeds comerciales avanzados requieren contratos corporativos. Aquí tienes la arquitectura modular abierta para conectar tus propias fuentes.

### 🔒 Compartir una instancia

Por defecto nadie más puede acceder a tu servidor local — escucha en `localhost`. Para compartirlo en tu LAN debes activarlo explícitamente (`npm run dev -- --host 0.0.0.0 --port 4173`, o `HOST=0.0.0.0 ./scripts/dev-fresh.sh`), teniendo en cuenta que ⚠️ **un servidor accesible en LAN o en internet (Vercel) presta tus claves configuradas en servidor a quien pueda alcanzarlo**. Configura los límites por IP (`GEV_RATELIMIT_OPENAI_PER_MIN`, `GEV_RATELIMIT_GOOGLE_PER_MIN` — consulta `.env.example`) y, ante todo, **configura cuotas y topes de gasto directamente en los proveedores**. En modo compartido o producción Vercel, Configuración de proveedores permanece desactivado. Consulta el modelo completo en [SECURITY.md](SECURITY.md).

---

## 📋 Responsable y abierto

God's Eye View funciona con **datos públicos, fuentes claras y ejecución local-first (o serverless controlada).** Sin secretos filtrados, sin datasets privados ni scraping opaco — todo lo que implique una clave privada pasa por el servidor.

**El límite ético.** Este proyecto modela **eventos, activos, infraestructuras y sistemas** — aeronaves, embarcaciones, satélites, incendios, cámaras públicas y ciudades. No incorpora búsqueda de personas por nombre, reconocimiento facial ni seguimiento de individuos, y no se aceptarán pull requests que crucen esa línea.

**Estado:** Cliente open-source en evolución para exploración y aprendizaje bajo **[Licencia MIT](LICENSE)**. Los conjuntos de datos incluidos y en vivo conservan sus propias licencias — consulta **[DATA_SOURCES.md](DATA_SOURCES.md)**. Modelo de seguridad: **[SECURITY.md](SECURITY.md)**. ¿Quieres contribuir? **[CONTRIBUTING.md](CONTRIBUTING.md)**.

**Mantenedores originales:** [Bilawal Sidhu](https://github.com/bilawalsidhu) y [Sameh Khamis](https://github.com/samehkhamis) en [Halfpixel](https://halfpixel.ai).

<sub>Nota multimedia: los GIFs de esta página muestran Google Photorealistic 3D Tiles y capas en vivo con atribución en cuadro para fines demostrativos; no están licenciados para reutilización independiente. Consulta [procedencia multimedia](docs/media/README.md) y los términos completos en [DATA_SOURCES.md](DATA_SOURCES.md).</sub>

> [!IMPORTANT]
> God's Eye View es una visualización exploratoria de datos públicos y de terceros.
> Los datos pueden llegar con retraso, ser incompletos, modelados, inferidos o erróneos.
> No lo utilices para navegación aérea o marítima, respuesta a emergencias, decisiones
> médicas, de inversión ni usos críticos para la seguridad o la operación. Verifica siempre
> cualquier dato crítico con fuentes oficiales autorizadas.

---

## 🧭 Qué sigue

Primero — gracias a toda la comunidad que siguió los vídeos y apostó por abrir el código fuente:

<img src="docs/media/open-source-survey.png" alt="Encuesta de la comunidad sobre abrir el código de God's Eye View" width="460">

Aquí está la cabina lista para inspeccionar, romper y extender ahora también **en español** y **desplegable en un clic en Vercel** ([ver instancia del proyecto](https://gods-eye-view-sable-three.vercel.app)). Construye encima, conecta nuevas capas locales o comparte tus escenas.

---

<div align="center">

▶️ [Ver la serie God's Eye View](https://youtube.com/playlist?list=PL6qSg2I-7_koPbDnSMo0QeeHX_RknA2uv&si=nBGYMoHWQw41v93Q) · 📬 [Map the World](https://maptheworld.ai/) — el boletín detrás del proyecto

**🌐 God's Eye View. Ningún lugar queda fuera de alcance.**

</div>
