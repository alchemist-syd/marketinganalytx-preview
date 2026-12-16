/* Velocity Diagnostic: live MEI scoring and gauge.
   Scale: 0 to 30. Each answer adds 1-3 points, so the running total climbs from 0 as
   questions are answered. A finished form scores 10-30, so 0-10 can never be a final result.
   Bands (shown once all ten are answered): 10-16 red, 17-24 amber, 25-30 green.
   The dial is coloured red 0-17, amber 17-25, green 25-30 (a finished form never scores below 10). */
(function () {
  'use strict';
  var form = document.getElementById('dx-form');
  var gaugeEl = document.getElementById('dx-gauge');
  if (!form || !gaugeEl) return;

  var MAX = 30, QUESTIONS = 10;
  /* Colours come from the design tokens in styles.css (fallbacks match them) */
  var rootCss = getComputedStyle(document.documentElement);
  function tok(name, fallback) { return rootCss.getPropertyValue(name).trim() || fallback; }
  var BANDS = [
    { key: 'low',  from: 0, to: 17, color: tok('--burgundy-500', '#a83050'), title: 'Pipeline Stagnation',
      desc: 'Your team is constrained by rigid planning and TIMWOODS waste. Time-to-market exposes your business to agile competitors. A full operational transformation using the Analytx Method is recommended.' },
    { key: 'mid',  from: 17, to: 25, color: tok('--gold-500', '#c9941e'), title: 'Operational Friction Zone',
      desc: 'Your organization experiences campaign lag and review queue friction. Inefficient processes eat into your ROI. The Analytx Method targets these friction points to accelerate your execution velocity.' },
    { key: 'high', from: 25, to: 30, color: tok('--teal-700', '#166872'), title: 'High Velocity Engine',
      desc: 'Your operations embrace flow and agility. You are positioned to maintain a competitive advantage. The Analytx Method can help you sustain this edge and optimize further.' }
  ];

  /* ---- Gauge geometry: a half circle, value 0 at the left, 30 at the right ---- */
  var NS = 'http://www.w3.org/2000/svg';
  var CX = 120, CY = 118, R = 88, STROKE = 14, NEEDLE = 68;

  function pt(v, r) {
    var a = (v / MAX) * Math.PI;                 // 0 -> pi
    return { x: CX - r * Math.cos(a), y: CY - r * Math.sin(a) };
  }
  function arc(v1, v2, r) {
    var p1 = pt(v1, r), p2 = pt(v2, r);
    return 'M' + p1.x.toFixed(2) + ' ' + p1.y.toFixed(2) +
           ' A' + r + ' ' + r + ' 0 0 1 ' + p2.x.toFixed(2) + ' ' + p2.y.toFixed(2);
  }
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(n);
    return n;
  }

  var svg = el('svg', { viewBox: '0 0 240 150', 'aria-hidden': 'true', focusable: 'false' }, gaugeEl);
  var zonePaths = {};
  BANDS.forEach(function (b) {
    zonePaths[b.key] = el('path', { d: arc(b.from, b.to, R), fill: 'none', stroke: b.color,
      'stroke-width': STROKE, 'class': 'dx-zone' }, svg);
  });
  // tick labels at the scale boundaries
  [0, 10, 17, 25, 30].forEach(function (v) {
    var p = pt(v, R + 17);
    var t = el('text', { x: p.x.toFixed(1), y: (p.y + 3).toFixed(1), 'text-anchor': 'middle',
      'font-size': 9, fill: tok('--grey-700', '#5e5a5b'), 'font-family': 'SF Mono, Fira Code, Consolas, monospace' }, svg);
    t.textContent = v;
  });
  // needle: drawn pointing straight up, rotated about the hub. -90deg = 0, +90deg = 30.
  var needle = el('g', { 'class': 'dx-needle' }, svg);
  el('line', { x1: CX, y1: CY, x2: CX, y2: CY - NEEDLE, stroke: tok('--burgundy-900', '#3A1020'), 'stroke-width': 2.5, 'stroke-linecap': 'round' }, needle);
  el('circle', { cx: CX, cy: CY, r: 5, fill: tok('--burgundy-900', '#3A1020') }, needle);
  needle.style.transformOrigin = CX + 'px ' + CY + 'px';

  /* ---- Live scoring ---- */
  var scoreEl = document.getElementById('dx-score');
  var answeredEl = document.getElementById('dx-answered');
  var statusEl = document.getElementById('dx-status');

  function readForm() {
    var total = 0, answered = 0;
    for (var i = 1; i <= QUESTIONS; i++) {
      var sel = form.querySelector('input[name="q' + i + '"]:checked');
      if (sel) { total += parseInt(sel.value, 10); answered++; }
    }
    return { total: total, answered: answered };
  }

  function render() {
    var r = readForm();
    var v = Math.min(MAX, Math.max(0, r.total));          // never outside 0-30
    needle.style.transform = 'rotate(' + ((v / MAX) * 180 - 90) + 'deg)';
    scoreEl.textContent = r.total + ' / ' + MAX;
    answeredEl.textContent = r.answered + ' / ' + QUESTIONS + ' answered';
    gaugeEl.setAttribute('aria-label', 'Score ' + r.total + ' of ' + MAX);

    var done = r.answered === QUESTIONS;
    var band = null;
    if (done) {
      band = BANDS.filter(function (b) { return r.total >= b.from && r.total < b.to; })[0] || BANDS[2];
    }
    gaugeEl.classList.toggle('has-result', done);
    Object.keys(zonePaths).forEach(function (k) {
      zonePaths[k].classList.toggle('is-active', !!band && band.key === k);
    });

    if (!done) {
      statusEl.className = 'dx-status';
      statusEl.innerHTML = '<div class="mono dx-status-title">AWAITING INPUT</div><p>Answer all ten questions, or load a sample profile, to classify your team as High Velocity (25–30), Operational Friction (17–24) or Pipeline Stagnation (10–16).</p>';
    } else {
      statusEl.className = 'dx-status dx-status--' + band.key;
      statusEl.innerHTML = '<div class="mono dx-status-title">' + band.title.toUpperCase() + ' (' + r.total + '/' + MAX + ')</div><p>' + band.desc + '</p>';
    }
  }

  var SAMPLES = { stagnant: [1,1,1,1,1,1,1,1,1,1], friction: [1,2,2,1,2,1,2,2,1,2] };

  function setAnswers(vals) {
    for (var i = 1; i <= QUESTIONS; i++) {
      var want = vals[i - 1];
      form.querySelectorAll('input[name="q' + i + '"]').forEach(function (inp) {
        inp.checked = parseInt(inp.value, 10) === want;
      });
    }
    render();
  }

  form.addEventListener('change', render);
  document.querySelectorAll('.dx-sample-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-sample');
      if (key === 'reset') { form.reset(); render(); }
      else if (SAMPLES[key]) setAnswers(SAMPLES[key]);
    });
  });
  render();
})();
