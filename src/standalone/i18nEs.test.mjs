import test from 'node:test';
import assert from 'node:assert/strict';
import {
  translateTextToEs,
  translateSubtreeToEs,
  installSpanishLocalization,
} from './i18nEs.js';

function createMockElement(
  tagName,
  { classes = [], attrs = {}, parent = null } = {},
) {
  const attrMap = new Map(Object.entries(attrs));
  const classSet = new Set(classes);
  const el = {
    nodeType: 1,
    tagName: tagName.toUpperCase(),
    parentElement: parent,
    children: [],
    childNodes: [],
    ownerDocument: null,
    classList: {
      contains(name) {
        return classSet.has(name);
      },
    },
    getAttribute(name) {
      return attrMap.has(name) ? attrMap.get(name) : null;
    },
    setAttribute(name, value) {
      attrMap.set(name, String(value));
    },
    appendChild(child) {
      child.parentElement = el;
      child.ownerDocument = el.ownerDocument;
      el.childNodes.push(child);
      if (child.nodeType === 1) el.children.push(child);
      return child;
    },
    querySelectorAll() {
      const result = [];
      const walk = (node) => {
        for (const child of node.children || []) {
          result.push(child);
          walk(child);
        }
      };
      walk(el);
      return result;
    },
  };
  return el;
}

function createMockTextNode(value, parent = null) {
  return {
    nodeType: 3,
    nodeValue: value,
    parentElement: parent,
    ownerDocument: parent?.ownerDocument || null,
  };
}

function createMockDocument() {
  const doc = {
    nodeType: 9,
    title: "God's Eye View",
    documentElement: { lang: 'en' },
    body: createMockElement('body'),
    createTreeWalker(root) {
      const textNodes = [];
      const walk = (node) => {
        if (!node) return;
        if (node.nodeType === 3) {
          textNodes.push(node);
          return;
        }
        for (const child of node.childNodes || []) walk(child);
      };
      walk(root);
      let index = -1;
      return {
        nextNode() {
          index += 1;
          return index < textNodes.length ? textNodes[index] : null;
        },
      };
    },
  };
  doc.body.ownerDocument = doc;
  return doc;
}

test('translateTextToEs translates exact strings, regex templates, and preserves whitespace', () => {
  assert.equal(translateTextToEs('Data Layers'), 'Capas de datos');
  assert.equal(translateTextToEs('  Live Flights  '), '  Vuelos en vivo  ');
  assert.equal(translateTextToEs('Location: Austin'), 'Location: Austin');
  assert.equal(
    translateTextToEs('📍 Location: Austin, TX'),
    '📍 Ubicación: Austin, TX',
  );
  assert.equal(
    translateTextToEs('Landmark: Congress Ave'),
    'Referencia: Congress Ave',
  );
  assert.equal(
    translateTextToEs('Needs FIRMS_MAP_KEY — add it in Provider Settings'),
    'Requiere FIRMS_MAP_KEY — añádelo en Configuración de Proveedores',
  );
  assert.equal(
    translateTextToEs('POWER UP · 1 KEY WAITING'),
    'POTENCIAR · 1 CLAVE PENDIENTE',
  );
  assert.equal(
    translateTextToEs('POWER UP · 3 KEYS WAITING'),
    'POTENCIAR · 3 CLAVES PENDIENTES',
  );
  assert.equal(translateTextToEs('12m ago'), 'hace 12m');
  assert.equal(translateTextToEs('1 DAY'), '1 DÍA');
  assert.equal(translateTextToEs('7 DAYS'), '7 DÍAS');
  assert.equal(translateTextToEs('10–25% cloud'), '10–25% nubes');
  assert.equal(translateTextToEs('Already in Spanish'), 'Already in Spanish');
});

test('translateSubtreeToEs translates DOM text and attributes while skipping Material Symbols ligatures and scripts', () => {
  const doc = createMockDocument();
  const btn = createMockElement('button', {
    attrs: {
      title: 'Copy share link',
      'aria-label': 'Reset camera and return to full globe view',
    },
  });
  const icon = createMockElement('span', {
    classes: ['material-symbols-outlined'],
  });
  const iconText = createMockTextNode('share');
  const labelText = createMockTextNode('  Live Flights  ');
  const script = createMockElement('script');
  const scriptText = createMockTextNode('Data Layers');
  const numeric = createMockElement('span');
  const numericText = createMockTextNode('42.5%');

  btn.ownerDocument = doc;
  icon.ownerDocument = doc;
  script.ownerDocument = doc;
  numeric.ownerDocument = doc;

  icon.appendChild(iconText);
  btn.appendChild(icon);
  btn.appendChild(labelText);
  script.appendChild(scriptText);
  numeric.appendChild(numericText);
  doc.body.appendChild(btn);
  doc.body.appendChild(script);
  doc.body.appendChild(numeric);

  translateSubtreeToEs(doc.body);

  assert.equal(btn.getAttribute('title'), 'Copiar enlace compartido');
  assert.equal(
    btn.getAttribute('aria-label'),
    'Reiniciar cámara y volver al globo completo',
  );
  assert.equal(iconText.nodeValue, 'share');
  assert.equal(labelText.nodeValue, '  Vuelos en vivo  ');
  assert.equal(scriptText.nodeValue, 'Data Layers');
  assert.equal(numericText.nodeValue, '42.5%');
});

test('installSpanishLocalization sets lang=es, updates title, and observes new mutations', (t) => {
  const doc = createMockDocument();
  const initialBtn = createMockElement('button', {
    attrs: { placeholder: 'Search any location...' },
  });
  initialBtn.ownerDocument = doc;
  initialBtn.appendChild(createMockTextNode('POWER UP'));
  doc.body.appendChild(initialBtn);

  let registeredCallback = null;
  let disconnected = false;
  const PrevObserver = globalThis.MutationObserver;
  globalThis.MutationObserver = class FakeMutationObserver {
    constructor(cb) {
      registeredCallback = cb;
    }
    observe() {}
    disconnect() {
      disconnected = true;
    }
  };
  t.after(() => {
    globalThis.MutationObserver = PrevObserver;
  });

  const stop = installSpanishLocalization({ documentRef: doc });

  assert.equal(doc.documentElement.lang, 'es');
  assert.equal(doc.title, "God's Eye View · Consola Geoespacial");
  assert.equal(initialBtn.childNodes[0].nodeValue, 'POTENCIAR');
  assert.equal(
    initialBtn.getAttribute('placeholder'),
    'Buscar cualquier ubicación...',
  );
  assert.equal(typeof registeredCallback, 'function');

  const dynamicNode = createMockElement('div', {
    attrs: { title: 'Exit cockpit view' },
  });
  dynamicNode.ownerDocument = doc;
  const dynamicText = createMockTextNode('Active Fires');
  dynamicNode.appendChild(dynamicText);

  registeredCallback([
    { type: 'childList', addedNodes: [dynamicNode] },
    { type: 'attributes', target: initialBtn, attributeName: 'title' },
  ]);

  assert.equal(dynamicText.nodeValue, 'Incendios activos');
  assert.equal(dynamicNode.getAttribute('title'), 'Salir de vista de cabina');

  stop();
  assert.equal(disconnected, true);
});
