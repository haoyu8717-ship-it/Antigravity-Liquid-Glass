/**
 * Antigravity Liquid Glass - Floating Skin Center & Wallpaper Engine Drawer (v2.2.0)
 */
(function () {
  document.getElementById('ag-switcher-trigger')?.remove();
  document.getElementById('ag-switcher-panel')?.remove();
  document.getElementById('ag-switcher-styles')?.remove();

  const switcherStyle = document.createElement('style');
  switcherStyle.id = 'ag-switcher-styles';
  switcherStyle.textContent = `
    #ag-switcher-trigger {
      position: fixed;
      bottom: 18px;
      right: 20px;
      z-index: 2147483647;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: rgba(20, 28, 48, 0.58);
      backdrop-filter: blur(24px) saturate(200%);
      -webkit-backdrop-filter: blur(24px) saturate(200%);
      border: 1px solid rgba(255, 255, 255, 0.26);
      border-radius: 9999px;
      color: #ffffff;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      user-select: none;
      box-shadow: 0 10px 32px rgba(0, 0, 0, 0.42), inset 0 1px 1px rgba(255, 255, 255, 0.35);
      transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }
    #ag-switcher-trigger:hover {
      background: rgba(255, 255, 255, 0.16);
      border-color: rgba(255, 255, 255, 0.4);
      transform: translateY(-2px) scale(1.04);
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.5), 0 0 24px var(--ag-accent-glow, rgba(0, 113, 227, 0.55)), inset 0 1px 1px #fff;
    }
    #ag-switcher-trigger svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      transition: transform 0.4s ease;
    }
    #ag-switcher-trigger:hover svg { transform: rotate(45deg); }

    #ag-switcher-panel {
      position: fixed;
      bottom: 66px;
      right: 20px;
      width: 440px;
      max-width: calc(100vw - 32px);
      max-height: 82vh;
      display: flex;
      flex-direction: column;
      z-index: 2147483647;
      background: rgba(12, 18, 34, 0.88);
      backdrop-filter: blur(40px) saturate(210%) brightness(108%);
      -webkit-backdrop-filter: blur(40px) saturate(210%) brightness(108%);
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 24px;
      padding: 16px 18px;
      box-shadow: 0 28px 72px rgba(0, 0, 0, 0.68), inset 0 1px 1px rgba(255, 255, 255, 0.25);
      color: #ffffff;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translateY(14px) scale(0.95);
      transition: opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1), transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.22s;
    }
    #ag-switcher-panel.active {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateY(0) scale(1);
    }

    .ag-panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    .ag-panel-title {
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
      background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .ag-panel-close {
      background: rgba(255, 255, 255, 0.08);
      border: none;
      color: #cbd5e1;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      transition: background 0.2s, color 0.2s;
    }
    .ag-panel-close:hover { background: rgba(255, 255, 255, 0.18); color: #fff; }

    /* Segmented Tabs */
    .ag-tabs {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 4px;
      padding: 4px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.10);
      border-radius: 14px;
      margin-bottom: 12px;
      flex-shrink: 0;
    }
    .ag-tab-btn {
      border: none;
      background: transparent;
      color: rgba(255, 255, 255, 0.68);
      font-size: 11.5px;
      font-weight: 500;
      padding: 7px 4px;
      border-radius: 10px;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s ease;
    }
    .ag-tab-btn:hover { color: #fff; background: rgba(255, 255, 255, 0.06); }
    .ag-tab-btn.active {
      background: rgba(255, 255, 255, 0.15);
      color: #fff;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.28);
    }

    .ag-tab-body {
      overflow-y: auto;
      flex: 1;
      min-height: 0;
      padding-right: 2px;
    }
    .ag-tab-pane { display: none; }
    .ag-tab-pane.active { display: block; }

    /* WE Library Controls */
    .ag-we-toolbar {
      display: flex;
      gap: 6px;
      align-items: center;
      margin-bottom: 8px;
    }
    .ag-we-search {
      flex: 1;
      background: rgba(255, 255, 255, 0.07) !important;
      border: 1px solid rgba(255, 255, 255, 0.14) !important;
      border-radius: 10px !important;
      padding: 6px 10px !important;
      color: #fff !important;
      font-size: 12px !important;
      outline: none;
    }
    .ag-mini-btn {
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #fff;
      border-radius: 10px;
      padding: 6px 10px;
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s;
    }
    .ag-mini-btn:hover { background: rgba(255, 255, 255, 0.18); border-color: var(--ag-accent, #ffc72c); }
    .ag-mini-btn.danger:hover { background: rgba(239, 68, 68, 0.25); border-color: rgba(239, 68, 68, 0.6); }

    .ag-filter-row {
      display: flex;
      gap: 6px;
      margin-bottom: 10px;
      flex-wrap: wrap;
    }
    .ag-filter-pill {
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 11px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.05);
      color: rgba(255, 255, 255, 0.72);
      cursor: pointer;
      transition: all 0.2s;
    }
    .ag-filter-pill.active {
      background: var(--ag-accent, #ffc72c);
      color: #091224;
      border-color: transparent;
      font-weight: 600;
    }

    .ag-we-now-playing {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 10px;
      margin-bottom: 10px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.16);
    }
    .ag-we-now-playing.visible { display: flex; }
    .ag-we-np-info { min-width: 0; flex: 1; }
    .ag-we-np-title {
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .ag-we-np-status { font-size: 10.5px; color: #94a3b8; margin-top: 2px; }
    .ag-we-np-actions { display: flex; gap: 5px; flex-shrink: 0; }

    .ag-we-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      padding-bottom: 6px;
    }
    .ag-we-card {
      position: relative;
      border-radius: 14px;
      overflow: hidden;
      aspect-ratio: 16 / 9;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.10);
      cursor: pointer;
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .ag-we-card:hover {
      transform: translateY(-2px);
      border-color: rgba(255, 255, 255, 0.35);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
    }
    .ag-we-card.active {
      border: 2px solid var(--ag-accent, #ffc72c);
      box-shadow: 0 0 16px var(--ag-accent-glow, rgba(255, 199, 44, 0.5));
    }
    .ag-we-card img,
    .ag-we-card video {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .ag-we-card-badge {
      position: absolute;
      top: 6px;
      left: 6px;
      padding: 2px 6px;
      border-radius: 6px;
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.4px;
      background: rgba(6, 10, 22, 0.80);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #fff;
      text-transform: uppercase;
    }
    .ag-we-card-del {
      position: absolute;
      top: 6px;
      right: 6px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: none;
      background: rgba(0, 0, 0, 0.65);
      color: #fca5a5;
      font-size: 11px;
      cursor: pointer;
      display: none;
      align-items: center;
      justify-content: center;
    }
    .ag-we-card:hover .ag-we-card-del { display: flex; }
    .ag-we-card-title {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 14px 8px 6px;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, transparent 100%);
      font-size: 11px;
      font-weight: 500;
      color: #fff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .ag-we-empty {
      grid-column: 1 / -1;
      text-align: center;
      padding: 28px 12px;
      font-size: 12px;
      color: #94a3b8;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 14px;
      border: 1px dashed rgba(255, 255, 255, 0.12);
    }

    /* Liquid Glass Presets & Sliders */
    .ag-glass-presets {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }
    .ag-glass-preset-card {
      padding: 9px 11px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.10);
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .ag-glass-preset-card:hover { background: rgba(255, 255, 255, 0.11); }
    .ag-glass-preset-card.active {
      background: rgba(255, 255, 255, 0.14);
      border-color: var(--ag-accent, #ffc72c);
      box-shadow: 0 0 14px var(--ag-accent-glow, rgba(255, 199, 44, 0.35));
    }
    .ag-gp-name { font-size: 12px; font-weight: 600; color: #fff; }
    .ag-gp-desc { font-size: 10px; color: #94a3b8; margin-top: 2px; }

    .ag-custom-section { margin-bottom: 10px; }
    .ag-slider-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11.5px;
      color: #cbd5e1;
      margin-bottom: 4px;
    }
    .ag-range-input {
      width: 100%;
      height: 5px;
      -webkit-appearance: none;
      background: rgba(255, 255, 255, 0.15) !important;
      border-radius: 99px !important;
      border: none !important;
      outline: none;
      cursor: pointer;
    }
    .ag-range-input::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 0 8px rgba(0, 0, 0, 0.45);
      cursor: pointer;
    }

    .ag-toggle-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      margin-top: 10px;
      margin-bottom: 6px;
    }
    .ag-switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 7px 10px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 11px;
      color: #e2e8f0;
      cursor: pointer;
    }

    .ag-swatch-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .ag-color-dot {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.4);
      cursor: pointer;
      transition: transform 0.15s;
    }
    .ag-color-dot:hover { transform: scale(1.15); }

    /* Built-in Theme Cards */
    .ag-theme-list { display: flex; flex-direction: column; gap: 8px; }
    .ag-theme-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .ag-theme-item:hover { background: rgba(255, 255, 255, 0.10); transform: translateX(3px); }
    .ag-theme-item.active {
      background: rgba(255, 255, 255, 0.14);
      border-color: var(--ag-accent, #0071e3);
      box-shadow: 0 0 18px var(--ag-accent-glow, rgba(0, 113, 227, 0.3));
    }
    .ag-theme-info { display: flex; align-items: center; gap: 10px; }
    .ag-theme-badge { width: 12px; height: 12px; border-radius: 50%; box-shadow: 0 0 8px currentColor; flex-shrink: 0; }
    .ag-theme-name { font-size: 12.5px; font-weight: 500; }
    .ag-theme-desc { font-size: 10.5px; color: #94a3b8; margin-top: 2px; }
    .ag-tune-badge {
      padding: 4px 10px;
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: 99px;
      color: #fff;
      font-size: 11px;
      cursor: pointer;
    }

    #ag-customizer-drawer {
      display: none;
      flex-direction: column;
      gap: 10px;
      margin-top: 10px;
      padding: 12px;
      background: rgba(0, 0, 0, 0.28);
      border: 1px solid rgba(255, 255, 255, 0.10);
      border-radius: 16px;
    }
    #ag-customizer-drawer.open { display: flex; }
    .ag-preset-pills { display: flex; gap: 6px; flex-wrap: wrap; }
    .ag-preset-pill {
      padding: 4px 10px;
      font-size: 11px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #fff;
      cursor: pointer;
    }
    .ag-action-btn {
      padding: 6px 12px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
      font-size: 11.5px;
      cursor: pointer;
    }
    .ag-action-btn.primary { background: var(--ag-accent, #0071e3); border-color: transparent; }

    .ag-panel-footer {
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: #cbd5e1;
      flex-shrink: 0;
    }
    .ag-perf-toggle { display: flex; align-items: center; gap: 8px; cursor: pointer; }
    .ag-perf-checkbox { accent-color: var(--ag-accent, #ffc72c); width: 15px; height: 15px; cursor: pointer; }

    #ag-custom-toast, #ag-we-toast {
      display: none;
      padding: 6px 10px;
      border-radius: 8px;
      background: rgba(16, 185, 129, 0.20);
      border: 1px solid rgba(16, 185, 129, 0.45);
      color: #a7f3d0;
      font-size: 11px;
      text-align: center;
      margin-top: 6px;
    }
  `;
  document.head.appendChild(switcherStyle);

  // Trigger Pill
  const triggerBtn = document.createElement('button');
  triggerBtn.id = 'ag-switcher-trigger';
  triggerBtn.title = '打开 Antigravity 皮肤与 Wallpaper Engine 中心';
  triggerBtn.innerHTML = `
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
    <span>Switch</span>
  `;

  // Panel
  const panel = document.createElement('div');
  panel.id = 'ag-switcher-panel';
  panel.innerHTML = `
    <div class="ag-panel-header">
      <div class="ag-panel-title">✨ Liquid Glass · 皮肤与空间中心 (v2.2)</div>
      <button class="ag-panel-close" id="ag-panel-close-btn" title="收起">✕</button>
    </div>

    <div class="ag-tabs">
      <button class="ag-tab-btn active" data-tab="wallpapers">🎬 壁纸库</button>
      <button class="ag-tab-btn" data-tab="glass">🫧 液态玻璃</button>
      <button class="ag-tab-btn" data-tab="spatial">🧊 3D 空间</button>
      <button class="ag-tab-btn" data-tab="themes">🎨 预设主题</button>
    </div>

    <div class="ag-tab-body">
      <!-- Tab 1: Wallpaper Engine & Local Uploads -->
      <div class="ag-tab-pane active" data-pane="wallpapers">
        <div class="ag-we-toolbar">
          <input type="text" id="ag-we-search-input" class="ag-we-search" placeholder="搜索 Wallpaper Engine 壁纸...">
          <button class="ag-mini-btn" id="ag-we-upload-btn" title="导入本地图片/MP4视频">📁 导入</button>
          <button class="ag-mini-btn" id="ag-we-refresh-btn" title="重新扫描 Steam 壁纸库">🔄</button>
          <input type="file" id="ag-we-upload-input" accept="image/*,video/mp4,video/webm,video/quicktime" style="display:none;">
        </div>

        <div class="ag-filter-row" id="ag-we-filter-row">
          <button class="ag-filter-pill active" data-filter="all">全部</button>
          <button class="ag-filter-pill" data-filter="scene">动态场景</button>
          <button class="ag-filter-pill" data-filter="video">视频</button>
          <button class="ag-filter-pill" data-filter="web">网页</button>
          <button class="ag-filter-pill" data-filter="image">图片</button>
        </div>

        <div class="ag-we-now-playing" id="ag-we-now-playing">
          <div class="ag-we-np-info">
            <div class="ag-we-np-title" id="ag-we-np-title">-</div>
            <div class="ag-we-np-status" id="ag-we-np-status">-</div>
          </div>
          <div class="ag-we-np-actions">
            <button class="ag-mini-btn" id="ag-we-pause-btn">⏸ 暂停</button>
            <button class="ag-mini-btn danger" id="ag-we-clear-btn">✖ 关闭</button>
          </div>
        </div>

        <div id="ag-we-toast"></div>
        <div class="ag-we-grid" id="ag-we-grid">
          <div class="ag-we-empty">正在扫描本地 Wallpaper Engine 壁纸库...</div>
        </div>
      </div>

      <!-- Tab 2: Adaptive Liquid Glass Controls -->
      <div class="ag-tab-pane" data-pane="glass">
        <div class="ag-glass-presets" id="ag-glass-presets-grid"></div>

        <div class="ag-custom-section">
          <div class="ag-slider-row"><span>🌒 壁纸压暗遮罩 (Scrim)</span><span id="ag-we-scrim-val">16%</span></div>
          <input type="range" id="ag-we-scrim" min="0" max="75" value="16" class="ag-range-input">
        </div>
        <div class="ag-custom-section">
          <div class="ag-slider-row"><span>📷 壁纸背景微模糊</span><span id="ag-we-wpblur-val">0px</span></div>
          <input type="range" id="ag-we-wpblur" min="0" max="14" value="0" class="ag-range-input">
        </div>
        <div class="ag-custom-section">
          <div class="ag-slider-row"><span>🫧 玻璃面板模糊度</span><span id="ag-we-gblur-val">20px</span></div>
          <input type="range" id="ag-we-gblur" min="6" max="40" value="20" class="ag-range-input">
        </div>
        <div class="ag-custom-section">
          <div class="ag-slider-row"><span>💧 玻璃面板浓度</span><span id="ag-we-gop-val">34%</span></div>
          <input type="range" id="ag-we-gop" min="10" max="80" value="34" class="ag-range-input">
        </div>
        <div class="ag-custom-section">
          <div class="ag-slider-row"><span>🔘 界面圆角弧度</span><span id="ag-we-rad-val">18px</span></div>
          <input type="range" id="ag-we-rad" min="8" max="28" value="18" class="ag-range-input">
        </div>

        <div class="ag-custom-section">
          <div class="ag-slider-row">
            <span>🎨 主题强调色</span>
            <div class="ag-swatch-row">
              <div class="ag-color-dot" data-color="#ffc72c" style="background:#ffc72c" title="勇士金"></div>
              <div class="ag-color-dot" data-color="#0071e3" style="background:#0071e3" title="苹果蓝"></div>
              <div class="ag-color-dot" data-color="#10b981" style="background:#10b981" title="极光绿"></div>
              <div class="ag-color-dot" data-color="#67e8f9" style="background:#67e8f9" title="水晶青"></div>
              <div class="ag-color-dot" data-color="#f472b6" style="background:#f472b6" title="樱花粉"></div>
              <input type="color" id="ag-we-accent" value="#ffc72c" style="width:24px;height:20px;padding:0;border:none;background:none;cursor:pointer;">
            </div>
          </div>
        </div>

        <div class="ag-toggle-grid">
          <label class="ag-switch-row">
            <span>🎞️ 帧率上限</span>
            <select id="ag-we-fps-select" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:6px;padding:2px 6px;font-size:11px;">
              <option value="30" style="color:#000;">30 FPS</option>
              <option value="60" style="color:#000;">60 FPS</option>
            </select>
          </label>
          <label class="ag-switch-row">
            <span>🔋 最小化自动暂停</span>
            <input type="checkbox" id="ag-we-pause-hidden" checked>
          </label>
          <label class="ag-switch-row">
            <span>✨ 叠加极光光团</span>
            <input type="checkbox" id="ag-we-show-orbs">
          </label>
          <label class="ag-switch-row">
            <span>🏀 保留库里侧边栏</span>
            <input type="checkbox" id="ag-we-keep-curry" checked>
          </label>
          <label class="ag-switch-row" style="grid-column:1 / -1;">
            <span id="ag-i18n-label">🇨🇳 界面中文汉化 (1,860 词条 · 代码隔离)</span>
            <input type="checkbox" id="ag-i18n-enabled" checked>
          </label>
        </div>
      </div>

      <!-- Tab 3: Spatial 3D Parallax & VisionOS Specular -->
      <div class="ag-tab-pane" data-pane="spatial">
        <div class="ag-custom-section">
          <label class="ag-switch-row" style="margin-bottom:10px;padding:9px 12px;background:rgba(255,255,255,0.06);">
            <span style="font-weight:600;">🧊 启用 3D 空间视差引擎</span>
            <input type="checkbox" id="ag-p3d-enabled" checked>
          </label>
        </div>

        <div class="ag-glass-presets" id="ag-p3d-presets-grid"></div>

        <div id="ag-p3d-controls-wrap">
          <div class="ag-custom-section">
            <div class="ag-slider-row"><span>🌌 背景景深位移</span><span id="ag-p3d-bgdepth-val">2.0%</span></div>
            <input type="range" id="ag-p3d-bgdepth" min="0" max="60" value="20" class="ag-range-input">
          </div>
          <div class="ag-custom-section">
            <div class="ag-slider-row"><span>📐 3D 镜头倾角</span><span id="ag-p3d-tilt-val">1.8°</span></div>
            <input type="range" id="ag-p3d-tilt" min="0" max="50" value="18" class="ag-range-input">
          </div>

          <div class="ag-toggle-grid" style="margin-bottom:10px;">
            <label class="ag-switch-row">
              <span>🪟 界面分层景深</span>
              <input type="checkbox" id="ag-p3d-ui-enabled" checked>
            </label>
            <label class="ag-switch-row">
              <span>✨ 动态镜面折射光</span>
              <input type="checkbox" id="ag-p3d-specular" checked>
            </label>
            <label class="ag-switch-row" style="grid-column:1 / -1;">
              <span>🪐 微重力呼吸漂浮（悬停空置时轻柔慢游）</span>
              <input type="checkbox" id="ag-p3d-ambient">
            </label>
          </div>

          <div id="ag-p3d-ui-sliders">
            <div class="ag-custom-section">
              <div class="ag-slider-row"><span>📑 左侧边栏景深</span><span id="ag-p3d-sidebar-val">0.45%</span></div>
              <input type="range" id="ag-p3d-sidebar" min="0" max="15" value="4.5" step="0.5" class="ag-range-input">
            </div>
            <div class="ag-custom-section">
              <div class="ag-slider-row"><span>💬 对话内容区景深</span><span id="ag-p3d-chat-val">0.35%</span></div>
              <input type="range" id="ag-p3d-chat" min="0" max="15" value="3.5" step="0.5" class="ag-range-input">
            </div>
            <div class="ag-custom-section">
              <div class="ag-slider-row"><span>⌨️ 悬浮输入卡景深</span><span id="ag-p3d-composer-val">0.75%</span></div>
              <input type="range" id="ag-p3d-composer" min="0" max="20" value="7.5" step="0.5" class="ag-range-input">
            </div>
          </div>

          <div class="ag-custom-section">
            <div class="ag-slider-row"><span>🌊 阻尼顺滑度（越小越丝滑）</span><span id="ag-p3d-smooth-val">14</span></div>
            <input type="range" id="ag-p3d-smooth" min="5" max="28" value="14" class="ag-range-input">
          </div>
        </div>
      </div>

      <!-- Tab 4: Built-in Preset Themes & Legacy Customizer -->
      <div class="ag-tab-pane" data-pane="themes">
        <div class="ag-theme-list" id="ag-theme-list-container"></div>

        <div id="ag-customizer-drawer">
          <div style="font-size:12px;font-weight:600;color:#fff;">🎨 自定义主题精调</div>
          <div class="ag-preset-pills">
            <button class="ag-preset-pill" data-preset="landscape">🏔️ 雪山湖泊</button>
            <button class="ag-preset-pill" data-preset="curry">🏀 勇士库里</button>
            <button class="ag-preset-pill" data-preset="none">🌌 清除壁纸</button>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="ag-action-btn" id="ag-upload-bg-btn">📁 本地图片</button>
            <input type="file" id="ag-bg-file-input" accept="image/*" style="display:none;">
            <input type="text" id="ag-bg-url-input" placeholder="或输入图片URL..." style="flex:1;padding:4px 8px;font-size:11px;border-radius:8px;">
          </div>
          <div class="ag-custom-section">
            <div class="ag-slider-row"><span>🎯 强调色</span><span id="ag-accent-val">#a855f7</span></div>
            <input type="color" id="ag-custom-accent" value="#a855f7" style="width:100%;height:26px;border:none;background:none;cursor:pointer;">
          </div>
          <div class="ag-custom-section">
            <div class="ag-slider-row"><span>🌫️ 磨砂模糊度</span><span id="ag-blur-val">26px</span></div>
            <input type="range" id="ag-custom-blur" min="4" max="50" value="26" class="ag-range-input">
          </div>
          <div class="ag-custom-section">
            <div class="ag-slider-row"><span>💧 玻璃不透明度</span><span id="ag-opacity-val">60%</span></div>
            <input type="range" id="ag-custom-opacity" min="15" max="95" value="60" class="ag-range-input">
          </div>
          <div class="ag-custom-section">
            <div class="ag-slider-row"><span>✨ 背景流光亮度</span><span id="ag-glow-val">100%</span></div>
            <input type="range" id="ag-custom-glow" min="0" max="200" value="100" class="ag-range-input">
          </div>
          <div class="ag-custom-section">
            <div class="ag-slider-row"><span>🔘 圆角弧度</span><span id="ag-radius-val">18px</span></div>
            <input type="range" id="ag-custom-radius" min="8" max="28" value="18" class="ag-range-input">
          </div>
          <div id="ag-custom-toast">✅ 已保存！</div>
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button id="ag-save-custom-btn" class="ag-action-btn primary">💾 保存</button>
            <button id="ag-reset-custom-btn" class="ag-action-btn">🔄 重置</button>
          </div>
        </div>
      </div>
    </div>

    <div class="ag-panel-footer">
      <label class="ag-perf-toggle" title="开启后关闭光团与模糊，实现0%显卡开销，丝滑流畅">
        <input type="checkbox" id="ag-perf-checkbox" class="ag-perf-checkbox">
        <span>🚀 性能模式</span>
      </label>
      <span style="font-size:10.5px; opacity:0.65;">v2.2.0 · Spatial 3D + i18n + WE</span>
    </div>
  `;

  document.body.appendChild(triggerBtn);
  document.body.appendChild(panel);

  const eng = () => window.__AG_SKIN_ENGINE__;
  const getWeOrigin = () => (eng()?.getWeOrigin ? eng().getWeOrigin() : (window.__AG_WE_ORIGIN__ || 'http://127.0.0.1:18731'));

  // ── Tab Switching ──
  const tabBtns = panel.querySelectorAll('.ag-tab-btn');
  const tabPanes = panel.querySelectorAll('.ag-tab-pane');
  function switchTab(name) {
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.tab === name));
    tabPanes.forEach(p => p.classList.toggle('active', p.dataset.pane === name));
    if (name === 'wallpapers' && !weLoadedOnce) loadWallpapers(false);
    if (name === 'glass') syncGlassControls();
    if (name === 'spatial') syncSpatialControls();
  }
  tabBtns.forEach(b => b.addEventListener('click', (e) => {
    e.stopPropagation();
    switchTab(b.dataset.tab);
  }));

  // ── Toggle Panel ──
  triggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('active');
    if (panel.classList.contains('active')) {
      syncNowPlaying();
      syncGlassControls();
      syncSpatialControls();
      if (!weLoadedOnce) loadWallpapers(false);
    }
  });
  document.getElementById('ag-panel-close-btn').addEventListener('click', () => panel.classList.remove('active'));
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && !triggerBtn.contains(e.target)) {
      panel.classList.remove('active');
    }
  });
  panel.addEventListener('click', (e) => e.stopPropagation());

  // ── Wallpaper Engine Library State & Rendering ──
  let allWallpapers = [];
  let currentFilter = 'all';
  let searchQuery = '';
  let weLoadedOnce = false;

  const weGrid = document.getElementById('ag-we-grid');
  const weToast = document.getElementById('ag-we-toast');
  const npBar = document.getElementById('ag-we-now-playing');
  const npTitle = document.getElementById('ag-we-np-title');
  const npStatus = document.getElementById('ag-we-np-status');
  const pauseBtn = document.getElementById('ag-we-pause-btn');

  function showWeToast(msg) {
    weToast.textContent = msg;
    weToast.style.display = 'block';
    setTimeout(() => { weToast.style.display = 'none'; }, 2600);
  }

  function syncNowPlaying() {
    const st = eng()?.getWeState?.();
    if (!st || !st.activeWallpaper) {
      npBar.classList.remove('visible');
    } else {
      npBar.classList.add('visible');
      npTitle.textContent = st.activeWallpaper.title || st.activeWallpaper.id;
      npStatus.textContent = st.paused ? '已暂停省电' : (st.statusText || st.activeWallpaper.type.toUpperCase());
      pauseBtn.textContent = st.paused ? '▶ 继续' : '⏸ 暂停';
    }
    weGrid.querySelectorAll('.ag-we-card').forEach(card => {
      card.classList.toggle('active', !!st?.activeWallpaper && card.dataset.key === st.activeWallpaper.key);
    });
  }

  const TYPE_LABELS = { scene: 'SCENE', video: 'VIDEO', web: 'WEB', image: 'IMAGE' };

  function renderWallpaperGrid() {
    const activeKey = eng()?.getWeState?.()?.activeWallpaper?.key;
    const filtered = allWallpapers.filter(item => {
      if (currentFilter !== 'all' && item.type !== currentFilter) return false;
      if (searchQuery && !String(item.title || '').toLowerCase().includes(searchQuery)) return false;
      return true;
    });

    weGrid.innerHTML = '';
    if (!filtered.length) {
      weGrid.innerHTML = `<div class="ag-we-empty">${allWallpapers.length ? '没有匹配筛选条件的壁纸' : '未扫描到壁纸，请点击右上方「📁 导入」或检查 Steam Wallpaper Engine 目录'}</div>`;
      return;
    }

    const origin = getWeOrigin().replace(/\/+$/, '');
    const frag = document.createDocumentFragment();
    for (const item of filtered) {
      const card = document.createElement('div');
      card.className = 'ag-we-card' + (activeKey === item.key ? ' active' : '');
      card.dataset.key = item.key;

      let mediaEl;
      if (item.previewUrl) {
        mediaEl = document.createElement('img');
        mediaEl.src = origin + item.previewUrl;
        mediaEl.loading = 'lazy';
        mediaEl.alt = item.title;
      } else if (item.type === 'video' && item.mediaUrl) {
        mediaEl = document.createElement('video');
        mediaEl.src = origin + item.mediaUrl;
        mediaEl.muted = true;
        mediaEl.preload = 'metadata';
      } else {
        mediaEl = document.createElement('div');
        mediaEl.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px;background:rgba(255,255,255,0.05);';
        mediaEl.textContent = item.type === 'scene' ? '✨' : '🎬';
      }

      const badge = document.createElement('span');
      badge.className = 'ag-we-card-badge';
      badge.textContent = TYPE_LABELS[item.type] || item.type;

      const title = document.createElement('div');
      title.className = 'ag-we-card-title';
      title.textContent = item.title;

      card.appendChild(mediaEl);
      card.appendChild(badge);
      card.appendChild(title);

      if (item.source === 'custom') {
        const delBtn = document.createElement('button');
        delBtn.className = 'ag-we-card-del';
        delBtn.title = '删除该自定义壁纸';
        delBtn.textContent = '✕';
        delBtn.addEventListener('click', async (ev) => {
          ev.stopPropagation();
          try {
            await fetch(`${origin}/api/custom/${encodeURIComponent(item.id)}`, { method: 'DELETE' });
            if (eng()?.getWeState?.()?.activeWallpaper?.key === item.key) {
              eng().clearWeWallpaper();
            }
            await loadWallpapers(true);
            showWeToast('🗑️ 已删除自定义壁纸');
          } catch (_) {}
        });
        card.appendChild(delBtn);
      }

      card.addEventListener('click', () => {
        eng()?.applyWeWallpaper?.(item);
        syncNowPlaying();
      });

      frag.appendChild(card);
    }
    weGrid.appendChild(frag);
  }

  async function loadWallpapers(forceRefresh) {
    try {
      const origin = getWeOrigin().replace(/\/+$/, '');
      const res = await fetch(`${origin}/api/wallpapers${forceRefresh ? '?refresh=1' : ''}`, {
        signal: AbortSignal.timeout(4000)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      allWallpapers = Array.isArray(data.items) ? data.items : [];
      weLoadedOnce = true;
      renderWallpaperGrid();
    } catch (e) {
      weGrid.innerHTML = `<div class="ag-we-empty">无法连接本地壁纸媒体服务 (${getWeOrigin()})<br><span style="opacity:0.75;font-size:11px;">请运行 node SkinManager/cli.js enable 重新挂载</span></div>`;
    }
  }

  document.getElementById('ag-we-search-input').addEventListener('input', (e) => {
    searchQuery = String(e.target.value || '').trim().toLowerCase();
    renderWallpaperGrid();
  });

  document.getElementById('ag-we-filter-row').addEventListener('click', (e) => {
    const pill = e.target.closest('.ag-filter-pill');
    if (!pill) return;
    currentFilter = pill.dataset.filter;
    document.querySelectorAll('.ag-filter-pill').forEach(p => p.classList.toggle('active', p === pill));
    renderWallpaperGrid();
  });

  document.getElementById('ag-we-refresh-btn').addEventListener('click', () => {
    loadWallpapers(true).then(() => showWeToast('🔄 壁纸库已刷新'));
  });

  pauseBtn.addEventListener('click', () => {
    eng()?.toggleWePause?.();
    syncNowPlaying();
  });

  document.getElementById('ag-we-clear-btn').addEventListener('click', () => {
    eng()?.clearWeWallpaper?.();
    syncNowPlaying();
    showWeToast('✨ 已还原为当前预设主题');
  });

  // Upload custom local video / image
  const weUploadInput = document.getElementById('ag-we-upload-input');
  document.getElementById('ag-we-upload-btn').addEventListener('click', () => weUploadInput.click());
  weUploadInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      showWeToast(`⏳ 正在导入 ${file.name}...`);
      const origin = getWeOrigin().replace(/\/+$/, '');
      const buf = await file.arrayBuffer();
      const res = await fetch(`${origin}/api/upload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/octet-stream',
          'X-Filename': encodeURIComponent(file.name)
        },
        body: buf
      });
      const data = await res.json();
      if (!data.ok || !data.item) throw new Error(data.error || '导入失败');
      await loadWallpapers(true);
      eng()?.applyWeWallpaper?.(data.item);
      syncNowPlaying();
      showWeToast(`✅ 已导入并应用: ${data.item.title}`);
    } catch (err) {
      showWeToast(`❌ 导入失败: ${err.message}`);
    } finally {
      weUploadInput.value = '';
    }
  });

  // ── Adaptive Liquid Glass Tab ──
  const presetsGrid = document.getElementById('ag-glass-presets-grid');
  function renderGlassPresets() {
    const presets = eng()?.glassPresets || {};
    const activePreset = eng()?.getWeState?.()?.glassPreset;
    presetsGrid.innerHTML = '';
    Object.values(presets).forEach(p => {
      const card = document.createElement('div');
      card.className = 'ag-glass-preset-card' + (activePreset === p.id ? ' active' : '');
      card.innerHTML = `<div class="ag-gp-name">${p.name}</div><div class="ag-gp-desc">${p.desc}</div>`;
      card.addEventListener('click', () => {
        eng()?.applyWeGlassPreset?.(p.id);
        syncGlassControls();
      });
      presetsGrid.appendChild(card);
    });
  }

  const scrimSlider = document.getElementById('ag-we-scrim');
  const wpBlurSlider = document.getElementById('ag-we-wpblur');
  const gBlurSlider = document.getElementById('ag-we-gblur');
  const gOpSlider = document.getElementById('ag-we-gop');
  const radSlider = document.getElementById('ag-we-rad');
  const weAccentInput = document.getElementById('ag-we-accent');
  const fpsSelect = document.getElementById('ag-we-fps-select');
  const pauseHiddenChk = document.getElementById('ag-we-pause-hidden');
  const showOrbsChk = document.getElementById('ag-we-show-orbs');
  const keepCurryChk = document.getElementById('ag-we-keep-curry');
  const i18nChk = document.getElementById('ag-i18n-enabled');
  const i18nLabel = document.getElementById('ag-i18n-label');

  function syncI18nControl() {
    const i18n = window.__AG_I18N__;
    if (!i18n) return;
    if (i18n.isExternal()) {
      i18nChk.checked = true;
      i18nChk.disabled = true;
      i18nLabel.textContent = '🇨🇳 界面汉化 (已由外部汉化补丁接管 · 自动共存)';
    } else {
      i18nChk.disabled = false;
      i18nChk.checked = i18n.isEnabled();
      i18nLabel.textContent = '🇨🇳 界面中文汉化 (1,860 词条 · 代码隔离)';
    }
  }

  function syncGlassControls() {
    renderGlassPresets();
    const s = eng()?.getWeState?.()?.glassSettings;
    if (!s) return;
    const scrimPct = Math.round((Number(s.scrimOpacity ?? 0.16)) * 100);
    scrimSlider.value = scrimPct;
    document.getElementById('ag-we-scrim-val').textContent = scrimPct + '%';

    const wpBlur = Math.round(Number(s.wallpaperBlur ?? 0));
    wpBlurSlider.value = wpBlur;
    document.getElementById('ag-we-wpblur-val').textContent = wpBlur + 'px';

    const gBlur = Math.round(Number(s.glassBlur ?? 20));
    gBlurSlider.value = gBlur;
    document.getElementById('ag-we-gblur-val').textContent = gBlur + 'px';

    const gOpPct = Math.round((Number(s.glassOpacity ?? 0.34)) * 100);
    gOpSlider.value = gOpPct;
    document.getElementById('ag-we-gop-val').textContent = gOpPct + '%';

    const rad = Math.round(Number(s.borderRadius ?? 18));
    radSlider.value = rad;
    document.getElementById('ag-we-rad-val').textContent = rad + 'px';

    weAccentInput.value = (s.accent || '#ffc72c').slice(0, 7);
    fpsSelect.value = String(s.fpsCap || 30);
    pauseHiddenChk.checked = s.pauseOnHidden !== false;
    showOrbsChk.checked = !!s.showOrbs;
    keepCurryChk.checked = s.keepCurrySidebar !== false;
    syncI18nControl();
  }

  function bindGlassSlider(el, valId, suffix, toValue, key) {
    el.addEventListener('input', () => {
      document.getElementById(valId).textContent = el.value + suffix;
      eng()?.updateWeGlassSettings?.({ [key]: toValue(el.value) }, { persist: false });
    });
    el.addEventListener('change', () => {
      eng()?.updateWeGlassSettings?.({ [key]: toValue(el.value) }, { persist: true });
    });
  }
  bindGlassSlider(scrimSlider, 'ag-we-scrim-val', '%', v => Number(v) / 100, 'scrimOpacity');
  bindGlassSlider(wpBlurSlider, 'ag-we-wpblur-val', 'px', v => Number(v), 'wallpaperBlur');
  bindGlassSlider(gBlurSlider, 'ag-we-gblur-val', 'px', v => Number(v), 'glassBlur');
  bindGlassSlider(gOpSlider, 'ag-we-gop-val', '%', v => Number(v) / 100, 'glassOpacity');
  bindGlassSlider(radSlider, 'ag-we-rad-val', 'px', v => Number(v), 'borderRadius');

  weAccentInput.addEventListener('input', () => eng()?.updateWeGlassSettings?.({ accent: weAccentInput.value }, { persist: false }));
  weAccentInput.addEventListener('change', () => eng()?.updateWeGlassSettings?.({ accent: weAccentInput.value }, { persist: true }));
  panel.querySelectorAll('.ag-color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      weAccentInput.value = dot.dataset.color;
      eng()?.updateWeGlassSettings?.({ accent: dot.dataset.color }, { persist: true });
    });
  });

  fpsSelect.addEventListener('change', () => eng()?.updateWeGlassSettings?.({ fpsCap: Number(fpsSelect.value) }, { persist: true }));
  pauseHiddenChk.addEventListener('change', () => eng()?.updateWeGlassSettings?.({ pauseOnHidden: pauseHiddenChk.checked }, { persist: true }));
  showOrbsChk.addEventListener('change', () => eng()?.updateWeGlassSettings?.({ showOrbs: showOrbsChk.checked }, { persist: true }));
  keepCurryChk.addEventListener('change', () => eng()?.updateWeGlassSettings?.({ keepCurrySidebar: keepCurryChk.checked }, { persist: true }));
  i18nChk.addEventListener('change', () => {
    window.__AG_I18N__?.setEnabled?.(i18nChk.checked, { persist: true });
    syncI18nControl();
  });

  // ── Spatial 3D Parallax & VisionOS Specular Tab ──
  const p3dPresetsGrid = document.getElementById('ag-p3d-presets-grid');
  const p3dEnabledChk = document.getElementById('ag-p3d-enabled');
  const p3dControlsWrap = document.getElementById('ag-p3d-controls-wrap');
  const p3dUiSlidersWrap = document.getElementById('ag-p3d-ui-sliders');
  const p3dBgDepth = document.getElementById('ag-p3d-bgdepth');
  const p3dTilt = document.getElementById('ag-p3d-tilt');
  const p3dUiEnabledChk = document.getElementById('ag-p3d-ui-enabled');
  const p3dSpecularChk = document.getElementById('ag-p3d-specular');
  const p3dAmbientChk = document.getElementById('ag-p3d-ambient');
  const p3dSidebar = document.getElementById('ag-p3d-sidebar');
  const p3dChat = document.getElementById('ag-p3d-chat');
  const p3dComposer = document.getElementById('ag-p3d-composer');
  const p3dSmooth = document.getElementById('ag-p3d-smooth');

  function renderSpatialPresets() {
    const presets = eng()?.parallaxPresets || {};
    const activePreset = eng()?.getParallaxState?.()?.preset;
    p3dPresetsGrid.innerHTML = '';
    Object.values(presets).forEach(p => {
      const card = document.createElement('div');
      card.className = 'ag-glass-preset-card' + (activePreset === p.id ? ' active' : '');
      card.innerHTML = `<div class="ag-gp-name">${p.name}</div><div class="ag-gp-desc">${p.desc}</div>`;
      card.addEventListener('click', () => {
        eng()?.applyParallaxPreset?.(p.id);
        syncSpatialControls();
      });
      p3dPresetsGrid.appendChild(card);
    });
  }

  function syncSpatialControls() {
    renderSpatialPresets();
    const s = eng()?.getParallaxState?.()?.settings;
    if (!s) return;

    p3dEnabledChk.checked = s.enabled !== false;
    p3dControlsWrap.style.opacity = p3dEnabledChk.checked ? '1' : '0.42';
    p3dControlsWrap.style.pointerEvents = p3dEnabledChk.checked ? 'auto' : 'none';

    const bgVal = Math.round(Number(s.bgDepth ?? 2.0) * 10);
    p3dBgDepth.value = bgVal;
    document.getElementById('ag-p3d-bgdepth-val').textContent = (bgVal / 10).toFixed(1) + '%';

    const tiltVal = Math.round(Number(s.tiltAngle ?? 1.8) * 10);
    p3dTilt.value = tiltVal;
    document.getElementById('ag-p3d-tilt-val').textContent = (tiltVal / 10).toFixed(1) + '°';

    p3dUiEnabledChk.checked = s.uiEnabled !== false;
    p3dSpecularChk.checked = s.specularLight !== false;
    p3dAmbientChk.checked = !!s.ambientFloat;

    p3dUiSlidersWrap.style.opacity = p3dUiEnabledChk.checked ? '1' : '0.42';
    p3dUiSlidersWrap.style.pointerEvents = p3dUiEnabledChk.checked ? 'auto' : 'none';

    const sbVal = Number(s.sidebarDepth ?? 0.45) * 10;
    p3dSidebar.value = sbVal;
    document.getElementById('ag-p3d-sidebar-val').textContent = (sbVal / 10).toFixed(2) + '%';

    const chVal = Number(s.chatDepth ?? 0.35) * 10;
    p3dChat.value = chVal;
    document.getElementById('ag-p3d-chat-val').textContent = (chVal / 10).toFixed(2) + '%';

    const cpVal = Number(s.composerDepth ?? 0.75) * 10;
    p3dComposer.value = cpVal;
    document.getElementById('ag-p3d-composer-val').textContent = (cpVal / 10).toFixed(2) + '%';

    const smVal = Math.round(Number(s.smoothness ?? 0.14) * 100);
    p3dSmooth.value = smVal;
    document.getElementById('ag-p3d-smooth-val').textContent = String(smVal);
  }

  function bindParallaxSlider(el, valId, fmt, toVal, key) {
    el.addEventListener('input', () => {
      document.getElementById(valId).textContent = fmt(Number(el.value));
      eng()?.updateParallaxSettings?.({ [key]: toVal(Number(el.value)) }, { persist: false, silent: true });
    });
    el.addEventListener('change', () => {
      eng()?.updateParallaxSettings?.({ [key]: toVal(Number(el.value)) }, { persist: true });
    });
  }
  bindParallaxSlider(p3dBgDepth, 'ag-p3d-bgdepth-val', v => (v / 10).toFixed(1) + '%', v => v / 10, 'bgDepth');
  bindParallaxSlider(p3dTilt, 'ag-p3d-tilt-val', v => (v / 10).toFixed(1) + '°', v => v / 10, 'tiltAngle');
  bindParallaxSlider(p3dSidebar, 'ag-p3d-sidebar-val', v => (v / 10).toFixed(2) + '%', v => v / 10, 'sidebarDepth');
  bindParallaxSlider(p3dChat, 'ag-p3d-chat-val', v => (v / 10).toFixed(2) + '%', v => v / 10, 'chatDepth');
  bindParallaxSlider(p3dComposer, 'ag-p3d-composer-val', v => (v / 10).toFixed(2) + '%', v => v / 10, 'composerDepth');
  bindParallaxSlider(p3dSmooth, 'ag-p3d-smooth-val', v => String(v), v => v / 100, 'smoothness');

  p3dEnabledChk.addEventListener('change', () => {
    eng()?.updateParallaxSettings?.({ enabled: p3dEnabledChk.checked }, { persist: true });
    syncSpatialControls();
  });
  p3dUiEnabledChk.addEventListener('change', () => {
    eng()?.updateParallaxSettings?.({ uiEnabled: p3dUiEnabledChk.checked }, { persist: true });
    syncSpatialControls();
  });
  p3dSpecularChk.addEventListener('change', () => {
    eng()?.updateParallaxSettings?.({ specularLight: p3dSpecularChk.checked }, { persist: true });
  });
  p3dAmbientChk.addEventListener('change', () => {
    eng()?.updateParallaxSettings?.({ ambientFloat: p3dAmbientChk.checked }, { persist: true });
  });

  // ── Built-in Preset Themes Tab ──
  const themesMeta = [
    { id: 'curry', name: '库里 30', badge: '#ffc72c', desc: '金州勇士荣耀蓝金 · SC30 专属徽章' },
    { id: 'ios-flow', name: '原版 iOS 流光', badge: '#0071e3', desc: '苹果原汁原味 · 晶莹微流光' },
    { id: 'landscape', name: '自然风景', badge: '#10b981', desc: '暮色雪山湖泊 · 极光薄雾壁纸' },
    { id: 'liquid-glass', name: 'Liquid Glass', badge: '#67e8f9', desc: '极致通透 · 白光折射棱镜' },
    { id: 'custom', name: '自定义主题', badge: '#a855f7', desc: '自由色彩 · 本地图片 · 实时调参' }
  ];

  const listContainer = document.getElementById('ag-theme-list-container');
  const customDrawer = document.getElementById('ag-customizer-drawer');

  themesMeta.forEach(t => {
    const item = document.createElement('div');
    item.className = 'ag-theme-item' + (window.__AG_CURRENT_THEME__ === t.id ? ' active' : '');
    item.dataset.themeId = t.id;
    item.innerHTML = `
      <div class="ag-theme-info">
        <div class="ag-theme-badge" style="background-color: ${t.badge}; color: ${t.badge};"></div>
        <div>
          <div class="ag-theme-name">${t.name}</div>
          <div class="ag-theme-desc">${t.desc}</div>
        </div>
      </div>
      ${t.id === 'custom' ? '<button class="ag-tune-badge" id="ag-custom-gear-btn">⚙️ 调参</button>' : ''}
    `;

    item.addEventListener('click', (e) => {
      if (e.target.closest('#ag-custom-gear-btn')) return;
      eng()?.clearWeWallpaper?.({ persist: true });
      eng()?.switchTheme?.(t.id);
      listContainer.querySelectorAll('.ag-theme-item').forEach(el => el.classList.remove('active'));
      item.classList.add('active');
      if (t.id === 'custom') openCustomDrawer();
      else customDrawer.classList.remove('open');
      syncNowPlaying();
    });
    listContainer.appendChild(item);
  });

  const gearBtn = document.getElementById('ag-custom-gear-btn');
  if (gearBtn) {
    gearBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      eng()?.clearWeWallpaper?.({ persist: true });
      if (window.__AG_CURRENT_THEME__ !== 'custom') eng()?.switchTheme?.('custom');
      customDrawer.classList.toggle('open');
      syncCustomizerUI();
    });
  }

  const fileInput = document.getElementById('ag-bg-file-input');
  const uploadBtn = document.getElementById('ag-upload-bg-btn');
  const urlInput = document.getElementById('ag-bg-url-input');
  const accentInput = document.getElementById('ag-custom-accent');
  const blurInput = document.getElementById('ag-custom-blur');
  const opacityInput = document.getElementById('ag-custom-opacity');
  const glowInput = document.getElementById('ag-custom-glow');
  const radiusInput = document.getElementById('ag-custom-radius');
  const toastEl = document.getElementById('ag-custom-toast');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.style.display = 'block';
    setTimeout(() => { toastEl.style.display = 'none'; }, 2200);
  }
  function openCustomDrawer() {
    customDrawer.classList.add('open');
    syncCustomizerUI();
  }
  function syncCustomizerUI() {
    const custom = eng()?.themes?.['custom'];
    if (!custom) return;
    if (custom.colors?.accent) {
      accentInput.value = custom.colors.accent.slice(0, 7);
      document.getElementById('ag-accent-val').textContent = accentInput.value;
    }
    if (custom.glass?.blur) {
      blurInput.value = parseInt(custom.glass.blur);
      document.getElementById('ag-blur-val').textContent = blurInput.value + 'px';
    }
    if (custom.glass?.borderRadius) {
      radiusInput.value = parseInt(custom.glass.borderRadius);
      document.getElementById('ag-radius-val').textContent = radiusInput.value + 'px';
    }
  }

  panel.querySelectorAll('.ag-preset-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.preset;
      if (p === 'landscape') eng()?.updateCustomTheme?.({ wallpaper: eng().wallpapers.landscape });
      else if (p === 'curry') eng()?.updateCustomTheme?.({ wallpaper: eng().wallpapers.curry });
      else if (p === 'none') eng()?.updateCustomTheme?.({ wallpaper: null });
      showToast('✨ 已更新自定义壁纸');
    });
  });

  uploadBtn.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      eng()?.updateCustomTheme?.({ wallpaper: ev.target.result });
      showToast('📁 本地图片已载入！');
    };
    reader.readAsDataURL(file);
  });
  urlInput.addEventListener('change', () => {
    const val = urlInput.value.trim();
    if (val) {
      eng()?.updateCustomTheme?.({ wallpaper: val });
      showToast('🔗 网络图片已应用！');
    }
  });
  accentInput.addEventListener('input', () => {
    document.getElementById('ag-accent-val').textContent = accentInput.value;
    eng()?.updateCustomTheme?.({ accent: accentInput.value });
  });
  blurInput.addEventListener('input', () => {
    document.getElementById('ag-blur-val').textContent = blurInput.value + 'px';
    eng()?.updateCustomTheme?.({ blur: blurInput.value });
  });
  opacityInput.addEventListener('input', () => {
    document.getElementById('ag-opacity-val').textContent = opacityInput.value + '%';
    eng()?.updateCustomTheme?.({ opacity: opacityInput.value });
  });
  glowInput.addEventListener('input', () => {
    document.getElementById('ag-glow-val').textContent = glowInput.value + '%';
    eng()?.updateCustomTheme?.({ glow: glowInput.value });
  });
  radiusInput.addEventListener('input', () => {
    document.getElementById('ag-radius-val').textContent = radiusInput.value + 'px';
    eng()?.updateCustomTheme?.({ radius: radiusInput.value });
  });
  document.getElementById('ag-save-custom-btn').addEventListener('click', () => showToast('💾 自定义配置已保存！'));
  document.getElementById('ag-reset-custom-btn').addEventListener('click', () => {
    localStorage.removeItem('ag_custom_theme_config');
    localStorage.removeItem('ag_custom_bg');
    eng()?.switchTheme?.('custom');
    syncCustomizerUI();
    showToast('🔄 已恢复默认！');
  });

  // ── Performance Mode ──
  const perfCheckbox = document.getElementById('ag-perf-checkbox');
  perfCheckbox.checked = document.body.classList.contains('ag-performance-mode');
  perfCheckbox.addEventListener('change', (e) => {
    eng()?.setPerformanceMode?.(e.target.checked);
  });

  // Listen to state events
  window.addEventListener('ag-theme-changed', (e) => {
    const id = e.detail?.themeId;
    listContainer.querySelectorAll('.ag-theme-item').forEach(el => {
      el.classList.toggle('active', el.dataset.themeId === id);
    });
  });
  window.addEventListener('ag-we-state-changed', () => {
    syncNowPlaying();
    syncGlassControls();
  });
  window.addEventListener('ag-parallax-state-changed', () => {
    syncSpatialControls();
  });

  syncNowPlaying();
  syncGlassControls();
  syncSpatialControls();
})();
