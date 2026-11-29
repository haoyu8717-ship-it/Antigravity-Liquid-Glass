# ✨ Antigravity Liquid Glass v2.2.0
### Liquid Glass UI · Wallpaper Engine Live Wallpapers · 80+ FPS 3D Spatial Parallax · Built-in 1,860-entry Chinese Localization

中文 | [English](./README_EN.md)

[![Version](https://img.shields.io/badge/version-2.2.0-blue.svg)](./CHANGELOG.md)
[![Antigravity](https://img.shields.io/badge/Antigravity-2.33%20~%202.36%2B-D97757.svg)](https://antigravity.google)
[![FPS](https://img.shields.io/badge/3D%20Parallax-82.8%20FPS%20GPU-00C853.svg)](#3-80-fps-gpu-3d-spatial-parallax--visionos-specular-glass)
[![i18n](https://img.shields.io/badge/zh--CN-1%2C860%20entries-red.svg)](#4-built-in-1860-entry-chinese-ui-localization)
[![License](https://img.shields.io/badge/license-MIT-purple.svg)](./LICENSE)

> **Beautify your Antigravity with Wallpaper Engine wallpapers, then localize the whole UI into Chinese with one click.** An all-in-one visual & spatial enhancement suite: native Wallpaper Engine wallpaper streaming in every format (live Scene / Video / Web / Image), adaptive iOS-style Liquid Glass, 80+ FPS fully GPU-composited 3D spatial parallax with specular highlights, a built-in 1,860-entry non-invasive Chinese UI localization, plus a native Electron startup hook and an aurora splash screen.
>
> **Works on any Windows PC**: it auto-discovers your local Steam Workshop wallpapers; without Steam / Wallpaper Engine installed you can still import local images or videos as wallpapers directly; if the wallpaper service port is already taken it automatically switches to a free one. No specific machine, setup, or environment required.

---

## 📸 Live Previews (Screenshots)

### 🎬 v2.2.0 in action: Wallpaper Engine live Scene + adaptive Liquid Glass + 3D space
![Antigravity Liquid Glass v2.2 Live Preview](./screenshots/preview-v2-spatial-we.png)

### 🏀 Stephen Curry · 3PT King deep custom theme
![Stephen Curry Deep Theme Preview](./screenshots/preview-curry-theme.png)

### 🌊 Original iOS Flow + interactive customizer drawer
![iOS Flow Theme Preview](./screenshots/preview-ios-flow.png)
![Customizer Drawer Preview](./screenshots/preview-customizer-drawer.png)

---

## 🌟 Four Core Modules

### 1. 🫧 Adaptive Liquid Glass & Native Splash Screen (Liquid Glass UI & Splash)
* **Four adaptive glass presets**: one-click switching between `Crystal Clear`, `iOS Soft Frosted`, `Deep Dark Eye-care`, and `Pure Cinema`, with sliders for wallpaper scrim, background micro-blur, glass blur, density, corner radius, and accent color.
* **Full UI transparency coverage**: adapted for Antigravity `2.33 ~ 2.36+` — `.agy-shell`, `.agy-inset-shell`, `.surface-composer` floating input card, and Windows native transparent title-bar controls (`- / ❐ / ✕`), while keeping the top-left `Antigravity / Workspace / View / Window` menus clickable.
* **Native aurora startup screen**: a zero-dependency ASAR binary patcher ([splash_patcher.js](./SkinManager/splash_patcher.js)) upgrades the black-and-white loading screen to layered aurora frosted cards + a breathing halo logo + a flowing progress bar.
* **🚀 Zero-lag Performance Mode**: one click disables animations, specular highlights, and `backdrop-filter` for zero GPU overhead while coding.

### 2. 🎬 Local Wallpaper Engine Center (Live Integration)
* **Zero-setup auto-scan**: a built-in loopback media service ([we_server.js](./SkinManager/we_server.js), `127.0.0.1:18731`) reads the Steam registry and `libraryfolders.vdf`, auto-discovering Workshop (`431960`), `defaultprojects`, `myprojects`, and official `assets/materials`.
* **Every format plays on click (no slideshow · muted by default)**:
  * **`Scene` (live scenes)**: runs local `scene.json / scene.pkg` directly through the built-in `webwallgl` (real-time WebGL rendering), with mouse interaction and automatic fallback to an embedded video or cover image on load errors.
  * **`Video`**: native HTTP 206 Range streaming (MP4 / WebM / MOV / M4V).
  * **`Web` (web pages)** & **`Image` (local import / static images)**: drag in or click "📁 Import" to upload your own images / videos.
* **Smart power saving**: `30 / 60 FPS` cap toggle; rendering and video decoding auto-pause when the window is minimized or in the background.

### 3. 🧊 80+ FPS GPU 3D Spatial Parallax & VisionOS Specular Glass
* **Fully GPU-composited, zero-reflow engine**: the background stage (`#ag-liquid-bg-stage`) moves with flat `perspective(1200px) translate3d(...) rotateX/Y(...) scale(...)` and auto-computes an edge-safe overscan scale; UI layers (sidebar, chat, composer, aux pane) use the standalone CSS `translate` property, **so native dropdowns / popups never drift out of place**.
* **Physical-pixel snapping (DPR Snapping)**: UI offsets are quantized to whole physical pixels based on the display scale (e.g. `1.5x` / `2.0x`), keeping Chinese, English, and code crisp on HiDPI screens.
* **VisionOS cursor-tracking specular highlights**: `.surface-composer` borders and the expanded `Switch` drawer carry cursor-following radial highlights and directional shadows (scoped strictly inside a single card, never triggering a `:root` repaint; measured on Antigravity `2.36.0` at `2560x1600` from **`3.0 FPS` up to `82.8 FPS` / `12.1 ms`**).
* **Zero cost when idle**: smoothly recenters and immediately drops `will-change` and stops `requestAnimationFrame` when the mouse leaves or the window loses focus; optional **🪐 micro-gravity breathing float** and 4 spatial presets (`Gentle Space`, `VisionOS Float`, `Pure Cinema Background`, `Micro-gravity Float`).

### 4. 🇨🇳 Built-in 1,860-entry Chinese UI Localization (`i18n-engine.js`)
* **Safe, precise localization**: integrates the 1,860-entry dictionary from the MIT-licensed project [`Anarcadia/chuanban-antigravity-theme-patch`](https://github.com/Anarcadia/chuanban-antigravity-theme-patch) ([i18n/zh-CN.json](./i18n/zh-CN.json)), with custom overrides supported in [i18n/override.json](./i18n/override.json).
* **Strict code & content isolation**: automatically skips `<pre>`, `<code>`, `.monaco-editor`, `.xterm`, `.prose` (AI chat Markdown body), input boxes, and the `Switch` control panel itself — only IDE navigation and menu controls are localized.
* **Lossless hot toggle & auto-coexistence**: a `WeakMap` remembers the original English for instant EN/CN switching from `Switch → 🫧 Liquid Glass`; if an external localization patch is already running, it automatically steps aside to avoid double translation.

---

## 🚀 Quick Install (Quick Start)

### Prerequisites
* **OS**: Windows 10 / 11 (CLI and render core are also extensible cross-platform)
* **Node.js**: `>= 18.0.0` (official installer is fine)
* **Target client**: Google Antigravity (verified on `2.33.0 ~ 2.36.0+`)
* *(Optional)* Steam version of Wallpaper Engine installed locally (auto-discovers your Workshop wallpapers; without it you can still import local images or MP4/WebM videos directly)

### Step 1: Install dependencies
```bash
git clone https://github.com/haoyu8717-ship-it/Antigravity-Liquid-Glass.git
cd Antigravity-Liquid-Glass
npm install
```

### Step 2: One-click inject & native startup hook
* **Option A (easiest)**: open `SkinManager/` and double-click **`skin_manager.bat`** (it auto-installs the missing `webwallgl` dependency if needed), then press `[2]` to enable the skin!
* **Option B (command line)**:
```bash
# Enable skin + mount the Electron native startup hook + start the local wallpaper service
node SkinManager/cli.js enable

# Check status and how many wallpapers were scanned
node SkinManager/cli.js status

# One-click repair of the hook and splash screen after an Antigravity update
node SkinManager/cli.js repair

# Disable the skin and fully restore the official UI and English text
node SkinManager/cli.js disable
```

After enabling, click the floating **`Switch`** capsule at the bottom-right of Antigravity to open the 4 tabs: `🎬 Wallpaper Library` · `🫧 Liquid Glass` · `🧊 3D Space` · `🎨 Preset Themes`.

---

## 📁 Project Structure

```text
Antigravity-Liquid-Glass/
├── LICENSE                         # MIT License
├── THIRD_PARTY_NOTICES.md          # Third-party MIT attributions & full notices
├── README.md                       # Project documentation (Chinese)
├── README_EN.md                    # Project documentation (English)
├── CHANGELOG.md                    # Version history (v1.0.0 ~ v2.2.0)
├── package.json                    # NPM dependencies (webwallgl) & shortcut scripts
│
├── config/
│   └── config.example.json         # Default desensitized config template
├── css/
│   ├── animation.css               # 3D stage perspective, aurora orbs, scrim & performance mode
│   ├── glass.css                   # Core design tokens & full-container transparency rules
│   ├── panels.css                  # Title bar, sidebar, chat & editor frosted overlays
│   └── components.css              # VisionOS specular highlight borders, input card & popup menus
├── i18n/
│   ├── zh-CN.json                  # 1,860-entry Chinese UI localization dictionary (MIT)
│   └── override.json               # Custom localization override entry point
├── js/
│   ├── skin-engine.js              # Compiled core engine (wallpaper / glass / 3D space)
│   ├── i18n-engine.js              # Non-invasive Chinese UI localization runtime
│   └── switcher.js                 # Switch floating 4-tab console
├── themes/                         # Built-in preset theme configs (JSON)
├── backgrounds/                    # Built-in background images & vector assets
├── docs/                           # Installation, troubleshooting & theme schema docs
├── screenshots/                    # Live preview screenshots
└── SkinManager/
    ├── cli.js                      # Core command-line tool
    ├── we_server.js                # Local Wallpaper Engine discovery & streaming service
    ├── native_hook.js              # Electron app.asar native startup & transparent title-bar hook
    ├── splash_patcher.js           # Native aurora startup splash screen patcher
    ├── build_engine.js             # skin-engine.js build script
    ├── webwallgl/                  # WebWallGL isolated sandbox render bridge
    ├── skin_manager.bat            # Windows one-click interactive menu
    ├── skin_manager.py             # Python console wrapper
    └── start_daemon_silent.vbs     # Windows silent startup daemon script
```

---

## 🙏 Credits & Third-Party Notices

* **[`webwallgl`](https://www.npmjs.com/package/webwallgl) / [`elysia395/dsh-wallpaper-engine`](https://github.com/elysia395/dsh-wallpaper-engine)** (MIT License) — real-time WebGL rendering engine for Wallpaper Engine `Scene` wallpapers, plus design inspiration for adaptive Liquid Glass layering & multi-layer depth parallax.
* **[`Anarcadia/chuanban-antigravity-theme-patch`](https://github.com/Anarcadia/chuanban-antigravity-theme-patch)** (MIT License) — high-quality 1,860-entry Antigravity `zh-CN` UI localization dictionary.

Full third-party license texts: [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

---

## ⚖️ Disclaimer & License
* This is a community-driven open-source visual enhancement tool, not affiliated with Google / Google Antigravity or Valve / Wallpaper Engine; team logos and silhouettes in the Curry theme are for non-commercial fan use only.
* Fully open source under the [MIT License](./LICENSE). Stars ⭐️, Forks, and PRs are welcome!
