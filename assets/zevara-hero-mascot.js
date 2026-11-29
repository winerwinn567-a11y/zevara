/* Zevara hero mascot: preserve original face artwork + CSS motion and speech. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';

  // The supplied mascot artwork already contains its intended eyes and mouth.
  // Keep those pixels intact; expression overlays are limited to the mouth and effects.
  var EYE_L = { x: 620, y: 749 }, EYE_R = { x: 910, y: 749 };
  function openEye() { return ''; }
  function arcEye() { return ''; }
  function lid() { return ''; }
  function sleepyEye() { return ''; }
  function sadEye() { return ''; }
  function angryEye() { return ''; }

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

  function render(svg, name) {
    var state = STATES[name] || STATES.welcome;
    // Render the state-specific overlays instead of clearing the SVG to a blank layer.
    // The original mascot image remains the base artwork and is never replaced.
    svg.innerHTML = [state.eyes, state.mouth, state.extra && EXTRAS[state.extra]]
      .filter(Boolean).join('');
    return state;
  }

  function create(root, options) {
    options = options || {};
    var stage = root.querySelector('.zm-stage');
    if (!stage) return { set: function () {}, get: function () { return options.start || 'welcome'; } };
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 1536 1536');
    svg.setAttribute('class', 'zm-face');
    svg.setAttribute('aria-hidden', 'true');
    stage.appendChild(svg);
    var current = null, timer = null;

    function set(name, ms) {
      var s = render(svg, name);
      stage.className = 'zm-stage ' + s.cls;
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
