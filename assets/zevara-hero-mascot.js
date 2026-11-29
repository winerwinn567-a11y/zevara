/* Zevara hero mascot: picture + SVG expression overlay + CSS motion. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var EYE_L = { x: 620, y: 749 }, EYE_R = { x: 910, y: 749 }, Y = 749;
  var MOUTH = { x: 765, y: 812 };
  var INK = '#3b2a7a';

  // Covers the baked-in eyes and mouth so the overlay can draw new ones.
  var COVER =
    '<radialGradient id="zmCover" cx="50%" cy="45%" r="60%">' +
    '<stop offset="0" stop-color="#f3f6ff"/><stop offset="0.8" stop-color="#e6ecff"/><stop offset="1" stop-color="#dde5ff"/></radialGradient>' +
    '<radialGradient id="zmEye" cx="45%" cy="40%" r="60%">' +
    '<stop offset="0" stop-color="#7d5cd6"/><stop offset="1" stop-color="#2a1d63"/></radialGradient>' +
    '<ellipse cx="' + EYE_L.x + '" cy="' + Y + '" rx="74" ry="80" fill="url(#zmCover)"/>' +
    '<ellipse cx="' + EYE_R.x + '" cy="' + Y + '" rx="74" ry="80" fill="url(#zmCover)"/>' +
    '<ellipse cx="' + MOUTH.x + '" cy="' + MOUTH.y + '" rx="62" ry="48" fill="url(#zmCover)"/>';

  function openEye(cx, dx, dy, rx, ry, pupilR) {
    var px = cx + dx, py = Y + dy;
    return '<ellipse cx="' + cx + '" cy="' + Y + '" rx="' + rx + '" ry="' + ry + '" fill="url(#zmEye)"/>' +
      '<circle cx="' + px + '" cy="' + py + '" r="' + pupilR + '" fill="' + INK + '"/>' +
      '<circle cx="' + (cx - 20) + '" cy="' + (Y - 24) + '" r="13" fill="#fff"/>' +
      '<circle cx="' + (cx + 13) + '" cy="' + (Y - 8) + '" r="7" fill="#fff"/>';
  }
  function arcEye(cx, up) {
    var d = up
      ? 'M' + (cx - 44) + ' ' + (Y + 14) + ' Q' + cx + ' ' + (Y - 52) + ' ' + (cx + 44) + ' ' + (Y + 14)
      : 'M' + (cx - 44) + ' ' + (Y - 6) + ' Q' + cx + ' ' + (Y + 40) + ' ' + (cx + 44) + ' ' + (Y - 6);
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="16" stroke-linecap="round"/>';
  }
  // Eyelid: body-colored shape above a slanted line, clipped to the eye ellipse.
  function lid(cx, yl, yr, rx, ry, pr, dx, dy) {
    var id = 'zmc' + cx + '_' + yl + '_' + yr;
    var ellipse = '<ellipse cx="' + cx + '" cy="' + Y + '" rx="' + rx + '" ry="' + ry + '"/>';
    return '<clipPath id="' + id + '">' + ellipse + '</clipPath>' +
      openEye(cx, dx || 0, dy || 0, rx, ry, pr) +
      '<g clip-path="url(#' + id + ')"><path d="M' + (cx - 90) + ' ' + yl + ' L' + (cx + 90) + ' ' + yr +
      ' L' + (cx + 90) + ' ' + (Y - 160) + ' L' + (cx - 90) + ' ' + (Y - 160) +
      ' Z" fill="#e6ecff"/></g>' +
      '<path d="M' + (cx - 70) + ' ' + yl + ' L' + (cx + 70) + ' ' + yr +
      '" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/>';
  }
  function sleepyEye(cx) { return lid(cx, Y - 6, Y - 6, 66, 73, 26, 0, 10); }
  function sadEye(cx) { return lid(cx, Y - 40, Y - 6, 62, 66, 24, 0, 10); }
  function angryEye(cx) { return lid(cx, Y - 76, Y - 34, 64, 46, 22, 0, 4); }

  var mouthSmile = '<path d="M735 800 Q765 838 795 800" fill="none" stroke="#c2185b" stroke-width="10" stroke-linecap="round"/>';
  var mouthBigSmile = '<path d="M722 798 Q765 850 808 798 Z" fill="#c2185b"/><path d="M742 806 Q765 836 788 806 Q765 818 742 806Z" fill="#ff8fb1"/>';
  var mouthOpenD = '<path d="M720 796 Q765 862 810 796 Z" fill="#8e1b48"/><path d="M742 808 Q765 834 788 808 Z" fill="#ff7aa2"/>';
  var mouthO = '<ellipse cx="765" cy="818" rx="20" ry="26" fill="#8e1b48"/>';
  var mouthFrown = '<path d="M738 834 Q765 802 792 834" fill="none" stroke="#c2185b" stroke-width="10" stroke-linecap="round"/>';
  var mouthWavy = '<path d="M735 818 q8 -9 15 0 t15 0 t15 0 t15 0" fill="none" stroke="#c2185b" stroke-width="8" stroke-linecap="round"/>';
  var mouthTeeth = '<path d="M728 806 Q765 834 802 806 Q765 846 728 806Z" fill="#8e1b48"/>' +
    '<path d="M745 812 l8 10 l8 -10 l8 10 l8 -10" fill="none" stroke="#fff" stroke-width="5"/>';
  var mouthSmallSmile = '<path d="M746 814 Q765 828 784 814" fill="none" stroke="#c2185b" stroke-width="8" stroke-linecap="round"/>';

  var STATES = {
    welcome: { cls: 'bob', eyes: openEye(EYE_L.x, 0, 0, 66, 73, 26) + openEye(EYE_R.x, 0, 0, 66, 73, 26), mouth: mouthSmile },
    happy: { cls: 'bob', eyes: arcEye(EYE_L.x, true) + arcEye(EYE_R.x, true), mouth: mouthBigSmile },
    excited: { cls: 'bounce', eyes: openEye(EYE_L.x, 0, -4, 72, 80, 30) + openEye(EYE_R.x, 0, -4, 72, 80, 30), mouth: mouthOpenD, extra: 'sparkles' },
    curious: { cls: 'tilt', eyes: openEye(EYE_L.x, -10, -6, 64, 70, 24) + openEye(EYE_R.x, -10, -6, 64, 70, 24), mouth: mouthSmallSmile },
    surprised: { cls: 'squash', eyes: openEye(EYE_L.x, 0, 0, 80, 86, 12) + openEye(EYE_R.x, 0, 0, 80, 86, 12), mouth: mouthO },
    thinking: { cls: 'bob', eyes: openEye(EYE_L.x, -24, -20, 66, 73, 24) + openEye(EYE_R.x, -24, -20, 66, 73, 24), mouth: mouthWavy, extra: 'dots' },
    sad: { cls: 'droop', eyes: sadEye(EYE_L.x) + sadEye(EYE_R.x), mouth: mouthFrown, extra: 'tear' },
    sleepy: { cls: 'bob slow', eyes: sleepyEye(EYE_L.x) + sleepyEye(EYE_R.x), mouth: mouthSmallSmile, extra: 'zzz' },
    angry: { cls: 'shake', eyes: angryEye(EYE_L.x) + angryEye(EYE_R.x), mouth: mouthTeeth, extra: 'steam' },
    celebrating: { cls: 'bounce', eyes: arcEye(EYE_L.x, true) + arcEye(EYE_R.x, true), mouth: mouthOpenD, extra: 'confetti' }
  };

  var EXTRAS = {
    sparkles: '<text x="470" y="640" font-size="70" fill="#ffd54a">✦</text><text x="1000" y="620" font-size="56" fill="#ffd54a">✦</text>',
    dots: '<circle cx="1080" cy="520" r="14" fill="#8fb4ff"/><circle cx="1120" cy="470" r="20" fill="#8fb4ff"/><circle cx="1170" cy="400" r="30" fill="#8fb4ff"/>',
    tear: '<path d="M1010 890 Q1028 930 1010 948 Q992 930 1010 890Z" fill="#6fd4ff"/>',
    zzz: '<text x="1080" y="520" font-size="90" font-weight="800" fill="#7d5cd6">Z</text><text x="1150" y="430" font-size="64" font-weight="800" fill="#7d5cd6">z</text>',
    steam: '<path d="M1040 540 q20 -40 0 -80 q-20 -40 0 -80" fill="none" stroke="#ff6b8a" stroke-width="16" stroke-linecap="round"/>',
    confetti: '<rect x="420" y="520" width="26" height="12" fill="#ff8fb1" transform="rotate(20 420 520)"/><rect x="1080" y="470" width="26" height="12" fill="#ffd54a" transform="rotate(-30 1080 470)"/><circle cx="1020" cy="420" r="10" fill="#6fd4ff"/><circle cx="500" cy="450" r="10" fill="#b48cff"/>'
  };

  var BLINK = '<defs><radialGradient id="zmBlinkCover" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#f3f6ff"/><stop offset="0.8" stop-color="#e6ecff"/><stop offset="1" stop-color="#dde5ff"/></radialGradient></defs>' +
    '<g class="zm-blink" aria-hidden="true"><ellipse cx="' + EYE_L.x + '" cy="' + Y + '" rx="68" ry="75" fill="url(#zmBlinkCover)"/><ellipse cx="' + EYE_R.x + '" cy="' + Y + '" rx="68" ry="75" fill="url(#zmBlinkCover)"/></g>';
  function render(svg, name) {
    var s = STATES[name] || STATES.welcome;
    // Preserve the original welcome artwork; blink lids are a subtle overlay.
    svg.innerHTML = (name === 'welcome' ? '' : COVER + s.eyes + s.mouth + (EXTRAS[s.extra] || '')) + BLINK;
    return s;
  }

  function create(root, options) {
    options = options || {};
    var stage = root.querySelector('.zm-stage');
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 1536 1536');
    svg.setAttribute('class', 'zm-face');
    svg.setAttribute('aria-hidden', 'true');
    stage.appendChild(svg);
    var current = null, timer = null;

    function set(name, ms) {
      var s = render(svg, name);
      stage.className = 'zm-stage ' + s.cls + (name === current ? '' : '');
      stage.setAttribute('data-state', name);
      current = name;
      clearTimeout(timer);
      if (ms) timer = setTimeout(function () { set(options.base || 'welcome'); }, ms);
    }
    set(options.start || 'welcome');
    return { set: set, get: function () { return current; } };
  }

  window.ZevaraHeroMascot = { create: create, states: Object.keys(STATES) };
})();
