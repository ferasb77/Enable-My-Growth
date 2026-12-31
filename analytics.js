/* Google Analytics 4 and Microsoft Clarity. Neither loads until the visitor accepts.
   The choice is kept in this browser and can be changed from "Cookie Settings" in the footer. */
(function () {
  'use strict';
  var GA4_ID = 'G-ER7V2L9SGK';
  var CLARITY_ID = 'xj94a9ak5a';
  var KEY = 'emg-analytics-consent';
  var loaded = false;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(value) { try { localStorage.setItem(KEY, value); } catch (e) { /* choice lasts for this page only */ } }

  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID);
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consent');
    ['https://www.googletagmanager.com/gtag/js?id=' + GA4_ID, 'https://www.clarity.ms/tag/' + CLARITY_ID].forEach(function (src) {
      var s = document.createElement('script');
      s.async = true;
      s.src = src;
      document.head.appendChild(s);
    });
  }

  function clearCookies() {
    var host = location.hostname.split('.').slice(-2).join('.');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^(_ga|_cl)/.test(name)) return;
      ['', '; domain=.' + host, '; domain=' + location.hostname].forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }

  window.emgTrack = function (name, params) {
    if (loaded && window.gtag) window.gtag('event', name, params || {});
  };

  function choose(value) {
    save(value);
    var panel = document.getElementById('emg-consent');
    if (panel) panel.remove();
    if (value === 'granted') load();
    else { clearCookies(); if (loaded) location.reload(); }
  }

  function ask(focus) {
    if (document.getElementById('emg-consent')) return;
    var panel = document.createElement('section');
    panel.id = 'emg-consent';
    panel.className = 'emg-consent';
    panel.setAttribute('aria-label', 'Cookie settings');
    panel.innerHTML = '<p>May I use analytics cookies to see how this site is used? This includes Microsoft Clarity, which records anonymized sessions. <a href="/privacy.html">Privacy policy</a></p>' +
      '<div><button type="button" data-consent="denied">Decline</button><button type="button" data-consent="granted">Accept</button></div>';
    panel.addEventListener('click', function (e) {
      var button = e.target.closest('[data-consent]');
      if (button) choose(button.getAttribute('data-consent'));
    });
    document.body.appendChild(panel);
    if (focus) panel.querySelector('button').focus();
  }

  document.addEventListener('click', function (e) {
    if (e.target instanceof Element && e.target.closest('[data-consent-open]')) ask(true);
  });

  if (read() === 'granted') load();
  else if (read() !== 'denied') ask(false);
})();
