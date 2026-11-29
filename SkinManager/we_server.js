/**
 * Antigravity Liquid Glass v2.0 - Local Wallpaper Engine Discovery & Media Server
 *
 * Zero-external-dependency (besides bundled `webwallgl` static serve) local loopback HTTP server:
 * - Auto-discovers Steam & Wallpaper Engine Workshop / Projects / Official Assets
 * - Serves video streams with HTTP 206 Range support
 * - Serves WebWallGL live renderer & scene.pkg / web entries
 * - Serves /api/local-assets matching WebWallGL protocol
 * - Manages custom uploaded images/videos & persisted config state
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT_DIR, 'config', 'config.json');
const CUSTOM_BG_DIR = path.join(ROOT_DIR, 'backgrounds', 'custom');
const WEBWALLGL_UI_DIR = path.join(__dirname, 'webwallgl');
const WEBWALLGL_PKG_DIR = path.join(ROOT_DIR, 'node_modules', 'webwallgl');

const DEFAULT_PORT = 18731;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.m4v': 'video/mp4',
  '.ogg': 'video/ogg',
  '.ogv': 'video/ogg',
  '.wasm': 'application/wasm',
  '.pkg': 'application/octet-stream',
  '.tex': 'application/octet-stream',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
  '.frag': 'text/plain; charset=utf-8',
  '.vert': 'text/plain; charset=utf-8',
  '.h': 'text/plain; charset=utf-8'
};

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp']);
const VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov', '.m4v', '.ogv']);

let cachedScan = null;
let cachedMaterialsIndex = null;
let singletonServerPromise = null;

function readConfig() {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    }
  } catch (_) {}
  return {
    activeTheme: 'curry',
    performanceMode: false,
    animationEnabled: true,
    enabled: true,
    i18nEnabled: true,
    version: '2.2.0',
    installedAntigravityVersion: '2.36.0',
    maxBackups: 2,
    activeWallpaper: null,
    weGlassPreset: 'crystal',
    weGlassSettings: {
      scrimOpacity: 0.22,
      wallpaperBlur: 0,
      glassBlur: 22,
      glassOpacity: 0.42,
      borderRadius: 18,
      accent: '#ffc72c',
      fpsCap: 30,
      pauseOnHidden: true,
      showOrbs: false,
      keepCurrySidebar: true
    },
    parallaxPreset: 'subtle',
    parallaxSettings: {
      enabled: true,
      bgDepth: 2.0,
      tiltAngle: 1.8,
      uiEnabled: true,
      sidebarDepth: 0.45,
      chatDepth: 0.35,
      composerDepth: 0.75,
      specularLight: true,
      ambientFloat: false,
      smoothness: 0.14
    }
  };
}

function writeConfig(patch) {
  const current = readConfig();
  const next = { ...current, ...patch };
  if (patch.weGlassSettings && typeof patch.weGlassSettings === 'object') {
    next.weGlassSettings = { ...(current.weGlassSettings || {}), ...patch.weGlassSettings };
  }
  if (patch.parallaxSettings && typeof patch.parallaxSettings === 'object') {
    next.parallaxSettings = { ...(current.parallaxSettings || {}), ...patch.parallaxSettings };
  }
  fs.mkdirSync(path.dirname(CONFIG_PATH), { recursive: true });
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(next, null, 2), 'utf8');
  return next;
}

function discoverSteamLibraries() {
  const candidates = new Set();

  // 1. Read Windows Registry HKCU\Software\Valve\Steam
  try {
    const out = execSync('reg query "HKCU\\Software\\Valve\\Steam" /v SteamPath', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    });
    const m = out.match(/SteamPath\s+REG_SZ\s+(.+)/i);
    if (m && m[1]) {
      candidates.add(path.normalize(m[1].trim()));
    }
  } catch (_) {}

  // 2. Fallback common paths
  for (const drive of ['C:', 'D:', 'E:', 'F:']) {
    candidates.add(path.join(drive + '\\', 'Steam'));
    candidates.add(path.join(drive + '\\', 'SteamLibrary'));
    candidates.add(path.join(drive + '\\', 'Program Files (x86)', 'Steam'));
    candidates.add(path.join(drive + '\\', 'Program Files', 'Steam'));
  }

  // 3. Parse libraryfolders.vdf from discovered Steam roots
  const libraries = new Set();
  for (const root of candidates) {
    if (!fs.existsSync(root)) continue;
    libraries.add(path.normalize(root));
    const vdfPath = path.join(root, 'steamapps', 'libraryfolders.vdf');
    if (fs.existsSync(vdfPath)) {
      try {
        const vdf = fs.readFileSync(vdfPath, 'utf8');
        const regex = /"path"\s+"([^"]+)"/gi;
        let match;
        while ((match = regex.exec(vdf)) !== null) {
          const libPath = path.normalize(match[1].replace(/\\\\/g, '\\'));
          if (fs.existsSync(libPath)) {
            libraries.add(libPath);
          }
        }
      } catch (_) {}
    }
  }

  return Array.from(libraries);
}

function discoverSources() {
  const libraries = discoverSteamLibraries();
  const sourceRoots = {
    workshop: [],
    myprojects: [],
    default: [],
    custom: [CUSTOM_BG_DIR]
  };
  let weAssetsDir = null;

  for (const lib of libraries) {
    const wsDir = path.join(lib, 'steamapps', 'workshop', 'content', '431960');
    if (fs.existsSync(wsDir)) sourceRoots.workshop.push(wsDir);

    const weAppDir = path.join(lib, 'steamapps', 'common', 'wallpaper_engine');
    if (fs.existsSync(weAppDir)) {
      const myDir = path.join(weAppDir, 'projects', 'myprojects');
      if (fs.existsSync(myDir)) sourceRoots.myprojects.push(myDir);

      const defDir = path.join(weAppDir, 'projects', 'defaultprojects');
      if (fs.existsSync(defDir)) sourceRoots.default.push(defDir);

      const assetsDir = path.join(weAppDir, 'assets');
      if (!weAssetsDir && fs.existsSync(path.join(assetsDir, 'materials'))) {
        weAssetsDir = assetsDir;
      }
    }
  }

  return { libraries, sourceRoots, weAssetsDir };
}

function normalizeWallpaperType(rawType, fileName, folderFiles) {
  const t = String(rawType || '').toLowerCase().trim();
  const f = String(fileName || '').toLowerCase();
  const ext = path.extname(f);

  if (t === 'video' || VIDEO_EXTS.has(ext)) return 'video';
  if (t === 'web' || ext === '.html' || ext === '.htm') return 'web';
  if (t === 'scene' || f === 'scene.json' || folderFiles.includes('scene.pkg') || folderFiles.includes('scene.json')) {
    return 'scene';
  }
  if (t === 'picture' || t === 'image' || t === 'preset' || IMAGE_EXTS.has(ext)) return 'image';
  return null;
}

function findFallbackPreview(folderPath, declaredPreview, files) {
  if (declaredPreview) {
    const p = path.join(folderPath, declaredPreview);
    if (fs.existsSync(p)) return declaredPreview.replace(/\\/g, '/');
  }
  for (const candidate of ['preview.jpg', 'preview.png', 'preview.gif', 'preview.webp']) {
    if (files.includes(candidate)) return candidate;
  }
  const anyImg = files.find(f => IMAGE_EXTS.has(path.extname(f).toLowerCase()));
  return anyImg || null;
}

function scanWallpaperLibrary(force = false) {
  if (cachedScan && !force) return cachedScan;

  fs.mkdirSync(CUSTOM_BG_DIR, { recursive: true });
  const { libraries, sourceRoots, weAssetsDir } = discoverSources();
  const items = [];
  const dirMap = new Map(); // key -> absolute folder path

  for (const sourceName of ['workshop', 'myprojects', 'default']) {
    for (const rootDir of sourceRoots[sourceName]) {
      let entries = [];
      try {
        entries = fs.readdirSync(rootDir, { withFileTypes: true });
      } catch (_) {
        continue;
      }

      for (const ent of entries) {
        if (!ent.isDirectory()) continue;
        const id = ent.name;
        const folderPath = path.join(rootDir, id);
        const key = `${sourceName}/${id}`;
        if (dirMap.has(key)) continue;

        let files = [];
        try {
          files = fs.readdirSync(folderPath);
        } catch (_) {
          continue;
        }

        let pj = {};
        const pjPath = path.join(folderPath, 'project.json');
        if (fs.existsSync(pjPath)) {
          try {
            pj = JSON.parse(fs.readFileSync(pjPath, 'utf8'));
          } catch (_) {}
        }

        const type = normalizeWallpaperType(pj.type, pj.file, files);
        if (!type) continue;

        const fileRel = pj.file ? String(pj.file).replace(/\\/g, '/') : (type === 'scene' ? 'scene.json' : '');
        const previewRel = findFallbackPreview(folderPath, pj.preview, files);
        const videoFallbackFile = files.find(f => VIDEO_EXTS.has(path.extname(f).toLowerCase()));

        dirMap.set(key, folderPath);
        items.push({
          id,
          source: sourceName,
          key,
          title: (pj.title && String(pj.title).trim()) || id,
          type,
          file: fileRel,
          tags: Array.isArray(pj.tags) ? pj.tags : [],
          previewUrl: previewRel ? `/media/${sourceName}/${encodeURIComponent(id)}/${previewRel.split('/').map(encodeURIComponent).join('/')}` : null,
          mediaUrl: fileRel ? `/media/${sourceName}/${encodeURIComponent(id)}/${fileRel.split('/').map(encodeURIComponent).join('/')}` : null,
          sceneDirUrl: `/media/${sourceName}/${encodeURIComponent(id)}`,
          videoFallbackUrl: videoFallbackFile ? `/media/${sourceName}/${encodeURIComponent(id)}/${encodeURIComponent(videoFallbackFile)}` : null
        });
      }
    }
  }

  // Scan user-uploaded custom wallpapers in backgrounds/custom/
  try {
    const customFiles = fs.readdirSync(CUSTOM_BG_DIR, { withFileTypes: true });
    for (const ent of customFiles) {
      if (!ent.isFile()) continue;
      const ext = path.extname(ent.name).toLowerCase();
      let type = null;
      if (VIDEO_EXTS.has(ext)) type = 'video';
      else if (IMAGE_EXTS.has(ext)) type = 'image';
      if (!type) continue;

      const enc = encodeURIComponent(ent.name);
      items.push({
        id: ent.name,
        source: 'custom',
        key: `custom/${ent.name}`,
        title: ent.name.replace(/^\d+_/, '').replace(/\.[^.]+$/, ''),
        type,
        file: ent.name,
        tags: ['Custom'],
        previewUrl: type === 'image' ? `/media/custom/${enc}` : null,
        mediaUrl: `/media/custom/${enc}`,
        sceneDirUrl: null,
        videoFallbackUrl: type === 'video' ? `/media/custom/${enc}` : null
      });
    }
  } catch (_) {}

  // Sort custom first, then video/scene alphabetically by title
  items.sort((a, b) => {
    if (a.source === 'custom' && b.source !== 'custom') return -1;
    if (a.source !== 'custom' && b.source === 'custom') return 1;
    return String(a.title).localeCompare(String(b.title), 'zh-CN');
  });

  cachedScan = {
    libraries,
    weAssetsDir,
    dirMap,
    items,
    scannedAt: Date.now()
  };
  return cachedScan;
}

function getMaterialsIndex(weAssetsDir) {
  if (!weAssetsDir) return [];
  if (cachedMaterialsIndex && cachedMaterialsIndex.dir === weAssetsDir) {
    return cachedMaterialsIndex.names;
  }
  const matRoot = path.join(weAssetsDir, 'materials');
  const names = [];
  function walk(dir, prefix) {
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (_) {
      return;
    }
    for (const ent of entries) {
      const full = path.join(dir, ent.name);
      const rel = prefix ? `${prefix}/${ent.name}` : ent.name;
      if (ent.isDirectory()) {
        walk(full, rel);
      } else if (ent.isFile() && ent.name.toLowerCase().endsWith('.tex')) {
        names.push(rel.slice(0, -4));
      }
    }
  }
  walk(matRoot, '');
  cachedMaterialsIndex = { dir: weAssetsDir, names };
  return names;
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function serveFileSafe(req, res, rootDir, relPath, options = {}) {
  const cleanRel = decodeURIComponent(relPath).replace(/^\/+/, '');
  const resolvedRoot = path.resolve(rootDir);
  const resolvedTarget = path.resolve(resolvedRoot, cleanRel);

  // Strict directory traversal protection
  if (resolvedTarget !== resolvedRoot && !resolvedTarget.startsWith(resolvedRoot + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  let stat;
  try {
    stat = fs.statSync(resolvedTarget);
  } catch (_) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
    return;
  }

  if (!stat.isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(resolvedTarget).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  const total = stat.size;
  const cacheHeader = options.noCache ? 'no-store' : 'public, max-age=3600';

  const rangeHeader = req.headers.range;
  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (!match) {
      res.writeHead(416, { 'Content-Range': `bytes */${total}` });
      res.end();
      return;
    }
    let start = match[1] ? parseInt(match[1], 10) : 0;
    let end = match[2] ? parseInt(match[2], 10) : total - 1;
    if (match[1] === '' && match[2]) {
      start = Math.max(0, total - parseInt(match[2], 10));
      end = total - 1;
    }
    if (isNaN(start) || isNaN(end) || start > end || start >= total) {
      res.writeHead(416, { 'Content-Range': `bytes */${total}` });
      res.end();
      return;
    }
    end = Math.min(end, total - 1);
    const chunkSize = end - start + 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': mime,
      'Cache-Control': cacheHeader
    });
    fs.createReadStream(resolvedTarget, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    'Accept-Ranges': 'bytes',
    'Content-Length': total,
    'Content-Type': mime,
    'Cache-Control': cacheHeader
  });
  fs.createReadStream(resolvedTarget).pipe(res);
}

function readRequestBody(req, maxBytes = 250 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function handleRequest(req, res) {
  // CORS headers for https://127.0.0.1 renderer & sandboxed iframes
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Range, X-Filename');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, 'http://127.0.0.1');
  const pathname = parsedUrl.pathname;

  // 1. Health check
  if (req.method === 'GET' && pathname === '/api/health') {
    const scan = scanWallpaperLibrary(false);
    sendJson(res, 200, {
      ok: true,
      port: req.socket.localPort || DEFAULT_PORT,
      steamFound: scan.libraries.length > 0,
      weAssets: !!scan.weAssetsDir,
      count: scan.items.length
    });
    return;
  }

  // 2. Wallpaper catalog
  if (req.method === 'GET' && pathname === '/api/wallpapers') {
    const force = parsedUrl.searchParams.get('refresh') === '1';
    const scan = scanWallpaperLibrary(force);
    sendJson(res, 200, {
      ok: true,
      weAssets: !!scan.weAssetsDir,
      count: scan.items.length,
      items: scan.items
    });
    return;
  }

  // 3. State persistence
  if (pathname === '/api/state') {
    if (req.method === 'GET') {
      sendJson(res, 200, { ok: true, state: readConfig() });
      return;
    }
    if (req.method === 'POST') {
      readRequestBody(req, 5 * 1024 * 1024)
        .then((buf) => {
          const patch = JSON.parse(buf.toString('utf8') || '{}');
          const next = writeConfig(patch);
          sendJson(res, 200, { ok: true, state: next });
        })
        .catch((err) => sendJson(res, 400, { ok: false, error: err.message }));
      return;
    }
  }

  // 4. Custom upload (binary with X-Filename OR JSON { filename, dataBase64 })
  if (req.method === 'POST' && pathname === '/api/upload') {
    readRequestBody(req, 250 * 1024 * 1024)
      .then((buf) => {
        fs.mkdirSync(CUSTOM_BG_DIR, { recursive: true });
        let rawName = req.headers['x-filename'] ? decodeURIComponent(String(req.headers['x-filename'])) : '';
        let fileBuf = buf;

        if (!rawName && String(req.headers['content-type'] || '').includes('application/json')) {
          const payload = JSON.parse(buf.toString('utf8'));
          rawName = String(payload.filename || 'wallpaper.png');
          const b64 = String(payload.dataBase64 || '').replace(/^data:[^;]+;base64,/, '');
          fileBuf = Buffer.from(b64, 'base64');
        }

        const safeName = path.basename(rawName || 'wallpaper.bin').replace(/[^\w.\-\u4e00-\u9fa5]/g, '_');
        const ext = path.extname(safeName).toLowerCase();
        if (!IMAGE_EXTS.has(ext) && !VIDEO_EXTS.has(ext)) {
          sendJson(res, 400, { ok: false, error: `不支持的文件格式: ${ext}` });
          return;
        }

        const storedName = `${Date.now()}_${safeName}`;
        fs.writeFileSync(path.join(CUSTOM_BG_DIR, storedName), fileBuf);
        const scan = scanWallpaperLibrary(true);
        const item = scan.items.find(i => i.source === 'custom' && i.id === storedName);
        sendJson(res, 200, { ok: true, item });
      })
      .catch((err) => sendJson(res, 400, { ok: false, error: err.message }));
    return;
  }

  // 5. Delete custom upload
  if (req.method === 'DELETE' && pathname.startsWith('/api/custom/')) {
    const fileName = decodeURIComponent(pathname.slice('/api/custom/'.length));
    const resolvedTarget = path.resolve(CUSTOM_BG_DIR, fileName);
    if (!resolvedTarget.startsWith(path.resolve(CUSTOM_BG_DIR) + path.sep)) {
      sendJson(res, 403, { ok: false, error: 'Forbidden' });
      return;
    }
    if (fs.existsSync(resolvedTarget)) {
      fs.unlinkSync(resolvedTarget);
      scanWallpaperLibrary(true);
    }
    sendJson(res, 200, { ok: true });
    return;
  }

  // 6. WebWallGL official local-assets protocol
  if (req.method === 'GET' && pathname === '/api/local-assets') {
    const scan = scanWallpaperLibrary(false);
    if (!scan.weAssetsDir) {
      sendJson(res, 200, { ok: false, roots: [] });
      return;
    }
    sendJson(res, 200, { ok: true, roots: [{ id: 'local' }] });
    return;
  }

  if (req.method === 'GET' && pathname === '/api/local-assets/local/materials/index.json') {
    const scan = scanWallpaperLibrary(false);
    if (!scan.weAssetsDir) {
      sendJson(res, 404, { names: [] });
      return;
    }
    const names = getMaterialsIndex(scan.weAssetsDir);
    sendJson(res, 200, { names });
    return;
  }

  if (req.method === 'GET' && pathname.startsWith('/api/local-assets/local/')) {
    const scan = scanWallpaperLibrary(false);
    if (!scan.weAssetsDir) {
      res.writeHead(404);
      res.end('Assets unavailable');
      return;
    }
    const rel = pathname.slice('/api/local-assets/local/'.length);
    serveFileSafe(req, res, scan.weAssetsDir, rel);
    return;
  }

  // 7. WebWallGL Live Renderer & Engine static bundle
  if (req.method === 'GET' && pathname === '/scene-live/index.html') {
    serveFileSafe(req, res, WEBWALLGL_UI_DIR, 'index.html', { noCache: true });
    return;
  }
  if (req.method === 'GET' && pathname === '/scene-live/renderer.js') {
    serveFileSafe(req, res, WEBWALLGL_UI_DIR, 'renderer.js', { noCache: true });
    return;
  }
  if (req.method === 'GET' && pathname.startsWith('/scene-live/engine/')) {
    const rel = pathname.slice('/scene-live/engine/'.length);
    serveFileSafe(req, res, WEBWALLGL_PKG_DIR, rel);
    return;
  }

  // 8. Custom media files
  if (req.method === 'GET' && pathname.startsWith('/media/custom/')) {
    const rel = pathname.slice('/media/custom/'.length);
    serveFileSafe(req, res, CUSTOM_BG_DIR, rel);
    return;
  }

  // 9. Wallpaper Engine media & scene folders: /media/<source>/<id>/<relPath...>
  if (req.method === 'GET' && pathname.startsWith('/media/')) {
    const rest = pathname.slice('/media/'.length);
    const parts = rest.split('/');
    if (parts.length >= 3) {
      const sourceName = decodeURIComponent(parts[0]);
      const id = decodeURIComponent(parts[1]);
      const rel = parts.slice(2).join('/');
      const scan = scanWallpaperLibrary(false);
      const folderPath = scan.dirMap.get(`${sourceName}/${id}`);
      if (folderPath) {
        serveFileSafe(req, res, folderPath, rel);
        return;
      }
    }
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
}

async function checkExistingServer(port) {
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/health`, {
      signal: AbortSignal.timeout(800)
    });
    if (!res.ok) return false;
    const data = await res.json();
    return data && data.ok === true;
  } catch (_) {
    return false;
  }
}

async function ensureWeServer({ preferredPort = DEFAULT_PORT } = {}) {
  if (singletonServerPromise) {
    return singletonServerPromise;
  }

  singletonServerPromise = (async () => {
    if (await checkExistingServer(preferredPort)) {
      return {
        port: preferredPort,
        origin: `http://127.0.0.1:${preferredPort}`,
        reused: true,
        server: null,
        close: async () => {}
      };
    }

    const startOn = (port) => new Promise((resolve, reject) => {
      const server = http.createServer(handleRequest);
      server.on('error', reject);
      server.listen(port, '127.0.0.1', () => {
        const addr = server.address();
        const actualPort = typeof addr === 'object' && addr ? addr.port : port;
        resolve({
          port: actualPort,
          origin: `http://127.0.0.1:${actualPort}`,
          reused: false,
          server,
          close: () => new Promise((r) => server.close(() => r()))
        });
      });
    });

    try {
      return await startOn(preferredPort);
    } catch (err) {
      if (err && err.code === 'EADDRINUSE') {
        if (await checkExistingServer(preferredPort)) {
          return {
            port: preferredPort,
            origin: `http://127.0.0.1:${preferredPort}`,
            reused: true,
            server: null,
            close: async () => {}
          };
        }
        return await startOn(0);
      }
      singletonServerPromise = null;
      throw err;
    }
  })();

  return singletonServerPromise;
}

if (require.main === module) {
  ensureWeServer().then((info) => {
    const scan = scanWallpaperLibrary(false);
    console.log(`🎬 [WE Media Server] 已启动: ${info.origin} (复用=${info.reused})`);
    console.log(`📦 已扫描壁纸: ${scan.items.length} 个 | WE 官方素材库: ${scan.weAssetsDir || '未检测到'}`);
  }).catch((err) => {
    console.error('❌ [WE Media Server] 启动失败:', err);
    process.exit(1);
  });
}

module.exports = {
  DEFAULT_PORT,
  CUSTOM_BG_DIR,
  ensureWeServer,
  scanWallpaperLibrary,
  readConfig,
  writeConfig
};
