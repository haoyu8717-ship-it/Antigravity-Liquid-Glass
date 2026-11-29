# 🤝 Contributing to Antigravity Liquid Glass

Thank you for your interest in contributing to **Antigravity Liquid Glass**! We welcome all community members to submit bug reports, feature requests, UI improvements, and custom theme presets.

---

## 📋 Table of Contents
1. [Code of Conduct](#code-of-conduct)
2. [How to Contribute Custom Themes](#how-to-contribute-custom-themes)
3. [Theme JSON Schema Guide](#theme-json-schema-guide)
4. [Development & Local Testing](#development--local-testing)
5. [Submitting a Pull Request](#submitting-a-pull-request)
6. [Design & Performance Principles](#design--performance-principles)

---

## 🕊️ Code of Conduct
Please be respectful, constructive, and inclusive to all community members and contributors.

---

## 🎨 How to Contribute Custom Themes

Adding a new theme preset to Antigravity Liquid Glass is easy and purely declarative:

1. Create a new file in `themes/<theme-id>.json`.
2. Ensure your theme complies with the **Theme JSON Schema** below.
3. Test your theme locally using the `SkinManager` CLI:
   ```bash
   node SkinManager/cli.js enable
   ```
4. Verify that text contrast, code block readability, and window controls remain razor-sharp.
5. Submit a Pull Request containing your theme JSON and an optional preview screenshot.

---

## 📐 Theme JSON Schema Guide

Each theme preset must implement the following structure:

```json
{
  "id": "my-theme",
  "name": "My Custom Glass",
  "author": "YourName",
  "version": "1.0.0",
  "description": "Short description of the theme visual style",
  "wallpaper": null,
  "colors": {
    "accent": "#0071e3",
    "accentForeground": "#ffffff",
    "accentGlow": "rgba(0, 113, 227, 0.55)",
    "background": "rgba(8, 12, 22, 0.38)",
    "sidebar": "rgba(14, 20, 36, 0.48)",
    "sidebarSecondary": "rgba(22, 32, 56, 0.35)",
    "card": "rgba(255, 255, 255, 0.06)",
    "cardHover": "rgba(255, 255, 255, 0.12)",
    "border": "rgba(255, 255, 255, 0.09)",
    "borderGlow": "rgba(0, 113, 227, 0.35)",
    "editor": "rgba(10, 15, 26, 0.82)",
    "terminal": "rgba(7, 11, 20, 0.88)",
    "text": "#ffffff",
    "textMuted": "#94a3b8",
    "lightA": "rgba(0, 113, 227, 0.55)",
    "lightB": "rgba(139, 92, 246, 0.45)",
    "lightC": "rgba(56, 189, 248, 0.40)",
    "lightD": "rgba(236, 72, 153, 0.28)"
  },
  "glass": {
    "blur": "28px",
    "sidebarBlur": "36px",
    "cardBlur": "20px",
    "editorBlur": "14px",
    "borderRadius": "18px",
    "specularHighlight": "linear-gradient(135deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.02) 100%)",
    "shadow": "0 16px 48px 0 rgba(0, 0, 0, 0.45)"
  },
  "animation": {
    "speed": "22s",
    "breathingSpeed": "14s",
    "glowIntensity": "1.2"
  }
}
```

---

## 🛠️ Development & Local Testing

### Prerequisites
* Windows 10/11 (or macOS / Linux with Electron remote debugging port enabled)
* Node.js v18.0.0 or higher
* Google Antigravity IDE

### Workflow
1. Fork and clone the repository:
   ```bash
   git clone https://github.com/haoyu8717-ship-it/Antigravity-Liquid-Glass.git
   cd Antigravity-Liquid-Glass
   ```
2. Start Antigravity IDE.
3. Build and test changes:
   ```bash
   # Recompile runtime bundle
   node SkinManager/build_engine.js

   # Inject into live Antigravity window
   node SkinManager/cli.js enable
   ```
4. Verify theme switching and floating `Switch` trigger button.

---

## 🚀 Submitting a Pull Request

1. Create a feature branch:
   ```bash
   git checkout -b feature/my-new-theme
   ```
2. Commit your changes with a clear commit message:
   ```bash
   git commit -m "feat(themes): add cyberpunk neon liquid glass preset"
   ```
3. Push to your branch and open a Pull Request against `main`.
4. Include a screenshot of the theme active inside Antigravity.

---

## 💡 Design & Performance Principles

1. **Readability First**: Never sacrifice text or code clarity for glass effects. Code blocks and terminal surfaces must maintain dark frosted opacity (`>= 82%`) to ensure high contrast.
2. **GPU Friendly**: Animations must exclusively use `transform` and `opacity` to avoid layout re-calculations.
3. **Zero Core File Tampering**: Never touch `app.asar`, `Antigravity.exe`, or system binaries. All adaptations must remain within user space and dynamic injection.
