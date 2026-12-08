/* Marketing Analytx Interactive Motion, Telemetry & Navigation Engine */
(function () {
  // 1. Top Spectrum Scroll Progress Bar
  var progressBar = document.querySelector('.ma-scroll-progress');
  function updateScrollProgress() {
    if (!progressBar) return;
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = pct.toFixed(1) + '%';
  }

  // 2. Reveal on Scroll
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = parseInt(entry.target.getAttribute('data-reveal') || '0', 10);
          setTimeout(function () {
            entry.target.classList.add('is-in');
          }, delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  // 3. Concept 1: Vertical Particle Stream Spine (90 Days to Market)
  var spineWrap = document.querySelector('[data-particle-spine]');
  function updateParticleSpine() {
    if (!spineWrap) return;
    var beam = spineWrap.querySelector('.ma-spine-beam');
    var particle = spineWrap.querySelector('.ma-spine-particle');
    var nodes = spineWrap.querySelectorAll('.ma-spine-node');
    var rect = spineWrap.getBoundingClientRect();
    var viewMid = window.innerHeight * 0.58;
    var progress = (viewMid - rect.top) / Math.max(1, rect.height);
    progress = Math.max(0, Math.min(1, progress));
    var pct = (progress * 100).toFixed(1) + '%';
    if (beam) beam.style.height = pct;
    if (particle) particle.style.top = pct;
    nodes.forEach(function (node) {
      var nRect = node.getBoundingClientRect();
      if (nRect.top <= viewMid) {
        node.classList.add('is-active');
      } else {
        node.classList.remove('is-active');
      }
    });
  }

  // 4. Concept 2: Scroll-Scrubbed Value Stream Beam (Sprints & Governance + Engagement Models)
  var beamStage = document.querySelector('[data-value-beam]');
  var manualScrub = false;
  function setBeamProgress(pct) {
    if (!beamStage) return;
    pct = Math.max(5, Math.min(100, pct));
    var fill = beamStage.querySelector('.ma-beam-fill');
    var pulse = beamStage.querySelector('.ma-beam-pulse');
    var readout = beamStage.querySelector('[data-beam-readout]');
    var slider = beamStage.querySelector('[data-beam-slider]');
    var gates = beamStage.querySelectorAll('.ma-beam-gate');
    if (fill) fill.style.width = pct.toFixed(0) + '%';
    if (pulse) pulse.style.left = pct.toFixed(0) + '%';
    if (slider && !manualScrub) slider.value = Math.round(pct);
    if (readout) {
      var cycleGain = Math.round(40 + (pct / 100) * 40);
      readout.textContent = 'FLOW VELOCITY: ' + Math.round(pct) + '% | CYCLE TIME REDUCTION: -' + cycleGain + '%';
    }
    gates.forEach(function (gate, idx) {
      var threshold = (idx + 1) * 22;
      if (pct >= threshold) {
        gate.classList.add('is-lit');
      } else {
        gate.classList.remove('is-lit');
      }
    });
  }

  function updateValueBeamOnScroll() {
    if (!beamStage || manualScrub) return;
    var rect = beamStage.getBoundingClientRect();
    var start = window.innerHeight * 0.85;
    var end = window.innerHeight * 0.2;
    var ratio = (start - rect.top) / Math.max(1, start - end);
    setBeamProgress(Math.max(10, Math.min(100, ratio * 100)));
  }

  if (beamStage) {
    var beamSlider = beamStage.querySelector('[data-beam-slider]');
    if (beamSlider) {
      beamSlider.addEventListener('input', function (e) {
        manualScrub = true;
        setBeamProgress(parseFloat(e.target.value));
      });
    }
  }

  // 5. Concept 3: Magnetic Cursor Glow & Reticule Telemetry Cards
  var liveCards = document.querySelectorAll('.ma-card-live');
  liveCards.forEach(function (card) {
    // Inject corner reticule crosshairs if not already present
    if (!card.querySelector('.ma-reticule')) {
      ['tl', 'tr', 'bl', 'br'].forEach(function (pos) {
        var span = document.createElement('span');
        span.className = 'ma-reticule ma-reticule--' + pos;
        span.setAttribute('aria-hidden', 'true');
        span.textContent = '+';
        card.appendChild(span);
      });
    }
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
    });
  });

  // Live Telemetry Ticker Simulation for Instrumentation Velocity Cards
  var telemetryValues = document.querySelectorAll('[data-telemetry-metric]');
  if (telemetryValues.length > 0) {
    setInterval(function () {
      telemetryValues.forEach(function (el) {
        var base = parseFloat(el.getAttribute('data-base') || '42');
        var unit = el.getAttribute('data-unit') || '%';
        var jitter = (Math.random() - 0.45) * 1.4;
        var val = (base + jitter).toFixed(1);
        el.textContent = val + unit;
      });
    }, 2400);
  }

  // 6. Interactive Cadence Stepper (Sprints & Governance)
  var stepTabs = document.querySelectorAll('[data-cadence-tab]');
  var stepPanels = document.querySelectorAll('[data-cadence-panel]');
  stepTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-cadence-tab');
      stepTabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
      stepPanels.forEach(function (p) {
        p.style.display = p.getAttribute('data-cadence-panel') === target ? 'block' : 'none';
      });
    });
  });

  // 7. Interactive Stage Readiness Selector (Who We Work With)
  var stageBtns = document.querySelectorAll('[data-stage-btn]');
  var stageCards = document.querySelectorAll('[data-stage-card]');
  stageBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var stage = btn.getAttribute('data-stage-btn');
      stageBtns.forEach(function (b) {
        b.className = b === btn ? 'btn btn--sm btn--primary' : 'btn btn--sm btn--outline';
      });
      stageCards.forEach(function (c) {
        if (stage === 'all' || c.getAttribute('data-stage-card') === stage) {
          c.style.opacity = '1';
          c.style.borderColor = stage === 'all' ? '' : 'var(--teal-500)';
        } else {
          c.style.opacity = '0.45';
          c.style.borderColor = '';
        }
      });
    });
  });

  // 8. Mobile Nav Toggle
  var navToggle = document.querySelector('.nav__toggle');
  var navMenu = document.querySelector('.nav');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('is-open');
    });
  }

  // 9. Confocal Fluorescence 36-Dot 45-Degree DNA Double Helix Canvas (Homepage Hero)
  var canvas = document.getElementById('heroCanvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var t = 0;
    function resizeCanvas() {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    function drawHelix() {
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w * 0.72, h * 0.52);
      ctx.rotate(-Math.PI / 4);
      var dots = 36;
      var span = Math.min(w, h) * 0.9;
      for (var i = 0; i < dots; i++) {
        var p = (i / (dots - 1)) - 0.5;
        var x = p * span;
        var phase = p * 7.5 + t;
        var y1 = Math.sin(phase) * 58;
        var y2 = Math.sin(phase + Math.PI) * 58;
        var z1 = Math.cos(phase);
        var z2 = Math.cos(phase + Math.PI);

        // Base-pair rung
        ctx.strokeStyle = 'rgba(232, 176, 190, 0.14)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x, y2);
        ctx.stroke();

        // Strand A (Teal fluorescence)
        ctx.fillStyle = z1 > 0 ? 'rgba(80, 181, 194, 0.85)' : 'rgba(36, 158, 174, 0.35)';
        ctx.beginPath();
        ctx.arc(x, y1, z1 > 0 ? 5.2 : 3.2, 0, Math.PI * 2);
        ctx.fill();

        // Strand B (Burgundy / Gold fluorescence)
        ctx.fillStyle = z2 > 0 ? 'rgba(216, 132, 152, 0.85)' : 'rgba(201, 148, 30, 0.42)';
        ctx.beginPath();
        ctx.arc(x, y2, z2 > 0 ? 5.2 : 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      t += 0.014;
      requestAnimationFrame(drawHelix);
    }
    requestAnimationFrame(drawHelix);
  }

  window.addEventListener('scroll', function () {
    updateScrollProgress();
    updateParticleSpine();
    updateValueBeamOnScroll();
  }, { passive: true });
  updateScrollProgress();
  updateParticleSpine();
  updateValueBeamOnScroll();
})();

// Global White Paper Gate Handler
function handleGateSubmit(e) {
  e.preventDefault();
  var locked = document.getElementById('wp-gated-content');
  var gateBox = document.getElementById('wp-gate-card');
  if (locked) {
    locked.classList.remove('is-locked');
    locked.removeAttribute('aria-hidden');
  }
  if (gateBox) {
    gateBox.innerHTML = '<span class="eyebrow">Access unlocked</span><h3 class="h3 mt2">Full 15-page technical monograph unlocked</h3><p class="small mute mt1">Thank you. All seven sections and operational tables are now open below for immediate reading.</p>';
  }
}
