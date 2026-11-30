/* Zevara hero mascot expression engine. The supplied artwork remains the body; this SVG adds only transparent facial details. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var EYE_L = { x: 620, y: 749 }, EYE_R = { x: 910, y: 749 };

  function openEye(x, dx, dy, w, h, tilt) {
    var cx = x + (dx || 0), cy = EYE_L.y + (dy || 0);
    return '<g transform="rotate(' + (tilt || 0) + ' ' + cx + ' ' + cy + ')">' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (w / 2) + '" ry="' + (h / 2) + '" fill="#fff7ff" stroke="#704b83" stroke-width="8"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 5) + '" rx="' + Math.max(13, w * .27) + '" ry="' + Math.max(18, h * .34) + '" fill="#382343"/>' +
      '<circle cx="' + (cx - 9) + '" cy="' + (cy - 12) + '" r="10" fill="#fff"/>' +
      '<circle cx="' + (cx + 9) + '" cy="' + (cy + 16) + '" r="4" fill="#e8caff"/></g>';
  }
  function arcEye(x, happy) {
    var y = EYE_L.y + (happy ? 8 : 0);
    return '<path d="M' + (x - 38) + ' ' + y + ' Q' + x + ' ' + (y - 44) + ' ' + (x + 38) + ' ' + y + '" fill="none" stroke="#573465" stroke-width="17" stroke-linecap="round"/>';
  }
  function lid(x) {
    return '<path d="M' + (x - 36) + ' 744 Q' + x + ' 775 ' + (x + 36) + ' 744" fill="none" stroke="#704b83" stroke-width="13" stroke-linecap="round"/>';
  }
  function sleepyEye(x) {
    return '<path d="M' + (x - 36) + ' 752 Q' + x + ' 778 ' + (x + 36) + ' 752" fill="none" stroke="#573465" stroke-width="15" stroke-linecap="round"/>';
  }
  function sadEye(x) {
    return '<g>' + openEye(x, 0, 5, 58, 62, 0) + '<path d="M' + (x - 39) + ' 700 Q' + x + ' 720 ' + (x + 35) + ' 710" fill="none" stroke="#704b83" stroke-width="13" stroke-linecap="round"/></g>';
  }
  function angryEye(x) {
    return '<g>' + openEye(x, 0, 4, 58, 62, 0) + '<path d="M' + (x - 38) + ' 708 L' + (x + 35) + ' 732" fill="none" stroke="#704b83" stroke-width="16" stroke-linecap="round"/></g>';
  }

  var mouthSmile = '<path d="M735 800 Q765 838 795 800" fill="none" stroke="#8e315e" stroke-width="12" stroke-linecap="round"/>';
  var mouthBigSmile = '<path d="M722 798 Q765 850 808 798 Q765 870 722 798Z" fill="#8e315e"/><path d="M742 808 Q765 836 788 808 Q765 818 742 808Z" fill="#ff9fbd"/>';
  var mouthOpenD = '<path d="M720 796 Q765 862 810 796 Q765 884 720 796Z" fill="#8e1b48"/><path d="M742 808 Q765 834 788 808Z" fill="#ff7aa2"/>';
  var mouthO = '<ellipse cx="765" cy="818" rx="23" ry="30" fill="#8e1b48" stroke="#682b63" stroke-width="6"/>';
  var mouthFrown = '<path d="M738 834 Q765 802 792 834" fill="none" stroke="#8e315e" stroke-width="12" stroke-linecap="round"/>';
  var mouthWavy = '<path d="M735 818 q8 -9 15 0 t15 0 t15 0 t15 0" fill="none" stroke="#8e315e" stroke-width="10" stroke-linecap="round"/>';
  var mouthTeeth = '<path d="M728 806 Q765 834 802 806 Q765 846 728 806Z" fill="#8e1b48"/><path d="M745 812 l8 10 l8 -10 l8 10 l8 -10" fill="none" stroke="#fff" stroke-width="5"/>';
  var mouthSmallSmile = '<path d="M746 814 Q765 828 784 814" fill="none" stroke="#8e315e" stroke-width="9" stroke-linecap="round"/>';

  var STATES = {
    welcome: { cls: 'bob', eyes: openEye(EYE_L.x, 0, 0, 66, 73, 0) + openEye(EYE_R.x, 0, 0, 66, 73, 0), mouth: mouthSmile },
    happy: { cls: 'bob', eyes: arcEye(EYE_L.x, true) + arcEye(EYE_R.x, true), mouth: mouthBigSmile, extra: 'sparkles' },
    excited: { cls: 'bounce', eyes: openEye(EYE_L.x, 0, -4, 72, 80, 0) + openEye(EYE_R.x, 0, -4, 72, 80, 0), mouth: mouthOpenD, extra: 'sparkles' },
    curious: { cls: 'tilt', eyes: openEye(EYE_L.x, -10, -6, 64, 70, -8) + openEye(EYE_R.x, -10, -6, 64, 70, 8), mouth: mouthSmallSmile },
    surprised: { cls: 'squash', eyes: openEye(EYE_L.x, 0, 0, 80, 86, 0) + openEye(EYE_R.x, 0, 0, 80, 86, 0), mouth: mouthO, extra: 'sparkles' },
    thinking: { cls: 'bob', eyes: openEye(EYE_L.x, -18, -14, 62, 70, -8) + openEye(EYE_R.x, -18, -14, 62, 70, -8), mouth: mouthWavy, extra: 'dots' },
    sad: { cls: 'droop', eyes: sadEye(EYE_L.x) + sadEye(EYE_R.x), mouth: mouthFrown, extra: 'tear' },
    sleepy: { cls: 'bob slow', eyes: sleepyEye(EYE_L.x) + sleepyEye(EYE_R.x), mouth: mouthSmallSmile, extra: 'zzz' },
    angry: { cls: 'shake', eyes: angryEye(EYE_L.x) + angryEye(EYE_R.x), mouth: mouthTeeth, extra: 'steam' },
    celebrating: { cls: 'bounce', eyes: arcEye(EYE_L.x, true) + arcEye(EYE_R.x, true), mouth: mouthOpenD, extra: 'confetti' }
  };

  var EXTRAS = {
    sparkles: '<path d="M470 610 l13 30 30 13 -30 13 -13 30 -13 -30 -30 -13 30 -13Z" fill="#ffd54a"/><path d="M1050 590 l10 23 23 10 -23 10 -10 23 -10 -23 -23 -10 23 -10Z" fill="#ffd54a"/>',
    dots: '<circle cx="1080" cy="520" r="14" fill="#8fb4ff"/><circle cx="1120" cy="470" r="20" fill="#8fb4ff"/><circle cx="1170" cy="400" r="30" fill="#8fb4ff"/>',
    tear: '<path d="M1010 890 Q1028 930 1010 948 Q992 930 1010 890Z" fill="#6fd4ff"/>',
    zzz: '<text x="1080" y="520" font-size="90" font-weight="800" fill="#7d5cd6">Z</text><text x="1150" y="430" font-size="64" font-weight="800" fill="#7d5cd6">z</text>',
    steam: '<path d="M1040 540 q20 -40 0 -80 q-20 -40 0 -80" fill="none" stroke="#ff6b8a" stroke-width="16" stroke-linecap="round"/>',
    confetti: '<path d="M420 520 l32 12 M1080 470 l-30 18 M1020 420 l8 22 M500 450 l-8 22" fill="none" stroke-linecap="round" stroke-width="13" stroke="#ff8fb1"/><circle cx="1020" cy="420" r="10" fill="#6fd4ff"/><circle cx="500" cy="450" r="10" fill="#b48cff"/>'
  };

  function render(svg, name) {
    var state = STATES[name] || STATES.welcome;
    svg.innerHTML = (state.eyes || '') + (state.mouth || '') + (state.extra ? (EXTRAS[state.extra] || '') : '');
    return state;
  }

  function create(root, options) {
    options = options || {};
    var stage = root && root.querySelector('.zm-stage');
    if (!stage) return { set: function () {}, get: function () { return 'welcome'; } };
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 1536 1536');
    svg.setAttribute('class', 'zm-face');
    svg.setAttribute('aria-hidden', 'true');
    stage.appendChild(svg);
    var current = null, timer = null;

    function set(name, ms) {
      var safeName = STATES[name] ? name : (options.base || 'welcome');
      var s = render(svg, safeName);
      stage.className = 'zm-stage ' + s.cls;
      stage.setAttribute('data-state', safeName);
      current = safeName;
      clearTimeout(timer);
      if (ms) timer = setTimeout(function () { set(options.base || 'welcome'); }, ms);
    }
    set(options.start || 'welcome');
    return { set: set, get: function () { return current; } };
  }

  window.ZevaraHeroMascot = { create: create, states: Object.keys(STATES) };
})();


/* ZEVARA_ASSISTANT_DRAG_FIX_START */
(function () {
  'use strict';
  var STYLE_ID = 'zevara-assistant-drag-fix-style';

  function install() {
    if (typeof document === 'undefined' || !document || typeof document.getElementById !== 'function') return false;
    if (document.getElementById(STYLE_ID)) return true;
    var button = document.getElementById('zevara-star-btn');
    var panel = document.getElementById('zevara-chat-sparkle');
    var header = document.getElementById('zevara-sparkle-header');
    var close = document.getElementById('zevara-sparkle-close');
    if (!button || !panel || !header || !document.head) return false;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent =
      '#hybrid-home .hybrid-hero-photo{background:transparent!important;box-shadow:none!important;border:0!important;border-radius:0!important;min-height:0!important;padding:0!important;overflow:visible!important}' +
      '#hybrid-home .hybrid-hero-photo:before,#hybrid-home .hybrid-hero-photo:after{display:none!important;content:none!important}' +
      '#hybrid-home .hybrid-hero-photo #zevara-mascot{background:transparent!important;box-shadow:none!important;border:0!important}' +
      '#hybrid-home .hybrid-hero-photo #zevara-mascot .zm-character{cursor:pointer;touch-action:manipulation}';
    document.head.appendChild(style);

    function clamp(value, min, max) {
      return Math.max(min, Math.min(Math.max(min, max), value));
    }

    function makeDraggable(element, handle, suppressTapAfterDrag) {
      if (handle.dataset && handle.dataset.zevaraDragFix === '1') return;
      if (handle.dataset) handle.dataset.zevaraDragFix = '1';
      handle.style.touchAction = 'none';
      handle.style.cursor = 'move';
      var active = null;
      var suppressClick = false;
      var resetTimer = null;

      handle.addEventListener('pointerdown', function (event) {
        if (event.button !== undefined && event.button !== 0) return;
        if (close && event.target && (event.target === close || event.target.id === close.id)) return;
        if (event.stopImmediatePropagation) event.stopImmediatePropagation();
        if (event.stopPropagation) event.stopPropagation();
        var rect = element.getBoundingClientRect();
        active = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          left: rect.left,
          top: rect.top,
          moved: false
        };
        element.style.position = 'fixed';
        element.style.left = rect.left + 'px';
        element.style.top = rect.top + 'px';
        element.style.right = 'auto';
        element.style.bottom = 'auto';
        element.style.margin = '0';
        if (handle.setPointerCapture && event.pointerId !== undefined) {
          try { handle.setPointerCapture(event.pointerId); } catch (error) {}
        }
      }, true);

      document.addEventListener('pointermove', function (event) {
        if (!active || event.pointerId !== active.pointerId) return;
        var dx = event.clientX - active.startX;
        var dy = event.clientY - active.startY;
        if (Math.hypot(dx, dy) > 5) active.moved = true;
        if (!active.moved) return;
        if (event.preventDefault) event.preventDefault();
        var maxLeft = Math.max(8, window.innerWidth - element.offsetWidth - 8);
        var maxTop = Math.max(8, window.innerHeight - element.offsetHeight - 8);
        element.style.left = clamp(active.left + dx, 8, maxLeft) + 'px';
        element.style.top = clamp(active.top + dy, 8, maxTop) + 'px';
      }, { capture: true, passive: false });

      function finish(event) {
        if (!active || (event.pointerId !== undefined && event.pointerId !== active.pointerId)) return;
        var moved = active.moved;
        active = null;
        if (moved && suppressTapAfterDrag) {
          suppressClick = true;
          if (resetTimer !== null) clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            suppressClick = false;
            resetTimer = null;
          }, 350);
        }
      }
      document.addEventListener('pointerup', finish, true);
      document.addEventListener('pointercancel', finish, true);

      if (suppressTapAfterDrag) {
        element.addEventListener('click', function (event) {
          if (!suppressClick) return;
          suppressClick = false;
          if (resetTimer !== null) clearTimeout(resetTimer);
          resetTimer = null;
          if (event.preventDefault) event.preventDefault();
          if (event.stopImmediatePropagation) event.stopImmediatePropagation();
          if (event.stopPropagation) event.stopPropagation();
        }, true);
      }
    }

    makeDraggable(button, button, true);
    makeDraggable(panel, header, false);
    return true;
  }

  function boot() {
    if (install()) return;
    if (!window.MutationObserver || !document.documentElement) return;
    var observer = new window.MutationObserver(function () {
      if (install()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
/* ZEVARA_ASSISTANT_DRAG_FIX_END */
