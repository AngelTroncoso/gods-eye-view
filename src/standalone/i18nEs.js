/**
 * Localización al español en tiempo de ejecución para God's Eye View.
 *
 * Mantiene intactas las claves técnicas internas, los atributos de datos,
 * las clases CSS y los contratos de URL compartidas, traduciendo todo el texto
 * visible y accesible (textNodes, title, placeholder, aria-label y aria-valuetext).
 */

const EXACT_ES = new Map([
  // Marca y barra superior
  ["GOD'S EYE", "GOD'S EYE"],
  ['NO PLACE LEFT BEHIND', 'NINGÚN LUGAR QUEDA ATRÁS'],
  ['ACTIVE STYLE', 'ESTILO ACTIVO'],
  [
    'Initializing photorealistic world...',
    'Inicializando globo en tiempo real...',
  ],
  ['LOADING LIVE DATA', 'CARGANDO DATOS EN VIVO'],
  ['REFRESHING LIVE DATA', 'ACTUALIZANDO DATOS EN VIVO'],
  ['TURNING OFF LIVE DATA', 'DESACTIVANDO DATOS EN VIVO'],
  ['LOAD COMPLETE', 'CARGA COMPLETA'],
  ['LOAD CANCELLED', 'CARGA CANCELADA'],
  ['LOAD FAILED', 'ERROR DE CARGA'],
  ['LIVE DATA OFF', 'DATOS EN VIVO DESACTIVADOS'],
  ['MAPPED SITES LOADED', 'SITIOS MAPEADOS CARGADOS'],
  ['ACQUIRING', 'ADQUIRIENDO'],
  ['RETRYING ALPR CAMERAS', 'REINTENTANDO CÁMARAS ALPR'],
  ['FETCHING ALPR CAMERAS', 'OBTENIENDO CÁMARAS ALPR'],
  ['RETRYING MAPPED SITES', 'REINTENTANDO SITIOS MAPEADOS'],
  ['FETCHING MAPPED SITES', 'OBTENIENDO SITIOS MAPEADOS'],
  ['Overpass temporarily unavailable', 'Overpass no disponible temporalmente'],
  ['Clear selected data layers', 'Limpiar capas de datos seleccionadas'],
  [
    'Turn off all selected data layers',
    'Desactivar todas las capas seleccionadas',
  ],
  ['Copy share link', 'Copiar enlace compartido'],
  ['Tilt map to oblique view', 'Inclinar mapa a vista oblicua'],
  [
    'Toggle straight-down and tilted map views',
    'Alternar entre vista vertical y vista inclinada',
  ],
  ['Reset map to north up', 'Restablecer mapa con norte arriba'],
  ['Reset map bearing to north', 'Orientar el mapa hacia el norte'],
  ['Reset to full globe view', 'Restablecer vista completa del globo'],
  [
    'Reset camera and return to full globe view',
    'Reiniciar cámara y volver al globo completo',
  ],
  ['Visible map targets', 'Objetivos visibles en el mapa'],
  ['syncing road network', 'sincronizando red vial'],

  // Dock inferior: Preajustes visuales y Ubicación
  [
    'Navigation, voice, and visual preset controls',
    'Controles de navegación, voz y preajustes visuales',
  ],
  ['VISUAL PRESETS', 'PREAJUSTES VISUALES'],
  ['Expand Visual Presets', 'Expandir Preajustes Visuales'],
  ['Pin visual presets', 'Fijar preajustes visuales'],
  ['Keep visual presets open', 'Mantener abiertos los preajustes visuales'],
  ['Normal', 'Normal'],
  ['CRT', 'CRT'],
  ['NVG', 'NVG'],
  ['FLIR', 'FLIR'],
  ['Anime', 'Anime'],
  ['Noir', 'Noir'],
  ['Snow', 'Nieve'],
  [
    'Show the globe without a visual filter.',
    'Mostrar el globo sin filtro visual.',
  ],
  [
    'Emulate a green phosphor CRT with scanlines and screen curvature.',
    'Emular un monitor CRT verde con líneas de barrido y curvatura.',
  ],
  [
    'Simulate night-vision goggles with green intensification and a tube vignette.',
    'Simular gafas de visión nocturna con intensificación verde y viñeta óptica.',
  ],
  [
    'Simulate FLIR-style thermal contrast. Turn up Ironbow for color.',
    'Simular contraste térmico FLIR. Sube Ironbow para ver color térmico.',
  ],
  [
    'Apply bright cel-shaded color and illustrated outlines.',
    'Aplicar color cel-shading brillante y contornos ilustrados.',
  ],
  [
    'Apply high-contrast monochrome film-noir grading.',
    'Aplicar gradación monocromática de alto contraste tipo cine negro.',
  ],
  [
    'Add a cold, snowy whiteout treatment to the scene.',
    'Aplicar efecto invernal frío y nevado a la escena.',
  ],
  ['MAP SOURCE', 'FUENTE DEL MAPA'],
  ['Map source', 'Fuente del mapa'],
  ['Style', 'Estilo'],
  ['Bing Aerial', 'Bing Aéreo'],
  ['Bing Labels', 'Bing Etiquetas'],
  ['LOCATION', 'UBICACIÓN'],
  ['Expand LOCATION', 'Expandir UBICACIÓN'],
  ['Collapse panel', 'Contraer panel'],
  ['Expand panel', 'Expandir panel'],
  ['Pin location tray', 'Fijar panel de ubicación'],
  ['Keep location tray open', 'Mantener abierto el panel de ubicación'],
  ['Search any location', 'Buscar cualquier ubicación'],
  ['Search any location...', 'Buscar cualquier ubicación...'],
  [
    'Search location by name or coordinates',
    'Buscar ubicación por nombre o coordenadas',
  ],
  ['Searched location', 'Ubicación buscada'],
  ['📍 Location: --', '📍 Ubicación: --'],
  ['Landmark: --', 'Referencia: --'],

  // Panel Display (Mostrar)
  ['DISPLAY', 'MOSTRAR'],
  ['Intelligence HUD (H)', 'HUD de Inteligencia (H)'],
  ['Layout', 'Diseño'],
  ['HUD layout', 'Diseño del HUD'],
  ['Tactical', 'Táctico'],
  ['Operator', 'Operador'],
  ['Minimal', 'Mínimo'],
  ['DETECT', 'DETECCIÓN'],
  ['Detection Overlay (D)', 'Superposición de detección (D)'],
  ['Detection overlay', 'Superposición de detección'],
  ['Density', 'Densidad'],
  ['Detection label density', 'Densidad de etiquetas de detección'],
  ['Allocation', 'Asignación'],
  ['Detection label allocation', 'Asignación de etiquetas de detección'],
  ['Elastic', 'Elástica'],
  ['Weighted', 'Ponderada'],
  ['Fade', 'Desvanec.'],
  ['Detection fade distance', 'Distancia de desvanecimiento'],
  [
    'World-overlay fade distance outside the keyhole as a percentage of its radius',
    'Distancia de desvanecimiento fuera del visor como porcentaje del radio',
  ],
  ['Outside', 'Exterior'],
  ['Detection opacity outside the keyhole', 'Opacidad fuera del visor'],
  [
    'World-overlay label and card opacity beyond the fade distance',
    'Opacidad de etiquetas y tarjetas más allá de la distancia de desvanecimiento',
  ],
  ['PARAMETERS', 'PARÁMETROS'],
  [
    '3D aircraft — flat icons zoomed out, 3D models up close',
    'Aeronaves 3D — iconos planos de lejos, modelos 3D de cerca',
  ],
  ['Models', 'Modelos'],
  ['3D model coverage', 'Cobertura de modelos 3D'],
  ['Proximity', 'Proximidad'],
  ['All', 'Todos'],
  ['Scope', 'Visor'],
  [
    'Scope — the circular viewport mask',
    'Visor — máscara circular de observación',
  ],
  ['Feather', 'Difuminado'],
  ['Scope edge feather', 'Difuminado del borde del visor'],
  [
    'Scope edge feather as a percentage of the keyhole radius',
    'Suavizado del borde como porcentaje del radio del visor',
  ],
  ['Draw', 'Dibujar'],
  [
    'Draw on the world — click vertices, double-click or Enter to finish, Esc to cancel',
    'Dibujar en el mundo — clic en vértices, doble clic o Enter para finalizar, Esc para cancelar',
  ],
  ['Shape', 'Forma'],
  ['Shape to draw', 'Forma a dibujar'],
  ['Area', 'Área'],
  ['Line', 'Línea'],
  ['Pin', 'Marcador'],
  ['Label (optional)', 'Etiqueta (opcional)'],
  ['Label for the drawn shape', 'Etiqueta para la forma dibujada'],
  ['Colour of the drawn shape', 'Color de la forma dibujada'],
  ['Primary', 'Primario'],
  ['Amber', 'Ámbar'],
  ['Cyan', 'Cian'],
  ['Green', 'Verde'],
  ['Red', 'Rojo'],
  ['Clear', 'Limpiar'],
  ['Remove every mark from the board', 'Eliminar todas las marcas del mapa'],
  ['Celestial', 'Celestial'],
  [
    'Celestial ring — reveal the full globe',
    'Anillo celestial — revelar el globo completo',
  ],
  ['Clean UI', 'Vista limpia'],
  ['Hide UI chrome', 'Ocultar interfaz'],
  ['EXIT CLEAN VIEW', 'SALIR DE VISTA LIMPIA'],
  ['Return UI controls', 'Restaurar controles de interfaz'],
  ['Bloom', 'Resplandor'],
  ['Bloom / Glow', 'Resplandor / Bloom'],
  ['Bloom intensity', 'Intensidad de resplandor'],
  ['Sharpen', 'Nitidez'],
  ['Sharpening', 'Enfoque / Nitidez'],
  ['Sharpen intensity', 'Intensidad de nitidez'],

  // Capas de datos y grupos
  ['DATA LAYERS', 'CAPAS DE DATOS'],
  ['Data Layers', 'Capas de datos'],
  ['Movement', 'Movimiento'],
  ['Cameras', 'Cámaras'],
  ['Infrastructure', 'Infraestructura'],
  ['Events', 'Eventos'],
  ['Weather', 'Clima'],
  ['Utilities', 'Utilidades'],
  ['Other layers', 'Otras capas'],
  ['Satellites', 'Satélites'],
  ['Live Flights', 'Vuelos en vivo'],
  ['Flights', 'Vuelos'],
  ['Military Flights', 'Vuelos militares'],
  ['Military flights', 'Vuelos militares'],
  ['Local ADS-B', 'ADS-B local'],
  ['Live Vessels', 'Embarcaciones en vivo'],
  ['Live AIS Vessels', 'Barcos AIS en vivo'],
  ['AIS vessels', 'Embarcaciones AIS'],
  ['Street Traffic', 'Tráfico urbano'],
  ['Transit', 'Transporte público'],
  ['Bike Share', 'Bicicletas públicas'],
  ['Bikeshare', 'Bicicletas públicas'],
  ['Recent Imagery', 'Imágenes recientes'],
  ['RECENT IMAGERY', 'IMÁGENES RECIENTES'],
  ['Mapped ALPR Cameras', 'Cámaras ALPR mapeadas'],
  ['ALPR Cameras', 'Cámaras ALPR'],
  ['ALPR camera', 'Cámara ALPR'],
  ['Mapped Installations', 'Instalaciones mapeadas'],
  ['Mapped installations', 'Instalaciones mapeadas'],
  ['Data Centers', 'Centros de datos'],
  ['Submarine Cables', 'Cables submarinos'],
  ['Dams', 'Presas'],
  ['Space Missions (30d)', 'Misiones espaciales (30d)'],
  ['Earthquakes (24h)', 'Terremotos (24h)'],
  ['Active Fires', 'Incendios activos'],
  ['FIRMS Active Fires', 'Incendios activos (FIRMS)'],
  ['Wind', 'Viento'],
  ['Wind speed', 'Velocidad del viento'],
  ['Wind speed units', 'Unidades de velocidad del viento'],
  ['Read wind at map center', 'Leer viento en el centro del mapa'],
  ['2 m air temperature', 'Temperatura del aire a 2 m'],
  ['Mean sea-level pressure', 'Presión a nivel del mar'],
  ['Rain Radar', 'Radar de lluvia'],
  ['Satellite Clouds', 'Nubes satelitales'],
  ['Lightning Density', 'Densidad de rayos'],
  ['Cyclone advisories', 'Avisos de ciclones'],
  ['Cyclones · NHC / CPHC', 'Ciclones · NHC / CPHC'],
  ['Official advisory ↗', 'Aviso oficial ↗'],
  ['Directions', 'Direcciones'],
  ['Swap A and B', 'Intercambiar A y B'],
  ['CLEAR', 'LIMPIAR'],
  ['Remove the route and both markers', 'Eliminar la ruta y ambos marcadores'],
  ['Radio', 'Radio'],
  ['Clouds only', 'Solo nubes'],
  ['Full', 'Completa'],
  [
    'The complete infrared image at the chosen opacity',
    'Imagen infrarroja completa con la opacidad elegida',
  ],
  [
    'Image opacity; does not alter the observed values',
    'Opacidad de la imagen; no altera los valores observados',
  ],
  ['REGION', 'REGIÓN'],
  ['IMAGE', 'IMAGEN'],
  ['OPACITY', 'OPACIDAD'],
  ['SHOW NEAREST', 'MOSTRAR CERCANAS'],
  ['Camera badges', 'Etiquetas de cámaras'],
  ['MORE DETAIL · 30 m', 'MÁS DETALLE · 30 m'],
  ['DAILY OVERVIEW · 250 m', 'VISTA DIARIA · 250 m'],
  [
    'Sentinel-2 and Landsat via HLS, 30 m, every 2–6 days',
    'Sentinel-2 y Landsat vía HLS, 30 m, cada 2–6 días',
  ],
  ['Daily overview', 'Vista diaria'],

  // Estados de feed y botones
  ['ON', 'ACTIVO'],
  ['OFF', 'APAGADO'],
  ['LOADING', 'CARGANDO'],
  ['DEGRADED', 'DEGRADADO'],
  ['STALE', 'DESACTUALIZADO'],
  ['PARTIAL', 'PARCIAL'],
  ['FALLBACK', 'RESPALDO'],
  ['UNAVAILABLE', 'NO DISPONIBLE'],
  ['Unavailable', 'No disponible'],
  ['KEY REQUIRED', 'CLAVE REQUERIDA'],
  ['ENABLE', 'ACTIVAR'],
  ['DISABLE', 'DESACTIVAR'],
  ['ACTIVE', 'ACTIVO'],
  ['PAUSE', 'PAUSAR'],
  ['Pause', 'Pausar'],
  ['PLAY', 'REPRODUCIR'],
  ['Play', 'Reproducir'],
  ['STOP', 'DETENER'],
  ['PREV', 'ANT'],
  ['NEXT', 'SIG'],
  ['Latest', 'Más reciente'],
  ['Newest frame per product', 'Último fotograma por producto'],
  ['Replay observed history', 'Reproducir historial observado'],
  ['Earlier observation', 'Observación anterior'],
  ['Later observation', 'Observación posterior'],
  ['Observed history', 'Historial observado'],
  ['Active weather', 'Clima activo'],

  // Tarjeta de bienvenida (Primer inicio)
  ['MISSION CONTROL · FIRST LAUNCH', 'CONTROL DE MISIÓN · PRIMER INICIO'],
  ['Choose your first view', 'Elige tu primera vista'],
  [
    'It feels like a forbidden cockpit—then you realize the sources are public and the data is real.',
    'Parece una cabina prohibida—hasta que te das cuenta de que las fuentes son públicas y los datos son reales.',
  ],
  ['LIVE CONTACTS', 'CONTACTOS EN VIVO'],
  [
    'Aircraft, vessels and nearby intelligence',
    'Aeronaves, embarcaciones e inteligencia cercana',
  ],
  ['SPACE MISSIONS', 'MISIONES ESPACIALES'],
  [
    'Launches, spacecraft and orbital context',
    'Lanzamientos, naves y contexto orbital',
  ],
  ['ENVIRONMENTAL', 'ENTORNO'],
  ['EARTH WATCH', 'OBSERVACIÓN TERRESTRE'],
  ['ACTIVE EVENTS', 'EVENTOS ACTIVOS'],
  [
    'Live earthquakes and active fires, from USGS and NASA',
    'Terremotos en vivo e incendios activos de USGS y NASA',
  ],
  ['EXPLORE MANUALLY', 'EXPLORAR MANUALMENTE'],
  ['Begin with a clean globe', 'Comenzar con un globo limpio'],
  ["Don't show this again", 'No volver a mostrar'],
  ['ESC to dismiss', 'ESC para cerrar'],
  [
    'Tip: the GEV MIC button in the dock lets you talk to the map.',
    'Consejo: el botón GEV MIC en el dock te permite hablar con el mapa.',
  ],
  ['Starting live contacts…', 'Iniciando contactos en vivo…'],
  ['Opening space missions…', 'Abriendo misiones espaciales…'],
  ['Scanning active events…', 'Escaneando eventos activos…'],

  // Configuración de proveedores (dev local)
  ['POWER UP', 'POTENCIAR'],
  ['POWERED UP', 'POTENCIADO'],
  [
    'GROUND STATION · PROVIDER SETTINGS',
    'ESTACIÓN BASE · CONFIGURACIÓN DE PROVEEDORES',
  ],
  ['Close key setup', 'Cerrar configuración de claves'],
  ['Power up the globe', 'Potencia el globo'],
  [
    "The globe already flies keyless. Every key below switches on another real feed — paste one and it's saved into this app's local configuration, then the server restarts itself. Server-side keys stay on this machine; Google Maps and Cesium ion run in the browser and must be provider-restricted. Keys you configured elsewhere are shown but never touched.",
    'El globo ya funciona sin claves. Cada clave activa una fuente adicional en tiempo real: pégala para guardarla en la configuración local y reiniciar el servidor. Las claves privadas permanecen en el servidor; Google Maps y Cesium ion corren en el navegador y deben restringirse en el proveedor.',
  ],
  ['SAVE KEYS', 'GUARDAR CLAVES'],
  ['ESC to close', 'ESC para cerrar'],
  [
    'The Google Maps key buys the photorealistic planet — everything else stacks on top.',
    'La clave de Google Maps o Cesium ion activa el planeta 3D fotorrealista; todo lo demás se suma encima.',
  ],
  ['GET KEY ↗', 'OBTENER CLAVE ↗'],
  ['MANAGE ↗', 'GESTIONAR ↗'],
  ['REMOVE', 'QUITAR'],
  ['browser-side', 'en navegador'],
  ['configured externally', 'configurada externamente'],
  ['Saving…', 'Guardando…'],
  ['Paste at least one key first.', 'Pega al menos una clave primero.'],

  // Panel CCTV
  ['CCTV', 'CCTV'],
  ['CCTV feed frame', 'Imagen de cámara CCTV'],
  ['SOURCE · UNKNOWN', 'FUENTE · DESCONOCIDA'],
  [
    'Enable CCTV to load camera intersections',
    'Activa CCTV para cargar cámaras públicas',
  ],
  ['CCTV OFF', 'CCTV APAGADO'],
  ['CCTV ON', 'CCTV ACTIVO'],
  ['NEAREST', 'MÁS CERCANA'],
  ['FOCUS', 'ENFOCAR'],
  ['COVERAGE OFF', 'COBERTURA APAGADA'],
  ['COVERAGE ON', 'COBERTURA ACTIVA'],
  ['AUTO HOP OFF', 'SALTO AUTO APAGADO'],
  ['AUTO HOP ON', 'SALTO AUTO ACTIVO'],
  ['PROJECTION ON', 'PROYECCIÓN ACTIVA'],
  ['PROJECTION OFF', 'PROYECCIÓN APAGADA'],
  ['CALIBRATION', 'CALIBRACIÓN'],
  ['ADJUST', 'AJUSTAR'],
  ['SAVE CAL', 'GUARDAR CAL'],
  ['RESET CAL', 'REINICIAR CAL'],
  ['SCENE SUMMARY', 'RESUMEN DE ESCENA'],
  [
    'Enable CCTV to start camera-linked intelligence summaries.',
    'Activa CCTV para iniciar resúmenes vinculados a la cámara.',
  ],
  ['loading frames', 'cargando fotogramas'],

  // Director de escenas
  ['SCENES', 'ESCENAS'],
  ['NEW', 'NUEVA'],
  ['DEL', 'ELIM'],
  ['CAPTURE SHOT', 'CAPTURAR TOMA'],
  ['UPDATE SHOT', 'ACTUALIZAR TOMA'],
  ['START', 'INICIAR'],
  ['EXPORT PRESETS', 'EXPORTAR'],
  ['IMPORT', 'IMPORTAR'],
  ['RUN LOG', 'REGISTRO'],
  ['Ready', 'Listo'],

  // Panel de contexto, contactos, misiones y radio
  ['CONTEXT', 'CONTEXTO'],
  ['CONTACTS', 'CONTACTOS'],
  ['Global Context', 'Contexto global'],
  ['Context mode', 'Modo de contexto'],
  ['SELECT CONTEXT', 'SELECCIONAR CONTEXTO'],
  ['COCKPIT', 'CABINA'],
  ['SEARCH NEARBY SITES', 'BUSCAR SITIOS CERCANOS'],
  ['CONTACTS CONTEXT OFF', 'CONTEXTO DE CONTACTOS APAGADO'],
  [
    'SELECT CONTACTS TO LOAD OBSERVED / MAPPED PROXIMITY',
    'SELECCIONA CONTACTOS PARA CARGAR PROXIMIDAD OBSERVADA / MAPEADA',
  ],
  ['AVAILABLE MISSIONS', 'MISIONES DISPONIBLES'],
  ['SELECT A MISSION TO INSPECT', 'SELECCIONA UNA MISIÓN PARA INSPECCIONAR'],
  ['LOADING 30-DAY MISSION INDEX', 'CARGANDO ÍNDICE DE MISIONES (30 DÍAS)'],
  [
    'TAB PREVIEWS · ENTER / SPACE SELECTS',
    'TAB PREVISUALIZA · ENTER / ESPACIO SELECCIONA',
  ],
  ['RADIO', 'RADIO'],
  ['RADIO READY', 'RADIO LISTA'],
  ['STATION TAG', 'ETIQUETA DE EMISORA'],
  ['NO STATION SELECTED', 'SIN EMISORA SELECCIONADA'],
  [
    'Enable Radio, then choose a globe marker or use next.',
    'Activa Radio y elige un marcador del globo o pulsa SIG.',
  ],
  ['DIRECTORY BAND', 'BANDA DEL DIRECTORIO'],
  ['DRAG TO TUNE', 'ARRASTRA PARA SINTONIZAR'],
  ['ALL · DRAG THE NEEDLE', 'TODAS · ARRASTRA LA AGUJA'],
  ['SNAPS TO AVAILABLE STATIONS', 'SE AJUSTA A EMISORAS DISPONIBLES'],
  ['VOLUME', 'VOLUMEN'],
  ['Radio off', 'Radio apagada'],
  ['STATION SITE', 'SITIO DE LA EMISORA'],
  ['DIRECTORY: RADIO BROWSER', 'DIRECTORIO: RADIO BROWSER'],
  [
    'Audio connects directly to the broadcaster after you press play. Your IP is visible to that broadcaster.',
    'El audio conecta directo con la emisora al reproducir. Tu IP es visible para esa emisora.',
  ],
  ['LOCAL RTL-SDR', 'RTL-SDR LOCAL'],
  ['NO USB', 'SIN USB'],
  ['CONNECT', 'CONECTAR'],
  ['LOCATE', 'UBICAR'],
  ['CHANGE DEVICE', 'CAMBIAR DISPOSITIVO'],
  ['GAIN', 'GANANCIA'],
  ['TUNE', 'SINTONIZAR'],
  ['Connect an RTL-SDR to begin.', 'Conecta un RTL-SDR para comenzar.'],

  // Cabina (Cockpit)
  ['Aircraft cockpit view', 'Vista de cabina de aeronave'],
  ['LEVEL', 'NIVEL'],
  ['OPTICAL PLANE · 01', 'PLANO ÓPTICO · 01'],
  ['VISOR LOCK · ACTIVE', 'BLOQUEO DE VISOR · ACTIVO'],
  ['GROUND SPEED · KTS', 'VELOCIDAD TERRESTRE · KTS'],
  ['GROUND SPEED', 'VELOCIDAD TERRESTRE'],
  ['ALTITUDE · FT', 'ALTITUD · PIES'],
  ['ALTITUDE', 'ALTITUD'],
  ['FIRST PERSON', 'PRIMERA PERSONA'],
  ['AIRCRAFT', 'AERONAVE'],
  ['LIVE TRACK · COURSE ALIGNED', 'RASTREO EN VIVO · RUMBO ALINEADO'],
  ['CURRENT', 'ACTUAL'],
  ['CONTACT', 'CONTACTO'],
  ['CONTACTS · 250 KM', 'CONTACTOS · 250 KM'],
  ['CONTEXT ONLY', 'SOLO CONTEXTO'],
  ['NEAREST OBSERVED / MAPPED', 'MÁS CERCANO OBSERVADO / MAPEADO'],
  ['NO AVAILABLE EXAMPLE', 'SIN EJEMPLO DISPONIBLE'],
  [
    'AVAILABLE INPUTS ONLY · NOT AN ALL-CLEAR',
    'SOLO DATOS DISPONIBLES · NO INDICA DESPEJE TOTAL',
  ],
  ['ESTIMATED FLIGHT PLAN', 'PLAN DE VUELO ESTIMADO'],
  ['ROUTE DATA UNAVAILABLE', 'DATOS DE RUTA NO DISPONIBLES'],
  ['FROM', 'ORIGEN'],
  ['TO', 'DESTINO'],
  ['UNKNOWN', 'DESCONOCIDO'],
  ['LIVE SIGNALS', 'SEÑALES EN VIVO'],
  ['OBSERVED / MAPPED PINGS', 'PINGS OBSERVADOS / MAPEADOS'],
  ['CYCLE OFF', 'CICLO APAGADO'],
  ['CYCLE ON', 'CICLO ACTIVO'],
  ['ACQUIRING REGIONAL NEWS', 'OBTENIENDO NOTICIAS REGIONALES'],
  ['RESOLVING REGION', 'RESOLVIENDO REGIÓN'],
  ['TEMP', 'TEMP'],
  ['WIND', 'VIENTO'],
  ['SKY', 'CIELO'],
  ['PRECIP', 'PRECIP'],
  ['Weather data by Open-Meteo.com', 'Datos meteorológicos por Open-Meteo.com'],
  [
    'SOURCE-BACKED EVENTS · NO SYNTHETIC NEWS',
    'EVENTOS CON FUENTE · SIN NOTICIAS SINTÉTICAS',
  ],
  ['SIG', 'SEÑ'],
  ['NEWS', 'NOT'],
  ['LOCAL', 'LOCAL'],
  ['READY', 'LISTA'],
  ['ESC EXIT', 'ESC SALIR'],
  ['C TOGGLE', 'C ALTERNAR'],
  ['RESET', 'REINICIAR'],
  ['EXIT COCKPIT', 'SALIR DE CABINA'],
  ['Exit cockpit view', 'Salir de vista de cabina'],
  ['View switcher', 'Selector de vista'],
  [
    'Reset cockpit to full globe view',
    'Restablecer vista completa del globo desde cabina',
  ],
  [
    'Exit cockpit and return to full globe view',
    'Salir de cabina y volver al globo completo',
  ],
  ['Expand Cockpit Radio controls', 'Expandir controles de radio en cabina'],
  ['Cockpit compact Radio controls', 'Controles compactos de radio en cabina'],
  ['ENABLE', 'ACTIVAR'],
  ['Previous filtered radio station', 'Emisora filtrada anterior'],
  ['Play selected radio station', 'Reproducir emisora seleccionada'],
  ['Next filtered radio station', 'Siguiente emisora filtrada'],
  ['VOLUME', 'VOLUMEN'],
  ['Cockpit Radio volume', 'Volumen de radio en cabina'],
  [
    'Expand Cockpit display options',
    'Expandir opciones de visualización en cabina',
  ],
  ['Cockpit display options', 'Opciones de visualización en cabina'],
  [
    'Cockpit display and Radio controls',
    'Controles de visualización y radio en cabina',
  ],
  ['Collapse cockpit briefing panel', 'Contraer panel de briefing en cabina'],
  ['Collapse briefing panel', 'Contraer panel de briefing'],
  ['Live signals', 'Señales en vivo'],
  ['Latest regional news', 'Últimas noticias regionales'],
  ['Location-based information', 'Información según ubicación'],
  ['Cockpit briefing pages', 'Páginas de briefing en cabina'],
  ['Show Live Signals', 'Mostrar señales en vivo'],
  ['Show Regional News', 'Mostrar noticias regionales'],
  ['Show Local Info', 'Mostrar información local'],

  // HUD
  ['TOP SECRET // SI-TK // NOFORN', 'ALTO SECRETO // SI-TK // NOFORN'],
  ['PAGE 1/1', 'PÁG 1/1'],
  ['SUMMARY', 'RESUMEN'],
  ['Awaiting telemetry...', 'Esperando telemetría...'],

  // Control por voz
  ['AI AGENT', 'AGENTE IA'],
  ['VOICE STANDBY', 'VOZ EN ESPERA'],
  ['VOICE CONTROL', 'CONTROL POR VOZ'],
  [
    'Hold Space to speak · tap Space to activate focused controls',
    'Mantén Espacio para hablar · pulsa Espacio en controles enfocados',
  ],
  ['Activate to toggle voice', 'Activa para alternar el control por voz'],
  ['Toggle voice control', 'Alternar control por voz'],
  ['VOICE SYSTEM ERROR', 'ERROR DEL SISTEMA DE VOZ'],
  ['DISMISS', 'CERRAR'],
  [
    'Check microphone permission and network access, then try again.',
    'Revisa el permiso del micrófono y el acceso a red e inténtalo de nuevo.',
  ],
  ['Voice off', 'Voz apagada'],
  ['Voice active', 'Voz activa'],
  ['Voice could not be started.', 'No se pudo iniciar el control por voz.'],

  // Imágenes recientes
  [
    'Imagery on Esri · Google 3D returns when cleared',
    'Imágenes sobre Esri · Google 3D vuelve al limpiar',
  ],
  ['VS BASEMAP', 'VS MAPA BASE'],
  ['NO BOX', 'SIN RECUADRO'],
  ['SEARCHING', 'BUSCANDO'],
  [
    'Zoom in or draw a smaller box',
    'Acerca el zoom o dibuja un recuadro más pequeño',
  ],
  [
    'Select a box or use the view',
    'Selecciona un recuadro o usa la vista actual',
  ],
  ['Searching the last 30 days', 'Buscando en los últimos 30 días'],
  ['No days to show for this box', 'Sin días disponibles para este recuadro'],
  [
    'Drag the divider · SWAP trades sides',
    'Arrastra el divisor · INTERCAMBIAR invierte lados',
  ],
  ['No imagery', 'Sin imágenes'],
  ['Loading', 'Cargando'],
  ['no imagery', 'sin imágenes'],
  ['cloud unknown', 'nubosidad desconocida'],
]);

const REGEX_ES = [
  [/^📍 Location:\s*(.+)$/i, '📍 Ubicación: $1'],
  [/^Landmark:\s*(.+)$/i, 'Referencia: $1'],
  [
    /^Needs ([A-Z0-9_ +]+) — add it in Provider Settings$/i,
    'Requiere $1 — añádelo en Configuración de Proveedores',
  ],
  [/^(.+?) unavailable:\s*(.+)$/i, '$1 no disponible: $2'],
  [/^(.+?) is unavailable$/i, '$1 no está disponible'],
  [/^retrying in (\d+)s$/i, 'reintentando en $1s'],
  [/^(\d+)h (\d+)m ago$/i, 'hace $1h $2m'],
  [/^(\d+)m ago$/i, 'hace $1m'],
  [/^(\d+) min ago$/i, 'hace $1 min'],
  [/^1 DAY$/i, '1 DÍA'],
  [/^(\d+) DAYS?$/i, '$1 DÍAS'],
  [/^(\d+–\d+|\d+)% cloud$/i, '$1% nubes'],
  [/^POWER UP · 1 KEY WAITING$/i, 'POTENCIAR · 1 CLAVE PENDIENTE'],
  [/^POWER UP · (\d+) KEYS? WAITING$/i, 'POTENCIAR · $1 CLAVES PENDIENTES'],
  [
    /^([A-Z0-9_]+) saved — paste to replace$/i,
    '$1 guardada — pega para reemplazar',
  ],
  [/^paste ([A-Z0-9_]+)$/i, 'pega $1'],
];

/**
 * Traduce una cadena de interfaz del inglés al español preservando espacios
 * exteriores y devolviendo el texto original si ya está en español o no aplica.
 *
 * @param {string} raw
 * @returns {string}
 */
export function translateTextToEs(raw) {
  if (typeof raw !== 'string' || !raw) return raw;
  const trimmed = raw.trim();
  if (!trimmed) return raw;

  let translated = EXACT_ES.get(trimmed);
  if (translated === undefined) {
    for (const [pattern, replacement] of REGEX_ES) {
      if (pattern.test(trimmed)) {
        translated = trimmed.replace(pattern, replacement);
        break;
      }
    }
  }
  if (translated === undefined || translated === trimmed) return raw;

  const leading = raw.match(/^\s*/)?.[0] || '';
  const trailing = raw.match(/\s*$/)?.[0] || '';
  return `${leading}${translated}${trailing}`;
}

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE']);
const TRANSLATED_ATTRS = [
  'title',
  'placeholder',
  'aria-label',
  'aria-valuetext',
];

function shouldSkipTextNode(node) {
  const parent = node?.parentElement;
  if (!parent) return true;
  if (SKIP_TAGS.has(parent.tagName)) return true;
  // Evitar alterar nombres de iconos Material Symbols (ligaduras CSS)
  if (parent.classList?.contains('material-symbols-outlined')) return true;
  // Conservar nombres de chips propios o valores dinámicos numéricos puros
  if (/^[\d\s.,:%+\-–°/Z]+$/.test(node.nodeValue || '')) return true;
  return false;
}

/**
 * Traduce un subárbol del DOM in-place evitando trabajo repetido.
 * @param {Node} root
 */
export function translateSubtreeToEs(root) {
  if (!root) return;
  const doc = root.ownerDocument || (root.nodeType === 9 ? root : null);
  if (!doc) return;

  const translateElementAttrs = (el) => {
    if (!el?.getAttribute) return;
    for (const attr of TRANSLATED_ATTRS) {
      const current = el.getAttribute(attr);
      if (!current) continue;
      const next = translateTextToEs(current);
      if (next !== current) el.setAttribute(attr, next);
    }
  };

  if (root.nodeType === 3) {
    if (!shouldSkipTextNode(root)) {
      const next = translateTextToEs(root.nodeValue);
      if (next !== root.nodeValue) root.nodeValue = next;
    }
    return;
  }

  if (root.nodeType === 1) translateElementAttrs(root);

  const elements = root.querySelectorAll?.('*');
  if (elements) {
    for (const el of elements) translateElementAttrs(el);
  }

  if (typeof doc.createTreeWalker === 'function') {
    const walker = doc.createTreeWalker(root, 4 /* NodeFilter.SHOW_TEXT */);
    let current;
    while ((current = walker.nextNode())) {
      if (shouldSkipTextNode(current)) continue;
      const next = translateTextToEs(current.nodeValue);
      if (next !== current.nodeValue) current.nodeValue = next;
    }
  }
}

/**
 * Instala la localización al español sobre `documentRef` (traduce el DOM inicial
 * y observa mutaciones futuras sin afectar el rendimiento de renderizado).
 */
export function installSpanishLocalization({
  documentRef = globalThis.document,
} = {}) {
  if (!documentRef?.documentElement) return () => {};
  documentRef.documentElement.lang = 'es';
  if (documentRef.title === "God's Eye View") {
    documentRef.title = "God's Eye View · Consola Geoespacial";
  }

  const target = documentRef.body || documentRef.documentElement;
  translateSubtreeToEs(target);

  if (typeof globalThis.MutationObserver !== 'function') return () => {};

  let applying = false;
  const observer = new globalThis.MutationObserver((mutations) => {
    if (applying) return;
    applying = true;
    try {
      for (const mutation of mutations) {
        if (mutation.type === 'characterData') {
          translateSubtreeToEs(mutation.target);
        } else if (mutation.type === 'attributes') {
          const el = mutation.target;
          const attr = mutation.attributeName;
          const val = el?.getAttribute?.(attr);
          if (val) {
            const next = translateTextToEs(val);
            if (next !== val) el.setAttribute(attr, next);
          }
        } else if (mutation.type === 'childList') {
          for (const node of mutation.addedNodes) {
            translateSubtreeToEs(node);
          }
        }
      }
    } finally {
      applying = false;
    }
  });

  observer.observe(target, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: TRANSLATED_ATTRS,
  });

  return () => observer.disconnect();
}
