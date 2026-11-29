/**
 * Antigravity Liquid Glass - Built-in zh-CN UI Localization Engine (v2.2.0)
 *
 * Features:
 * - Zero-collision lookup backed by 1,860-entry MIT zh-CN dictionary
 * - Strict isolation of code blocks, Monaco editors, terminals, markdown prose, and inputs
 * - WeakMap original-text memory for instant lossless toggle back to English
 * - Automatic coexistence guard if an external theme/i18n patch is already active
 */
(function () {
  try { window.__AG_I18N_CLEANUP__?.(); } catch (_) {}

  const rawDict = (window.__AG_I18N_DICT__ && typeof window.__AG_I18N_DICT__ === 'object')
    ? window.__AG_I18N_DICT__
    : {};

  const dictMap = new Map();
  for (const [k, v] of Object.entries(rawDict)) {
    if (typeof k === 'string' && typeof v === 'string' && k.length > 0 && v.length > 0) {
      dictMap.set(k, v);
    }
  }

  // External coexistence guard (yield gracefully if external patcher already owns i18n)
  const detectExternal = () => !!(
    document.getElementById('ag-custom-fonts')
    && (window.__ag_i18n_installed || document.getElementById('antigravity-user-custom-style'))
  );

  let externalManaged = detectExternal();
  let enabled = true;
  try {
    const saved = localStorage.getItem('ag_i18n_enabled');
    if (saved === 'false') enabled = false;
  } catch (_) {}

  const origTextMap = new WeakMap(); // Text node -> original string
  const origAttrMap = new WeakMap(); // Element -> { placeholder, title, 'aria-label' }
  const translatedTexts = new Set();
  const translatedAttrs = new Set();
  const ATTRS = ['placeholder', 'title', 'aria-label'];

  let observer = null;
  let flushTimer = null;
  let applying = false;

  const SKIP_TAGS = new Set([
    'PRE', 'CODE', 'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT',
    'SVG', 'CANVAS', 'VIDEO', 'AUDIO', 'IFRAME'
  ]);

  function shouldSkipElement(el) {
    if (!el || el.nodeType !== 1) return true;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.isContentEditable) return true;
    if (el.closest(
      'pre, code, textarea, input, [contenteditable="true"], .monaco-editor, .xterm, ' +
      '#ag-switcher-panel, #ag-switcher-trigger, [data-ag-no-i18n], .prose'
    )) {
      return true;
    }
    return false;
  }

  function translateString(str) {
    if (!str || dictMap.size === 0) return null;
    if (dictMap.has(str)) return dictMap.get(str);
    const trimmed = str.trim();
    if (!trimmed || trimmed.length > 260) return null;
    const hit = dictMap.get(trimmed);
    if (!hit) return null;
    const leading = str.slice(0, str.indexOf(trimmed));
    const trailing = str.slice(str.indexOf(trimmed) + trimmed.length);
    return leading + hit + trailing;
  }

  function translateTextNode(node) {
    const val = node.nodeValue;
    if (!val || !val.trim()) return;
    const parent = node.parentElement;
    if (!parent || shouldSkipElement(parent)) return;

    const mapped = translateString(val);
    if (mapped && mapped !== val) {
      if (!origTextMap.has(node)) {
        origTextMap.set(node, val);
        translatedTexts.add(node);
      }
      node.nodeValue = mapped;
    }
  }

  function translateElementAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.closest('#ag-switcher-panel, #ag-switcher-trigger, .monaco-editor, .xterm, [data-ag-no-i18n], .prose')) {
      return;
    }
    for (const attr of ATTRS) {
      const val = el.getAttribute(attr);
      if (!val || !val.trim()) continue;
      const mapped = translateString(val);
      if (mapped && mapped !== val) {
        let store = origAttrMap.get(el);
        if (!store) {
          store = {};
          origAttrMap.set(el, store);
          translatedAttrs.add(el);
        }
        if (!(attr in store)) store[attr] = val;
        el.setAttribute(attr, mapped);
      }
    }
  }

  function scanTree(root) {
    if (!root || dictMap.size === 0 || externalManaged || !enabled) return;
    applying = true;
    try {
      if (root.nodeType === 3) {
        translateTextNode(root);
        return;
      }
      if (root.nodeType !== 1) return;
      translateElementAttrs(root);

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      let cur = walker.currentNode;
      while (cur) {
        if (cur.nodeType === 1) {
          if (shouldSkipElement(cur)) {
            translateElementAttrs(cur);
          } else {
            translateElementAttrs(cur);
          }
        } else if (cur.nodeType === 3) {
          translateTextNode(cur);
        }
        cur = walker.nextNode();
      }
    } finally {
      applying = false;
    }
  }

  function restoreAll() {
    applying = true;
    try {
      for (const node of translatedTexts) {
        const orig = origTextMap.get(node);
        if (orig !== undefined && node.nodeValue !== orig) {
          node.nodeValue = orig;
        }
      }
      for (const el of translatedAttrs) {
        const store = origAttrMap.get(el);
        if (!store) continue;
        for (const [attr, orig] of Object.entries(store)) {
          if (el.getAttribute(attr) !== orig) {
            el.setAttribute(attr, orig);
          }
        }
      }
    } finally {
      applying = false;
    }
  }

  function stopObserver() {
    if (flushTimer) {
      clearTimeout(flushTimer);
      flushTimer = null;
    }
    if (observer) {
      try { observer.disconnect(); } catch (_) {}
      observer = null;
    }
  }

  function startObserver() {
    stopObserver();
    if (externalManaged || !enabled || dictMap.size === 0 || !document.body) return;

    const pendingRoots = new Set();
    observer = new MutationObserver((mutations) => {
      if (applying || externalManaged || !enabled) return;
      for (const m of mutations) {
        if (m.type === 'childList') {
          m.addedNodes.forEach(n => pendingRoots.add(n));
        } else if (m.type === 'characterData' && m.target) {
          pendingRoots.add(m.target);
        }
      }
      if (pendingRoots.size > 0 && !flushTimer) {
        flushTimer = setTimeout(() => {
          flushTimer = null;
          if (!enabled || externalManaged) {
            pendingRoots.clear();
            return;
          }
          const roots = Array.from(pendingRoots);
          pendingRoots.clear();
          for (const r of roots) {
            if (r.isConnected) scanTree(r);
          }
        }, 150);
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  function persistState(val) {
    try { localStorage.setItem('ag_i18n_enabled', val ? 'true' : 'false'); } catch (_) {}
    try {
      const origin = window.__AG_SKIN_ENGINE__?.getWeOrigin?.() || window.__AG_WE_ORIGIN__ || 'http://127.0.0.1:18731';
      fetch(origin + '/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ i18nEnabled: !!val })
      }).catch(() => {});
    } catch (_) {}
  }

  function setEnabled(val, options = {}) {
    externalManaged = detectExternal();
    if (externalManaged) {
      stopObserver();
      window.dispatchEvent(new CustomEvent('ag-i18n-changed'));
      return false;
    }
    enabled = !!val;
    if (options.persist !== false) persistState(enabled);
    if (enabled) {
      scanTree(document.body);
      startObserver();
    } else {
      stopObserver();
      restoreAll();
    }
    window.dispatchEvent(new CustomEvent('ag-i18n-changed'));
    return enabled;
  }

  function applyNow() {
    externalManaged = detectExternal();
    if (!externalManaged && enabled && document.body) {
      scanTree(document.body);
      if (!observer) startObserver();
    }
  }

  if (!externalManaged && enabled && document.body && dictMap.size > 0) {
    scanTree(document.body);
    startObserver();
  }

  window.__AG_I18N_CLEANUP__ = () => {
    stopObserver();
  };

  window.__AG_I18N__ = {
    isEnabled: () => enabled,
    isExternal: () => detectExternal(),
    setEnabled,
    applyNow,
    restoreAll,
    getStats: () => ({
      dictSize: dictMap.size,
      externalManaged: detectExternal(),
      enabled,
      translatedNodes: translatedTexts.size,
      translatedAttrs: translatedAttrs.size
    })
  };
})();
