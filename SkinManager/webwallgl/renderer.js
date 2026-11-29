/**
 * Antigravity Liquid Glass v2.0 - WebWallGL Live Scene & Web Adapter
 */
if (!globalThis.WebWallGL) {
  window.parent.postMessage({ type: 'ag-we-error', message: 'WebWallGL engine missing' }, '*');
  throw new Error('WebWallGL engine not loaded');
}

const { createScene, httpSource } = globalThis.WebWallGL;
const params = new URLSearchParams(location.search);
const wpType = (params.get('type') || 'scene').toLowerCase();
const wpSrc = params.get('src') || '';
const wpKey = params.get('key') || '';
const wpFps = Math.max(10, Math.min(60, Number(params.get('fps')) || 30));
const useLocalAssets = params.get('localAssets') === '1' ? 'lazy' : 'off';

const host = document.getElementById('wp');
let readySent = false;
let watchdogTimer = null;

function notifyParent(type, extra = {}) {
  try {
    window.parent.postMessage({ type, key: wpKey, ...extra }, '*');
  } catch (_) {}
}

function webSource(entryUrl) {
  const dir = entryUrl.replace(/[?#].*$/, '').replace(/\/[^/]*$/, '');
  let projectPromise = null;
  return {
    key: dir,
    project() {
      projectPromise ??= fetch(`${dir}/project.json`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
        .then((p) => ({ ...(p && typeof p === 'object' ? p : {}), type: 'web' }));
      return projectPromise;
    },
    async webEntry() {
      return { url: entryUrl };
    },
    scenePkg() {
      return Promise.reject(new Error('No scene.pkg for web wallpaper'));
    }
  };
}

function resolveSource() {
  if (!wpSrc) return null;
  if (wpType === 'web') return webSource(wpSrc);
  return httpSource(wpSrc.replace(/\/+$/, ''));
}

const inst = createScene(host, {
  fit: 'cover',
  fps: wpFps,
  volume: 0, // Always muted per user preference
  localAssets: useLocalAssets,
  onDiagnostic: (msg, lvl) => {
    if (lvl === 'error') {
      console.warn('[WebWallGL]', msg);
    }
  }
});

inst.on('error', (err) => {
  if (watchdogTimer) {
    clearTimeout(watchdogTimer);
    watchdogTimer = null;
  }
  notifyParent('ag-we-error', { message: String(err?.message || err || 'Render error') });
});

function markReady() {
  if (readySent) return;
  readySent = true;
  if (watchdogTimer) {
    clearTimeout(watchdogTimer);
    watchdogTimer = null;
  }
  inst.setVolume(0);
  notifyParent('ag-we-ready');
}

const source = resolveSource();
if (!source) {
  notifyParent('ag-we-error', { message: 'Missing wallpaper source URL' });
} else {
  watchdogTimer = setTimeout(() => {
    watchdogTimer = null;
    if (!readySent) {
      notifyParent('ag-we-error', { message: 'Scene load timeout (25s)' });
    }
  }, 25000);

  // Watch for WebGL canvas or web iframe mount
  const mo = new MutationObserver(() => {
    const iframe = host.querySelector('iframe');
    if (iframe && wpType === 'web') {
      iframe.addEventListener('load', () => markReady(), { once: true });
    }
  });
  mo.observe(host, { childList: true, subtree: true });

  inst
    .load(source)
    .then(() => {
      inst.setVolume(0);
      requestAnimationFrame(() => markReady());
    })
    .catch((err) => {
      if (watchdogTimer) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
      }
      notifyParent('ag-we-error', { message: String(err?.message || err || 'Load failed') });
    });
}

window.addEventListener('message', (event) => {
  const msg = event.data;
  if (!msg || typeof msg !== 'object') return;
  try {
    switch (msg.cmd) {
      case 'pause':
        inst.pause();
        break;
      case 'resume':
        inst.resume();
        break;
      case 'setFps':
        inst.setFps(Math.max(10, Math.min(60, Number(msg.fps) || 30)));
        break;
      case 'pointer':
        inst.pushPointer(msg.u, msg.v, msg.buttons || 0, msg.mods || 0);
        break;
      case 'pointerLeave':
        inst.pointerLeave();
        break;
    }
  } catch (_) {}
});

window.addEventListener('pagehide', () => {
  if (watchdogTimer) clearTimeout(watchdogTimer);
  try {
    inst.destroy();
  } catch (_) {}
});
