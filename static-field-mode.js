(function () {
  const PAN_LIMIT_FACTOR = 0.52;
  let panX = 0;
  let panY = 0;
  let panStart = null;
  let suppressNextClick = false;
  let wiredStage = null;
  let originalSetZoom = null;

  function ensureStyles() {
    if (document.querySelector('[data-field-mode-style]')) return;
    const style = document.createElement('style');
    style.dataset.fieldModeStyle = '1';
    style.textContent = `
      .local-map-stage {
        touch-action: none;
        cursor: grab;
      }
      .local-map-stage.is-panning {
        cursor: grabbing;
      }
      .local-map-svg {
        will-change: transform, translate;
      }
      @media (max-width: 1200px) {
        .main { grid-template-columns: 238px minmax(0, 1fr) 278px; }
        .tb-right { gap: 7px; }
        .logo-t { font-size: 11px; }
        .logo-st { font-size: 7px; }
        .layer-row { padding: 9px 10px; }
        .feed-item { padding: 8px 10px; }
      }

      @media (max-width: 900px), (orientation: portrait) and (max-width: 1100px), (max-width: 1000px) and (max-height: 550px) {
        html, body { width: 100%; height: 100dvh; }
        .app { grid-template-rows: auto minmax(0, 1fr) auto; }
        .top-bar {
          display: grid;
          grid-template-columns: 23px minmax(0, 1fr) auto;
          padding: 6px 8px;
          gap: 4px 6px;
        }
        .tb-left, .logo, .logo-copy { display: contents; }
        .tb-center, .dtg, .op-badge { display: none; }
        .tb-right { grid-column: 3; grid-row: 1; gap: 4px; }
        .logo svg { grid-column: 1; grid-row: 1; width: 23px; height: 23px; }
        .logo-t { grid-column: 2; grid-row: 1; font-size: 10px; line-height: 1.2; overflow-wrap: anywhere; }
        .logo-st, .repo-links { display: none; }
        .top-links { grid-column: 1 / -1; flex-wrap: wrap; gap: 4px; margin: 0; }
        .top-links a {
          flex: 1 0 auto;
          justify-content: center;
          height: auto;
          min-height: 44px;
          padding: 4px 6px;
          font-size: 9px;
          letter-spacing: 0.08em;
        }
        .tb-right .iconbtn {
          justify-content: center;
          min-width: 44px;
          min-height: 44px;
          padding: 0 5px;
          font-size: 9px;
          letter-spacing: 0;
          white-space: nowrap;
        }
        .tb-right .globe-action { gap: 0; font-size: 0; }
        .tb-right .phone-control { display: inline-flex; }
        .top-links a, .iconbtn, .layer-control, .infra-subtoggle,
        .rail-btn, .zoom-controls button, .local-zoom-controls button,
        .economy-close, .feed-item, .insp-close, .tw-opt {
          touch-action: manipulation;
        }
        .layer-control, .infra-subtoggle, .rail-btn, .insp-close { min-height: 44px; }
        .insp-close { min-width: 44px; }
        .main {
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          grid-template-rows: minmax(0, 1fr) minmax(220px, 40vh);
          gap: 1px;
        }
        .globe-wrap {
          grid-column: 1 / 3;
          grid-row: 1;
          min-height: 0;
        }
        .rail-left {
          grid-column: 1;
          grid-row: 2;
          min-height: 0;
        }
        .rail-right {
          grid-column: 2;
          grid-row: 2;
          min-height: 0;
        }
        .rail-hd { padding: 7px 10px; font-size: 9px; }
        .layers { padding: 3px 0; -webkit-overflow-scrolling: touch; touch-action: pan-y; }
        .layer-row { padding: 7px 18px 7px 9px; }
        .layer-head { gap: 7px; touch-action: manipulation; }
        .layer-idx { width: 17px; height: 17px; font-size: 9px; }
        .layer-label { font-size: 9px; }
        .layer-sub { font-size: 7.2px; line-height: 1.25; }
        .layer-slider { margin-top: 5px; padding-left: 0; gap: 5px; }
        .rail-ft { display: block; padding: 8px 10px; }
        .inspector { max-height: 50%; }
        .insp-hd, .feed-head { padding: 7px 10px; }
        .insp-body { padding: 8px 10px; }
        .feed-item { padding: 7px 10px; gap: 7px; }
        .feed-title {
          white-space: normal;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        .bottom-bar {
          height: auto;
          min-height: 24px;
          overflow-x: auto;
          overflow-y: hidden;
          white-space: nowrap;
          gap: 10px;
          padding: 3px 8px;
        }
        .bottom-bar .stat { flex: 0 0 auto; }
        .local-map-overlay {
          padding: 10px;
          gap: 7px;
        }
        .local-map-top, .local-map-foot {
          gap: 8px;
          letter-spacing: 0.12em;
        }
        .local-map-title { font-size: 10px; }
        .local-map-status, .local-map-foot { font-size: 8px; }
        .local-zoom-controls { right: 8px; }
        .local-zoom-controls button {
          width: 44px;
          height: 44px;
          font-size: 16px;
        }
        .local-zoom-label { font-size: 7px; }
        .zoom-controls { right: 8px; }
        .zoom-controls button { width: 44px; height: 44px; font-size: 18px; }
        .globe canvas { touch-action: none; }
        .tweaks-overlay { padding: 8px; }
        .tweaks-overlay > div { width: min(100%, 480px); max-height: 100%; overflow-y: auto; }
        .tweaks { min-width: 0; }
        .tw-row { flex-wrap: wrap; }
        .tw-opt { white-space: normal; }
        .tweaks .iconbtn, .tw-opt, .tw-row label, .economy-close { min-height: 44px; }

        .app.is-map-expanded {
          grid-template-rows: auto minmax(220px, 1fr);
        }
        .app.is-map-expanded .main {
          grid-template-columns: minmax(0, 1fr);
          grid-template-rows: minmax(0, 1fr);
          overflow: hidden;
        }
        .app.is-map-expanded .globe-wrap {
          grid-column: 1;
          grid-row: 1;
          min-height: 0;
        }
        .app.is-map-expanded .phone-section-links,
        .app.is-map-expanded .rail-left,
        .app.is-map-expanded .rail-right,
        .app.is-map-expanded .bottom-bar { display: none; }
        .app.is-map-expanded .globe canvas,
        .app.is-map-expanded .local-map-stage { touch-action: none; }
      }

      @media (max-width: 620px), (max-width: 1000px) and (max-height: 550px) {
        html, body, #root, .app { height: auto; }
        html, body { overflow: visible; }
        .app { display: block; min-height: 100dvh; }
        .app.is-map-expanded { display: grid; }
        .phone-section-links {
          position: sticky;
          top: 0;
          z-index: 25;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          border-block: 1px solid var(--edge);
          background: var(--bg1);
        }
        .phone-section-links a {
          display: grid;
          min-height: 44px;
          place-items: center;
          color: var(--text);
          font: 600 11px var(--mono);
          text-decoration: none;
          text-transform: uppercase;
          touch-action: manipulation;
        }
        .phone-section-links a + a { border-left: 1px solid var(--edge); }
        .phone-section-links a:focus-visible { outline-offset: -3px; }
        .main { display: flex; flex-direction: column; overflow: visible; }
        .globe-wrap { order: -1; min-height: clamp(240px, 53svh, 480px); }
        .app.is-map-expanded .main { display: grid; }
        .globe-wrap, .rail-left, .rail-right { scroll-margin-top: 46px; }
        .globe canvas, .local-map-stage:not(.is-zoomed) { touch-action: pan-y pinch-zoom; }
        .rail-left, .rail-right, .layers, .feed-list { overflow: visible; }
        .layers { touch-action: auto; }
        .rail-right .inspector { max-height: none; }
        .picked-wrap {
          display: flex;
          left: 8px;
          right: 64px;
          bottom: 8px;
          width: auto;
          max-width: 300px;
          max-height: calc(100% - 16px);
        }
        .picked-wrap .inspector { max-height: 100%; }
        .economy-panel { inset: 8px; }
        .bottom-bar { flex-wrap: wrap; overflow: visible; padding-block: 8px; }
        .bottom-bar .spacer { display: none; }
        .bottom-bar .stat { min-width: 0; max-width: 100%; white-space: normal; }
        .bottom-bar .st-lbl { flex-shrink: 0; }
        .bottom-bar .st-val { min-width: 0; overflow-wrap: anywhere; }
        .xh, .bearing { display: none; }
        .local-map-overlay { padding: 8px; }
        .local-map-foot { display: none; }
      }

      @media (max-width: 360px) {
        .top-links { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
      }

      @media (pointer: coarse) {
        .feed-item, .layer-row, .layer-head button { min-height: 44px; }
        .layer-head button { min-width: 44px; }
        .opSlider { min-height: 32px; }
        .opSlider::-webkit-slider-thumb { width: 22px; height: 22px; }
        .opSlider::-moz-range-thumb { width: 22px; height: 22px; }
        .local-county, .local-road, .local-lake, .local-water-line,
        .local-park-zone, .local-city-dot, .local-power-line { touch-action: manipulation; }
      }
    `;
    document.head.appendChild(style);
  }

  function localMode() {
    return Boolean(document.querySelector('.globe-wrap.local-map-mode'));
  }

  function zoomLevel() {
    return window.GlobalDataLocalLayer?.getZoom?.() || 1;
  }

  function stageEl() {
    return document.querySelector('[data-local-map-overlay] .local-map-stage');
  }

  function svgEl() {
    return document.querySelector('[data-local-map-overlay] [data-local-map-svg]');
  }

  function clampPan() {
    const stage = stageEl();
    const zoom = zoomLevel();
    if (!stage || zoom <= 1) {
      panX = 0;
      panY = 0;
      return;
    }
    const maxX = Math.max(0, stage.clientWidth * (zoom - 1) * PAN_LIMIT_FACTOR);
    const maxY = Math.max(0, stage.clientHeight * (zoom - 1) * PAN_LIMIT_FACTOR);
    panX = Math.max(-maxX, Math.min(maxX, panX));
    panY = Math.max(-maxY, Math.min(maxY, panY));
  }

  function applyPan() {
    clampPan();
    const svg = svgEl();
    if (!svg) return;
    svg.style.translate = `${panX.toFixed(1)}px ${panY.toFixed(1)}px`;
  }

  function panBy(dx, dy) {
    if (zoomLevel() <= 1) return;
    panX += dx;
    panY += dy;
    applyPan();
  }

  function resetFieldView() {
    panX = 0;
    panY = 0;
    if (window.GlobalDataLocalLayer?.setZoom) window.GlobalDataLocalLayer.setZoom(1);
    applyPan();
  }

  function extendLocalApi() {
    const api = window.GlobalDataLocalLayer;
    if (!api || api.__fieldModeExtended) return;
    originalSetZoom = api.setZoom?.bind(api);
    if (originalSetZoom) {
      api.setZoom = value => {
        originalSetZoom(value);
        applyPan();
      };
    }
    api.panBy = panBy;
    api.resetView = resetFieldView;
    api.getPan = () => ({ x: panX, y: panY });
    api.__fieldModeExtended = true;
  }

  function wireStage() {
    const stage = stageEl();
    if (!stage || stage === wiredStage) return;
    wiredStage = stage;
    stage.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      suppressNextClick = false;
      if (!localMode() || zoomLevel() <= 1 || event.target.closest?.('[data-local-zoom-controls]')) return;
      panStart = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        panX,
        panY,
        moved: false,
      };
    });
    stage.addEventListener('pointermove', event => {
      if (!panStart || panStart.id !== event.pointerId) return;
      const dx = event.clientX - panStart.x;
      const dy = event.clientY - panStart.y;
      if (!panStart.moved) {
        if (Math.hypot(dx, dy) < 8) return;
        panStart.moved = true;
        stage.classList.add('is-panning');
        stage.setPointerCapture(event.pointerId);
      }
      panX = panStart.panX + dx;
      panY = panStart.panY + dy;
      applyPan();
    });
    const finishPan = event => {
      if (!panStart || panStart.id !== event.pointerId) return;
      suppressNextClick = panStart.moved && event.type === 'pointerup';
      panStart = null;
      stage.classList.remove('is-panning');
    };
    stage.addEventListener('pointerup', finishPan);
    stage.addEventListener('pointercancel', finishPan);
    stage.addEventListener('lostpointercapture', finishPan);
    stage.addEventListener('click', event => {
      if (!suppressNextClick || event.detail === 0) return;
      event.preventDefault();
      event.stopPropagation();
      suppressNextClick = false;
    }, true);
  }

  window.addEventListener('keydown', event => {
    if (!localMode()) return;
    if (event.target?.tagName === 'INPUT' || event.target?.tagName === 'TEXTAREA') return;
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', '0'].includes(event.key)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const step = 44;
    if (event.key === '0') resetFieldView();
    if (event.key === 'ArrowUp') panBy(0, step);
    if (event.key === 'ArrowDown') panBy(0, -step);
    if (event.key === 'ArrowLeft') panBy(step, 0);
    if (event.key === 'ArrowRight') panBy(-step, 0);
  }, true);


  window.addEventListener('resize', applyPan);
  ensureStyles();
  setInterval(() => {
    extendLocalApi();
    wireStage();
    applyPan();
  }, 350);
})();
