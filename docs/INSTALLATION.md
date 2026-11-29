# 📦 Installation Guide

Step-by-step instructions for installing and running **Antigravity Liquid Glass v2.2.0**.

---

## 💻 Prerequisites
* **Operating System**: Windows 10 / 11 (Electron `app.asar` hook + Windows caption transparency)
* **Runtime**: [Node.js](https://nodejs.org/) v18.0.0 or higher
* **Target Application**: [Google Antigravity](https://antigravity.google) (`2.33.0 ~ 2.36.0+`)
* **Optional**: Steam Wallpaper Engine (auto-discovered via Windows Registry & `libraryfolders.vdf`; local MP4/WebM videos and images also work standalone via upload)

---

## 🚀 Quick Start (Windows)

### Step 1: Clone & Install Dependencies
```bash
git clone https://github.com/haoyu8717-ship-it/Antigravity-Liquid-Glass.git
cd Antigravity-Liquid-Glass
npm install
```
> Installing dependencies pulls `webwallgl` (`^3.1.1`) for real-time Wallpaper Engine `Scene` playback.

---

### Step 2: Enable Skin & Native Auto-Start

#### Method 1: One-Click Interactive Menu (Easiest)
1. Open the `SkinManager/` folder and double-click **`skin_manager.bat`**.
2. Choose **`[2]`** to patch the native Electron loader, start the local WE media server, and live-inject the skin into any open Antigravity window.

#### Method 2: Command Line (CLI)
```bash
# Enable skin + native app.asar hook + splash screen + local WE server
node SkinManager/cli.js enable

# Check status & scanned Wallpaper Engine library count
node SkinManager/cli.js status

# Re-repair hooks & splash screen after an official Antigravity update
node SkinManager/cli.js repair

# Switch built-in preset theme (curry | landscape | ios-flow | liquid-glass | custom)
node SkinManager/cli.js switch curry

# Patch or restore only the native startup splash screen
node SkinManager/cli.js patch-splash
node SkinManager/cli.js restore-splash

# Enable / disable lag-free performance mode
node SkinManager/cli.js perf on
node SkinManager/cli.js perf off

# Create or restore a config/theme backup
node SkinManager/cli.js backup MySnapshot
node SkinManager/cli.js restore

# Disable skin cleanly & restore vanilla Antigravity UI
node SkinManager/cli.js disable
```

---

## 🎮 Using the In-App `Switch` Console
Once enabled, click the floating glass **`Switch`** pill in the bottom-right corner of Antigravity:
1. **🎬 壁纸库**: Search/filter local Steam Wallpaper Engine wallpapers (`Scene / Video / Web / Image`) or upload custom images/videos. Single-click plays immediately (always muted).
2. **🫧 液态玻璃**: Switch adaptive glass presets (`通透水晶` / `iOS 柔光磨砂` / `深邃暗夜护眼` / `极致观影无遮`), tune blur/opacity/scrim/radius/accent, set FPS cap, toggle Curry sidebar elements, or toggle **🇨🇳 界面中文汉化**.
3. **🧊 3D 空间**: Choose spatial depth presets (`轻柔空间` / `VisionOS 悬浮` / `影院纯背景` / `微重力漂浮`), adjust background parallax, 3D tilt angle, per-layer UI depths, VisionOS specular rim light, and ambient float.
4. **🎨 预设主题**: Switch built-in Aurora / Curry / Landscape themes or customize static themes.

---

## 🔄 Optional Startup Daemon Fallback
Native `app.asar` patching (`enable` / `repair`) persists across cold boots automatically. If you want extra auto-healing after silent official Antigravity auto-updates:
1. Press `Win + R`, enter `shell:startup`, and press Enter.
2. Create a shortcut pointing to `SkinManager/start_daemon_silent.vbs`.
