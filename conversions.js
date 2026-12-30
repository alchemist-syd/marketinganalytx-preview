/* Marketing Analytx — Google Ads conversion tracking.
   Fires against AW-18449704191. Labels live in LABELS below.
   Conversions only attribute once the visitor accepts the cookie banner
   (ad_storage starts denied — see consent-banner.js). */
(function () {
  var LABELS = {
    whitePaper: 'AW-18449704191/NpPMCPT0kvccEP_JwN1E',
    contact: 'AW-18449704191/r_0_CPf0kvccEP_JwN1E',
    booking: 'AW-18449704191/Dn3CCPr0kvccEP_JwN1E',
    diagnostic: 'AW-18449704191/L45jCLjC69gdEP_JwN1E'
  };

  function fire(sendTo, callback) {
    if (typeof gtag !== 'function' || !sendTo) { if (callback) callback(); return; }
    var done = false;
    var once = function () { if (done) return; done = true; if (callback) callback(); };
    gtag('event', 'conversion', { send_to: sendTo, event_callback: once });
    if (callback) setTimeout(once, 1200); // don't strand the visitor if the ping stalls
  }

  /* 1. White paper download, 2. contact form and 3. Diagnostic report form —
     all HubSpot embeds.
     The embed posts a window message when a form is submitted. */
  var lastSubmit = 0;
  function onFormSubmit() {
    var now = Date.now();
    if (now - lastSubmit < 3000) return; // both event styles can fire for one submit
    lastSubmit = now;
    var path = location.pathname;
    if (path.indexOf('/insight/white-papers/') === 0) fire(LABELS.whitePaper);
    else if (path.indexOf('/contact/') === 0) fire(LABELS.contact);
    else if (path.indexOf('/analytx-method/diagnostic/') === 0) fire(LABELS.diagnostic);
  }
  // Legacy embed: postMessage callback.
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (d && d.type === 'hsFormCallback' && d.eventName === 'onFormSubmitted') onFormSubmit();
  });
  // Current embed (hs-form-frame): global window event on successful submit.
  window.addEventListener('hs-form-event:on-submission:success', onFormSubmit);
  // White paper pages: white-paper.js re-broadcasts the embed's success callback.
  window.addEventListener('wp:submitted', onFormSubmit);

  /* 4. Booking link click — the Outlook Book with me links. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="bookwithme"]');
    if (!a || !LABELS.booking) return;
    var href = a.getAttribute('href');
    var newTab = a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1;
    if (newTab) { fire(LABELS.booking); return; }
    e.preventDefault();
    fire(LABELS.booking, function () { window.location = href; });
  });
})();
