/* =========================================================
   WHITE-PAPER.JS: request-by-email flow
   The full PDF is emailed by a HubSpot workflow, so no paper text lives on the page.
   When the HubSpot form is submitted, show a thank-you dialog and swap the form for a
   confirmation. In HubSpot the form must be set to "Display a thank you message"
   (not "Redirect to another page"), or the browser leaves before this runs.
   ========================================================= */
(function () {
  'use strict';
  var formWrap = document.getElementById('wp-gate-form');
  var sentWrap = document.getElementById('wp-gate-sent');
  var modal = document.getElementById('wp-modal');
  var closeBtn = document.getElementById('wp-modal-close');
  if (!formWrap || !sentWrap || !modal) return;

  var shown = false;
  function onSubmitted() {
    if (shown) return;
    shown = true;
    formWrap.hidden = true;
    sentWrap.hidden = false;
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    closeBtn.focus();
  }

  function close() {
    if (typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
    sentWrap.setAttribute('tabindex', '-1');
    sentWrap.focus();
  }

  closeBtn.addEventListener('click', close);
  // click on the backdrop (outside the card) also dismisses
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });

  window.addEventListener('wp:submitted', onSubmitted);
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d) return;
    if (d.type === 'hsFormCallback' && d.eventName === 'onFormSubmitted') onSubmitted();
    if (d.eventName === 'onFormSubmitted' || d.type === 'hs-form-event:on-submission:success') onSubmitted();
  });
})();
