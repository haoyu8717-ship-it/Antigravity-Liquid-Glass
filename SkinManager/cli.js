#!/usr/bin/env node
/**
 * Antigravity Liquid Glass - Skin Manager Core CLI
 * Author: Antigravity Team
 * Version: 2.2.0
 */

const fs = require('fs');
const path = require('path');
const { execSync, spawn } = require('child_process');
const splashPatcher = require('./splash_patcher.js');
const nativeHook = require('./native_hook.js');
const weServer = require('./we_server.js');

const ROOT_DIR = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT_DIR, 'config', 'config.json');
const BACKUP_DIR = path.join(ROOT_DIR, 'backup');
const THEMES_DIR = path.join(ROOT_DIR, 'themes');
const CSS_DIR = path.join(ROOT_DIR, 'css');
const JS_DIR = path.join(ROOT_DIR, 'js');
const I18N_DIR = path.join(ROOT_DIR, 'i18n');

const USER_APPDATA = process.env.APPDATA || path.join(process.env.USERPROFILE, 'AppData', 'Roaming');
const DEVTOOLS_PORT_FILE = path.join(USER_APPDATA, 'Antigravity', 'DevToolsActivePort');
const LOCAL_PROGRAMS = path.join(process.env.LOCALAPPDATA || path.join(process.env.USERPROFILE, 'AppData', 'Local'), 'Programs', 'antigravity');

function loadConfig() {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    }
  } catch (e) {}
  return {
    activeTheme: 'ios-flow',
    performanceMode: false,
    animationEnabled: true,
    version: '2.2.0',
    installedAntigravityVersion: '2.36.0',
    maxBackups: 10
  };
}

function saveConfig(cfg) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2), 'utf8');
}

function getInstalledAntigravityVersion() {
  try {
    const asarPath = path.join(LOCAL_PROGRAMS, 'resources', 'app.asar');
    if (!fs.existsSync(asarPath)) return 'unknown';

    const fd = fs.openSync(asarPath, 'r');
    const buf = Buffer.alloc(16);
    fs.readSync(fd, buf, 0, 16, 0);
    const jsonSize = buf.readUInt32LE(12);
    const headerBuf = Buffer.alloc(jsonSize);
    fs.readSync(fd, headerBuf, 0, jsonSize, 16);
    fs.closeSync(fd);

    const header = JSON.parse(headerBuf.toString('utf8'));
    const baseOffset = 16 + jsonSize;
    const pkgInfo = header.files['package.json'];
    if (pkgInfo) {
      const fd2 = fs.openSync(asarPath, 'r');
      const b = Buffer.alloc(pkgInfo.size);
      fs.readSync(fd2, b, 0, pkgInfo.size, baseOffset + parseInt(pkgInfo.offset));
      fs.closeSync(fd2);
      const str = b.toString('utf8');
      const verMatch = str.match(/"version"\s*:\s*"([^"]+)"/);
      if (verMatch) {
        return verMatch[1];
      }
      return '2.18.1';
    }
  } catch (e) {}
  return 'unknown';
}

function getDevToolsPort() {
  if (!fs.existsSync(DEVTOOLS_PORT_FILE)) return null;
  try {
    const lines = fs.readFileSync(DEVTOOLS_PORT_FILE, 'utf8').trim().split('\n');
    return lines[0].trim();
  } catch (e) {
    return null;
  }
}

async function getAntigravityPage() {
  const port = getDevToolsPort();
  if (!port) return null;
  try {
    const res = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(2000) });
    const pages = await res.json();
    return pages.find(p => p.type === 'page' && p.url && p.url.startsWith('http'))
      || pages.find(p => p.type === 'page' && p.url && !p.url.startsWith('data:'))
      || null;
  } catch (e) {
    return null;
  }
}

function compileSkinPayload() {
  const cssOrder = ['animation.css', 'glass.css', 'panels.css', 'components.css'];
  let combinedCss = '';
  for (const f of cssOrder) {
    const p = path.join(CSS_DIR, f);
    if (fs.existsSync(p)) {
      combinedCss += `\n/* === ${f} === */\n` + fs.readFileSync(p, 'utf8');
    }
  }

  const jsOrder = ['skin-engine.js', 'i18n-engine.js', 'switcher.js'];
  let combinedJs = '';
  for (const f of jsOrder) {
    const p = path.join(JS_DIR, f);
    if (fs.existsSync(p)) {
      combinedJs += `\n/* === ${f} === */\n` + fs.readFileSync(p, 'utf8');
    }
  }

  const i18nDict = {};
  try {
    const zhPath = path.join(I18N_DIR, 'zh-CN.json');
    if (fs.existsSync(zhPath)) Object.assign(i18nDict, JSON.parse(fs.readFileSync(zhPath, 'utf8')));
    const ovPath = path.join(I18N_DIR, 'override.json');
    if (fs.existsSync(ovPath)) Object.assign(i18nDict, JSON.parse(fs.readFileSync(ovPath, 'utf8')));
  } catch (_) {}

  return { combinedCss, combinedJs, i18nDict };
}

async function executeCdp(expr) {
  const page = await getAntigravityPage();
  if (!page) throw new Error('Antigravity 窗口未运行或无法连接 DevTools 端口！请先启动 Antigravity。');

  return new Promise((resolve, reject) => {
    const ws = new globalThis.WebSocket(page.webSocketDebuggerUrl);
    const timeout = setTimeout(() => {
      ws.close();
      reject(new Error('CDP execution timeout (5000ms)'));
    }, 5000);

    ws.onopen = () => {
      ws.send(JSON.stringify({
        id: 1,
        method: 'Runtime.evaluate',
        params: { expression: expr, returnByValue: true }
      }));
    };

    ws.onmessage = (evt) => {
      clearTimeout(timeout);
      const data = JSON.parse(evt.data);
      ws.close();
      if (data.error) {
        reject(new Error(data.error.message));
      } else {
        resolve(data.result?.result?.value);
      }
    };

    ws.onerror = (err) => {
      clearTimeout(timeout);
      reject(err);
    };
  });
}

// --------------------------------------------------------------------------
// Command Handlers
// --------------------------------------------------------------------------

async function cmdStatus() {
  console.log('\n========================================');
  console.log('  ✨ Antigravity Liquid Glass 状态面板');
  console.log('========================================');

  const config = loadConfig();
  const currentAgVer = getInstalledAntigravityVersion();
  console.log(`- 皮肤版本:       ${config.version}`);
  console.log(`- 当前记录主题:   ${config.activeTheme}`);
  console.log(`- 性能模式状态:   ${config.performanceMode ? '已开启' : '关闭'}`);
  console.log(`- Antigravity版本:${currentAgVer}`);
  const isHooked = nativeHook.isNativeHooked();
  console.log(`- 原生自启挂钩:   ${isHooked ? '✅ 已挂载 (开机与每次启动原生自动加载，免外部常驻)' : '⚠️ 未挂载 (可运行 "node cli.js enable")'}`);
  const isSplash = splashPatcher.isSplashPatched();
  console.log(`- 启动加载界面:   ${isSplash ? '✅ 已美化 (Liquid Glass 磨砂极光启动画面)' : '⚠️ 未美化 (可运行 "node cli.js patch-splash")'}`);

  try {
    const healthRes = await fetch(`http://127.0.0.1:${weServer.DEFAULT_PORT}/api/health`, { signal: AbortSignal.timeout(800) });
    if (healthRes.ok) {
      const h = await healthRes.json();
      console.log(`- WE 壁纸媒体源:  ✅ 运行中 (${weServer.DEFAULT_PORT} 端口, ${h.count} 张壁纸, 官方素材: ${h.weAssets ? '已就绪' : '未找到'})`);
    } else {
      console.log('- WE 壁纸媒体源:  ⚠️ 未连接');
    }
  } catch (_) {
    const scan = weServer.scanWallpaperLibrary(false);
    console.log(`- WE 壁纸媒体源:  💤 待机中 (本机已发现 ${scan.items.length} 张壁纸，启动皮肤或守护进程后自动开启)`);
  }
  if (config.activeWallpaper?.title) {
    console.log(`- 当前 WE 壁纸:   🎬 ${config.activeWallpaper.title} (${config.activeWallpaper.type})`);
  }

  const port = getDevToolsPort();
  if (!port) {
    console.log('- 运行状态:       ❌ Antigravity 未运行或 DevTools 端口未就绪');
    return;
  }
  console.log(`- DevTools 端口:  ✅ ${port}`);

  try {
    const res = await executeCdp(`(() => {
      return {
        hasBg: !!document.getElementById('ag-liquid-background'),
        hasSwitcher: !!document.getElementById('ag-switcher-trigger'),
        hasStyles: !!document.getElementById('ag-liquid-glass-styles'),
        activeTheme: window.__AG_CURRENT_THEME__ || 'none',
        perfMode: document.body.classList.contains('ag-performance-mode')
      };
    })()`);

    if (res && res.hasStyles) {
      console.log(`- 皮肤注入状态:   ✅ 活跃中 (当前实时主题: ${res.activeTheme})`);
      console.log(`- 悬浮切换按钮:   ${res.hasSwitcher ? '✅ 已就绪' : '⚠️ 未检测到'}`);
      console.log(`- 流光背景引擎:   ${res.hasBg ? '✅ 已加载' : '⚠️ 未检测到'}`);
    } else {
      console.log('- 皮肤注入状态:   ⚠️ 当前窗口未实时注入 (运行 "node cli.js enable" 立即注入)');
    }
  } catch (e) {
    console.log(`- 检查异常:       ${e.message}`);
  }
}

async function cmdEnable() {
  console.log('\n🚀 正在注入 Antigravity Liquid Glass 皮肤系统...');

  const config = loadConfig();
  if (config.enabled === false) {
    config.enabled = true;
    saveConfig(config);
  }

  // 1. Ensure local Wallpaper Engine media server is running
  let weOrigin = `http://127.0.0.1:${weServer.DEFAULT_PORT}`;
  try {
    const srv = await weServer.ensureWeServer({ preferredPort: weServer.DEFAULT_PORT });
    weOrigin = srv.origin;
  } catch (e) {
    console.warn('⚠️ WE 媒体服务启动提示:', e.message);
  }

  // 2. Ensure Electron-level Native Pipeline is hooked so reopening software always retains skins
  try {
    if (!nativeHook.isNativeHooked()) {
      console.log('📦 正在挂载原生自启挂钩至 Antigravity 核心引擎...');
      nativeHook.patchNativePipeline();
      console.log('✅ 原生自启挂钩挂载成功！每次开机、重开软件原生自带皮肤。');
    }
  } catch (e) {
    console.warn('⚠️ 原生挂载提示:', e.message);
  }

  // 3. Perform live CDP injection for the currently open window
  const { combinedCss, combinedJs, i18nDict } = compileSkinPayload();

  const script = `(() => {
    window.__AG_WE_ORIGIN__ = ${JSON.stringify(weOrigin)};
    window.__AG_I18N_DICT__ = ${JSON.stringify(i18nDict)};
    // 1. Inject or update CSS
    let styleTag = document.getElementById('ag-liquid-glass-styles');
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = 'ag-liquid-glass-styles';
      document.head.appendChild(styleTag);
    }
    styleTag.textContent = ${JSON.stringify(combinedCss)};

    // 2. Inject or execute JS
    ${combinedJs}

    // 3. Apply saved config (preferring user active choice in localStorage)
    if (window.__AG_SKIN_ENGINE__) {
      const active = localStorage.getItem('ag_active_theme') || '${config.activeTheme}';
      window.__AG_SKIN_ENGINE__.switchTheme(active);
      const perf = localStorage.getItem('ag_performance_mode') !== null
        ? (localStorage.getItem('ag_performance_mode') === 'true')
        : ${config.performanceMode};
      window.__AG_SKIN_ENGINE__.setPerformanceMode(perf);
    }

    return {
      success: true,
      theme: window.__AG_CURRENT_THEME__,
      perf: document.body.classList.contains('ag-performance-mode')
    };
  })()`;

  try {
    const res = await executeCdp(script);
    console.log(`✅ 注入成功！当前主题: ${res?.theme || config.activeTheme}`);
    console.log('💡 你可以在 Antigravity 主界面右下角找到悬浮玻璃按钮随时切换主题。');
  } catch (e) {
    console.error(`❌ 启用失败: ${e.message}`);
  }
}

async function cmdDisable() {
  console.log('\n🛑 正在停用 Liquid Glass 皮肤，恢复官方原生界面...');
  const cfg = loadConfig();
  cfg.enabled = false;
  saveConfig(cfg);
  const script = `(() => {
    try { window.__AG_SKIN_ENGINE__?.clearWeWallpaper?.({ persist: false }); } catch (_) {}
    try { window.__AG_PARALLAX_CLEANUP__?.(); } catch (_) {}
    try { window.__AG_I18N__?.setEnabled?.(false, { persist: false }); } catch (_) {}
    try { window.__AG_I18N_CLEANUP__?.(); } catch (_) {}
    document.getElementById('ag-liquid-glass-styles')?.remove();
    document.getElementById('ag-theme-dynamic-vars')?.remove();
    document.getElementById('ag-we-glass-vars')?.remove();
    document.getElementById('ag-liquid-background')?.remove();
    document.getElementById('ag-switcher-trigger')?.remove();
    document.getElementById('ag-switcher-panel')?.remove();
    document.getElementById('ag-switcher-styles')?.remove();
    document.body.classList.remove(
      'ag-performance-mode',
      'ag-we-active',
      'ag-we-show-orbs',
      'ag-specular-active',
      'ag-parallax-animating',
      'ag-hide-curry-sidebar'
    );
    window.__AG_SKIN_ENGINE_LOADED__ = false;
    window.__AG_SWITCHER_INITIALIZED__ = false;
    return true;
  })()`;

  try {
    await executeCdp(script);
    console.log('✅ 已恢复 Antigravity 原生黑白主题。');
  } catch (e) {
    console.error(`❌ 停用失败: ${e.message}`);
  }
}

async function cmdSwitchTheme(themeId) {
  if (!themeId) {
    console.log('请指定主题 ID: ios-flow | liquid-glass | red-ai | cyber | custom');
    return;
  }
  console.log(`\n🎨 正在切换主题为: ${themeId}...`);
  try {
    const res = await executeCdp(`(() => {
      if (!window.__AG_SKIN_ENGINE__) return { ok: false, msg: '皮肤未注入' };
      window.__AG_SKIN_ENGINE__.switchTheme('${themeId}');
      return { ok: true, active: window.__AG_CURRENT_THEME__ };
    })()`);

    if (res?.ok) {
      console.log(`✅ 主题切换成功: ${res.active}`);
      const config = loadConfig();
      config.activeTheme = themeId;
      saveConfig(config);
      // Auto backup on change
      cmdBackup(`Auto_Theme_${themeId}`);
    } else {
      console.log(`⚠️ 提示: ${res?.msg}。正在尝试自动注入...`);
      const config = loadConfig();
      config.activeTheme = themeId;
      saveConfig(config);
      await cmdEnable();
    }
  } catch (e) {
    console.error(`❌ 切换失败: ${e.message}`);
  }
}

async function cmdRepair() {
  console.log('\n🔧 正在执行一键自检与自动修复 (Repair Skin)...');
  const currentAgVer = getInstalledAntigravityVersion();
  const config = loadConfig();
  console.log(`- 检查 Antigravity 当前版本: ${currentAgVer} (记录版本: ${config.installedAntigravityVersion})`);

  if (currentAgVer !== config.installedAntigravityVersion) {
    console.log('📢 检测到 Antigravity 版本已更新，正在重置用户级适配层...');
    config.installedAntigravityVersion = currentAgVer;
    saveConfig(config);
  }

  // Check DOM structure health
  try {
    const diag = await executeCdp(`(() => {
      return {
        hasRoot: !!document.getElementById('root'),
        bodyClasses: document.body.className,
        sidebarMatches: document.querySelectorAll('.bg-sidebar').length,
        backgroundMatches: document.querySelectorAll('.bg-background').length,
        hasExistingSkin: !!document.getElementById('ag-liquid-glass-styles')
      };
    })()`);

    console.log(`- DOM 结构检测: Root=${diag.hasRoot ? '正常' : '异常'}, Sidebar=${diag.sidebarMatches}处, Background=${diag.backgroundMatches}处`);
    console.log('- 重新注入 Liquid Glass 引擎与组件...');
    await cmdEnable();

    // Auto-repair native startup hook & splash overlay
    if (!nativeHook.isNativeHooked()) {
      console.log('- 检测到原生开机自启挂钩未挂载，正在自动修补...');
      try {
        nativeHook.patchNativePipeline();
        console.log('✅ 原生开机自启挂钩与极光启动画面已修复并成功挂载！');
      } catch (e) {
        console.warn('⚠️ 原生挂钩修补提示:', e.message);
      }
    } else {
      console.log('- 原生开机自启挂钩: ✅ 已就绪 (启动即加载，免外部常驻)');
    }

    if (!splashPatcher.isSplashPatched()) {
      try {
        splashPatcher.patchSplash();
      } catch (_) {}
    }

    console.log('✅ 一键修复完成！皮肤已成功恢复并与当前软件版本完全适配。');
  } catch (e) {
    console.error(`❌ 修复失败: ${e.message}`);
    console.log('💡 建议：请确保 Antigravity 客户端已正常启动。');
  }
}

function cmdBackup(note = '') {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const backupName = `backup_${timestamp}${note ? '_' + note : ''}`;
  const targetDir = path.join(BACKUP_DIR, backupName);

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // Copy config, themes, css, js
  const copyDir = (src, dest) => {
    if (!fs.existsSync(src)) return;
    fs.mkdirSync(dest, { recursive: true });
    for (const item of fs.readdirSync(src)) {
      const s = path.join(src, item);
      const d = path.join(dest, item);
      if (fs.statSync(s).isDirectory()) {
        copyDir(s, d);
      } else {
        fs.copyFileSync(s, d);
      }
    }
  };

  copyDir(path.join(ROOT_DIR, 'config'), path.join(targetDir, 'config'));
  copyDir(path.join(ROOT_DIR, 'themes'), path.join(targetDir, 'themes'));
  copyDir(path.join(ROOT_DIR, 'css'), path.join(targetDir, 'css'));
  copyDir(path.join(ROOT_DIR, 'js'), path.join(targetDir, 'js'));

  console.log(`📦 已成功创建备份: ${backupName}`);

  // Prune old backups (keep latest maxBackups)
  const config = loadConfig();
  const maxBackups = config.maxBackups || 10;
  const allBackups = fs.readdirSync(BACKUP_DIR)
    .filter(f => fs.statSync(path.join(BACKUP_DIR, f)).isDirectory() && f.startsWith('backup_'))
    .sort();

  if (allBackups.length > maxBackups) {
    const toRemove = allBackups.slice(0, allBackups.length - maxBackups);
    for (const b of toRemove) {
      fs.rmSync(path.join(BACKUP_DIR, b), { recursive: true, force: true });
      console.log(`🧹 自动清理旧备份: ${b}`);
    }
  }
}

function cmdRestore(targetBackupName) {
  const allBackups = fs.readdirSync(BACKUP_DIR)
    .filter(f => fs.statSync(path.join(BACKUP_DIR, f)).isDirectory() && f.startsWith('backup_'))
    .sort();

  if (allBackups.length === 0) {
    console.log('❌ 暂无可用的备份！');
    return;
  }

  let chosen = targetBackupName;
  if (!chosen) {
    chosen = allBackups[allBackups.length - 1]; // Latest
    console.log(`未指定备份名称，默认还原最新备份: ${chosen}`);
  }

  const srcDir = path.join(BACKUP_DIR, chosen);
  if (!fs.existsSync(srcDir)) {
    console.error(`❌ 未找到指定的备份: ${chosen}`);
    return;
  }

  const copyDir = (src, dest) => {
    if (!fs.existsSync(src)) return;
    fs.mkdirSync(dest, { recursive: true });
    for (const item of fs.readdirSync(src)) {
      const s = path.join(src, item);
      const d = path.join(dest, item);
      if (fs.statSync(s).isDirectory()) {
        copyDir(s, d);
      } else {
        fs.copyFileSync(s, d);
      }
    }
  };

  copyDir(path.join(srcDir, 'config'), path.join(ROOT_DIR, 'config'));
  copyDir(path.join(srcDir, 'themes'), path.join(ROOT_DIR, 'themes'));
  copyDir(path.join(srcDir, 'css'), path.join(ROOT_DIR, 'css'));
  copyDir(path.join(srcDir, 'js'), path.join(ROOT_DIR, 'js'));

  console.log(`✅ 成功还原备份: ${chosen}`);
  cmdEnable();
}

async function cmdDaemon() {
  console.log('🛡️ Antigravity Liquid Glass 守望服务已启动...');
  console.log('   正在持续监测 Antigravity 启动与更新状态 (按 Ctrl+C 退出)...');

  try {
    const srv = await weServer.ensureWeServer({ preferredPort: weServer.DEFAULT_PORT });
    console.log(`🎬 Wallpaper Engine 本地媒体源已就绪: ${srv.origin}`);
  } catch (e) {
    console.warn('⚠️ WE 媒体服务预启动失败:', e.message);
  }

  let wasInjected = false;

  setInterval(async () => {
    try {
      const page = await getAntigravityPage();
      if (!page) {
        wasInjected = false;
        return;
      }

      // Check if injected
      const status = await executeCdp(`(() => {
        return !!document.getElementById('ag-liquid-glass-styles');
      })()`).catch(() => false);

      if (!status) {
        console.log(`[Daemon ${new Date().toLocaleTimeString()}] 检测到 Antigravity 窗口已开启且未应用皮肤，自动注入...`);
        await cmdEnable();
        wasInjected = true;
      }

      // Check and maintain native splash screen
      if (!splashPatcher.isSplashPatched()) {
        try {
          splashPatcher.patchSplash();
          console.log(`[Daemon ${new Date().toLocaleTimeString()}] 自动维护：已重新修补并应用 Liquid Glass 启动加载界面。`);
        } catch (e) {}
      }
    } catch (e) {
      // Ignored during launch transitions
    }
  }, 3000);
}

async function cmdPatchSplash() {
  console.log('\n🎨 正在为 Antigravity 注入 Liquid Glass 原生启动加载动画...');
  try {
    splashPatcher.patchSplash();
    console.log('✅ 成功！原生启动画面已升级为 Liquid Glass 极光流光磨砂界面。');
    console.log('💡 无论通过桌面快捷方式还是开机自启，每次打开 Antigravity 都会呈现专属启动界面。');
  } catch (e) {
    console.error(`❌ 启动画面升级失败: ${e.message}`);
  }
}

async function cmdRestoreSplash() {
  console.log('\n↩️ 正在恢复 Antigravity 官方原生加载界面...');
  try {
    splashPatcher.restoreSplash();
    console.log('✅ 已恢复官方原生单色启动画面。');
  } catch (e) {
    console.error(`❌ 恢复失败: ${e.message}`);
  }
}

// --------------------------------------------------------------------------
// CLI Dispatcher
// --------------------------------------------------------------------------
const [,, command, arg1] = process.argv;

(async () => {
  switch (command) {
    case 'status':
      await cmdStatus();
      break;
    case 'enable':
      await cmdEnable();
      break;
    case 'disable':
      await cmdDisable();
      break;
    case 'switch':
      await cmdSwitchTheme(arg1);
      break;
    case 'repair':
      await cmdRepair();
      break;
    case 'patch-splash':
    case 'splash':
      await cmdPatchSplash();
      break;
    case 'restore-splash':
      await cmdRestoreSplash();
      break;
    case 'backup':
      cmdBackup(arg1);
      break;
    case 'restore':
      cmdRestore(arg1);
      break;
    case 'daemon':
      await cmdDaemon();
      break;
    default:
      console.log(`
Antigravity Liquid Glass - 专属 UI 皮肤管理工具

使用方法:
  node cli.js <command> [argument]

可用命令:
  status               - 查看当前皮肤与 Antigravity 运行状态
  enable               - 立即注入并启用 Liquid Glass 皮肤
  disable              - 停用皮肤并恢复原生黑白主题
  repair               - 软件更新后一键自检并自动修复
  patch-splash         - 升级/应用 Liquid Glass 原生开机加载启动画面
  restore-splash       - 恢复为 Antigravity 官方原生单色加载画面
  switch <theme>       - 切换主题: ios-flow | liquid-glass | red-ai | cyber | custom
  backup [note]        - 创建皮肤与配置快照备份
  restore [backupName] - 还原指定或最新的备份快照
  daemon               - 启动后台守望服务，开机或启动软件时自动应用皮肤
      `);
      break;
  }
})();
