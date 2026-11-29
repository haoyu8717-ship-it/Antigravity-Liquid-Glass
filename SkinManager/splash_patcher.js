/**
 * Antigravity Liquid Glass - Native Splash Screen Beautifier & Patcher
 * Version: 2.2.0
 *
 * Replaces the bare-bones native loading overlay with a modern, high-end
 * Liquid Glassmorphism startup experience.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const ASAR_PATH = path.join(
  process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'),
  'Programs',
  'antigravity',
  'resources',
  'app.asar'
);

const BACKUP_PATH = ASAR_PATH + '.original_backup';

function getSplashHtml(foregroundColor, backgroundColor) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    width: 100vw;
    height: 100vh;
    background: #090a0f;
    color: #ffffff;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, "PingFang SC", sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    -webkit-app-region: drag;
    -webkit-user-select: none;
    position: relative;
    opacity: 1;
    transition: opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  /* Ambient Liquid Aurora Glow Orbs */
  .aurora-container {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }
  .aurora-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(85px);
    opacity: 0.55;
    animation: orbFloat 10s infinite alternate ease-in-out;
  }
  .orb-1 {
    width: 380px;
    height: 380px;
    background: radial-gradient(circle, #2563eb 0%, rgba(37, 99, 235, 0) 70%);
    top: 10%;
    left: 15%;
    animation-duration: 9s;
  }
  .orb-2 {
    width: 420px;
    height: 420px;
    background: radial-gradient(circle, #7c3aed 0%, rgba(124, 58, 237, 0) 70%);
    bottom: 5%;
    right: 15%;
    animation-duration: 12s;
    animation-delay: -3s;
  }
  .orb-3 {
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, #db2777 0%, rgba(219, 39, 119, 0) 70%);
    top: 30%;
    right: 25%;
    animation-duration: 8s;
    animation-delay: -5s;
  }

  @keyframes orbFloat {
    0% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(35px, -35px) scale(1.12); }
    100% { transform: translate(-30px, 30px) scale(0.92); }
  }

  /* Glassmorphism Central Card */
  .glass-card {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 48px 58px;
    background: rgba(255, 255, 255, 0.04);
    backdrop-filter: blur(40px) saturate(190%);
    -webkit-backdrop-filter: blur(40px) saturate(190%);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 32px;
    box-shadow: 
      0 28px 70px rgba(0, 0, 0, 0.65),
      inset 0 1px 1px rgba(255, 255, 255, 0.28),
      inset 0 -1px 1px rgba(0, 0, 0, 0.4);
    animation: cardAppear 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @keyframes cardAppear {
    0% { opacity: 0; transform: scale(0.93) translateY(14px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }

  /* Floating Logo & Halo */
  .logo-wrapper {
    position: relative;
    width: 86px;
    height: 86px;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: logoFloat 3.8s ease-in-out infinite;
  }

  .logo-halo {
    position: absolute;
    inset: -12px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(96, 165, 250, 0.4) 0%, transparent 70%);
    filter: blur(16px);
    animation: haloPulse 2.8s ease-in-out infinite alternate;
  }

  .logo-svg {
    width: 78px;
    height: 78px;
    filter: drop-shadow(0 6px 18px rgba(59, 130, 246, 0.55));
  }

  @keyframes logoFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }

  @keyframes haloPulse {
    0% { opacity: 0.35; transform: scale(0.88); }
    100% { opacity: 0.85; transform: scale(1.2); }
  }

  /* Typography */
  .app-title {
    font-size: 22px;
    font-weight: 800;
    letter-spacing: 0.32em;
    margin-top: 24px;
    text-indent: 0.32em;
    background: linear-gradient(135deg, #ffffff 40%, #93c5fd 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-shadow: 0 2px 14px rgba(255, 255, 255, 0.15);
  }

  .edition-badge {
    margin-top: 10px;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 4px 15px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.16);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.9);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15);
  }

  .badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #38bdf8;
    box-shadow: 0 0 8px #38bdf8;
    animation: dotBlink 1.8s infinite;
  }

  @keyframes dotBlink {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.35; transform: scale(0.7); }
  }

  /* High-Tech Shimmer Progress Bar */
  .progress-track {
    margin-top: 28px;
    width: 220px;
    height: 4px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 999px;
    overflow: hidden;
    position: relative;
  }

  .progress-shimmer {
    position: absolute;
    height: 100%;
    width: 45%;
    border-radius: 999px;
    background: linear-gradient(90deg, transparent, #38bdf8, #818cf8, transparent);
    animation: shimmerMove 1.8s infinite cubic-bezier(0.4, 0, 0.2, 1);
  }

  @keyframes shimmerMove {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(250%); }
  }

  .status-text {
    margin-top: 14px;
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.45);
    letter-spacing: 0.1em;
    font-weight: 500;
    animation: textPulse 2.4s infinite ease-in-out;
  }

  @keyframes textPulse {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 0.95; }
  }
</style>
</head>
<body>
  <div class="aurora-container">
    <div class="aurora-orb orb-1"></div>
    <div class="aurora-orb orb-2"></div>
    <div class="aurora-orb orb-3"></div>
  </div>

  <div class="glass-card">
    <div class="logo-wrapper">
      <div class="logo-halo"></div>
      <svg class="logo-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="agLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#60a5fa" />
            <stop offset="50%" stop-color="#a78bfa" />
            <stop offset="100%" stop-color="#f472b6" />
          </linearGradient>
        </defs>
        <path
          d="M144.248 149.062C151.748 154.688 162.998 150.938 152.685 140.625C121.748 110.625 128.31 28.125 89.8727 28.125C51.4352 28.125 57.9977 110.625 27.0602 140.625C15.8102 151.875 27.9977 154.688 35.4977 149.062C64.5602 129.375 62.6852 94.6875 89.8727 94.6875C117.06 94.6875 115.185 129.375 144.248 149.062Z"
          fill="url(#agLogoGrad)"
        />
      </svg>
    </div>

    <div class="app-title">ANTIGRAVITY</div>

    <div class="edition-badge">
      <span class="badge-dot"></span>
      <span>LIQUID GLASS EDITION</span>
    </div>

    <div class="progress-track">
      <div class="progress-shimmer"></div>
    </div>

    <div class="status-text">Initializing Neural Workspace...</div>
  </div>
</body>
</html>`;
}

function getPatchedLoadingOverlayJs() {
  const htmlContent = getSplashHtml('#ffffff', '#090a0f');

  return `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attachLoadingOverlay = attachLoadingOverlay;
const electron_1 = require("electron");

/**
 * Antigravity Liquid Glass Edition - Modern Frosted Splash Screen
 * Automatically attached before main bundle loads with smooth transition.
 */
function getLoadingHtml(foregroundColor, backgroundColor) {
    return ${JSON.stringify(htmlContent)};
}

function attachLoadingOverlay(win, foregroundColor, backgroundColor) {
    const view = new electron_1.WebContentsView({
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
        },
    });
    const html = getLoadingHtml(foregroundColor, backgroundColor);
    void view.webContents.loadURL(\`data:text/html;charset=utf-8,\${encodeURIComponent(html)}\`);
    win.contentView.addChildView(view);

    const updateBounds = () => {
        try {
            const [width, height] = win.getContentSize();
            view.setBounds({ x: 0, y: 0, width, height });
        } catch (_) {}
    };
    updateBounds();
    win.on('resize', updateBounds);

    const startTime = Date.now();
    const minDisplayTime = 1200; // Guaranteed minimum display time for smooth visual experience

    win.webContents.once('did-finish-load', () => {
        const elapsed = Date.now() - startTime;
        const delay = Math.max(0, minDisplayTime - elapsed);

        setTimeout(() => {
            try {
                view.webContents.executeJavaScript(\`
                    document.body.style.opacity = '0';
                \`).catch(() => {});

                setTimeout(() => {
                    try {
                        win.contentView.removeChildView(view);
                    } catch (_) {}
                    try {
                        win.off('resize', updateBounds);
                    } catch (_) {}
                }, 350);
            } catch (_) {
                try { win.contentView.removeChildView(view); } catch (_) {}
            }
        }, delay);
    });
}
`;
}

/**
 * Checks whether app.asar currently has the Liquid Glass splash screen
 */
function isSplashPatched(asarPath = ASAR_PATH) {
  if (!fs.existsSync(asarPath)) return false;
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

    const node = header.files?.dist?.files?.['loadingOverlay.js'];
    if (!node) {
      fs.closeSync(fd);
      return false;
    }

    const testBuf = Buffer.alloc(Math.min(500, node.size));
    fs.readSync(fd, testBuf, 0, testBuf.length, baseOffset + parseInt(node.offset));
    fs.closeSync(fd);

    return testBuf.toString('utf8').includes('Antigravity Liquid Glass Edition');
  } catch (e) {
    return false;
  }
}

/**
 * Patches app.asar with the modern Liquid Glass splash screen
 */
function patchSplash(asarPath = ASAR_PATH) {
  if (!fs.existsSync(asarPath)) {
    throw new Error(`未找到 Antigravity app.asar: ${asarPath}`);
  }

  // 1. Ensure permanent backup of original app.asar
  if (!fs.existsSync(BACKUP_PATH)) {
    console.log('📦 创建原始 app.asar 备份:', BACKUP_PATH);
    fs.copyFileSync(asarPath, BACKUP_PATH);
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

  const targetPath = 'dist/loadingOverlay.js';
  const newContent = Buffer.from(getPatchedLoadingOverlayJs(), 'utf8');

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
    if (entry.relPath === targetPath) {
      dataBuf = newContent;
      const hash = crypto.createHash('sha256').update(dataBuf).digest('hex');
      entry.node.size = dataBuf.length;
      entry.node.offset = currentOffset.toString();
      entry.node.integrity = {
        algorithm: 'SHA256',
        hash: hash,
        blockSize: 4194304,
        blocks: [hash]
      };
    } else {
      const origSize = entry.node.size;
      const origOffset = parseInt(entry.node.offset);
      dataBuf = Buffer.alloc(origSize);
      fs.readSync(fd, dataBuf, 0, origSize, baseOffset + origOffset);
      entry.node.offset = currentOffset.toString();
    }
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

  // Write to temporary file first, then atomically replace
  const tempAsar = asarPath + '.temp_patch';
  const outFd = fs.openSync(tempAsar, 'w');
  fs.writeSync(outFd, newHeaderBuf);
  for (const b of newBuffers) {
    fs.writeSync(outFd, b);
  }
  fs.closeSync(outFd);

  // Atomically replace app.asar
  try {
    fs.copyFileSync(tempAsar, asarPath);
    fs.unlinkSync(tempAsar);
  } catch (e) {
    // If locked, write to another path or report
    if (fs.existsSync(tempAsar)) fs.unlinkSync(tempAsar);
    throw e;
  }

  return true;
}

/**
 * Restores the original app.asar from backup
 */
function restoreSplash(asarPath = ASAR_PATH) {
  if (!fs.existsSync(BACKUP_PATH)) {
    throw new Error('未找到原始备份 app.asar.original_backup');
  }
  fs.copyFileSync(BACKUP_PATH, asarPath);
  return true;
}

module.exports = {
  ASAR_PATH,
  BACKUP_PATH,
  isSplashPatched,
  patchSplash,
  restoreSplash,
  getSplashHtml,
  getPatchedLoadingOverlayJs
};
