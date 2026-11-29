# ✨ Antigravity Liquid Glass v2.2.0
### 液态流光玻璃 UI · Wallpaper Engine 动态壁纸 · 80+ FPS 3D 空间视差 · 内置 1,860 词条中文汉化

[English](./README_EN.md) | 中文

[![Version](https://img.shields.io/badge/version-2.2.0-blue.svg)](./CHANGELOG.md)
[![Antigravity](https://img.shields.io/badge/Antigravity-2.33%20~%202.36%2B-D97757.svg)](https://antigravity.google)
[![FPS](https://img.shields.io/badge/3D%20Parallax-82.8%20FPS%20GPU-00C853.svg)](#3-80-fps-gpu-3d-空间视差与-visionos-镜面高光)
[![i18n](https://img.shields.io/badge/zh--CN-1%2C860%20entries-red.svg)](#4-内置-1860-词条界面中文汉化)
[![License](https://img.shields.io/badge/license-MIT-purple.svg)](./LICENSE)

> **用 Wallpaper Engine 壁纸美化你的 Antigravity，再一键把界面汉化成中文。**一站式视觉与空间增强中心：本机 Wallpaper Engine 全格式壁纸直连（动态场景 / 视频 / 网页 / 图片）、iOS 自适应液态毛玻璃、80+ FPS 全 GPU 合成 3D 空间视差与镜面折射高光、内置 1,860 词条非侵入中文界面汉化，以及 Electron 原生启动挂钩 + 极光开机画面美化。
>
> **在任何一台 Windows 电脑上都能用**：自动发现本机 Steam 创意工坊壁纸；没有装 Steam / Wallpaper Engine 也能直接导入本地图片或视频当壁纸；壁纸服务端口被占用时自动换端口，不挑机器、不挑环境。

---

## 📸 实机效果预览 (Screenshots)

### 🎬 v2.2.0 实机效果：Wallpaper Engine 动态场景 + 自适应液态玻璃 + 3D 空间
![Antigravity Liquid Glass v2.2 Live Preview](./screenshots/preview-v2-spatial-we.png)

### 🏀 库里荣耀 · 3PT King 深度定制版
![Stephen Curry Deep Theme Preview](./screenshots/preview-curry-theme.png)

### 🌊 原版 iOS 流光 (iOS Flow) 与交互调色抽屉
![iOS Flow Theme Preview](./screenshots/preview-ios-flow.png)
![Customizer Drawer Preview](./screenshots/preview-customizer-drawer.png)

---

## 🌟 四大核心模块

### 1. 🫧 自适应液态玻璃与原生开机美化 (Liquid Glass UI & Splash)
* **四档自适应玻璃预设**：一键切换 `通透水晶`、`iOS 柔光磨砂`、`深邃暗夜护眼`、`极致观影无遮`，并配备壁纸压暗（Scrim）、背景微模糊、玻璃模糊度、浓度、圆角与强调色滑块。
* **完整 UI 透明化覆盖**：适配 Antigravity `2.33 ~ 2.36+` 的 `.agy-shell`、`.agy-inset-shell`、`.surface-composer` 悬浮输入卡，以及 Windows 原生透明标题栏控制按钮（`- / ❐ / ✕`），保留左上角 `Antigravity / 工作区 / 视图 / 窗口` 菜单可点击性。
* **原生极光开机加载画面**：内置零依赖 ASAR 二进制修补器（[splash_patcher.js](./SkinManager/splash_patcher.js)），将黑白启动画面升级为多层极光磨砂卡片 + 呼吸光环 Logo + 流光进度条。
* **🚀 零卡顿性能模式**：一键关闭动效、镜面高光与 `backdrop-filter`，实现零显卡开销流畅编码。

### 2. 🎬 本机 Wallpaper Engine 壁纸中心 (Live Integration)
* **零折腾自动扫描**：内嵌本地环回媒体服务（[we_server.js](./SkinManager/we_server.js)，`127.0.0.1:18731`），自动读取 Steam 注册表与 `libraryfolders.vdf`，自动发现创意工坊（`431960`）、`defaultprojects`、`myprojects` 及官方 `assets/materials`。
* **全格式即点即播（不轮播 · 默认静音）**：
  * **`Scene`（动态场景）**：通过内置 `webwallgl`（WebGL 实时渲染）直接运行本地 `scene.json / scene.pkg`，支持鼠标交互，加载异常自动降级内嵌视频或封面图。
  * **`Video`（视频）**：原生 HTTP 206 Range 流式播放（MP4 / WebM / MOV / M4V）。
  * **`Web`（网页）** & **`Image`（本地导入/静态图）**：直接拖入或点击「📁 导入」上传自定义图片/视频。
* **智能省电**：支持 `30 / 60 FPS` 上限切换；窗口最小化或切至后台时自动暂停渲染与视频解码。

### 3. 🧊 80+ FPS GPU 3D 空间视差与 VisionOS 镜面高光
* **全 GPU 合成零回流引擎**：背景舞台（`#ag-liquid-bg-stage`）采用扁平 `perspective(1200px) translate3d(...) rotateX/Y(...) scale(...)` 运动并自动计算防露黑边缩放倍率；UI 分层（侧边栏、对话区、悬浮输入卡、右侧辅助栏）采用独立 CSS `translate` 属性，**不触发父级包含块错位（原生下拉菜单/弹窗绝对不跑偏）**。
* **物理像素吸附（DPR Snapping）**：根据当前屏幕缩放比（如 `1.5x` / `2.0x`）自动将 UI 偏移量化到整数物理像素，高分屏下中英文与代码锐利不发虚。
* **VisionOS 跟随式镜面高光**：`.surface-composer` 边框与展开后的 `Switch` 抽屉内置跟随光标的径向高光与方向投影（作用域严格隔离在单卡片内，绝不触发 `:root` 全页重绘；Antigravity `2.36.0` `2560x1600` 实测从 `3.0 FPS` 优化至 **`82.8 FPS` / `12.1 ms`**）。
* **静止零耗电**：鼠标移出或窗口失焦后平滑回正并立即撤销 `will-change`、停止 `requestAnimationFrame`；支持可选的 **🪐 微重力呼吸漂浮** 与 4 套空间预设（`轻柔空间`、`VisionOS 悬浮`、`影院纯背景`、`微重力漂浮`）。

### 4. 🇨🇳 内置 1,860 词条界面中文汉化 (`i18n-engine.js`)
* **安全精确汉化**：集成源自 MIT 开源项目 [`Anarcadia/chuanban-antigravity-theme-patch`](https://github.com/Anarcadia/chuanban-antigravity-theme-patch) 的 1,860 条词库（[i18n/zh-CN.json](./i18n/zh-CN.json)），并支持在 [i18n/override.json](./i18n/override.json) 自定义个人词条覆盖。
* **代码与正文严格隔离**：自动跳过 `<pre>`、`<code>`、`.monaco-editor`、`.xterm`、`.prose`（AI 对话 Markdown 正文）、输入框与 `Switch` 控制面板自身，只汉化 IDE 导航与菜单控件。
* **无损热切换 & 自动共存**：通过 `WeakMap` 记忆英文原文，在 `Switch → 🫧 液态玻璃` 中可一键即时开关中英文；若检测到外部汉化补丁已运行，则自动退让避免重复翻译。

---

## 🚀 快速安装与使用 (Quick Start)

### 前置条件
* **操作系统**：Windows 10 / 11（CLI 与渲染核心亦支持跨平台扩展）
* **Node.js**：`>= 18.0.0`（官方安装包即可）
* **目标客户端**：Google Antigravity（已验证 `2.33.0 ~ 2.36.0+`）
* *（可选）* 本地安装 Steam 版 Wallpaper Engine（自动发现你的创意工坊壁纸；未安装也可直接导入本地图片或 MP4/WebM 视频）

### 第一步：安装依赖
```bash
git clone https://github.com/haoyu8717-ship-it/Antigravity-Liquid-Glass.git
cd Antigravity-Liquid-Glass
npm install
```

### 第二步：一键注入与开机原生挂载
* **方式 A（最简单）**：进入 `SkinManager/` 双击 **`skin_manager.bat`**（会自动检测并补装缺失的 `webwallgl` 依赖），按 `[2]` 启用皮肤！
* **方式 B（命令行）**：
```bash
# 启用皮肤 + 挂载 Electron 原生启动挂钩 + 启动本地壁纸服务
node SkinManager/cli.js enable

# 查看运行状态与壁纸库扫描数量
node SkinManager/cli.js status

# Antigravity 更新后一键修复挂钩与开机画面
node SkinManager/cli.js repair

# 停用皮肤并完整恢复官方原版界面与英文原文
node SkinManager/cli.js disable
```

启用后，打开 Antigravity 主界面右下角的 **`Switch`** 悬浮胶囊按钮即可使用 4 大页签：`🎬 壁纸库` · `🫧 液态玻璃` · `🧊 3D 空间` · `🎨 预设主题`。

---

## 📁 项目结构

```text
Antigravity-Liquid-Glass/
├── LICENSE                         # MIT 开源许可证
├── THIRD_PARTY_NOTICES.md          # 第三方 MIT 开源致谢与完整声明
├── README.md                       # 项目说明文档
├── CHANGELOG.md                    # 版本演进记录 (v1.0.0 ~ v2.2.0)
├── package.json                    # NPM 依赖 (webwallgl) 与快捷脚本
│
├── config/
│   └── config.example.json         # 默认脱敏配置模板
├── css/
│   ├── animation.css               # 3D 舞台透视、极光光团、Scrim 与性能模式
│   ├── glass.css                   # 核心设计 Token 与全容器透明化规则
│   ├── panels.css                  # 标题栏、侧边栏、对话区与编辑器磨砂覆盖
│   └── components.css              # VisionOS 镜面高光边框、输入卡与弹窗菜单
├── i18n/
│   ├── zh-CN.json                  # 1,860 词条界面汉化词典 (MIT)
│   └── override.json               # 自定义汉化词条覆盖入口
├── js/
│   ├── skin-engine.js              # 编译后核心引擎 (壁纸 / 玻璃 / 3D 空间)
│   ├── i18n-engine.js              # 非侵入式中文 UI 汉化运行时
│   └── switcher.js                 # Switch 悬浮四页签控制台
├── themes/                         # 内置预设主题配置 JSON
├── backgrounds/                    # 内置背景图与矢量素材
├── docs/                           # 安装、排障与主题 Schema 文档
├── screenshots/                    # 实机展示截图
└── SkinManager/
    ├── cli.js                      # 核心命令行工具
    ├── we_server.js                # 本机 Wallpaper Engine 发现与流媒体服务
    ├── native_hook.js              # Electron app.asar 原生自启与透明标题栏挂钩
    ├── splash_patcher.js           # 原生极光开机加载画面修补器
    ├── build_engine.js             # skin-engine.js 编译构建脚本
    ├── webwallgl/                  # WebWallGL 隔离沙盒渲染桥
    ├── skin_manager.bat            # Windows 一键交互菜单
    ├── skin_manager.py             # Python 控制台封装
    └── start_daemon_silent.vbs     # Windows 开机静默守护脚本
```

---

## 🙏 致谢与第三方声明 (Credits)

* **[`webwallgl`](https://www.npmjs.com/package/webwallgl) / [`elysia395/dsh-wallpaper-engine`](https://github.com/elysia395/dsh-wallpaper-engine)** (MIT License) —— 提供 Wallpaper Engine `Scene` 实时 WebGL 渲染引擎，以及自适应液态玻璃与多图层景深视差的设计灵感。
* **[`Anarcadia/chuanban-antigravity-theme-patch`](https://github.com/Anarcadia/chuanban-antigravity-theme-patch)** (MIT License) —— 提供高质量 1,860 词条 Antigravity `zh-CN` 界面汉化词库。

完整第三方许可原文见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

---

## ⚖️ 免责声明与开源许可
* 本项目为社区驱动的开源视觉增强工具，与 Google / Google Antigravity、Valve / Wallpaper Engine 无隶属或商业关系；库里主题中的队标与剪影仅作球迷非商业交流使用。
* 本项目基于 [MIT License](./LICENSE) 协议完全开源，欢迎 Star ⭐️、Fork 与 PR！
