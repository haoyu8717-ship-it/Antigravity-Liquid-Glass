# 🔧 Troubleshooting & FAQ

Common questions and resolution steps for **Antigravity Liquid Glass v2.2.0**.

---

## ❓ 1. "Antigravity 窗口未运行或无法连接 DevTools 端口"

### Cause
Live CLI injection talks to Antigravity via `%APPDATA%\Antigravity\DevToolsActivePort`. If Antigravity is closed (or launched without debugging port before native hook), live injection waits until launch.

### Solution
1. Open Antigravity normally, or run `node SkinManager/cli.js enable` once while Antigravity is open (this also installs the native `app.asar` hook so future launches do not depend on CDP at all).
2. Or run `node SkinManager/cli.js repair` after any official update.

---

## ❓ 2. Wallpaper Engine "Scene" Wallpapers Show Static Poster Only

### Cause
`node_modules/webwallgl` has not been installed, or Antigravity was started before `we_server.js` bound `127.0.0.1:18731`.

### Solution
1. Run `npm install` in the repository root.
2. Run `node SkinManager/cli.js status` to verify:
   * `WE 壁纸媒体源: ✅ 运行中 (18731 端口, ...)`
   * `官方素材: 已就绪` (auto-discovered from `steamapps/common/wallpaper_engine/assets/materials`).

---

## ❓ 3. Antigravity Auto-Updated & Skin Disappeared

### Cause
Official Electron updates replace `resources/app.asar`.

### Solution
Run:
```bash
node SkinManager/cli.js repair
```
Your `config/config.json`, `i18n/override.json`, and `backgrounds/custom/` files remain untouched.

---

## ❓ 4. Lag or Low FPS on Integrated Graphics / Laptops

### Solution
1. Open **Switch → 🧊 3D 空间** and check:
   * Try **`影院纯背景`** (keeps background 3D parallax while keeping UI layers stationary), or lower `FPS 上限` in **🫧 液态玻璃** to `30 FPS`.
2. Or toggle **🚀 性能模式** in the bottom-left footer of the Switch panel — disables blur layers, dynamic lighting, and 3D transforms immediately for 0% GPU overhead.

---

## ❓ 5. Chinese UI Localization (`🇨🇳 界面中文汉化`) Behavior
* Built-in `js/i18n-engine.js` uses `WeakMap` original-text tracking and skips `<pre>`, `<code>`, Monaco editors, `.xterm`, `.prose` markdown messages, and inputs.
* Toggle on/off live under **Switch → 🫧 液态玻璃**.
* If you already have an external localization patcher active (detected via `#ag-custom-fonts` + external patch markers), the built-in i18n module yields automatically (`已由外部汉化补丁接管 · 自动共存`) to prevent double translation.

---

## ❓ 6. Restoring Official Antigravity Completely
```bash
node SkinManager/cli.js disable
node SkinManager/cli.js restore-splash
```
Or double-click `SkinManager/skin_manager.bat` and choose `[3]` and `[V]`.
