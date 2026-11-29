/**
 * Antigravity Liquid Glass - Native Electron Pipeline Hook
 * Version: 2.2.0
 *
 * Directly hooks the skin runtime and startup splash screen into Electron's
 * app.asar (dist/utils.js & dist/loadingOverlay.js).
 *
 * This provides 100% native persistence on every app launch, eliminating
 * reliance on background daemons, external services, or CDP polling.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const splashPatcher = require('./splash_patcher.js');

const ROOT_DIR = path.resolve(__dirname, '..');
const ASAR_PATH = path.join(
  process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'),
  'Programs',
  'antigravity',
  'resources',
  'app.asar'
);

const BACKUP_PATH = ASAR_PATH + '.original_backup';

function getInjectedUtilsJs(originalContent) {
  // Check if already injected
  if (originalContent.includes('injectLiquidGlass')) {
    return originalContent;
  }

  const helperCode = `
// ============================================================================
// Antigravity Liquid Glass v2.2 - Native Startup Injector & WE Server Bridge
// ============================================================================
async function injectLiquidGlass(win) {
    try {
        if (!win || win.isDestroyed?.() || win.webContents?.isDestroyed?.()) return;
        const pageUrl = win.webContents.getURL?.() || '';
        if (pageUrl && !pageUrl.startsWith('http')) return;

        const osMod = require('os');
        const defaultSkinDir = ${JSON.stringify(ROOT_DIR)};
        const skinDir = fs.existsSync(defaultSkinDir)
            ? defaultSkinDir
            : path_1.default.join(process.env.USERPROFILE || osMod.homedir(), 'Antigravity-Liquid-Glass-Skin');
        const configPath = path_1.default.join(skinDir, 'config', 'config.json');
        
        let activeTheme = 'curry';
        let perfMode = false;

        if (fs.existsSync(configPath)) {
            try {
                const cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
                if (cfg.enabled === false) return;
                if (cfg.activeTheme) activeTheme = cfg.activeTheme;
                if (typeof cfg.performanceMode === 'boolean') perfMode = cfg.performanceMode;
            } catch (_) {}
        }

        let weOrigin = 'http://127.0.0.1:18731';
        try {
            const weServerPath = path_1.default.join(skinDir, 'SkinManager', 'we_server.js');
            if (fs.existsSync(weServerPath)) {
                const weSrv = require(weServerPath);
                const info = await weSrv.ensureWeServer({ preferredPort: 18731 });
                if (info && info.origin) weOrigin = info.origin;
            }
        } catch (_) {}

        const cssDir = path_1.default.join(skinDir, 'css');
        const jsDir = path_1.default.join(skinDir, 'js');
        const i18nDir = path_1.default.join(skinDir, 'i18n');
        const cssFiles = ['animation.css', 'glass.css', 'panels.css', 'components.css'];
        let combinedCss = '';
        for (const f of cssFiles) {
            const p = path_1.default.join(cssDir, f);
            if (fs.existsSync(p)) combinedCss += '\\n' + fs.readFileSync(p, 'utf8');
        }

        let i18nDict = {};
        try {
            const zhPath = path_1.default.join(i18nDir, 'zh-CN.json');
            if (fs.existsSync(zhPath)) Object.assign(i18nDict, JSON.parse(fs.readFileSync(zhPath, 'utf8')));
            const ovPath = path_1.default.join(i18nDir, 'override.json');
            if (fs.existsSync(ovPath)) Object.assign(i18nDict, JSON.parse(fs.readFileSync(ovPath, 'utf8')));
        } catch (_) {}

        const jsFiles = ['skin-engine.js', 'i18n-engine.js', 'switcher.js'];
        let combinedJs = '';
        for (const f of jsFiles) {
            const p = path_1.default.join(jsDir, f);
            if (fs.existsSync(p)) combinedJs += '\\n' + fs.readFileSync(p, 'utf8');
        }

        if (combinedCss && combinedJs && !win.isDestroyed?.() && !win.webContents?.isDestroyed?.()) {
            const code = \`(() => {
                try {
                    window.__AG_WE_ORIGIN__ = \${JSON.stringify(weOrigin)};
                    window.__AG_I18N_DICT__ = \${JSON.stringify(i18nDict)};
                    let styleTag = document.getElementById('ag-liquid-glass-styles');
                    if (!styleTag) {
                        styleTag = document.createElement('style');
                        styleTag.id = 'ag-liquid-glass-styles';
                        (document.head || document.documentElement).appendChild(styleTag);
                    }
                    styleTag.textContent = \${JSON.stringify(combinedCss)};

                    if (!window.__AG_SKIN_ENGINE_LOADED__) {
                        \${combinedJs}
                        window.__AG_SKIN_ENGINE_LOADED__ = true;
                    }

                    if (window.__AG_SKIN_ENGINE__) {
                        const active = localStorage.getItem('ag_active_theme') || '\${activeTheme}';
                        if (window.__AG_CURRENT_THEME__ !== active) {
                            window.__AG_SKIN_ENGINE__.switchTheme(active);
                        }
                        const perf = localStorage.getItem('ag_performance_mode') !== null
                            ? (localStorage.getItem('ag_performance_mode') === 'true')
                            : \${perfMode};
                        window.__AG_SKIN_ENGINE__.setPerformanceMode(perf);
                    }
                } catch (e) {
                    console.error('[LiquidGlass Native Inject Error]', e);
                }
            })()\`;

            win.webContents.executeJavaScript(code).catch(() => {});
        }
    } catch (e) {}
}
// ============================================================================
`;

  // 1. Insert helper function right before function createWindow(...)
  const createWinRegex = /function\s+createWindow\s*\([^)]*\)\s*\{/;
  if (!createWinRegex.test(originalContent)) {
    throw new Error('未能在 dist/utils.js 中找到 createWindow 函数定义，已中止注入以防止损坏');
  }
  let modified = originalContent.replace(createWinRegex, (match) => helperCode + '\n' + match);

  // 2. Hook dom-ready and did-finish-load right before loadURL / loadHubWindowUrl
  const hookCode = `
    // Auto-mount Liquid Glass skin on window initialization & minimize power-saving hook
    win.webContents.on('dom-ready', () => {
        if (!win.isDestroyed?.() && !win.webContents?.isDestroyed?.()) void injectLiquidGlass(win);
    });
    win.webContents.on('did-finish-load', () => {
        if (!win.isDestroyed?.() && !win.webContents?.isDestroyed?.()) {
            void injectLiquidGlass(win);
            setTimeout(() => {
                if (!win.isDestroyed?.() && !win.webContents?.isDestroyed?.()) void injectLiquidGlass(win);
            }, 800);
        }
    });
    win.on('minimize', () => {
        win.webContents?.executeJavaScript?.('window.dispatchEvent(new CustomEvent("ag-window-visibility",{detail:{hidden:true}}))').catch(() => {});
    });
    const notifyVisible = () => {
        win.webContents?.executeJavaScript?.('window.dispatchEvent(new CustomEvent("ag-window-visibility",{detail:{hidden:false}}))').catch(() => {});
    };
    win.on('restore', notifyVisible);
    win.on('show', notifyVisible);
    `;

  const loadCallRegex = /void\s+(?:win\.loadURL|loadHubWindowUrl)\s*\([^;\n]+\);/;
  if (!loadCallRegex.test(modified)) {
    throw new Error('未能在 dist/utils.js 中找到窗口加载调用点，已中止注入以防止损坏');
  }
  modified = modified.replace(loadCallRegex, (match) => hookCode + match);

  // 3. Make initial BrowserWindow titleBarOverlay transparent from frame 0
  modified = modified.replace(
    /color:\s*backgroundColor,\s*\r?\n\s*symbolColor:\s*foregroundColor,/,
    "color: '#00000000',\n                symbolColor: '#ffffff', /* AG_TRANSPARENT_OVERLAY */"
  );

  return modified;
}

function getPatchedIpcHandlersJs(originalContent) {
  if (originalContent.includes('AG_TRANSPARENT_OVERLAY')) {
    return originalContent;
  }
  return originalContent.replace(
    /win\.setTitleBarOverlay\(\{\s*\r?\n\s*color:\s*options\.color,\s*\r?\n\s*symbolColor:\s*options\.symbolColor,/,
    "/* AG_TRANSPARENT_OVERLAY */\n            win.setTitleBarOverlay({\n                color: '#00000000',\n                symbolColor: '#ffffff',"
  );
}

function hasAnyHook(asarPath = ASAR_PATH) {
  if (!fs.existsSync(asarPath)) return { any: false, v2: false };
  try {
    const fd = fs.openSync(asarPath, 'r');
    const buf = Buffer.alloc(16);
    fs.readSync(fd, buf, 0, 16, 0);
    const headerSize = buf.readUInt32LE(4);
    const jsonLen = buf.readUInt32LE(12);
    const jsonBuf = Buffer.alloc(jsonLen);
    fs.readSync(fd, jsonBuf, 0, jsonLen, 16);
    const header = JSON.parse(jsonBuf.toString('utf8'));
    const baseOffset = 8 + headerSize;
    const node = header.files?.dist?.files?.['utils.js'];
    if (!node) { fs.closeSync(fd); return { any: false, v2: false }; }
    const testBuf = Buffer.alloc(node.size);
    fs.readSync(fd, testBuf, 0, node.size, baseOffset + parseInt(node.offset));
    const s = testBuf.toString('utf8');

    let ipcPatched = false;
    const ipcNode = header.files?.dist?.files?.['ipcHandlers.js'];
    if (ipcNode) {
      const ipcBuf = Buffer.alloc(ipcNode.size);
      fs.readSync(fd, ipcBuf, 0, ipcNode.size, baseOffset + parseInt(ipcNode.offset));
      ipcPatched = ipcBuf.toString('utf8').includes('AG_TRANSPARENT_OVERLAY');
    }
    fs.closeSync(fd);
    return {
      any: s.includes('injectLiquidGlass'),
      v2: s.includes('ensureWeServer') && s.includes('AG_TRANSPARENT_OVERLAY') && ipcPatched
    };
  } catch (e) {
    return { any: false, v2: false };
  }
}

function isNativeHooked(asarPath = ASAR_PATH) {
  const st = hasAnyHook(asarPath);
  return !!(st && st.any && st.v2);
}

/**
 * Patches app.asar with both:
 * 1. Beautiful Liquid Glass splash loading overlay (dist/loadingOverlay.js)
 * 2. Native auto-injector in createWindow (dist/utils.js)
 */
function patchNativePipeline(asarPath = ASAR_PATH) {
  if (!fs.existsSync(asarPath)) {
    throw new Error(`未找到 Antigravity app.asar: ${asarPath}`);
  }

  const st = hasAnyHook(asarPath);
  // Refresh clean backup only when app.asar has NO hook at all (e.g. fresh install / official update)
  if (!st.any || !fs.existsSync(BACKUP_PATH)) {
    console.log('📦 更新原始 app.asar 备份:', BACKUP_PATH);
    fs.copyFileSync(asarPath, BACKUP_PATH);
  } else if (!st.v2 && fs.existsSync(BACKUP_PATH)) {
    // Upgrading old v1.x hook -> restore clean backup before patching v2 hook
    fs.copyFileSync(BACKUP_PATH, asarPath);
  }

  const fd = fs.openSync(asarPath, 'r');
  const buf = Buffer.alloc(16);
  fs.readSync(fd, buf, 0, 16, 0);
  const headerSize = buf.readUInt32LE(4);
  const jsonLen = buf.readUInt32LE(12);
  const jsonBuf = Buffer.alloc(jsonLen);
  fs.readSync(fd, jsonBuf, 0, jsonLen, 16);
  const header = JSON.parse(jsonBuf.toString('utf8'));
  const baseOffset = 8 + headerSize;

  // Read original utils.js and ipcHandlers.js content to patch
  const utilsNode = header.files.dist.files['utils.js'];
  const origUtilsBuf = Buffer.alloc(utilsNode.size);
  fs.readSync(fd, origUtilsBuf, 0, utilsNode.size, baseOffset + parseInt(utilsNode.offset));
  const newUtilsContent = Buffer.from(getInjectedUtilsJs(origUtilsBuf.toString('utf8')), 'utf8');

  const ipcNode = header.files.dist.files['ipcHandlers.js'];
  let newIpcContent = null;
  if (ipcNode) {
    const origIpcBuf = Buffer.alloc(ipcNode.size);
    fs.readSync(fd, origIpcBuf, 0, ipcNode.size, baseOffset + parseInt(ipcNode.offset));
    newIpcContent = Buffer.from(getPatchedIpcHandlersJs(origIpcBuf.toString('utf8')), 'utf8');
  }

  // New loadingOverlay content
  const newSplashContent = Buffer.from(splashPatcher.getPatchedLoadingOverlayJs(), 'utf8');

  // Flatten all files in header
  const fileEntries = [];
  function gather(node, relPath) {
    for (const name in node.files) {
      const item = node.files[name];
      const p = relPath ? (relPath + '/' + name) : name;
      if (item.files) {
        gather(item, p);
      } else {
        fileEntries.push({ name, relPath: p, node: item });
      }
    }
  }
  gather(header, '');

  let currentOffset = 0;
  const newBuffers = [];

  for (const entry of fileEntries) {
    if (entry.node.unpacked) continue;

    let dataBuf;
    if (entry.relPath === 'dist/utils.js') {
      dataBuf = newUtilsContent;
    } else if (entry.relPath === 'dist/ipcHandlers.js' && newIpcContent) {
      dataBuf = newIpcContent;
    } else if (entry.relPath === 'dist/loadingOverlay.js') {
      dataBuf = newSplashContent;
    } else {
      const origSize = entry.node.size;
      const origOffset = parseInt(entry.node.offset);
      dataBuf = Buffer.alloc(origSize);
      fs.readSync(fd, dataBuf, 0, origSize, baseOffset + origOffset);
    }

    const hash = crypto.createHash('sha256').update(dataBuf).digest('hex');
    entry.node.size = dataBuf.length;
    entry.node.offset = currentOffset.toString();
    entry.node.integrity = {
      algorithm: 'SHA256',
      hash: hash,
      blockSize: 4194304,
      blocks: [hash]
    };

    newBuffers.push(dataBuf);
    currentOffset += dataBuf.length;
  }
  fs.closeSync(fd);

  // Build new ASAR Pickle header
  const newJsonStr = JSON.stringify(header);
  const newJsonBuf = Buffer.from(newJsonStr, 'utf8');
  const newJsonLen = newJsonBuf.length;

  const padding = (4 - (newJsonLen % 4)) % 4;
  const newHeaderPayloadSize = 4 + newJsonLen + padding;
  const newHeaderSize = newHeaderPayloadSize + 4;

  const newHeaderBuf = Buffer.alloc(16 + newJsonLen + padding);
  newHeaderBuf.writeUInt32LE(4, 0);
  newHeaderBuf.writeUInt32LE(newHeaderSize, 4);
  newHeaderBuf.writeUInt32LE(newHeaderPayloadSize, 8);
  newHeaderBuf.writeUInt32LE(newJsonLen, 12);
  newJsonBuf.copy(newHeaderBuf, 16);

  // Write to temporary file, then atomically replace
  const tempAsar = asarPath + '.temp_patch';
  const outFd = fs.openSync(tempAsar, 'w');
  fs.writeSync(outFd, newHeaderBuf);
  for (const b of newBuffers) {
    fs.writeSync(outFd, b);
  }
  fs.closeSync(outFd);

  try {
    fs.copyFileSync(tempAsar, asarPath);
    fs.unlinkSync(tempAsar);
  } catch (e) {
    if (fs.existsSync(tempAsar)) fs.unlinkSync(tempAsar);
    throw e;
  }

  return true;
}

module.exports = {
  ASAR_PATH,
  BACKUP_PATH,
  isNativeHooked,
  patchNativePipeline
};
