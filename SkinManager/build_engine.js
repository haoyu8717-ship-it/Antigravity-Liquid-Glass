const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const BG_DIR = path.join(ROOT_DIR, 'backgrounds');

const curryB64 = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(BG_DIR, 'curry.jpg')).toString('base64');
const landB64 = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(BG_DIR, 'landscape.jpg')).toString('base64');

const engineCode = `/**
 * Antigravity Liquid Glass - Skin Engine Core (v2.2.0)
 * Features: True Wallpaper Blending + Native Titlebar Transparency + Real-time Customizer
 */
(function () {
  // Tear down any previous engine observers & global listeners so hot-reloads never stack
  try { window.__AG_DOM_OBSERVER__?.disconnect?.(); } catch (_) {}
  try { window.__AG_ENGINE_ABORT__?.abort?.(); } catch (_) {}
  try { window.__AG_PARALLAX_CLEANUP__?.(); } catch (_) {}
  const engineAbort = typeof AbortController !== 'undefined' ? new AbortController() : null;
  if (engineAbort) window.__AG_ENGINE_ABORT__ = engineAbort;
  const listenerOpts = engineAbort ? { signal: engineAbort.signal } : undefined;
  const passiveOpts = engineAbort ? { passive: true, signal: engineAbort.signal } : { passive: true };

  // Built-in Wallpapers (Base64 for 100% CORS-safe instant rendering)
  const WALLPAPERS = {
    curry: ${JSON.stringify(curryB64)},
    landscape: ${JSON.stringify(landB64)}
  };

  // Embedded Theme Definitions for 1.0.3
  const THEMES = {
    'ios-flow': {
      id: 'ios-flow',
      name: '原版 iOS 流光',
      wallpaper: null,
      colors: {
        accent: '#0071e3',
        accentForeground: '#ffffff',
        accentGlow: 'rgba(0, 113, 227, 0.55)',
        background: 'rgba(8, 12, 22, 0.38)',
        sidebar: 'rgba(14, 20, 36, 0.48)',
        sidebarSecondary: 'rgba(22, 32, 56, 0.35)',
        card: 'rgba(255, 255, 255, 0.06)',
        cardHover: 'rgba(255, 255, 255, 0.12)',
        border: 'rgba(255, 255, 255, 0.08)',
        borderGlow: 'rgba(0, 113, 227, 0.35)',
        editor: 'rgba(10, 15, 26, 0.82)',
        terminal: 'rgba(7, 11, 20, 0.88)',
        text: '#ffffff',
        textMuted: '#94a3b8',
        lightA: 'rgba(0, 113, 227, 0.55)',
        lightB: 'rgba(139, 92, 246, 0.45)',
        lightC: 'rgba(56, 189, 248, 0.40)',
        lightD: 'rgba(236, 72, 153, 0.28)'
      },
      glass: {
        blur: '28px',
        sidebarBlur: '36px',
        cardBlur: '20px',
        editorBlur: '14px',
        borderRadius: '18px',
        specularHighlight: 'linear-gradient(135deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.02) 100%)',
        shadow: '0 16px 48px 0 rgba(0, 0, 0, 0.45)'
      },
      animation: {
        speed: '22s',
        breathingSpeed: '14s',
        glowIntensity: '1.2'
      }
    },
    'landscape': {
      id: 'landscape',
      name: '自然风景',
      wallpaper: WALLPAPERS.landscape,
      colors: {
        accent: '#10b981',
        accentForeground: '#ffffff',
        accentGlow: 'rgba(16, 185, 129, 0.50)',
        background: 'rgba(6, 10, 18, 0.35)',
        sidebar: 'rgba(8, 14, 26, 0.45)',
        sidebarSecondary: 'rgba(14, 24, 40, 0.32)',
        card: 'rgba(255, 255, 255, 0.05)',
        cardHover: 'rgba(255, 255, 255, 0.12)',
        border: 'rgba(255, 255, 255, 0.07)',
        borderGlow: 'rgba(16, 185, 129, 0.35)',
        editor: 'rgba(6, 12, 20, 0.82)',
        terminal: 'rgba(4, 8, 14, 0.88)',
        text: '#f8fafc',
        textMuted: '#a7f3d0',
        lightA: 'rgba(244, 63, 94, 0.45)',
        lightB: 'rgba(16, 185, 129, 0.40)',
        lightC: 'rgba(139, 92, 246, 0.35)',
        lightD: 'rgba(251, 146, 60, 0.28)'
      },
      glass: {
        blur: '24px',
        sidebarBlur: '30px',
        cardBlur: '18px',
        editorBlur: '14px',
        borderRadius: '18px',
        specularHighlight: 'linear-gradient(135deg, rgba(255, 255, 255, 0.30) 0%, rgba(16, 185, 129, 0.05) 100%)',
        shadow: '0 16px 48px 0 rgba(0, 0, 0, 0.45)'
      },
      animation: {
        speed: '24s',
        breathingSpeed: '14s',
        glowIntensity: '1.0'
      }
    },
    'curry': {
      id: 'curry',
      name: '库里 30',
      wallpaper: WALLPAPERS.curry,
      colors: {
        accent: '#ffc72c',
        accentForeground: '#091224',
        accentGlow: 'rgba(255, 199, 44, 0.60)',
        background: 'rgba(5, 10, 22, 0.35)',
        sidebar: 'rgba(8, 16, 34, 0.45)',
        sidebarSecondary: 'rgba(14, 24, 52, 0.32)',
        card: 'rgba(255, 255, 255, 0.05)',
        cardHover: 'rgba(255, 199, 44, 0.15)',
        border: 'rgba(255, 255, 255, 0.08)',
        borderGlow: 'rgba(255, 199, 44, 0.45)',
        editor: 'rgba(6, 11, 24, 0.82)',
        terminal: 'rgba(4, 8, 18, 0.88)',
        text: '#ffffff',
        textMuted: '#93c5fd',
        lightA: 'rgba(29, 66, 138, 0.55)',
        lightB: 'rgba(255, 199, 44, 0.45)',
        lightC: 'rgba(37, 99, 235, 0.40)',
        lightD: 'rgba(245, 158, 11, 0.30)'
      },
      glass: {
        blur: '24px',
        sidebarBlur: '30px',
        cardBlur: '18px',
        editorBlur: '14px',
        borderRadius: '18px',
        specularHighlight: 'linear-gradient(135deg, rgba(255, 199, 44, 0.35) 0%, rgba(255, 255, 255, 0.04) 100%)',
        shadow: '0 16px 48px 0 rgba(0, 0, 0, 0.45)'
      },
      animation: {
        speed: '20s',
        breathingSpeed: '12s',
        glowIntensity: '1.1'
      }
    },
    'liquid-glass': {
      id: 'liquid-glass',
      name: 'Liquid Glass',
      wallpaper: null,
      colors: {
        accent: '#67e8f9',
        accentForeground: '#0f172a',
        accentGlow: 'rgba(103, 232, 249, 0.55)',
        background: 'rgba(8, 12, 22, 0.40)',
        sidebar: 'rgba(14, 20, 36, 0.50)',
        sidebarSecondary: 'rgba(20, 30, 50, 0.38)',
        card: 'rgba(255, 255, 255, 0.08)',
        cardHover: 'rgba(255, 255, 255, 0.14)',
        border: 'rgba(255, 255, 255, 0.12)',
        borderGlow: 'rgba(255, 255, 255, 0.45)',
        editor: 'rgba(9, 13, 24, 0.82)',
        terminal: 'rgba(6, 10, 18, 0.88)',
        text: '#ffffff',
        textMuted: '#cbd5e1',
        lightA: 'rgba(56, 189, 248, 0.50)',
        lightB: 'rgba(192, 132, 252, 0.42)',
        lightC: 'rgba(255, 255, 255, 0.35)',
        lightD: 'rgba(34, 211, 238, 0.35)'
      },
      glass: {
        blur: '32px',
        sidebarBlur: '38px',
        cardBlur: '22px',
        editorBlur: '14px',
        borderRadius: '18px',
        specularHighlight: 'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.05) 100%)',
        shadow: '0 18px 52px 0 rgba(0, 0, 0, 0.50)'
      },
      animation: {
        speed: '20s',
        breathingSpeed: '12s',
        glowIntensity: '1.2'
      }
    },
    'custom': {
      id: 'custom',
      name: '自定义主题',
      wallpaper: null,
      colors: {
        accent: '#a855f7',
        accentForeground: '#ffffff',
        accentGlow: 'rgba(168, 85, 247, 0.45)',
        background: 'rgba(12, 14, 28, 0.45)',
        sidebar: 'rgba(16, 20, 36, 0.52)',
        sidebarSecondary: 'rgba(24, 30, 52, 0.38)',
        card: 'rgba(255, 255, 255, 0.05)',
        cardHover: 'rgba(255, 255, 255, 0.12)',
        border: 'rgba(255, 255, 255, 0.08)',
        borderGlow: 'rgba(168, 85, 247, 0.35)',
        editor: 'rgba(10, 14, 24, 0.84)',
        terminal: 'rgba(7, 10, 18, 0.88)',
        text: '#ffffff',
        textMuted: '#94a3b8',
        lightA: 'rgba(168, 85, 247, 0.45)',
        lightB: 'rgba(59, 130, 246, 0.38)',
        lightC: 'rgba(236, 72, 153, 0.30)',
        lightD: 'rgba(16, 185, 129, 0.25)'
      },
      glass: {
        blur: '28px',
        sidebarBlur: '32px',
        cardBlur: '18px',
        editorBlur: '14px',
        borderRadius: '18px',
        specularHighlight: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.02) 100%)',
        shadow: '0 14px 44px 0 rgba(0, 0, 0, 0.50)'
      },
      animation: {
        speed: '22s',
        breathingSpeed: '14s',
        glowIntensity: '1.0'
      }
    }
  };

  // Load user custom preferences from localStorage if exists
  try {
    const savedCustom = localStorage.getItem('ag_custom_theme_config');
    if (savedCustom) {
      const parsed = JSON.parse(savedCustom);
      Object.assign(THEMES['custom'], parsed);
    }
    const savedCustomBg = localStorage.getItem('ag_custom_bg');
    if (savedCustomBg) {
      THEMES['custom'].wallpaper = savedCustomBg;
    }
  } catch (e) {}

  // 1. Apply Transparent Windows Caption Buttons Overlay
  function applyTransparentTitleBar() {
    try {
      if (window.electronNative && window.electronNative.setTitleBarOverlay) {
        window.electronNative.setTitleBarOverlay({
          color: '#00000000',
          symbolColor: '#ffffff',
          height: 35
        });
      }
    } catch (e) {}
  }

  // 2. Mount Background Container & 3D Perspective Stage (safe live upgrade without reloading playing media)
  function mountBackground() {
    let bgContainer = document.getElementById('ag-liquid-background');
    if (!bgContainer) {
      bgContainer = document.createElement('div');
      bgContainer.id = 'ag-liquid-background';
      bgContainer.innerHTML = \`
        <div id="ag-liquid-bg-stage">
          <div id="ag-liquid-bg-image"></div>
          <video id="ag-liquid-bg-video" autoplay loop muted playsinline></video>
          <iframe id="ag-liquid-bg-live" allow="autoplay"></iframe>
          <div class="ag-orb ag-orb-1"></div>
          <div class="ag-orb ag-orb-2"></div>
          <div class="ag-orb ag-orb-3"></div>
          <div class="ag-orb ag-orb-4"></div>
        </div>
        <div id="ag-liquid-scrim"></div>
        <div id="ag-liquid-vignette"></div>
      \`;
      document.body.prepend(bgContainer);
      return;
    }

    let stage = document.getElementById('ag-liquid-bg-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'ag-liquid-bg-stage';
      bgContainer.prepend(stage);
      const ids = ['ag-liquid-bg-image', 'ag-liquid-bg-video', 'ag-liquid-bg-live'];
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) stage.appendChild(el);
      });
      Array.from(bgContainer.querySelectorAll('.ag-orb')).forEach(orb => stage.appendChild(orb));
    }

    const imgEl = document.getElementById('ag-liquid-bg-image');
    if (!document.getElementById('ag-liquid-bg-video')) {
      const v = document.createElement('video');
      v.id = 'ag-liquid-bg-video';
      v.autoplay = true;
      v.loop = true;
      v.muted = true;
      v.playsInline = true;
      if (imgEl && imgEl.nextSibling) stage.insertBefore(v, imgEl.nextSibling);
      else stage.prepend(v);
    }
    if (!document.getElementById('ag-liquid-bg-live')) {
      const f = document.createElement('iframe');
      f.id = 'ag-liquid-bg-live';
      f.setAttribute('allow', 'autoplay');
      const vidEl = document.getElementById('ag-liquid-bg-video');
      if (vidEl && vidEl.nextSibling) stage.insertBefore(f, vidEl.nextSibling);
      else stage.prepend(f);
    }
    if (!document.getElementById('ag-liquid-scrim')) {
      const sc = document.createElement('div');
      sc.id = 'ag-liquid-scrim';
      const vig = document.getElementById('ag-liquid-vignette');
      if (vig) bgContainer.insertBefore(sc, vig);
      else bgContainer.appendChild(sc);
    }
  }

  // 3. Generate CSS Variables from Theme & Update Wallpaper
  function applyThemeVars(theme) {
    let styleTag = document.getElementById('ag-theme-dynamic-vars');
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = 'ag-theme-dynamic-vars';
      document.head.appendChild(styleTag);
    }

    const c = theme.colors;
    const g = theme.glass;
    const a = theme.animation;

    styleTag.textContent = \`
      :root, html, body, .dark, .dark-theme, .theme-dark, .theme-standalone, .theme-standalone.dark.dark-theme.theme-dark, .agy-shell, .agy-shell.bg-background {
        --ag-glass-bg: \${c.background};
        --ag-glass-sidebar: \${c.sidebar};
        --ag-glass-sidebar-secondary: \${c.sidebarSecondary};
        --ag-glass-card: \${c.card};
        --sidebar: \${c.sidebar} !important;
        --card: \${c.card} !important;
        --background: \${c.background} !important;
        --ag-glass-card-hover: \${c.cardHover};
        --ag-glass-border: \${c.border};
        --ag-glass-border-glow: \${c.borderGlow};
        --ag-glass-editor: \${c.editor};
        --ag-glass-terminal: \${c.terminal};
        
        --ag-glass-blur: \${g.blur};
        --ag-glass-sidebar-blur: \${g.sidebarBlur};
        --ag-glass-card-blur: \${g.cardBlur};
        --ag-glass-editor-blur: \${g.editorBlur};
        --ag-border-radius: \${g.borderRadius};
        --ag-specular: \${g.specularHighlight};
        --ag-glass-shadow: \${g.shadow};
        
        --ag-accent: \${c.accent};
        --ag-accent-glow: \${c.accentGlow};
        --ag-text: \${c.text};
        --ag-text-muted: \${c.textMuted};

        --ag-light-a: \${c.lightA};
        --ag-light-b: \${c.lightB};
        --ag-light-c: \${c.lightC};
        --ag-light-d: \${c.lightD};

        --ag-anim-speed: \${a.speed};
        --ag-breath-speed: \${a.breathingSpeed};
        --ag-glow-intensity: \${a.glowIntensity};
      }
    \`;

    // Apply Wallpaper Blending (skip overriding if Wallpaper Engine active)
    const bgImg = document.getElementById('ag-liquid-bg-image');
    if (bgImg && !document.body.classList.contains('ag-we-active')) {
      if (theme.wallpaper) {
        bgImg.style.backgroundImage = 'url(' + theme.wallpaper + ')';
        bgImg.style.opacity = '0.78';
        bgImg.style.filter = 'blur(0.5px)';
        bgImg.style.display = 'block';
      } else {
        bgImg.style.backgroundImage = 'none';
        bgImg.style.opacity = '0';
        bgImg.style.display = 'none';
      }
    }

    // Update dynamic orbs
    const orb1 = document.querySelector('.ag-orb-1');
    const orb2 = document.querySelector('.ag-orb-2');
    const orb3 = document.querySelector('.ag-orb-3');
    const orb4 = document.querySelector('.ag-orb-4');

    if (orb1) orb1.style.background = \`radial-gradient(circle, \${c.lightA} 0%, transparent 68%)\`;
    if (orb2) orb2.style.background = \`radial-gradient(circle, \${c.lightB} 0%, transparent 68%)\`;
    if (orb3) orb3.style.background = \`radial-gradient(circle, \${c.lightC} 0%, transparent 68%)\`;
    if (orb4) orb4.style.background = \`radial-gradient(circle, \${c.lightD} 0%, transparent 68%)\`;
  }

  // 4. Curry Brand & NBA Sidebar Elements (Exclusive to curry theme - CSS hide when toggled off so observer never flickers)
  function updateCurrySidebarElements(isCurry) {
    const shouldHide = !isCurry;
    if (document.body.classList.contains('ag-hide-curry-sidebar') !== shouldHide) {
      document.body.classList.toggle('ag-hide-curry-sidebar', shouldHide);
    }
    if (!isCurry) {
      return;
    }

    const sidebar = document.querySelector('div.h-full.w-full.flex.flex-col.pb-2.bg-sidebar');
    if (!sidebar) return;

    // A. Mount Curry Brand x NBA Header Badge in navGroup (above New Conversation)
    const navGroup = sidebar.querySelector('div.px-2 > div.flex.flex-col');
    if (navGroup && !document.getElementById('ag-curry-header-badge')) {
      const curryBadge = document.createElement('div');
      curryBadge.id = 'ag-curry-header-badge';
      curryBadge.style.cssText = \`
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: 100%;
        margin: 0 0 10px 0;
        padding: 8px 10px;
        background: linear-gradient(135deg, rgba(29, 66, 138, 0.55) 0%, rgba(14, 24, 52, 0.70) 50%, rgba(255, 199, 44, 0.16) 100%);
        border: 1px solid rgba(255, 199, 44, 0.45);
        border-radius: 14px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.40), 0 0 16px rgba(255, 199, 44, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.35);
        backdrop-filter: blur(14px);
        box-sizing: border-box;
      \`;
      curryBadge.innerHTML = \`
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
          <div style="display:flex;align-items:center;gap:8px;">
            <!-- UA Curry Brand Monogram / Splash Icon -->
            <div style="width:26px;height:26px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(255,199,44,0.30) 0%,rgba(29,66,138,0.50) 100%);border:1px solid rgba(255,199,44,0.55);border-radius:8px;box-shadow:0 0 12px rgba(255,199,44,0.40);flex-shrink:0;">
              <svg viewBox="0 0 32 32" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 21 C6 13 10 7 17 5 C14 8 14 12 17 14 C20 16 23 14 24 11 C23 15 21 19 17 21 C13 23 9 23 7 21 Z" fill="#ffc72c" />
                <path d="M16 4.5 C18 2.5 21 2.5 23 3.5 C21 4.5 20 7.5 21 9.5 C19 7.5 17 6.5 16 4.5 Z" fill="#ffc72c" />
                <path d="M22 6.5 C24 5.5 26 5.5 28 6.5 C26 7.5 25 9.5 25 11.5 C24 9.5 23 8.5 22 6.5 Z" fill="#ffc72c" />
              </svg>
            </div>
            <div style="display:flex;flex-direction:column;line-height:1.2;">
              <div style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-size:11px;font-weight:800;color:#ffffff;display:flex;align-items:center;gap:4px;letter-spacing:0.4px;">
                <span>CURRY BRAND</span>
                <span style="color:#ffc72c;font-size:9px;text-shadow:0 0 6px rgba(255,199,44,0.6);">★★★★</span>
              </div>
              <div style="font-size:9px;font-weight:700;color:#93c5fd;letter-spacing:0.5px;">WARRIORS · #30 · CHEF</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:5px;">
            <!-- Official NBA Jerry West Silhouette Logo Badge -->
            <svg viewBox="0 0 42 100" xmlns="http://www.w3.org/2000/svg" style="width:12px;height:23px;border-radius:2px;overflow:hidden;box-shadow:0 0 8px rgba(0,113,227,0.6);border:1px solid rgba(255,255,255,0.35);flex-shrink:0;">
              <rect width="21" height="100" fill="#1d428a" />
              <rect x="21" width="21" height="100" fill="#c8102e" />
              <path d="M22 18 C24.5 18 26.5 16 26.5 13.5 C26.5 11 24.5 9 22 9 C19.5 9 17.5 11 17.5 13.5 C17.5 16 19.5 18 22 18 Z M29 30 C27.5 27 24 25.5 20.5 25.5 C17 25.5 14.5 27 13.5 29.5 L12 40 C11 42.5 12.5 44 15 44 L17 44 L15 58 L12 72 L17.5 72 L21 57 L22.5 72 L28 72 L25 53 L27 46 L31.5 37 C32.5 35 31.5 32 29 30 Z M10.5 52 C12.4 52 14 50.4 14 48.5 C14 46.6 12.4 45 10.5 45 C8.6 45 7 46.6 7 48.5 C7 50.4 8.6 52 10.5 52 Z" fill="#ffffff" />
            </svg>
          </div>
        </div>
        <!-- 3-Point King Stats Pill with Basketball Icon -->
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:3px 8px;background:rgba(255,199,44,0.12);border:1px solid rgba(255,199,44,0.28);border-radius:8px;">
          <div style="display:flex;align-items:center;gap:6px;">
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;">
              <circle cx="8" cy="8" r="7" stroke="#ffc72c" stroke-width="1.2" fill="rgba(255,199,44,0.2)"/>
              <line x1="8" y1="1" x2="8" y2="15" stroke="#ffc72c" stroke-width="0.9"/>
              <line x1="1" y1="8" x2="15" y2="8" stroke="#ffc72c" stroke-width="0.9"/>
              <path d="M3.2 3.2 C6 5.5 6 10.5 3.2 12.8" stroke="#ffc72c" stroke-width="0.9"/>
              <path d="M12.8 3.2 C10 5.5 10 10.5 12.8 12.8" stroke="#ffc72c" stroke-width="0.9"/>
            </svg>
            <span style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;font-size:9.5px;font-weight:700;color:#ffc72c;letter-spacing:0.3px;">3PT KING · 3,750+ 3PM</span>
          </div>
          <span style="font-size:9px;font-weight:700;color:#93c5fd;letter-spacing:0.5px;">SPLASH 💦</span>
        </div>
      \`;
      navGroup.prepend(curryBadge);
    }

    // B. Mount 3-Point Court Divider directly above conversation items
    const listContainer = sidebar.querySelector('div.flex-1.min-h-0');
    if (listContainer) {
      if (!document.getElementById('ag-curry-court-divider')) {
        const courtDivider = document.createElement('div');
        courtDivider.id = 'ag-curry-court-divider';
        courtDivider.style.cssText = \`
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          width: calc(100% - 16px);
          margin: 6px 8px 8px 8px;
          padding: 4px 8px;
          background: linear-gradient(90deg, transparent 0%, rgba(255, 199, 44, 0.12) 50%, transparent 100%);
          border-top: 1px dashed rgba(255, 199, 44, 0.35);
          border-bottom: 1px dashed rgba(255, 199, 44, 0.35);
          border-radius: 6px;
          box-sizing: border-box;
          white-space: nowrap;
          overflow: hidden;
        \`;
        courtDivider.innerHTML = \`
          <svg viewBox="0 0 24 14" width="16" height="10" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;">
            <path d="M2 12 L6 12 C10 12 12 3 12 2 C12 3 14 12 18 12 L22 12" stroke="#ffc72c" stroke-width="1.2" stroke-linecap="round"/>
            <circle cx="12" cy="11" r="2" fill="#ffc72c"/>
          </svg>
          <span style="font-size:9px;font-weight:800;color:#ffc72c;letter-spacing:0.8px;">🏀 3-POINT TERRITORY · SPLASH ZONE</span>
        \`;
        listContainer.prepend(courtDivider);
      }

      // C. Mount Upgraded Watermark with Court & 3-Point Splash
      if (!document.getElementById('ag-curry-watermark')) {
        const watermark = document.createElement('div');
        watermark.id = 'ag-curry-watermark';
        watermark.style.cssText = \`
          position: absolute;
          bottom: 35px;
          left: 50%;
          transform: translateX(-50%);
          width: 230px;
          height: 140px;
          pointer-events: none;
          z-index: 0;
          opacity: 0.20;
          filter: drop-shadow(0 0 16px rgba(255, 199, 44, 0.45));
        \`;
        watermark.innerHTML = \`
          <svg viewBox="0 0 220 135" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
            <!-- Basketball Court 3-Point Arc -->
            <path d="M15 125 L15 95 C15 35 70 15 110 15 C150 15 205 35 205 95 L205 125" stroke="#ffc72c" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
            <!-- Free Throw Key & Lane -->
            <rect x="75" y="70" width="70" height="55" stroke="#1d428a" stroke-width="1.5" fill="none"/>
            <circle cx="110" cy="70" r="22" stroke="#ffc72c" stroke-width="1.4" fill="none"/>
            
            <!-- Basketball Hoop & Net -->
            <line x1="95" y1="26" x2="125" y2="26" stroke="#ffffff" stroke-width="2"/>
            <ellipse cx="110" cy="27" rx="10" ry="4" stroke="#ffc72c" stroke-width="1.6" fill="none"/>
            <path d="M100 27 L104 42 L110 27 L116 42 L120 27" stroke="#ffffff" stroke-width="1" fill="none"/>
            
            <!-- Swishing Basketball -->
            <circle cx="110" cy="18" r="9" stroke="#ffc72c" stroke-width="1.2" fill="rgba(255,199,44,0.25)"/>
            <path d="M101 18 Q110 14 119 18" stroke="#ffc72c" stroke-width="0.8"/>
            <line x1="110" y1="9" x2="110" y2="27" stroke="#ffc72c" stroke-width="0.8"/>

            <!-- Splash droplets -->
            <circle cx="94" cy="14" r="1.5" fill="#ffc72c"/>
            <circle cx="126" cy="14" r="1.5" fill="#ffc72c"/>
            <circle cx="110" cy="5" r="1.2" fill="#ffc72c"/>

            <!-- Typography -->
            <text x="110" y="88" text-anchor="middle" font-family="'Impact', 'Arial Black', sans-serif" font-size="26" font-weight="900" fill="#ffc72c" letter-spacing="3">SC30</text>
            <text x="110" y="102" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="8.5" font-weight="800" fill="#93c5fd" letter-spacing="2">GREATEST SHOOTER</text>
            <text x="110" y="115" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="8" font-weight="700" fill="#ffc72c" letter-spacing="1.5">NIGHT NIGHT 😴</text>
          </svg>
        \`;
        listContainer.style.position = 'relative';
        listContainer.appendChild(watermark);
      }
    }
  }

  // 5. Theme Switcher API
  function switchTheme(themeId) {
    const theme = THEMES[themeId] || THEMES['ios-flow'];
    window.__AG_CURRENT_THEME__ = theme.id;
    document.body.dataset.agTheme = theme.id;
    document.documentElement.dataset.agTheme = theme.id;
    try {
      localStorage.setItem('ag_active_theme', theme.id);
    } catch (e) {}

    applyThemeVars(theme);
    applyTransparentTitleBar();
    updateCurrySidebarElements(theme.id === 'curry');
    window.dispatchEvent(new CustomEvent('ag-theme-changed', { detail: { themeId: theme.id, theme } }));
    console.log('[Liquid Glass] Theme switched to:', theme.name);
  }

  // 6. Performance Mode API (Lag-free)
  function setPerformanceMode(enabled) {
    if (enabled) {
      document.body.classList.add('ag-performance-mode');
    } else {
      document.body.classList.remove('ag-performance-mode');
    }
    try {
      localStorage.setItem('ag_performance_mode', enabled ? 'true' : 'false');
    } catch (e) {}
    if (typeof window.__AG_PARALLAX_SYNC__ === 'function') {
      window.__AG_PARALLAX_SYNC__(enabled);
    }
    console.log('[Liquid Glass] Performance mode:', enabled ? 'Enabled' : 'Disabled');
  }

  // 7. Customizer API
  function updateCustomTheme(options) {
    const custom = THEMES['custom'];
    if (options.accent) {
      custom.colors.accent = options.accent;
      custom.colors.accentGlow = options.accent + '88';
      custom.colors.borderGlow = options.accent + '66';
      custom.colors.lightA = options.accent + '77';
    }
    if (options.blur) {
      custom.glass.blur = options.blur + 'px';
      custom.glass.sidebarBlur = (parseInt(options.blur) + 6) + 'px';
    }
    if (options.opacity) {
      const op = parseInt(options.opacity) / 100;
      custom.colors.background = 'rgba(8, 12, 24, ' + (op * 0.7).toFixed(2) + ')';
      custom.colors.sidebar = 'rgba(12, 18, 36, ' + (op * 0.9).toFixed(2) + ')';
    }
    if (options.glow) {
      custom.animation.glowIntensity = (parseInt(options.glow) / 100).toFixed(1);
    }
    if (options.radius) {
      custom.glass.borderRadius = options.radius + 'px';
    }
    if (options.wallpaper !== undefined) {
      custom.wallpaper = options.wallpaper;
      try {
        if (options.wallpaper) {
          localStorage.setItem('ag_custom_bg', options.wallpaper);
        } else {
          localStorage.removeItem('ag_custom_bg');
        }
      } catch (e) {}
    }

    try {
      localStorage.setItem('ag_custom_theme_config', JSON.stringify(custom));
    } catch (e) {}

    if (window.__AG_CURRENT_THEME__ === 'custom') {
      applyThemeVars(custom);
    }
  }

  // ==========================================================================
  // 8. Wallpaper Engine Live Integration & Adaptive Liquid Glass (v2.0.0)
  // ==========================================================================
  const GLASS_PRESETS = {
    'crystal': {
      id: 'crystal',
      name: '通透水晶',
      desc: '高透清晰 · 完整展现壁纸动态细节',
      scrimOpacity: 0.16,
      wallpaperBlur: 0,
      glassBlur: 20,
      glassOpacity: 0.34,
      borderRadius: 18,
      mainTint: 0.10
    },
    'apple-frosted': {
      id: 'apple-frosted',
      name: 'iOS 柔光磨砂',
      desc: '经典果味 · 柔和磨砂与文字高对比',
      scrimOpacity: 0.24,
      wallpaperBlur: 2,
      glassBlur: 32,
      glassOpacity: 0.48,
      borderRadius: 20,
      mainTint: 0.18
    },
    'cinema-dark': {
      id: 'cinema-dark',
      name: '深邃暗夜护眼',
      desc: '护眼压暗 · 强光壁纸下编码清晰舒适',
      scrimOpacity: 0.44,
      wallpaperBlur: 3,
      glassBlur: 24,
      glassOpacity: 0.58,
      borderRadius: 16,
      mainTint: 0.30
    },
    'pure-view': {
      id: 'pure-view',
      name: '极致观影无遮',
      desc: '超薄轻纱 · 几乎无遮挡沉浸式赏画',
      scrimOpacity: 0.06,
      wallpaperBlur: 0,
      glassBlur: 12,
      glassOpacity: 0.22,
      borderRadius: 18,
      mainTint: 0.05
    }
  };

  let activeWeWallpaper = null;
  let activeWeGlassPreset = 'crystal';
  let wePaused = false;
  let weWindowHidden = false;
  let weAssetsAvailable = true;
  let weStatusText = '';
  let weGlassSettings = {
    scrimOpacity: 0.16,
    wallpaperBlur: 0,
    glassBlur: 20,
    glassOpacity: 0.34,
    borderRadius: 18,
    accent: '#ffc72c',
    fpsCap: 30,
    pauseOnHidden: true,
    showOrbs: false,
    keepCurrySidebar: true,
    mainTint: 0.10
  };

  try {
    const savedPreset = localStorage.getItem('ag_we_glass_preset');
    if (savedPreset && GLASS_PRESETS[savedPreset]) activeWeGlassPreset = savedPreset;
    const savedGlass = localStorage.getItem('ag_we_glass_settings');
    if (savedGlass) Object.assign(weGlassSettings, JSON.parse(savedGlass));
  } catch (e) {}

  function getWeOrigin() {
    return window.__AG_WE_ORIGIN__ || 'http://127.0.0.1:18731';
  }

  function resolveMediaUrl(u) {
    if (!u) return '';
    if (/^https?:\\/\\//i.test(u) || u.startsWith('data:') || u.startsWith('blob:')) return u;
    return getWeOrigin().replace(/\\/+$/, '') + (u.startsWith('/') ? u : '/' + u);
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || '#ffc72c').replace('#', '');
    if (clean.length !== 6) return \`rgba(255, 199, 44, \${alpha})\`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return \`rgba(\${r}, \${g}, \${b}, \${alpha})\`;
  }

  function applyWeGlassVars() {
    let styleTag = document.getElementById('ag-we-glass-vars');
    if (!activeWeWallpaper) {
      styleTag?.remove();
      document.body.classList.remove('ag-we-show-orbs');
      return;
    }
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = 'ag-we-glass-vars';
      document.head.appendChild(styleTag);
    }

    const s = weGlassSettings;
    const gOp = Math.max(0.08, Math.min(0.85, Number(s.glassOpacity) || 0.34));
    const cardOp = Math.max(0.04, Math.min(0.30, gOp * 0.24)).toFixed(2);
    const sidebarBlur = Math.round(Number(s.glassBlur || 20));
    const cardBlur = Math.max(6, Math.round(sidebarBlur * 0.72));
    const radius = Math.round(Number(s.borderRadius || 18));
    const accent = s.accent || '#ffc72c';

    if (s.showOrbs) document.body.classList.add('ag-we-show-orbs');
    else document.body.classList.remove('ag-we-show-orbs');

    styleTag.textContent = \`
      :root, html, body, .dark, .dark-theme, .theme-dark, .theme-standalone, .theme-standalone.dark.dark-theme.theme-dark, .agy-shell, .agy-shell.bg-background {
        --ag-scrim-opacity: \${Number(s.scrimOpacity ?? 0.16)};
        --ag-wallpaper-blur: \${Number(s.wallpaperBlur ?? 0)}px;
        --ag-main-tint: \${Number(s.mainTint ?? Math.max(0.04, gOp * 0.32)).toFixed(2)};
        --ag-glass-sidebar: rgba(8, 14, 28, \${gOp.toFixed(2)});
        --ag-glass-bg: rgba(6, 10, 22, \${Math.max(0.06, gOp * 0.45).toFixed(2)});
        --ag-glass-card: rgba(18, 26, 46, \${cardOp});
        --sidebar: rgba(8, 14, 28, \${gOp.toFixed(2)}) !important;
        --card: rgba(18, 26, 46, \${cardOp}) !important;
        --background: rgba(6, 10, 22, \${Math.max(0.06, gOp * 0.45).toFixed(2)}) !important;
        --ag-glass-blur: \${sidebarBlur}px;
        --ag-glass-sidebar-blur: \${sidebarBlur}px;
        --ag-glass-card-blur: \${cardBlur}px;
        --ag-border-radius: \${radius}px;
        --ag-accent: \${accent};
        --ag-accent-glow: \${hexToRgba(accent, 0.55)};
        --ag-glass-border-glow: \${hexToRgba(accent, 0.40)};
      }
    \`;
  }

  function postStateToServer(patch) {
    try {
      fetch(getWeOrigin() + '/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch)
      }).catch(() => {});
    } catch (_) {}
  }

  function stopVideoAndLive() {
    const videoEl = document.getElementById('ag-liquid-bg-video');
    if (videoEl) {
      try {
        videoEl.pause();
        videoEl.removeAttribute('src');
        videoEl.load();
      } catch (_) {}
      videoEl.style.opacity = '0';
      videoEl.style.display = 'none';
    }
    const liveEl = document.getElementById('ag-liquid-bg-live');
    if (liveEl) {
      liveEl.style.opacity = '0';
      liveEl.style.display = 'none';
      if (liveEl.src && liveEl.src !== 'about:blank') {
        liveEl.src = 'about:blank';
      }
    }
  }

  function applyWeWallpaper(item, options = {}) {
    if (!item || !item.key) return clearWeWallpaper(options);
    mountBackground();
    stopVideoAndLive();

    activeWeWallpaper = item;
    wePaused = false;
    weStatusText = '加载中...';
    document.body.classList.add('ag-we-active');

    const shouldKeepCurry = window.__AG_CURRENT_THEME__ === 'curry' && weGlassSettings.keepCurrySidebar !== false;
    updateCurrySidebarElements(shouldKeepCurry);

    // 1. Instant poster preview so screen is never blank
    const bgImg = document.getElementById('ag-liquid-bg-image');
    const posterUrl = resolveMediaUrl(item.previewUrl || (item.type === 'image' ? item.mediaUrl : ''));
    if (bgImg) {
      if (posterUrl) {
        bgImg.style.backgroundImage = 'url("' + posterUrl + '")';
        bgImg.style.opacity = '1';
        bgImg.style.display = 'block';
      } else {
        bgImg.style.backgroundImage = 'none';
        bgImg.style.opacity = '0';
      }
    }

    // 2. Apply adaptive Liquid Glass variables
    applyWeGlassVars();

    // 3. Load actual media layer (always muted!)
    if (item.type === 'image') {
      const fullImg = resolveMediaUrl(item.mediaUrl || item.previewUrl);
      if (bgImg && fullImg) {
        bgImg.style.backgroundImage = 'url("' + fullImg + '")';
        bgImg.style.opacity = '1';
        bgImg.style.display = 'block';
      }
      weStatusText = '静态高清壁纸展示中';
    } else if (item.type === 'video') {
      const videoEl = document.getElementById('ag-liquid-bg-video');
      if (videoEl && item.mediaUrl) {
        videoEl.muted = true;
        videoEl.volume = 0;
        videoEl.loop = true;
        videoEl.playsInline = true;
        videoEl.style.display = 'block';
        videoEl.oncanplay = () => {
          if (activeWeWallpaper?.key !== item.key) return;
          videoEl.style.opacity = '1';
          weStatusText = '视频壁纸播放中 (静音)';
          window.dispatchEvent(new CustomEvent('ag-we-state-changed'));
        };
        videoEl.onerror = () => {
          weStatusText = '视频加载失败，已保留封面图';
          window.dispatchEvent(new CustomEvent('ag-we-state-changed'));
        };
        videoEl.src = resolveMediaUrl(item.mediaUrl);
        videoEl.play().catch(() => {});
      }
    } else if (item.type === 'scene' || item.type === 'web') {
      const liveEl = document.getElementById('ag-liquid-bg-live');
      if (liveEl) {
        const origin = getWeOrigin();
        const srcTarget = item.type === 'web'
          ? resolveMediaUrl(item.mediaUrl)
          : resolveMediaUrl(item.sceneDirUrl);
        const liveUrl = \`\${origin}/scene-live/index.html?type=\${encodeURIComponent(item.type)}&src=\${encodeURIComponent(srcTarget)}&fps=\${Number(weGlassSettings.fpsCap || 30)}&localAssets=\${weAssetsAvailable ? 1 : 0}&key=\${encodeURIComponent(item.key)}\`;
        liveEl.style.display = 'block';
        liveEl.style.opacity = '0';
        liveEl.src = liveUrl;
        weStatusText = item.type === 'scene' ? 'WebWallGL 场景渲染启动中...' : '网页壁纸加载中...';
      }
    }

    if (options.persist !== false) {
      try {
        localStorage.setItem('ag_active_we_wallpaper', JSON.stringify(item));
      } catch (_) {}
      postStateToServer({ activeWallpaper: item });
    }
    window.dispatchEvent(new CustomEvent('ag-we-state-changed', { detail: { item } }));
  }

  function clearWeWallpaper(options = {}) {
    activeWeWallpaper = null;
    wePaused = false;
    weStatusText = '';
    stopVideoAndLive();
    document.body.classList.remove('ag-we-active', 'ag-we-show-orbs');
    applyWeGlassVars();

    const currentThemeObj = THEMES[window.__AG_CURRENT_THEME__ || 'curry'] || THEMES['curry'];
    applyThemeVars(currentThemeObj);
    updateCurrySidebarElements(currentThemeObj.id === 'curry');

    if (options.persist !== false) {
      try {
        localStorage.removeItem('ag_active_we_wallpaper');
      } catch (_) {}
      postStateToServer({ activeWallpaper: null });
    }
    window.dispatchEvent(new CustomEvent('ag-we-state-changed', { detail: { item: null } }));
  }

  function pauseWeWallpaper() {
    if (!activeWeWallpaper) return;
    const videoEl = document.getElementById('ag-liquid-bg-video');
    if (videoEl && activeWeWallpaper.type === 'video') {
      try { videoEl.pause(); } catch (_) {}
    }
    const liveEl = document.getElementById('ag-liquid-bg-live');
    if (liveEl && (activeWeWallpaper.type === 'scene' || activeWeWallpaper.type === 'web')) {
      try { liveEl.contentWindow?.postMessage({ cmd: 'pause' }, '*'); } catch (_) {}
    }
  }

  function resumeWeWallpaper() {
    if (!activeWeWallpaper || wePaused || (weGlassSettings.pauseOnHidden && (document.hidden || weWindowHidden))) return;
    const videoEl = document.getElementById('ag-liquid-bg-video');
    if (videoEl && activeWeWallpaper.type === 'video') {
      try { videoEl.play().catch(() => {}); } catch (_) {}
    }
    const liveEl = document.getElementById('ag-liquid-bg-live');
    if (liveEl && (activeWeWallpaper.type === 'scene' || activeWeWallpaper.type === 'web')) {
      try { liveEl.contentWindow?.postMessage({ cmd: 'resume' }, '*'); } catch (_) {}
    }
  }

  function toggleWePause() {
    if (!activeWeWallpaper) return false;
    wePaused = !wePaused;
    if (wePaused) pauseWeWallpaper();
    else resumeWeWallpaper();
    window.dispatchEvent(new CustomEvent('ag-we-state-changed'));
    return wePaused;
  }

  function applyWeGlassPreset(presetId, options = {}) {
    const p = GLASS_PRESETS[presetId];
    if (!p) return;
    activeWeGlassPreset = presetId;
    Object.assign(weGlassSettings, {
      scrimOpacity: p.scrimOpacity,
      wallpaperBlur: p.wallpaperBlur,
      glassBlur: p.glassBlur,
      glassOpacity: p.glassOpacity,
      borderRadius: p.borderRadius,
      mainTint: p.mainTint
    });
    applyWeGlassVars();
    if (options.persist !== false) {
      try {
        localStorage.setItem('ag_we_glass_preset', presetId);
        localStorage.setItem('ag_we_glass_settings', JSON.stringify(weGlassSettings));
      } catch (_) {}
      postStateToServer({ weGlassPreset: presetId, weGlassSettings });
    }
    window.dispatchEvent(new CustomEvent('ag-we-state-changed'));
  }

  function updateWeGlassSettings(patch, options = {}) {
    if (!patch || typeof patch !== 'object') return;
    Object.assign(weGlassSettings, patch);
    if (patch.glassOpacity !== undefined && patch.mainTint === undefined) {
      weGlassSettings.mainTint = Number(Math.max(0.04, Number(patch.glassOpacity) * 0.30).toFixed(2));
    }
    applyWeGlassVars();

    if (patch.fpsCap !== undefined) {
      const liveEl = document.getElementById('ag-liquid-bg-live');
      if (liveEl && liveEl.contentWindow) {
        try { liveEl.contentWindow.postMessage({ cmd: 'setFps', fps: Number(patch.fpsCap) }, '*'); } catch (_) {}
      }
    }

    if (patch.keepCurrySidebar !== undefined && activeWeWallpaper) {
      const shouldKeepCurry = window.__AG_CURRENT_THEME__ === 'curry' && weGlassSettings.keepCurrySidebar !== false;
      updateCurrySidebarElements(shouldKeepCurry);
    }

    if (options.persist !== false) {
      try {
        localStorage.setItem('ag_we_glass_settings', JSON.stringify(weGlassSettings));
      } catch (_) {}
      postStateToServer({ weGlassSettings });
    }
  }

  // Listen for WebWallGL ready/error messages
  window.addEventListener('message', (event) => {
    const msg = event.data;
    if (!msg || typeof msg !== 'object') return;
    if (!activeWeWallpaper || (msg.key && msg.key !== activeWeWallpaper.key)) return;

    if (msg.type === 'ag-we-ready') {
      const liveEl = document.getElementById('ag-liquid-bg-live');
      if (liveEl) liveEl.style.opacity = '1';
      weStatusText = activeWeWallpaper.type === 'scene' ? 'WebWallGL 实时渲染中' : '网页壁纸运行中';
      window.dispatchEvent(new CustomEvent('ag-we-state-changed'));
    } else if (msg.type === 'ag-we-error') {
      console.warn('[Liquid Glass WE]', msg.message);
      const fallbackVideo = activeWeWallpaper.videoFallbackUrl;
      const liveEl = document.getElementById('ag-liquid-bg-live');
      if (liveEl) {
        liveEl.style.opacity = '0';
        liveEl.style.display = 'none';
        liveEl.src = 'about:blank';
      }
      if (fallbackVideo) {
        const videoEl = document.getElementById('ag-liquid-bg-video');
        if (videoEl) {
          videoEl.muted = true;
          videoEl.loop = true;
          videoEl.style.display = 'block';
          videoEl.oncanplay = () => { videoEl.style.opacity = '1'; };
          videoEl.src = resolveMediaUrl(fallbackVideo);
          videoEl.play().catch(() => {});
          weStatusText = '已降级内嵌视频播放';
        }
      } else {
        weStatusText = '实时渲染受限，已回落高清静态图';
      }
      window.dispatchEvent(new CustomEvent('ag-we-state-changed'));
    }
  }, listenerOpts);

  // Auto-pause when minimized / tab hidden
  document.addEventListener('visibilitychange', () => {
    if (!weGlassSettings.pauseOnHidden) return;
    if (document.hidden) pauseWeWallpaper();
    else resumeWeWallpaper();
  }, listenerOpts);
  window.addEventListener('ag-window-visibility', (e) => {
    weWindowHidden = !!e.detail?.hidden;
    if (!weGlassSettings.pauseOnHidden) return;
    if (weWindowHidden) pauseWeWallpaper();
    else resumeWeWallpaper();
  }, listenerOpts);

  // Forward pointer movement cleanly to active WebWallGL scene/web frame
  (function initPointerForwarding() {
    let pending = null;
    let rafId = 0;
    const flush = () => {
      rafId = 0;
      if (!pending || !activeWeWallpaper || wePaused || document.hidden || weWindowHidden) return;
      if (activeWeWallpaper.type !== 'scene' && activeWeWallpaper.type !== 'web') return;
      const liveEl = document.getElementById('ag-liquid-bg-live');
      if (!liveEl || !liveEl.contentWindow) return;
      try {
        liveEl.contentWindow.postMessage({
          cmd: 'pointer',
          u: pending.u,
          v: pending.v,
          buttons: pending.buttons,
          mods: 0
        }, '*');
      } catch (_) {}
      pending = null;
    };
    const queue = (e) => {
      if (!activeWeWallpaper || (activeWeWallpaper.type !== 'scene' && activeWeWallpaper.type !== 'web')) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pending = {
        u: Math.max(0, Math.min(1, e.clientX / w)),
        v: Math.max(0, Math.min(1, e.clientY / h)),
        buttons: e.buttons || 0
      };
      if (!rafId) rafId = requestAnimationFrame(flush);
    };
    window.addEventListener('mousemove', queue, passiveOpts);
    window.addEventListener('mousedown', queue, passiveOpts);
    window.addEventListener('mouseup', queue, passiveOpts);
    window.addEventListener('mouseleave', () => {
      const liveEl = document.getElementById('ag-liquid-bg-live');
      if (liveEl?.contentWindow) {
        try { liveEl.contentWindow.postMessage({ cmd: 'pointerLeave' }, '*'); } catch (_) {}
      }
    }, passiveOpts);
  })();

  // ==========================================================================
  // 8B. Spatial 3D Parallax & VisionOS Specular Glass Engine (v2.1.0)
  // ==========================================================================
  const PARALLAX_PRESETS = {
    'subtle': {
      id: 'subtle',
      name: '轻柔空间',
      desc: '自然景深 · 日常编码零眩晕',
      enabled: true,
      bgDepth: 2.0,
      tiltAngle: 1.8,
      uiEnabled: true,
      sidebarDepth: 0.45,
      chatDepth: 0.35,
      composerDepth: 0.75,
      specularLight: true,
      ambientFloat: false,
      smoothness: 0.14
    },
    'spatial': {
      id: 'spatial',
      name: 'VisionOS 悬浮',
      desc: '强立体景深 · 层次感拉满',
      enabled: true,
      bgDepth: 3.2,
      tiltAngle: 3.2,
      uiEnabled: true,
      sidebarDepth: 0.85,
      chatDepth: 0.65,
      composerDepth: 1.25,
      specularLight: true,
      ambientFloat: false,
      smoothness: 0.12
    },
    'cinema': {
      id: 'cinema',
      name: '影院纯背景',
      desc: '仅背景 3D 视差 · 界面纹丝不动',
      enabled: true,
      bgDepth: 3.5,
      tiltAngle: 2.5,
      uiEnabled: false,
      sidebarDepth: 0,
      chatDepth: 0,
      composerDepth: 0,
      specularLight: true,
      ambientFloat: false,
      smoothness: 0.11
    },
    'ambient': {
      id: 'ambient',
      name: '微重力漂浮',
      desc: '自动呼吸慢漂移 · 静置也有空间感',
      enabled: true,
      bgDepth: 2.6,
      tiltAngle: 2.4,
      uiEnabled: true,
      sidebarDepth: 0.55,
      chatDepth: 0.40,
      composerDepth: 0.85,
      specularLight: true,
      ambientFloat: true,
      smoothness: 0.09
    }
  };

  let activeParallaxPreset = 'subtle';
  let parallaxSettings = {
    enabled: true,
    bgDepth: 2.0,
    tiltAngle: 1.8,
    uiEnabled: true,
    sidebarDepth: 0.45,
    chatDepth: 0.35,
    composerDepth: 0.75,
    specularLight: true,
    ambientFloat: false,
    smoothness: 0.14
  };
  let hasLocalParallax = false;

  try {
    const savedPPreset = localStorage.getItem('ag_parallax_preset');
    if (savedPPreset && PARALLAX_PRESETS[savedPPreset]) activeParallaxPreset = savedPPreset;
    const savedPSettings = localStorage.getItem('ag_parallax_settings');
    if (savedPSettings) {
      Object.assign(parallaxSettings, JSON.parse(savedPSettings));
      hasLocalParallax = true;
    }
  } catch (_) {}

  let applyParallaxPreset = () => {};
  let updateParallaxSettings = () => {};

  (function initSpatialParallaxEngine() {
    let vw = window.innerWidth || 1707;
    let vh = window.innerHeight || 1066;
    let diag = Math.hypot(vw, vh);
    let dpr = window.devicePixelRatio || 1;

    let pointerX = vw * 0.5;
    let pointerY = vh * 0.5;
    let pointerInside = false;
    let goalX = 0;
    let goalY = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;
    let lastTs = 0;
    let lastStageTransform = '';
    let composerRect = null;
    let composerRectTs = 0;
    let switcherRect = null;
    let switcherRectTs = 0;
    let lastShadowX = '';
    let lastShadowY = '';
    let lastCompSpecX = '';
    let lastCompSpecY = '';
    let lastPanelSpecX = '';
    let lastPanelSpecY = '';

    // Cached UI layer descriptors: zero-reflow GPU translate property
    const uiRecords = new Map(); // key -> { el, lastX, lastY }
    let targetsDirty = true;

    const UI_SPECS = [
      { key: 'sidebar', sel: 'div.h-full.w-full.flex.flex-col.pb-2.bg-sidebar', depthKey: 'sidebarDepth', maxPx: 12 },
      { key: 'chat', sel: '.browser-hole-opaque > div.flex-1.min-h-0.flex.flex-col:not(.browser-hole-opaque)', depthKey: 'chatDepth', maxPx: 12 },
      { key: 'composer', sel: '.surface-composer', depthKey: 'composerDepth', maxPx: 18 },
      { key: 'aux', sel: '.agy-sheet div.flex-grow.basis-0.overflow-hidden', depthKey: 'chatDepth', factor: 0.8, maxPx: 10 }
    ];

    function refreshViewport() {
      vw = window.innerWidth || 1707;
      vh = window.innerHeight || 1066;
      diag = Math.hypot(vw, vh);
      dpr = window.devicePixelRatio || 1;
      composerRect = null;
      switcherRect = null;
      targetsDirty = true;
    }

    function resolveUiTargets() {
      targetsDirty = false;
      for (const spec of UI_SPECS) {
        const el = document.querySelector(spec.sel);
        const prev = uiRecords.get(spec.key);
        if (prev && prev.el !== el) {
          clearUiRecord(prev);
          uiRecords.delete(spec.key);
        }
        if (el) {
          if (!uiRecords.has(spec.key)) {
            uiRecords.set(spec.key, { el, lastX: null, lastY: null });
          }
        }
      }
    }

    function clearUiRecord(rec) {
      if (!rec || !rec.el) return;
      try {
        rec.el.style.removeProperty('translate');
        rec.el.style.removeProperty('left');
        rec.el.style.removeProperty('top');
        rec.el.removeAttribute('data-ag-parallax-ui');
        if (rec.el.dataset.agParallaxPos === '1') {
          rec.el.style.removeProperty('position');
          delete rec.el.dataset.agParallaxPos;
        }
      } catch (_) {}
      rec.lastX = null;
      rec.lastY = null;
    }

    function clearAllUiTargets() {
      for (const rec of uiRecords.values()) clearUiRecord(rec);
      uiRecords.clear();
      targetsDirty = true;
    }

    function isDisabled() {
      return !parallaxSettings.enabled
        || document.body.classList.contains('ag-performance-mode')
        || document.hidden
        || weWindowHidden;
    }

    function computeSafeScale() {
      if (!parallaxSettings.enabled || document.body.classList.contains('ag-performance-mode')) return 1;
      const bgPct = Math.max(0, Number(parallaxSettings.bgDepth) || 0);
      const tiltDeg = Math.max(0, Number(parallaxSettings.tiltAngle) || 0);
      if (bgPct === 0 && tiltDeg === 0) return 1;
      const minSide = Math.max(1, Math.min(vw, vh));
      const maxSide = Math.max(1, Math.max(vw, vh));
      const bgFrac = (bgPct / 100) * (diag / minSide);
      const tiltRad = (tiltDeg * Math.PI) / 180;
      const tiltMargin = Math.tan(tiltRad) * ((maxSide * 0.5) / 1200) * 1.15;
      return 1 + bgFrac * 1.12 + tiltMargin + 0.015;
    }

    function updateSpecularClass() {
      const active = !!parallaxSettings.enabled
        && parallaxSettings.specularLight !== false
        && !document.body.classList.contains('ag-performance-mode');
      document.body.classList.toggle('ag-specular-active', active);
    }

    function resetParallaxTransforms() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      cx = 0;
      cy = 0;
      lastTs = 0;
      document.body.classList.remove('ag-parallax-animating');
      const stage = document.getElementById('ag-liquid-bg-stage');
      if (stage) {
        stage.style.transform = 'none';
        lastStageTransform = 'none';
      }
      clearAllUiTargets();
      updateSpecularClass();
    }

    function updateSpecularLight(now, effX, effY) {
      if (!parallaxSettings.specularLight || document.body.classList.contains('ag-performance-mode') || !parallaxSettings.enabled) {
        return;
      }
      // Write specular & shadow CSS vars ONLY locally on target glass panels (never :root!)
      const shX = (-effX * 10).toFixed(1) + 'px';
      const shY = (18 - effY * 8).toFixed(1) + 'px';
      const shadowChanged = shX !== lastShadowX || shY !== lastShadowY;
      if (shadowChanged) {
        lastShadowX = shX;
        lastShadowY = shY;
      }

      const compRec = uiRecords.get('composer');
      const compEl = compRec?.el || document.querySelector('.surface-composer');
      if (compEl) {
        if (shadowChanged) {
          compEl.style.setProperty('--ag-shadow-x', shX);
          compEl.style.setProperty('--ag-shadow-y', shY);
        }
        if (!composerRect || now - composerRectTs > 250) {
          composerRect = compEl.getBoundingClientRect();
          composerRectTs = now;
        }
        if (composerRect && composerRect.width > 0) {
          const sx = (pointerInside ? (pointerX - composerRect.left) : ((0.5 + effX * 0.35) * composerRect.width)).toFixed(1) + 'px';
          const sy = (pointerInside ? (pointerY - composerRect.top) : ((0.2 + effY * 0.35) * composerRect.height)).toFixed(1) + 'px';
          if (sx !== lastCompSpecX) {
            compEl.style.setProperty('--ag-spec-x', sx);
            lastCompSpecX = sx;
          }
          if (sy !== lastCompSpecY) {
            compEl.style.setProperty('--ag-spec-y', sy);
            lastCompSpecY = sy;
          }
        }
      }

      const panelEl = document.getElementById('ag-switcher-panel');
      if (panelEl && panelEl.classList.contains('active')) {
        if (shadowChanged) {
          panelEl.style.setProperty('--ag-shadow-x', shX);
          panelEl.style.setProperty('--ag-shadow-y', shY);
        }
        if (!switcherRect || now - switcherRectTs > 250) {
          switcherRect = panelEl.getBoundingClientRect();
          switcherRectTs = now;
        }
        if (switcherRect && switcherRect.width > 0) {
          const sx = (pointerInside ? (pointerX - switcherRect.left) : ((0.5 + effX * 0.35) * switcherRect.width)).toFixed(1) + 'px';
          const sy = (pointerInside ? (pointerY - switcherRect.top) : ((0.2 + effY * 0.35) * switcherRect.height)).toFixed(1) + 'px';
          if (sx !== lastPanelSpecX) {
            panelEl.style.setProperty('--ag-spec-x', sx);
            lastPanelSpecX = sx;
          }
          if (sy !== lastPanelSpecY) {
            panelEl.style.setProperty('--ag-spec-y', sy);
            lastPanelSpecY = sy;
          }
        }
      }
    }

    function applyFrame(now, effX, effY) {
      const stage = document.getElementById('ag-liquid-bg-stage');
      if (stage) {
        const bgPct = Math.max(0, Number(parallaxSettings.bgDepth) || 0);
        const tiltDeg = Math.max(0, Number(parallaxSettings.tiltAngle) || 0);
        const safeScale = computeSafeScale();
        const bgX = (-effX * (bgPct / 100) * diag).toFixed(2);
        const bgY = (-effY * (bgPct / 100) * diag).toFixed(2);
        const nextTransform = tiltDeg > 0.01
          ? \`perspective(1200px) translate3d(\${bgX}px, \${bgY}px, 0) rotateX(\${(-effY * tiltDeg).toFixed(3)}deg) rotateY(\${(effX * tiltDeg).toFixed(3)}deg) scale(\${safeScale.toFixed(4)})\`
          : \`translate3d(\${bgX}px, \${bgY}px, 0) scale(\${safeScale.toFixed(4)})\`;
        if (nextTransform !== lastStageTransform) {
          stage.style.transform = nextTransform;
          lastStageTransform = nextTransform;
        }
      }

      if (targetsDirty) resolveUiTargets();

      const uiOn = !!parallaxSettings.uiEnabled;
      const snap = (v, maxPx) => Math.round(Math.max(-maxPx, Math.min(maxPx, v)) * dpr) / dpr;

      for (const spec of UI_SPECS) {
        const rec = uiRecords.get(spec.key);
        if (!rec || !rec.el) continue;
        if (!document.body.contains(rec.el)) {
          uiRecords.delete(spec.key);
          targetsDirty = true;
          continue;
        }

        const pct = uiOn ? Math.max(0, Number(parallaxSettings[spec.depthKey]) || 0) * (spec.factor || 1) : 0;
        if (pct <= 0.001) {
          if (rec.lastX !== null || rec.lastY !== null) clearUiRecord(rec);
          continue;
        }

        if (!rec.el.hasAttribute('data-ag-parallax-ui')) {
          rec.el.setAttribute('data-ag-parallax-ui', spec.key);
        }

        const pxDist = (pct / 100) * diag;
        const x = snap(effX * pxDist, spec.maxPx);
        const y = snap(effY * pxDist, spec.maxPx);
        if (x !== rec.lastX || y !== rec.lastY) {
          rec.el.style.translate = (x === 0 && y === 0) ? 'none' : (x + 'px ' + y + 'px');
          rec.lastX = x;
          rec.lastY = y;
        }
      }

      updateSpecularLight(now, effX, effY);
    }

    function step(now) {
      rafId = 0;
      if (isDisabled()) {
        resetParallaxTransforms();
        return;
      }

      const dt = lastTs ? Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000)) : 0.016;
      lastTs = now;

      const smooth = Math.max(0.04, Math.min(0.32, Number(parallaxSettings.smoothness) || 0.14));
      const alpha = 1 - Math.exp(-dt * (smooth * 60));

      cx += (goalX - cx) * alpha;
      cy += (goalY - cy) * alpha;

      let effX = cx;
      let effY = cy;
      const ambient = !!parallaxSettings.ambientFloat;
      if (ambient) {
        effX = Math.max(-1, Math.min(1, cx + Math.sin(now * 0.00045) * 0.38));
        effY = Math.max(-1, Math.min(1, cy + Math.sin(now * 0.00090) * 0.24));
      }

      const settled = !ambient && Math.abs(goalX - cx) < 0.0008 && Math.abs(goalY - cy) < 0.0008;
      if (settled) {
        cx = goalX;
        cy = goalY;
        effX = cx;
        effY = cy;
      }

      applyFrame(now, effX, effY);

      if (settled) {
        lastTs = 0;
        document.body.classList.remove('ag-parallax-animating');
      } else {
        document.body.classList.add('ag-parallax-animating');
        rafId = requestAnimationFrame(step);
      }
    }

    function ensureLoop() {
      if (isDisabled()) {
        resetParallaxTransforms();
        return;
      }
      updateSpecularClass();
      if (!rafId) {
        document.body.classList.add('ag-parallax-animating');
        rafId = requestAnimationFrame(step);
      }
    }

    window.addEventListener('pointermove', (e) => {
      if (isDisabled()) return;
      pointerInside = true;
      pointerX = e.clientX;
      pointerY = e.clientY;
      goalX = Math.max(-1, Math.min(1, (e.clientX / (vw || 1)) * 2 - 1));
      goalY = Math.max(-1, Math.min(1, (e.clientY / (vh || 1)) * 2 - 1));
      ensureLoop();
    }, passiveOpts);

    const recenter = () => {
      pointerInside = false;
      goalX = 0;
      goalY = 0;
      if (!isDisabled()) ensureLoop();
    };
    window.addEventListener('mouseleave', recenter, passiveOpts);
    window.addEventListener('blur', recenter, passiveOpts);
    window.addEventListener('resize', () => {
      refreshViewport();
      if (!isDisabled()) ensureLoop();
    }, passiveOpts);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) resetParallaxTransforms();
      else if (!isDisabled() && parallaxSettings.ambientFloat) ensureLoop();
    }, listenerOpts);
    window.addEventListener('ag-window-visibility', (e) => {
      if (e.detail?.hidden) resetParallaxTransforms();
      else if (!isDisabled() && parallaxSettings.ambientFloat) ensureLoop();
    }, listenerOpts);

    window.__AG_PARALLAX_SYNC__ = (perfEnabled) => {
      if (perfEnabled || isDisabled()) resetParallaxTransforms();
      else ensureLoop();
    };
    window.__AG_PARALLAX_TARGETS_DIRTY__ = () => { targetsDirty = true; };
    window.__AG_PARALLAX_CLEANUP__ = () => {
      resetParallaxTransforms();
      document.body.classList.remove('ag-specular-active');
    };

    applyParallaxPreset = (presetId, options = {}) => {
      const p = PARALLAX_PRESETS[presetId];
      if (!p) return;
      activeParallaxPreset = presetId;
      parallaxSettings = {
        enabled: p.enabled,
        bgDepth: p.bgDepth,
        tiltAngle: p.tiltAngle,
        uiEnabled: p.uiEnabled,
        sidebarDepth: p.sidebarDepth,
        chatDepth: p.chatDepth,
        composerDepth: p.composerDepth,
        specularLight: p.specularLight,
        ambientFloat: p.ambientFloat,
        smoothness: p.smoothness
      };
      updateSpecularClass();
      if (isDisabled()) resetParallaxTransforms();
      else ensureLoop();
      if (options.persist !== false) {
        try {
          localStorage.setItem('ag_parallax_preset', presetId);
          localStorage.setItem('ag_parallax_settings', JSON.stringify(parallaxSettings));
        } catch (_) {}
        postStateToServer({ parallaxPreset: presetId, parallaxSettings });
      }
      window.dispatchEvent(new CustomEvent('ag-parallax-state-changed'));
    };

    updateParallaxSettings = (patch, options = {}) => {
      if (!patch || typeof patch !== 'object') return;
      Object.assign(parallaxSettings, patch);
      updateSpecularClass();
      if (isDisabled()) {
        resetParallaxTransforms();
      } else {
        applyFrame(performance.now(), cx, cy);
        ensureLoop();
      }
      if (options.persist !== false) {
        try {
          localStorage.setItem('ag_parallax_settings', JSON.stringify(parallaxSettings));
        } catch (_) {}
        postStateToServer({ parallaxSettings });
      }
      if (options.silent !== true) {
        window.dispatchEvent(new CustomEvent('ag-parallax-state-changed'));
      }
    };

    updateSpecularClass();
    if (!isDisabled()) {
      applyFrame(performance.now(), 0, 0);
      if (parallaxSettings.ambientFloat) ensureLoop();
    }
  })();

  // 9. Self-Healing DOM Observer (Throttled & deduplicated for zero flicker)
  function startDOMObserver() {
    try { window.__AG_DOM_OBSERVER__?.disconnect?.(); } catch (_) {}

    let healTimer = null;
    const heal = () => {
      healTimer = null;
      const bgElements = document.querySelectorAll('.bg-background, .agy-shell, .agy-inset-shell, .agy-sheet, .browser-hole-opaque');
      bgElements.forEach(el => {
        if (el.style.backgroundColor !== 'transparent') {
          el.style.setProperty('background-color', 'transparent', 'important');
        }
      });
      const showCurry = window.__AG_CURRENT_THEME__ === 'curry' && !(activeWeWallpaper && weGlassSettings.keepCurrySidebar === false);
      if (showCurry) {
        if (document.body.classList.contains('ag-hide-curry-sidebar') || !document.getElementById('ag-curry-header-badge')) {
          updateCurrySidebarElements(true);
        }
      } else {
        if (!document.body.classList.contains('ag-hide-curry-sidebar')) {
          updateCurrySidebarElements(false);
        }
      }
    };

    const observer = new MutationObserver(() => {
      if (!healTimer) {
        healTimer = setTimeout(heal, 120);
      }
    });

    window.__AG_DOM_OBSERVER__ = observer;
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style']
    });
  }

  // Initialize
  mountBackground();
  applyTransparentTitleBar();
  setTimeout(applyTransparentTitleBar, 500);
  setTimeout(applyTransparentTitleBar, 1500);

  const savedTheme = (function () {
    try {
      const t = localStorage.getItem('ag_active_theme');
      return (t && THEMES[t]) ? t : 'curry';
    } catch (e) {
      return 'curry';
    }
  })();

  const savedPerf = (function () {
    try {
      return localStorage.getItem('ag_performance_mode') === 'true';
    } catch (e) {
      return false;
    }
  })();

  switchTheme(savedTheme);
  setPerformanceMode(savedPerf);
  startDOMObserver();

  // Restore saved Wallpaper Engine item (localStorage first, then sync with media server state)
  (async function restoreWeWallpaper() {
    try {
      const healthRes = await fetch(getWeOrigin() + '/api/health', { signal: AbortSignal.timeout(1500) });
      if (healthRes.ok) {
        const h = await healthRes.json();
        weAssetsAvailable = !!h.weAssets;
      }
    } catch (_) {}

    let restored = false;
    try {
      const rawWp = localStorage.getItem('ag_active_we_wallpaper');
      if (rawWp) {
        const parsed = JSON.parse(rawWp);
        if (parsed && parsed.key) {
          applyWeWallpaper(parsed, { persist: false });
          restored = true;
        }
      }
    } catch (_) {}

    if (!restored) {
      try {
        const stRes = await fetch(getWeOrigin() + '/api/state', { signal: AbortSignal.timeout(1500) });
        if (stRes.ok) {
          const stData = await stRes.json();
          const st = stData?.state;
          if (st?.weGlassPreset && GLASS_PRESETS[st.weGlassPreset]) {
            activeWeGlassPreset = st.weGlassPreset;
          }
          if (st?.weGlassSettings) {
            Object.assign(weGlassSettings, st.weGlassSettings);
          }
          if (!hasLocalParallax) {
            if (st?.parallaxPreset && PARALLAX_PRESETS[st.parallaxPreset]) {
              activeParallaxPreset = st.parallaxPreset;
            }
            if (st?.parallaxSettings) {
              updateParallaxSettings(st.parallaxSettings, { persist: false });
            }
          }
          if (st?.activeWallpaper && st.activeWallpaper.key) {
            applyWeWallpaper(st.activeWallpaper, { persist: false });
          }
        }
      } catch (_) {}
    }
  })();

  // Expose Global Engine Object
  window.__AG_SKIN_ENGINE__ = {
    themes: THEMES,
    wallpapers: WALLPAPERS,
    glassPresets: GLASS_PRESETS,
    parallaxPresets: PARALLAX_PRESETS,
    currentTheme: () => window.__AG_CURRENT_THEME__,
    switchTheme,
    setPerformanceMode,
    updateCustomTheme,
    applyTransparentTitleBar,
    applyWeWallpaper,
    clearWeWallpaper,
    toggleWePause,
    applyWeGlassPreset,
    updateWeGlassSettings,
    applyParallaxPreset,
    updateParallaxSettings,
    getParallaxState: () => ({
      preset: activeParallaxPreset,
      settings: { ...parallaxSettings }
    }),
    getWeOrigin,
    getWeState: () => ({
      activeWallpaper: activeWeWallpaper,
      glassPreset: activeWeGlassPreset,
      glassSettings: { ...weGlassSettings },
      paused: wePaused,
      weAssetsAvailable,
      statusText: weStatusText
    }),
    refresh: () => switchTheme(window.__AG_CURRENT_THEME__ || 'curry'),
    version: '2.2.0'
  };

  console.log('✨ [Antigravity Liquid Glass v2.2.0] Spatial 3D + Built-in i18n + Wallpaper Engine loaded.');
})();
`;

fs.writeFileSync(path.join(ROOT_DIR, 'js', 'skin-engine.js'), engineCode, 'utf8');
console.log('Successfully compiled js/skin-engine.js for 2.2.0! Size:', engineCode.length);
