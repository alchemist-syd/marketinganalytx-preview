/* =========================================================
   WHITE-PAPER.JS — gated content unlock logic
   Loaded only on white paper detail pages via front matter:
   js: white-paper.js
   ========================================================= */
(function () {
  'use strict';
  var wrapper = document.getElementById('wp-gate-wrapper');
  var lockedContent = document.getElementById('wp-locked-content');
  if (!wrapper || !lockedContent) return;

  /* Each white paper uses its own localStorage key set in front matter
     via a data attribute on the wrapper: data-storage-key="wp_unlocked_<slug>" */
  var STORAGE_KEY = wrapper.getAttribute('data-storage-key') || 'wp_unlocked';

  window.unlockWhitePaper = function () {
    wrapper.classList.remove('is-locked');
    wrapper.classList.add('is-unlocked');
    lockedContent.setAttribute('aria-hidden', 'false');
    try { localStorage.setItem(STORAGE_KEY, 'true'); } catch (e) {}
  };

  /* Keep unlocked on return visit */
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'true') {
      window.unlockWhitePaper();
    }
  } catch (e) {}

  /* Listen for HubSpot form submission event.
     The hs-form-frame embed fires a 'hsFormCallback' message on submit. */
  window.addEventListener('message', function (event) {
    if (event.data && event.data.type === 'hsFormCallback' && event.data.eventName === 'onFormSubmitted') {
      window.unlockWhitePaper();
    }
  });
})();
