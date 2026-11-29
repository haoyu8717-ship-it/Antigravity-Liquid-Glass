# 🎨 Theme Schema Specification

This document details the configuration parameters available for authoring custom Antigravity Liquid Glass themes.

---

## 📁 File Location
All theme definition files reside in the `themes/` directory as `<theme-id>.json`.

---

## 📐 Root Properties

| Property | Type | Required | Description | Example |
| :--- | :---: | :---: | :--- | :--- |
| `id` | `string` | **Yes** | Unique identifier (lowercase alphanumeric with hyphens) | `"ios-flow"` |
| `name` | `string` | **Yes** | Display name shown in the Switcher UI | `"原版 iOS 流光"` |
| `author` | `string` | No | Author name or handle | `"Antigravity Team"` |
| `version` | `string` | No | Theme version string | `"2.2.0"` |
| `description`| `string` | No | Short visual summary | `"Apple-inspired fluid ambient light"` |
| `wallpaper` | `string \| null` | No | Base64 data URL, relative path, or remote URL | `"url(...) \| null"` |
| `colors` | `object` | **Yes** | Color token palette | *See below* |
| `glass` | `object` | **Yes** | Glassmorphism parameters | *See below* |
| `animation` | `object` | **Yes** | Dynamic motion properties | *See below* |

---

## 🎨 Color Tokens (`colors`)

| Key | Format | Description |
| :--- | :--- | :--- |
| `accent` | Hex / RGB | Primary brand accent color (e.g. `#0071e3`, `#ffc72c`) |
| `accentForeground` | Hex / RGB | Text color placed on top of active accent elements |
| `accentGlow` | RGBA | Soft outer glow for buttons and focus rings |
| `background` | RGBA | Window-level semi-transparent canvas tint |
| `sidebar` | RGBA | Primary left activity / navigation sidebar background |
| `sidebarSecondary` | RGBA | Secondary panels, collapsible panes, and flyouts |
| `card` | RGBA | Message bubble and project card base background |
| `cardHover` | RGBA | Card hover highlight state background |
| `border` | RGBA | Subtle glass perimeter border color |
| `borderGlow` | RGBA | Active / focused border perimeter glow |
| `editor` | RGBA | Code editor surface tint (recommended: `>= 82%` opacity) |
| `terminal` | RGBA | Terminal emulator surface tint (recommended: `>= 88%` opacity) |
| `text` | Hex / RGB | Primary body font color |
| `textMuted` | Hex / RGB | Secondary metadata and muted label font color |
| `lightA` | RGBA | Wander Orb 1 ambient light radial gradient |
| `lightB` | RGBA | Wander Orb 2 ambient light radial gradient |
| `lightC` | RGBA | Wander Orb 3 ambient light radial gradient |
| `lightD` | RGBA | Wander Orb 4 ambient light radial gradient |

---

## 💎 Glassmorphism Tokens (`glass`)

| Key | Unit / Format | Description | Recommended Range |
| :--- | :--- | :--- | :--- |
| `blur` | `px` | Global window backdrop blur | `20px` ~ `36px` |
| `sidebarBlur` | `px` | Sidebar backdrop blur depth | `24px` ~ `40px` |
| `cardBlur` | `px` | Floating cards & dialogs blur | `16px` ~ `24px` |
| `editorBlur` | `px` | Code surface blur depth | `10px` ~ `18px` |
| `borderRadius` | `px` | Global corner curvature | `14px` ~ `22px` |
| `specularHighlight`| CSS Gradient | Top-left liquid gloss reflection | `linear-gradient(...)` |
| `shadow` | CSS Box Shadow | Deep diffuse shadow | `0 16px 48px rgba(0,0,0,0.45)` |

---

## 🌊 Animation Tokens (`animation`)

| Key | Unit / Format | Description |
| :--- | :--- | :--- |
| `speed` | Seconds (`s`) | Orbital drift duration for ambient light orbs (e.g. `"22s"`) |
| `breathingSpeed` | Seconds (`s`) | Ambient breathing glow cycle period (e.g. `"14s"`) |
| `glowIntensity` | Decimal Float | Multiplier for orb diffuse radius (e.g. `"1.0"`, `"1.2"`) |

---

## 🧪 Validating Your Theme
Run the validation and injection CLI:
```bash
node SkinManager/cli.js enable
```
Ensure that when switching to your theme, no console errors are emitted and text maintains WCAG AA contrast standards against frosted surfaces.
