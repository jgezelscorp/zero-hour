/* Section dividers: signal traces that draw once on scroll (R6 handled in brand.css).
   Blue is the defender, orange is the attacker. Pick the kind by what just happened. */
(function (root) {
  var P = {
    steady: '<path class="t-def draw-me" pathLength="1" d="M0 50 H280 l10 -8 l10 16 l10 -8 H640 l10 -8 l10 16 l10 -8 H1200"/>',
    zeroday: '<path class="t-dim" d="M0 50 H1200"/><path class="t-def draw-me" pathLength="1" d="M0 50 H420"/>' +
      '<path class="t-adv draw-me late" pathLength="1" d="M420 50 H460 L490 6 L525 94 L555 50"/>' +
      '<path class="t-def draw-me late" pathLength="1" style="transition-delay:calc(var(--draw-delay) + 0.9s)" d="M555 50 H1200"/>',
    fork: '<path class="t-def draw-me" pathLength="1" d="M0 50 C300 50 420 22 620 22 H860 l10 -8 l10 16 l10 -8 H1200"/>' +
      '<path class="t-adv draw-me" pathLength="1" d="M0 50 C300 50 420 80 540 80 L580 66 L610 94 L645 60 L685 92 L720 68 L760 88 L800 74 L840 82 H1200"/>',
    contained: '<path class="t-adv draw-me" pathLength="1" d="M0 50 H380 L410 6 L445 94 L475 50 H600"/>' +
      '<path class="t-def draw-me late" pathLength="1" d="M600 50 H1200"/>'
  };

  function html(kind) {
    if (!Object.prototype.hasOwnProperty.call(P, kind)) throw new Error("Unknown divider: " + kind);
    var paths = P[kind];
    return '<div class="draw divider" data-divider="' + kind + '" role="separator" aria-hidden="true">' +
      '<svg class="trace" viewBox="0 0 1200 100" preserveAspectRatio="xMidYMid slice" focusable="false">' + paths + "</svg></div>";
  }

  var api = { html: html, kinds: Object.keys(P) };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Dividers = api;
})(typeof window !== "undefined" ? window : globalThis);
