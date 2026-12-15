/* =========================================================
   CONSENT-BANNER.JS: cookie choices
   - Google tags load in <head> (_includes/analytics.html) with consent denied by default.
   - Accept: grants analytics and advertising storage, and loads the HubSpot tracking script.
   - Essential only: nothing optional is set. The HubSpot form is treated as essential
     (see Section 8 of the Privacy Policy).
   - The choice is kept for 12 months in localStorage. The footer "Cookie settings" button
     calls window.paxCookieSettings() to reopen the banner.
   ========================================================= */
(function () {
  'use strict';
  var KEY = 'pax-cookie-consent';
  var MAX_AGE_DAYS = 365;
  var HS_PORTAL = '247236353';
  var PRIVACY_URL = '/privacy/';

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!v || !v.choice || !v.at) return null;
      if ((Date.now() - v.at) / 86400000 > MAX_AGE_DAYS) return null;
      return v.choice;
    } catch (e) { return null; }
  }
  function write(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice: choice, at: Date.now() })); } catch (e) {}
  }

  function updateGoogle(granted) {
    if (typeof window.gtag !== 'function') return;
    var v = granted ? 'granted' : 'denied';
    window.gtag('consent', 'update', {
      ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v
    });
    window.gtag('set', 'ads_data_redaction', !granted);
  }

  function updateHubSpot(granted) {
    if (granted) {
      if (!document.getElementById('hs-script-loader')) {
        var s = document.createElement('script');
        s.id = 'hs-script-loader';
        s.async = true;
        s.defer = true;
        s.src = 'https://js-na2.hs-scripts.com/' + HS_PORTAL + '.js';
        document.head.appendChild(s);
      }
    } else if (window._hsq) {
      window._hsq.push(['doNotTrack']);
    }
  }

  function apply(choice) {
    var granted = choice === 'accepted';
    window.paxConsent = choice;
    updateGoogle(granted);
    updateHubSpot(granted);
    document.dispatchEvent(new CustomEvent('pax:consent', { detail: choice }));
  }

  var el = null;
  function close() { if (el) { el.remove(); el = null; } }
  function choose(choice) { write(choice); apply(choice); close(); }

  function button(label, cls, choice) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'cc-btn ' + cls;
    b.textContent = label;
    b.addEventListener('click', function () { choose(choice); });
    return b;
  }

  function banner() {
    if (el) return;
    el = document.createElement('div');
    el.className = 'cc-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Cookie choices');

    var inner = document.createElement('div');
    inner.className = 'cc-inner';

    var copy = document.createElement('p');
    copy.className = 'cc-copy';
    /* Full copy on wider screens, shorter copy on phones (CSS shows one, display:none hides the other from screen readers too) */
    copy.innerHTML = '<span class="cc-copy-full">We use cookies that are needed to run this site and its forms. With your agreement we also use analytics and advertising cookies, which show us which pages are useful and which ads brought you here. See our <a href="' + PRIVACY_URL + '">Privacy Policy</a>.</span>' +
      '<span class="cc-copy-short">We use essential cookies to run this site. With your OK we also use analytics and advertising cookies. <a href="' + PRIVACY_URL + '">Privacy Policy</a></span>';

    var actions = document.createElement('div');
    actions.className = 'cc-actions';
    actions.appendChild(button('Essential only', 'cc-btn-decline', 'declined'));
    actions.appendChild(button('Accept analytics', 'cc-btn-accept', 'accepted'));

    inner.appendChild(copy);
    inner.appendChild(actions);
    el.appendChild(inner);
    document.body.appendChild(el);
    var first = el.querySelector('.cc-btn');
    if (first) first.focus({ preventScroll: true });
  }

  window.paxCookieSettings = banner;

  function init() {
    var stored = read();
    if (stored) apply(stored); else banner();
    var link = document.getElementById('cookie-settings');
    if (link) link.addEventListener('click', banner);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
