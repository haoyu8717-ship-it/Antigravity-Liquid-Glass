# 📜 Changelog

All notable changes to the **Antigravity Liquid Glass** skin system will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.2.0] - 2026-11-29

### Added
* **Built-in 1,860-Entry zh-CN UI Localization (`js/i18n-engine.js`, `i18n/zh-CN.json`)**:
  * Integrated MIT-licensed 1,860-entry Antigravity Chinese UI dictionary (via `chuanban-antigravity-theme-patch`) with `i18n/override.json` support.
  * Strict isolation of `<pre>`, `<code>`, `.monaco-editor`, `.xterm`, `.prose`, inputs, and Switcher panel itself.
  * `WeakMap`-backed instant lossless toggle inside `Switch → 🫧 液态玻璃`, plus automatic coexistence detection if an external patcher is active.
* **Open-Source Release Polish**:
  * Removed all hardcoded user profile paths across `SkinManager/native_hook.js` and `SkinManager/splash_patcher.js` using dynamic `os.homedir()` + relative project root resolution.
  * Added `THIRD_PARTY_NOTICES.md`, `config/config.example.json`, updated `package.json` scripts/metadata, and refreshed documentation + live screenshot.

---

## [2.1.1] - 2026-11-29

### Performance (3.0 FPS -> 82.8 FPS Verified on Antigravity 2.36.0)
* **Eliminated `:root` Style Invalidation**: Moved dynamic specular light CSS variables (`--ag-spec-x/y`, `--ag-shadow-x/y`) exclusively onto `.surface-composer` and active `#ag-switcher-panel`, eliminating full-DOM style recalculations per frame.
* **Pruned Redundant `backdrop-filter` Layers (351 -> 24)**: Scoped wildcards in `css/panels.css` and `css/components.css` to exclude Switcher drawer inputs/cards, transparent icon buttons, and card badges; added `visibility: hidden` when the Switcher panel is closed.
* **Zero-Reflow GPU UI Parallax**: Switched sidebar/chat/composer/aux layers from `left/top` layout positioning to standalone GPU `translate` property with `devicePixelRatio` snapping preserved, and replaced `preserve-3d` with flat `perspective(1200px) translate3d(...) rotateX/Y(...) scale(...)`.

---

## [2.1.0] - 2026-11-29

### Added
* **Spatial 3D Parallax & VisionOS Specular Engine**:
  * Added `#ag-liquid-bg-stage` 3D stage with auto-calculated overscan scale (`scale > 1.0`) so background edges never clip during tilt.
  * Added per-region UI spatial depth (`sidebar`, `chat`, `composer`, `auxPane`), VisionOS cursor-tracking rim highlights, optional `ambientFloat` Lissajous drift, zero-idle rAF shutdown on recenter, and dedicated `🧊 3D 空间` Switcher tab with 4 spatial presets.

---

## [2.0.1] - 2026-11-29

### Fixed
* **Antigravity 2.36.0 Opaque Surface & Flicker Fixes**:
  * Forced transparent native caption overlay (`#00000000`) in both `dist/utils.js` and `dist/ipcHandlers.js` (`AG_TRANSPARENT_OVERLAY`), and cleared nested `.bg-sidebar` and `#ag-custom-fonts` overrides on `.surface-composer`.
  * Deduplicated `MutationObserver` (`window.__AG_DOM_OBSERVER__`) and global listeners via `AbortController`, and moved Curry sidebar visibility toggle to CSS (`body.ag-hide-curry-sidebar`) for 0 DOM flicker.

---

## [2.0.0] - 2026-11-29

### Added
* **Wallpaper Engine Live Center (`SkinManager/we_server.js`, `SkinManager/webwallgl/`)**:
  * Local loopback server on `127.0.0.1:18731` auto-started inside Electron main process, scanning Steam Workshop (`431960`), `defaultprojects`, `myprojects`, and official assets.
  * Muted single-click playback across `Scene` (via `webwallgl`), `Video` (HTTP 206 Range), `Web`, and `Image` formats with adaptive Liquid Glass presets (`crystal`, `apple-frosted`, `cinema-dark`, `pure-view`) and minimize/hidden auto-pause.

---

## [1.0.6] - 2026-10-01

### Added
* **Native Startup Splash Screen Beautifier (原生开机加载界面美化)**:
  * Implemented zero-dependency binary ASAR patcher in `SkinManager/splash_patcher.js` to upgrade the default dull monochrome loading screen.
  * Frosted glassmorphism startup card with ambient multi-layer fluid aurora mesh (`#2563eb`, `#7c3aed`, `#db2777`).
  * Floating Antigravity iridescent gradient logo with breathing luminous halo.
  * Sleek capsule badge (`LIQUID GLASS EDITION`), fluid infinite progress shimmer track, and animated status typography.
  * Seamless transition with guaranteed minimum display timing (`1200ms`) and smooth cubic-bezier opacity fade-out into workspace.
  * Automatic backup of official `app.asar` (`app.asar.original_backup`) for instant one-click rollback.
  * Integrated into CLI (`patch-splash`, `restore-splash`), `repair` command, and daemon self-healing loop.
* **Deep Curry Brand & 3-Point Sidebar Customization**:
  * Official UA Curry Brand dynamic splash monogram logo badge.
  * NBA official Jerry West split silhouette badge with metallic border.
  * `3PT KING · 3,750+ 3PM` basketball metric pill with authentic leather-seam vector icon.
  * Dedicated `🏀 3-POINT TERRITORY · SPLASH ZONE` court key and 3-point arc divider.
  * Deep court watermark with 3-point line (`23.75 FT`), hoop, net, swishing basketball with splash droplets, `SC30`, `GREATEST SHOOTER`, and signature `NIGHT NIGHT 😴`.
  * Active conversation left metallic gold border (`3px solid #ffc72c`) and golden ambient glow.
* **Open Source Repository Governance**:
  * Added `LICENSE` (MIT License).
  * Added `.gitignore` filtering local backups, base64 bundles, and diagnostic scripts.
  * Added `CONTRIBUTING.md` with complete Theme JSON schema and local workflow.
  * Added `CHANGELOG.md` and `docs/` technical documentation.
  * Captured live 4K/retina screenshots into `screenshots/` directory.

### Changed
* **Floating Trigger Button Renamed**:
  * Renamed floating bottom-right capsule button to **`Switch`** (previously "流光主题" / "液态玻璃").
  * Updated panel title to `✨ 主题系统 · Switch (v1.0.6)`.

---

## [1.0.5] - 2026-10-01

### Added
* Curry Brand commercial SC30 emblem and 4 championship stars (`★★★★`) in sidebar header.
* Official NBA Jerry West red/blue badge integration.
* Subtle Golden Gate Bridge arch & SC30 watermark at bottom of conversation list.
* Scoped blue/gold liquid gradient styles for Curry theme.

### Changed
* Floating button renamed from "液态玻璃" to "流光主题".

---

## [1.0.4] - 2026-10-01

### Fixed
* **Text Collapse & Truncation**: Fixed Tailwind `min-w-0` overflow clipping causing sidebar conversation titles to collapse into ellipsis or zero width.
* **Cold Reboot Black Screen**: Resolved software restart loss of styling by implementing background daemon service.

### Added
* Silent background daemon (`start_daemon_silent.vbs`) and Windows Startup folder auto-launcher.

---

## [1.0.3] - 2026-10-01

### Fixed
* **Native Titlebar Controls**: Fixed Electron frameless titlebar obscuring window minimize, maximize, and close buttons.
* **Layout Overflow**: Fixed UI width expansion beyond viewport boundaries.

### Added
* **Interactive Customizer Drawer**: Real-time slide-out control drawer inside the switcher panel, allowing live tuning of:
  * Accent color picker
  * Glass blur radius (px)
  * Background & panel opacity (%)
  * Ambient glow intensity
  * Glass border radius (px)
  * Custom wallpaper local file upload or remote URL input

---

## [1.0.2] - 2026-10-01

### Added
* **True Wallpaper Blending Engine**: Added `#ag-liquid-bg-image` underlying layer with frosted glass filter integration.
* Replaced legacy red theme with **Snow Mountain Lake (`landscape`)** and **Stephen Curry (`curry`)** wallpaper presets.
* Embedded Base64 image caching for instant zero-flicker loading.

---

## [1.0.1] - 2026-10-01

### Improved
* Tuned backdrop-filter blur parameters for enhanced crystalline depth.
* Refined editor and terminal surface darkness to ensure code contrast.

### Added
* **Lag-Free Performance Mode**: One-click toggle in panel footer to disable high-overhead animations and reduce blur radius on resource-constrained PCs.

---

## [1.0.0] - 2026-10-01

### Initial Release
* First release of the **Antigravity Liquid Glass** skin system.
* 4-orb GPU ambient light wander engine.
* Multi-layer frosted glass hierarchy (Activity Bar, Sidebar, Cards, Inputs, Modals, Terminal, Editor).
* Standalone non-invasive CDP injector (`SkinManager/cli.js`).
* 5 core theme presets (`ios-flow`, `liquid-glass`, `red-ai`, `cyber`, `custom`).
* Floating glass pill button for live zero-restart theme switching.
* Automatic snapshot backup and repair system.
