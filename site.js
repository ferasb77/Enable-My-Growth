/* Enable My Growth — shared page behavior: mobile menu, email signups, tracked actions. */
(function () {
  'use strict';
  var track = function (name, params) { if (window.emgTrack) window.emgTrack(name, params); };

  /* ── Mobile menu ── */
  function setMenu(open) {
    var links = document.getElementById('nav-links');
    var toggle = document.getElementById('nav-toggle');
    if (!links || !toggle) return;
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  document.addEventListener('click', function (e) {
    var target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    if (target.closest('#nav-toggle')) {
      setMenu(!document.getElementById('nav-links').classList.contains('open'));
      return;
    }
    if (!target.closest('#nav-links') || target.closest('#nav-links a')) setMenu(false);

    /* ── Tracked links (sent only after analytics consent) ── */
    var link = target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (/capability-statement\.pdf/.test(href)) track('capability_statement_download');
    if (/chromewebstore\.google\.com/.test(href)) track('autopaginate_store_click');
  });
  document.addEventListener('keydown', function (e) {
    var toggle = document.getElementById('nav-toggle');
    if (e.key === 'Escape' && toggle && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ── Email signups (books and essays) ── */
  document.querySelectorAll('form[data-newsletter]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var button = form.querySelector('button');
      var email = input.value.trim();
      if (!email) return;
      var label = button.textContent;
      button.textContent = 'Sending…';
      button.disabled = true;
      fetch('https://formspree.io/f/xnjkjvkz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: email, _subject: 'New newsletter request — EnableMyGrowth.com', type: 'newsletter', page: location.pathname })
      })
        .then(function (r) { if (!r.ok) throw new Error('Request failed'); return r.json(); })
        .then(function () {
          var done = document.createElement('p');
          done.className = 'form-status';
          done.setAttribute('role', 'status');
          done.textContent = 'Thank you. Your request has reached me.';
          form.replaceWith(done);
          track('newsletter_request');
        })
        .catch(function () {
          button.textContent = label;
          button.disabled = false;
          var error = form.querySelector('.form-status') || form.appendChild(document.createElement('p'));
          error.className = 'form-status';
          error.setAttribute('role', 'alert');
          error.textContent = 'That did not go through. Please try again.';
        });
    });
  });

  if (/[?&]submitted=true/.test(location.search)) track('generate_lead', { form: 'program_enquiry' });
})();
