# 📦 Muse GitHub 开源发布指引 (Antigravity Liquid Glass v2.2.0)

> 给 **Muse** 的一键打包发布清单：此目录已完全清洗个人隐私信息、本地备份与 `node_modules`，可直接初始化 Git 仓库推送到 GitHub 并发布 Release。

---

## 1. 推荐 GitHub 仓库元数据
* **Repository Name**：`Antigravity-Liquid-Glass`
* **Visibility**：`Public`
* **Description**：
  `All-in-one Apple Liquid Glass UI, Wallpaper Engine live renderer (WebWallGL), 80+ FPS 3D Spatial Parallax, and 1,860-entry zh-CN localization skin center for Google Antigravity.`
* **Topics 标签**：
  `antigravity` `liquid-glass` `wallpaper-engine` `webwallgl` `electron` `parallax` `3d-ui` `chinese-localization` `i18n` `glassmorphism`

---

## 2. 合规与脱敏检查清单（均已完成）
* **开源协议**：MIT License（[LICENSE](./LICENSE)），所有第三方依赖与集成词库均已在 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) 规范署名与附注全文：
  * `webwallgl` / `elysia395/dsh-wallpaper-engine` (MIT)
  * `Anarcadia/chuanban-antigravity-theme-patch` 1,860 条 `zh-CN` 词典 (MIT)
* **隐私清理**：已移除 `SkinManager/native_hook.js` 与 `SkinManager/splash_patcher.js` 中的本地用户名硬编码；`config/config.json` 已重置为公开默认模板（无个人 Steam 壁纸 ID）；已排除 `backup/`、`node_modules/`、`backgrounds/custom/`。

---

## 3. 推送与发布命令（直接复制执行）
```bash
cd Antigravity-Liquid-Glass-v2.2.0-OpenSource
git init -b main
git add .
git commit -m "feat: release Antigravity Liquid Glass v2.2.0 (All-in-One Skin + WE + 3D Parallax + zh-CN UI)"
# 替换为你的 GitHub 仓库地址：
git remote add origin https://github.com/haoyu8717-ship-it/Antigravity-Liquid-Glass.git
git push -u origin main

# 打标签并创建 v2.2.0 Release（如已装 GitHub CLI `gh`）：
git tag -a v2.2.0 -m "v2.2.0: Liquid Glass + Wallpaper Engine + 80 FPS 3D Parallax + zh-CN UI"
git push origin v2.2.0
```

---

## 4. 可直接粘贴的 GitHub Release v2.2.0 文案（中英双语）
```markdown
## ✨ Antigravity Liquid Glass v2.2.0

用 Wallpaper Engine 壁纸美化你的 Antigravity，再一键把界面汉化成中文。适用于 **Google Antigravity (2.33 ~ 2.36+)**，在任何一台 Windows 电脑上都能用。

### 🌟 亮点
- **🎬 Wallpaper Engine 壁纸美化**：自动发现本机 Steam 创意工坊壁纸；没有 Steam 也能直接导入本地图片 / 视频。动态场景（Scene，WebGL 实时渲染）、视频（HTTP 206 流式）、网页、图片即点即播，默认静音，最小化自动暂停。
- **🇨🇳 内置 1,860 词条界面汉化**：中英文一键无损切换，代码 / 编辑器 / 终端 / Markdown 正文严格隔离，只汉化导航与菜单；检测到外部汉化补丁时自动退让。
- **🫧 自适应液态玻璃 + 原生开机画面**：四档玻璃预设、自定义滑块、透明标题栏、极光开机画面（零依赖 ASAR 修补器）、零显卡开销性能模式。
- **🧊 80+ FPS 3D 空间视差**：全 GPU 合成零回流，物理像素吸附，跟随式镜面高光，静止零耗电（Antigravity 2.36.0、2560×1600 实测 3.0 FPS → 82.8 FPS）。

### 🚀 快速安装
```bash
git clone https://github.com/haoyu8717-ship-it/Antigravity-Liquid-Glass.git
cd Antigravity-Liquid-Glass
npm install
node SkinManager/cli.js enable
```
或在 Windows 上直接双击 `SkinManager/skin_manager.bat`。

---

## ✨ Antigravity Liquid Glass v2.2.0 (English)

Beautify your Antigravity with Wallpaper Engine wallpapers, then localize the whole UI into Chinese with one click. For **Google Antigravity (2.33 ~ 2.36+)** — works on any Windows PC.

### 🌟 Highlights
- **🎬 Wallpaper Engine wallpapers**: auto-discovers local Steam Workshop wallpapers; without Steam, import local images / videos directly. Live Scene (real-time WebGL), Video (HTTP 206 streaming), Web, and Image play on click, muted by default, auto-paused when minimized.
- **🇨🇳 Built-in 1,860-entry Chinese localization**: lossless one-click EN/CN toggle with strict code / editor / terminal / Markdown isolation; automatically steps aside if an external localization patch is already running.
- **🫧 Adaptive Liquid Glass UI + native splash screen**: 4 glass presets, custom sliders, transparent title bar, aurora splash screen (zero-dep ASAR patcher), zero-GPU Performance Mode.
- **🧊 80+ FPS 3D spatial parallax**: fully GPU-composited, zero-reflow, DPR-snapped, cursor-tracking specular highlights, zero idle cost (3.0 FPS → 82.8 FPS measured on Antigravity 2.36.0 at 2560×1600).

### 🚀 Quick Install
```bash
git clone https://github.com/haoyu8717-ship-it/Antigravity-Liquid-Glass.git
cd Antigravity-Liquid-Glass
npm install
node SkinManager/cli.js enable
```
Or simply double-click `SkinManager/skin_manager.bat` on Windows.
```
