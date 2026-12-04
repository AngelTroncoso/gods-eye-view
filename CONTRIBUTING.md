# Contribuir a God's Eye View

Gracias por estar aquí. God's Eye View es una base abierta de inteligencia espacial en tiempo real en el navegador, y mejora cada vez que más personas la ejecutan, la ponen a prueba y la amplían.

## Configuración del entorno

Usa Node.js **24.14.x** o **26.x** (validado en `package.json`).

```bash
git clone https://github.com/AngelTroncoso/gods-eye-view.git
cd gods-eye-view
nvm install 24.14.0
nvm use 24.14.0
npm install
npm run doctor
./scripts/dev-fresh.sh        # o bien: npm run dev (las claves son opcionales)
```

No se requiere ninguna clave para arrancar: la aplicación inicia con Esri World Imagery sin clave y terreno sin clave, y OSM toma el relevo automáticamente si Esri no responde. Google Maps ofrece 3D fotorrealista directo y búsqueda de lugares; Cesium ion ofrece Google 3D alojado en ion además de pilas opcionales de Bing y terreno mundial. En macOS el lanzador toma las claves opcionales desde el Llavero (Keychain); en cualquier plataforma puedes pasarlas como variables de entorno o en un archivo `.env`. Quienes solo quieran ejecutar la aplicación pueden instalar el repositorio directamente mediante Pinokio o desplegarlo en Vercel; la ruta por terminal anterior sigue siendo el flujo para colaboradores.

Abre `http://localhost:4173`. Antes de enviar un PR ejecuta `npm run build`, `npm test` y `npm run test:track` (con el servidor de desarrollo levantado) — **los tres deben permanecer en verde.**

## Verificar la app compilada localmente

Ejecuta `npm run build` seguido de `npm run preview`. Preview sirve el frontend compilado y las APIs locales de proveedores de datos. Mantén las credenciales opcionales de servidor en el archivo `.env` ignorado por Git; las claves de navegador se incrustan durante la compilación, por lo que debes recompilar tras modificarlas. Configuración de proveedores y `/api/setup/*` son exclusivos del entorno de desarrollo: edita la configuración desde la app en desarrollo o el archivo de entorno. Las rutas API desconocidas devuelven respuestas JSON 404. Vite preview sirve para comprobar una compilación local, no es un servidor de producción (para producción en nube, consulta [docs/VERCEL.md](docs/VERCEL.md)).

## Puertas de regresión por funcionalidad (Feature gates)

Esas tres comprobaciones son la base, no toda la historia. La mayoría de las funcionalidades cuentan con una puerta headless dedicada en `scripts/qa-*.mjs` que opera la app real y verifica su contrato. **Ejecuta la puerta que cubra lo que hayas modificado** e indica en el PR cuál ejecutaste.

Las puertas de funcionalidad y algunos módulos de soporte comparten el mismo patrón de nombre de archivo:

```bash
ls scripts/qa-*.mjs            # puertas QA y sus módulos auxiliares
head -40 scripts/qa-radio.mjs  # qué valida esta puerta y cómo ejecutarla
```

Cada entrypoint ejecutable documenta qué afirma y cómo invocarlo. La mayoría requiere un servidor de desarrollo activo; algunos también necesitan una clave de proveedor o un puerto concreto. Sigue las instrucciones de la cabecera del entrypoint en lugar de asumir que todos aceptan los mismos argumentos. Solo un par (`qa:map-source-tray`, `qa:transit`) tienen un alias en `npm run`.

Si no estás seguro de qué puerta cubre tu cambio, busca la funcionalidad en `docs/CURRENT-STATE.md`: allí se indica la puerta de muchas de ellas y, en cualquier caso, es la referencia autorizada del runtime. `scripts/qa-l9-matrix.mjs` agrupa comprobaciones más amplias de release candidate; no sustituye a la puerta específica de la funcionalidad que cambiaste.

> **CI no cubre esto por ti.** El flujo de GitHub Actions ejecuta comprobaciones de políticas de configuración, formato, límites de paquetes, pruebas unitarias y build de producción, además de un job de incorporación en Windows. No ejecuta `npm run test:track` ni ninguna puerta `qa-*.mjs` — ambos requieren un servidor de desarrollo vivo y navegador. Incluye la ejecución local aplicable como evidencia en tu PR.

## Buenas primeras contribuciones

Los puntos con mayor impacto para empezar:

- **🌆 Añadir un paquete de fuentes CCTV.** Austin es la fuente de referencia para cámaras. Añadir otra ciudad implica aportar un catálogo limpio de cámaras públicas con coordenadas, atribución y URLs de fotogramas registradas en el servidor (el proxy solo consulta URLs registradas, nunca URLs enviadas por el cliente; consulta [SECURITY.md](SECURITY.md)). Los paquetes de ciudades son la mejor vía de entrada.
- **🛰️ Añadir o mejorar una capa de datos.** Las factorías de capas viven en `src/layers/<familia>/`, con responsables de origen (`source`), registro (`record`), controlador (`controller`) y renderizador (`renderer`) implementando la interfaz de capa (`init/enable/disable/update/destroy/getStats`, y opcionalmente `getDetectableObjects`). Usa una capa existente como plantilla.
- **🎙️ Ampliar el control por voz.** Los argumentos de voz se definen en `src/voice/actionSchemas.js`, con descripciones del lado servidor en `server/providers/openai/tools.js` y ejecución en cliente en `src/voice/gevActions.js`. Mantén la superficie de herramientas acotada y las respuestas honestas (confirma solo lo que ocurrió realmente).
- **🎨 Añadir un estilo visual.** Los estilos son shaders GLSL de posprocesado en `src/styles/`.
- **🐛 Corregir errores / mejorar la experiencia inicial.** Consulta [docs/KNOWN-ISSUES.md](docs/KNOWN-ISSUES.md).

## Arquitectura en un minuto

- **Sin framework.** JavaScript Vanilla + [CesiumJS](https://cesium.com/platform/cesiumjs/) + [Vite](https://vitejs.dev/).
- **El ensamblaje vive en `src/app/`; la app standalone (incluyendo la localización en español `i18nEs.js` y el adaptador Vercel) en `src/standalone/`.** Los controladores UI viven en `src/ui/`, las factorías de capas en `src/layers/`, las fuentes portables en `src/sources/` y las operaciones de aplicación en `src/services/`. Los puntos históricos `src/ui.js` y `src/data/<capa>.js` mantienen compatibilidad; el código nuevo pertenece a su propietario especializado.
- Los `sources` adquieren registros; los `renderers` gestionan recursos de Cesium. Importa `gods-eye-view/layers/<familia>/source` cuando solo necesites la factoría de fuente. Los controles comunes de voz consumen la interfaz de sesión; los adaptadores de protocolo encapsulan los detalles de conexión.
- **Los secretos permanecen en el servidor.** Todo lo que requiera una clave privada pasa por un proxy local/serverless en `server/providers/`. El navegador únicamente ve la clave de Google Maps (que debes restringir) o el token público de Cesium ion y tokens efímeros de sesión.
- `docs/CURRENT-STATE.md` es la referencia autorizada del runtime — léela primero.

## Estilo de código

- Módulos ES, **indentación de 2 espacios, comillas simples, punto y coma.**
- JSDoc en funciones públicas o exportadas.
- Mantén coherencia con el código circundante en densidad de comentarios, nomenclatura e idiomas.
- Prefiere commits pequeños y revisables. Se agradecen prefijos tipo Conventional Commits (`feat:`, `fix:`, `perf:`, `docs:`), aunque no son obligatorios.

## Formateo y componentes reutilizables

Ejecuta `npm run format` antes de enviar cambios, seguido de `npm run format:check` y `npm run check:boundaries`. El JavaScript de runtime bajo las raíces registradas en `scripts/format-runtime.json` se descubre automáticamente, incluyendo archivos nuevos. Las pruebas y demás archivos adoptados figuran en `scripts/format-scope.json`. Los archivos ignorados por Git y las exclusiones de `.prettierignore` no se adoptan automáticamente. Mantén el formateo mecánico separado de los cambios de comportamiento. CI verifica formato y límites de paquete tanto en Linux como en Windows.

Los exports reutilizables del paquete gestionan su propio estado y reciben operaciones de la aplicación mediante callbacks explícitos. No deben importar el arranque standalone ni servicios locales de Node. Actualiza `scripts/package-boundaries.json` y las pruebas consumidoras cuando agregues un export o amplíes un componente. Consulta [límites de formato y componentes](docs/CODE-BOUNDARIES.md) para ver el proceso vigente de propiedad y adopción.

## Pull Requests

1. Crea una rama desde `main`.
2. Mantén `npm run build`, `npm test` y `npm run test:track` en verde evitando nuevos errores de consola, además de la [puerta de funcionalidad](#puertas-de-regresión-por-funcionalidad-feature-gates) del área modificada.
3. Si cambias comportamiento en tiempo de ejecución, actualiza `docs/CURRENT-STATE.md` y `CHANGELOG.md` en el mismo PR.
4. Si añades o cambias una fuente de datos, actualiza [DATA_SOURCES.md](DATA_SOURCES.md) con su licencia y atribución. **No añadas datos que no tengas derecho a redistribuir** — consúltalos en tiempo de ejecución.
5. Describe qué cambiaste y cómo lo verificaste (las capturas de pantalla son bienvenidas en cambios visuales).

## Mantenedores

God's Eye View es mantenido originalmente por [Bilawal Sidhu](https://github.com/bilawalsidhu) y [Sameh Khamis](https://github.com/samehkhamis) en [Halfpixel](https://halfpixel.ai). Cualquiera de los mantenedores puede revisar y fusionar contribuciones en el proyecto upstream.

## Reglas básicas

- Esta es una herramienta para datos **públicos**. No añadas scraping de fuentes cuyos términos lo prohíban, conjuntos de datos privados/de pago ni nada que presente inferencias sobre datos públicos como inteligencia oficial autorizada.
- Trátense con respeto. Asume buena fe y mantén las aportaciones constructivas.

Al contribuir, aceptas que tus aportaciones queden licenciadas bajo la [Licencia MIT](LICENSE) del proyecto.
