/* Hairforce #1 – small, dependency-free script.
   1) Contact links: fill in the shop's numbers here once known.
   2) Hero entrance and scroll pop-ups (once per element). */
(function () {
  'use strict';

  // ---- Contact details (fill in when the shop sends them) ----
  var WHATSAPP = '';   // e.g. '491701234567' (country code, no +, no spaces)
  var PHONE = '+4923629685163';
  var WA_TEXT = 'Hallo Hairforce #1, ich hätte gern einen Termin.';

  if (WHATSAPP) {
    var wa = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(WA_TEXT);
    document.querySelectorAll('[data-wa]').forEach(function (a) {
      a.href = wa; a.target = '_blank'; a.rel = 'noopener';
    });
  }
  if (PHONE) {
    document.querySelectorAll('[data-tel]').forEach(function (a) { a.href = 'tel:' + PHONE; });
  }

  // ---- Opening hours: mark today ----
  var today = String(new Date().getDay());
  document.querySelectorAll('.hours [data-day]').forEach(function (row) {
    if (row.getAttribute('data-day').split(' ').indexOf(today) > -1) row.classList.add('is-today');
  });

  var root = document.documentElement;

  // ---- Hero entrance ----
  var heroImg = document.querySelector('.hero__media img');
  var started = false;
  function go() { if (started) return; started = true; requestAnimationFrame(function () { root.classList.add('is-ready'); }); }
  if (heroImg && !heroImg.complete) {
    heroImg.addEventListener('load', go, { once: true });
    heroImg.addEventListener('error', go, { once: true });
    setTimeout(go, 1200); // never hold the text back for a slow photo
  } else { go(); }

  // ---- Counting numbers (rating 4,9 · 339 reviews) ----
  // Spring count-up like animata's Counter: fast start, soft settle, starts when visible, once.
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count], [data-stars]'));
  function fmt(v, d) { return v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function paint(el, v) {
    if (el.hasAttribute('data-stars')) el.style.setProperty('--fill', String(v / 5 * 100));
    else el.textContent = fmt(v, +(el.getAttribute('data-decimals') || 0));
  }
  function target(el) { return parseFloat(el.getAttribute('data-count') || el.getAttribute('data-stars')); }
  function run(el) {
    var to = target(el);
    if (reduce) { paint(el, to); return; }
    var k = 100, c = 40, x = 0, v = 0, last = null; // spring: stiffness 100, damping 40
    function step(t) {
      if (last === null) last = t;
      var dt = Math.min(0.032, (t - last) / 1000); last = t;
      v += (k * (to - x) - c * v) * dt; x += v * dt;
      if (Math.abs(to - x) < to * 0.0008 && Math.abs(v) < to * 0.01) { paint(el, to); return; }
      paint(el, x); requestAnimationFrame(step);
    }
    // wait for the hero entrance only on first load; later (scrolled into view) start right away
    var wait = Math.max(0, +(el.getAttribute('data-delay') || 0) - performance.now());
    setTimeout(function () { requestAnimationFrame(step); }, wait);
  }
  if (!reduce) counters.forEach(function (el) { paint(el, 0); });
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { co.unobserve(e.target); run(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  } else { counters.forEach(function (el) { paint(el, target(el)); }); }

  // ---- Scroll pop-ups ----
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-pop], .hang'));
  // hanging pictures: stagger by order within their wall
  document.querySelectorAll('.hang').forEach(function (el, i) { el.style.setProperty('--d', String(i % 2)); });

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);           // only once – no replay when scrolling back
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
})();
