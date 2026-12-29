/* Velocity Diagnostic: live MEI scoring and gauge.
   Scale: 0 to 30. Each answer adds 1-3 points, so the running total climbs from 0 as
   questions are answered. A finished form scores 10-30, so 0-10 can never be a final result.
   Bands (shown once all ten are answered): 10-16 red, 17-24 amber, 25-30 green.
   The dial is coloured red 0-17, amber 17-25, green 25-30 (a finished form never scores below 10).
   The number reads "— / 30" until all ten are answered. Answers are kept for the browser session. */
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
      summary: [null,   // built from the visitor's answers: see lowOpening()
        "The cost is speed. A competitor that can test a message in a few weeks learns what your buyers respond to while you are still waiting for sign-off.",
        "The Analytx Method starts by mapping where the time goes, using the TIMWOODS categories of waste. It then replaces big launches with small, tested campaigns and puts light governance around them. The areas below are where we would start."] },
    { key: 'mid',  from: 17, to: 25, color: tok('--gold-500', '#c9941e'), title: 'Operational Friction Zone',
      summary: ["Your marketing works, but not at the speed it could. Some parts run well; others stall in handoffs, sign-off queues or shifting priorities, and the delays add up across every campaign.",
        "You do not need a rebuild. You need the bottlenecks below removed, so the parts that already work are not held back by the parts that do not.",
        "That is what the Analytx Method is built for: find the friction, fix it one area at a time, and measure the change while the work is still running."] },
    { key: 'high', from: 25, to: 30, color: tok('--teal-700', '#166872'), title: 'High Velocity Engine',
      summary: ["Your marketing already runs in short cycles, tests before it scales, and measures while campaigns are live. That is the operating model the Analytx Method is designed to build.",
        "The risk at this level is drift. As the company grows, new approval layers, bigger plans and more stakeholders can slowly bring the friction back. Any area below that scored less than full marks is the place to watch.",
        "We work with teams at this stage to keep the speed as they scale, and to sharpen what still has room."] }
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

  var svg = el('svg', { viewBox: '0 6 240 122', 'aria-hidden': 'true', focusable: 'false' }, gaugeEl);
  var zonePaths = {};
  BANDS.forEach(function (b) {
    zonePaths[b.key] = el('path', { d: arc(b.from, b.to, R), fill: 'none', stroke: b.color,
      'stroke-width': STROKE, 'class': 'dx-zone' }, svg);
  });
  // tick labels at the scale boundaries
  [0, 10, 17, 25, 30].forEach(function (v) {
    var p = pt(v, R + 17);
    var t = el('text', { x: p.x.toFixed(1), y: (p.y + 3).toFixed(1), 'text-anchor': 'middle',
      'font-size': 11, fill: tok('--grey-700', '#5e5a5b'), 'font-family': 'SF Mono, Fira Code, Consolas, monospace' }, svg);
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
  var statusKey = null;   // the status is a live region: rewrite it only when it changes
  var progressText = document.getElementById('dx-progress-text');
  var progressFill = document.getElementById('dx-progress-fill');
  var missingEl = document.getElementById('dx-missing');
  var STORE = 'dx-answers-v2';
  var fromSample = false;  // answers loaded from a sample can be replaced without asking

  function saveAnswers() {
    var vals = [];
    for (var i = 1; i <= QUESTIONS; i++) {
      var opts = [].slice.call(form.querySelectorAll('input[name="q' + i + '"]'));
      vals.push(opts.findIndex(function (o) { return o.checked; }));   // position, -1 if unanswered
    }
    try { sessionStorage.setItem(STORE, JSON.stringify(vals)); } catch (e) { /* storage off: nothing to keep */ }
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  /* Questions skipped on the way down: unanswered, and numbered below the last one answered */
  function renderMissing(done) {
    if (!missingEl) return;
    var last = 0, skipped = [];
    for (var i = 1; i <= QUESTIONS; i++) {
      if (form.querySelector('input[name="q' + i + '"]:checked')) last = i;
    }
    for (var j = 1; j < last; j++) {
      if (!form.querySelector('input[name="q' + j + '"]:checked')) skipped.push(j);
    }
    if (done || !skipped.length) { missingEl.hidden = true; missingEl.innerHTML = ''; return; }
    missingEl.innerHTML = 'Not answered yet: ' + skipped.map(function (n) {
      return '<a href="#dxq' + n + '">Question ' + pad(n) + '</a>';
    }).join(', ');
    missingEl.hidden = false;
  }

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
    var done = r.answered === QUESTIONS;
    scoreEl.textContent = (done ? r.total : '—') + ' / ' + MAX;
    answeredEl.textContent = r.answered + ' / ' + QUESTIONS + ' answered';
    if (progressText) progressText.textContent = r.answered + ' / ' + QUESTIONS + ' answered';
    if (progressFill) progressFill.style.transform = 'scaleX(' + (r.answered / QUESTIONS) + ')';
    gaugeEl.setAttribute('aria-label', done ? 'Score ' + r.total + ' of ' + MAX : 'No score yet: ' + r.answered + ' of ' + QUESTIONS + ' answered');
    renderMissing(done);
    saveAnswers();

    var band = null;
    if (done) {
      band = BANDS.filter(function (b) { return r.total >= b.from && r.total < b.to; })[0] || BANDS[2];
    }
    gaugeEl.classList.toggle('has-result', done);
    Object.keys(zonePaths).forEach(function (k) {
      zonePaths[k].classList.toggle('is-active', !!band && band.key === k);
    });

    var key = done ? band.key + r.total : 'awaiting';
    if (key === statusKey) {
      /* unchanged: leave the live region alone so screen readers do not repeat it */
    } else if (!done) {
      statusEl.className = 'dx-status';
      statusEl.innerHTML = '<div class="mono dx-status-title">AWAITING INPUT</div><p>Answer all ten questions to classify your team as High Velocity Engine (25–30), Operational Friction Zone (17–24) or Pipeline Stagnation (10–16).</p>';
    } else {
      statusEl.className = 'dx-status dx-status--' + band.key;
      statusEl.innerHTML = '<div class="mono dx-status-title">' + band.title.toUpperCase() + ' (' + r.total + '/' + MAX + ')</div><p>What your result means, and where to start, is set out below the questions. <a href="#dx-result">Read your result</a></p>';
    }
    statusKey = key;
    renderResult(done ? band : null, r.total);
    renderReport(done ? band : null, r.total);
  }

  /* ---- Full result: band summary, then the visitor's weakest areas, read from their own answers ---- */
  var resultEl = document.getElementById('dx-result');
  var BOOKING = 'https://bookings.cloud.microsoft/bookwithme/user/b769dde00a7c4ff5a83d43aaf8f538e4@marketinganalytx.com?anonymous&ismsaljsauthenabled&ep=plink';
  var CAL_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M8 3v4M16 3v4M3 11h18"></path></svg>';
  function bookBtn(label) {
    return '<a class="btn btn-primary" href="' + esc(BOOKING) + '" target="_blank" rel="noopener">' + label + CAL_ICON + '<span class="sr-only"> (opens in a new tab)</span></a>';
  }

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function answerText(input) {
    var span = input && input.parentNode.querySelector('span');
    if (!span) return '';
    var copy = span.cloneNode(true);
    var em = copy.querySelector('em');
    if (em) em.parentNode.removeChild(em);
    return copy.textContent.trim();
  }
  function areas(points) {
    var list = [];
    for (var i = 1; i <= QUESTIONS; i++) {
      var sel = form.querySelector('input[name="q' + i + '"]:checked');
      if (!sel || parseInt(sel.value, 10) !== points) continue;
      var card = sel.closest('fieldset');
      var tag = card && card.querySelector('.dxq-tag');
      list.push({ area: tag ? tag.textContent.trim() : 'Question ' + i,
                  said: answerText(sel),
                  good: answerText(form.querySelector('input[name="q' + i + '"][value="3"]')) });
    }
    return list;
  }

  /* The low band's opening names only the problems the visitor's own answers describe:
     the slowest answer to Q1 (lead time), Q2 (approvals) and Q8 (measurement). "No one owns
     this yet" answers (data-unowned) also score 1 but do not describe a queue, so they are skipped. */
  function slowest(q) {
    var sel = form.querySelector('input[name="q' + q + '"]:checked');
    return !!sel && sel.value === '1' && !sel.hasAttribute('data-unowned');
  }
  function lowOpening() {
    var t = 'Your answers describe marketing held back by how the work is set up.';
    if (slowest(1)) t += ' Campaigns take months to reach the market.';
    if (slowest(2)) t += ' Approvals stack up.';
    if (slowest(8)) t += ' By the time results come in, they are too old to act on.';
    return t + ' That is not a people problem; it is a process problem.';
  }

  function renderResult(band, total) {
    if (!resultEl) return;
    if (!band) { resultEl.hidden = true; resultEl.innerHTML = ''; return; }
    var weak = areas(1), heading = 'Where to start';
    if (!weak.length) { weak = areas(2); heading = 'Where to sharpen next'; }
    var html = '<span class="mono dx-result-eyebrow">Your result</span>' +
      '<h3>' + esc(band.title) + ' <span class="dx-result-score">' + total + ' / ' + MAX + '</span></h3>' +
      band.summary.map(function (p) { return '<p>' + esc(p === null ? lowOpening() : p) + '</p>'; }).join('') +
      '<div class="btn-row">' + bookBtn('Book a call') + '<a class="btn btn-outline" href="#dx-report">Get the full report</a></div>' +
      (weak.length ? '<h4>' + heading + '</h4>' : '');
    if (weak.length) {
      html += '<ul class="dx-areas">' + weak.map(function (a) {
        return '<li><span class="mono dx-area-name">' + esc(a.area) + '</span>' +
          '<p><strong>You said:</strong> ' + esc(a.said) + '</p>' +
          '<p><strong>What good looks like:</strong> ' + esc(a.good) + '</p></li>';
      }).join('') + '</ul>';
    } else {
      html += '<p>You scored full marks in every area. The question now is how to keep it that way as the company grows.</p>';
    }
    html += '<div class="btn-row">' + bookBtn('Book a 30-minute call to talk through your result') + '</div>';
    resultEl.className = 'dx-result dx-result--' + band.key;
    resultEl.innerHTML = html;
    resultEl.hidden = false;
  }

  /* ---- Emailed report: one HubSpot form per band, built in the new forms editor.
     HubSpot's script loads only once a visitor has a result. The score, band and ten
     answers go into the forms' hidden fields (contact properties diagnostic_*).
     Each form must show a thank-you message, not redirect. ---- */
  var reportEl = document.getElementById('dx-report');
  var HS_SCRIPT = 'https://js-na2.hsforms.net/forms/embed/247236353.js';
  var hsRequested = false, hsReady = false, reportValues = null;
  var fallbackEl = document.getElementById('dx-report-fallback');
  /* If HubSpot is blocked (often by an ad blocker) or fails, point to the contact page instead */
  function showFallback() { if (!hsReady && fallbackEl) fallbackEl.hidden = false; }

  function fillForm(f) {
    if (!f || !reportValues || typeof f.setFieldValue !== 'function') return;
    Object.keys(reportValues).forEach(function (k) { f.setFieldValue(k, reportValues[k]); });
  }
  /* Registered before the embed script is added, as HubSpot requires */
  window.addEventListener('hs-form-event:on-ready', function (e) {
    hsReady = true;
    if (fallbackEl) fallbackEl.hidden = true;
    if (window.HubSpotFormsV4) fillForm(window.HubSpotFormsV4.getFormFromEvent(e));
  });

  function renderReport(band, total) {
    if (!reportEl) return;
    if (!band) { reportEl.hidden = true; reportValues = null; return; }
    reportValues = { '0-1/diagnostic_score': String(total), '0-1/diagnostic_band': band.title };
    for (var i = 1; i <= QUESTIONS; i++) {
      var sel = form.querySelector('input[name="q' + i + '"]:checked');
      /* "No one owns this yet" scores 1 but is sent as 0, so it can be told apart in HubSpot */
      reportValues['0-1/diagnostic_q' + i] = sel ? (sel.hasAttribute('data-unowned') ? '0' : sel.value) : '';
    }
    reportEl.querySelectorAll('.hs-form-frame').forEach(function (el) {
      el.hidden = el.getAttribute('data-band') !== band.key;
    });
    reportEl.hidden = false;
    if (!hsRequested) {
      hsRequested = true;
      var s = document.createElement('script');
      s.src = HS_SCRIPT;
      s.defer = true;
      s.onerror = showFallback;
      document.body.appendChild(s);
      setTimeout(showFallback, 8000);
    } else if (window.HubSpotFormsV4) {
      window.HubSpotFormsV4.getForms().forEach(fillForm);
    }
  }

  var SAMPLES = { example: [2,2,2,1,2,2,2,2,1,3] };   // 19: Operational Friction Zone

  function setAnswers(vals) {
    for (var i = 1; i <= QUESTIONS; i++) {
      var want = vals[i - 1], hit = false;
      /* first option with that score: the sample never picks "No one owns this yet" */
      form.querySelectorAll('input[name="q' + i + '"]').forEach(function (inp) {
        inp.checked = !hit && parseInt(inp.value, 10) === want;
        if (inp.checked) hit = true;
      });
    }
    render();
  }
  function setPositions(pos) {
    for (var i = 1; i <= QUESTIONS; i++) {
      form.querySelectorAll('input[name="q' + i + '"]').forEach(function (inp, k) { inp.checked = k === pos[i - 1]; });
    }
    render();
  }

  form.addEventListener('change', function () { fromSample = false; render(); });
  document.querySelectorAll('.dx-link-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-sample');
      /* Ask before the example or Start again replaces answers the visitor gave */
      if (readForm().answered && !fromSample &&
          !window.confirm(key === 'reset' ? 'Clear your answers and start again?' : 'See the example result? It will replace your answers.')) return;
      if (key === 'reset') {
        fromSample = false; form.reset(); render();
        var first = form.querySelector('input');
        if (first) { first.closest('fieldset').scrollIntoView({ block: 'start' }); first.focus({ preventScroll: true }); }
      } else if (SAMPLES[key]) {
        setAnswers(SAMPLES[key]); fromSample = true;
        if (resultEl && !resultEl.hidden) { resultEl.scrollIntoView({ block: 'start' }); resultEl.focus({ preventScroll: true }); }
      }
    });
  });
  /* Restore answers kept earlier in this browser session */
  try {
    var kept = JSON.parse(sessionStorage.getItem(STORE) || 'null');
    if (kept && kept.length === QUESTIONS) { setPositions(kept); return; }
  } catch (e) { /* nothing kept */ }
  render();
})();
