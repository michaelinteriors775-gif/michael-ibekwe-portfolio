/* Michael Ibekwe — Portfolio interactions (no dependencies) */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reduceMotion = reduceQuery.matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Year ---------- */
  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Image fallbacks (if photo or a logo file is missing) ---------- */
  $$('img[data-fallback]').forEach(function (img) {
    function swap() {
      var box = document.createElement('span');
      box.className = 'img-fallback';
      box.setAttribute('role', 'img');
      box.setAttribute('aria-label', img.alt);
      box.textContent = img.getAttribute('data-fallback');
      img.replaceWith(box);
    }
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener('error', swap, { once: true });
  });

  /* ---------- Mobile menu ---------- */
  var toggle = $('.menu-toggle');
  var nav = $('#site-nav');
  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('.menu-toggle__label').textContent = 'Menu';
    nav.classList.remove('is-open');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.querySelector('.menu-toggle__label').textContent = open ? 'Menu' : 'Close';
      nav.classList.toggle('is-open', !open);
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
    });
  }

  /* ---------- Scroll progress bar ---------- */
  var bar = $('.progress__bar');
  var ticking = false;
  function updateProgress() {
    var max = root.scrollHeight - window.innerHeight;
    var p = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateProgress); }
  }, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ---------- Active section marker in nav ---------- */
  var navLinks = $$('.nav a[data-nav]');
  var sections = $$('[data-section]');
  function setActive(key) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute('data-nav') === key;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function updateActive() {
    // The section crossing a line 35% down the viewport is the active one.
    var line = window.innerHeight * 0.35;
    var current = 'home';
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= line) current = s.getAttribute('data-section');
    });
    // At the very bottom, highlight Contact.
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) current = 'contact';
    setActive(current);
  }
  window.addEventListener('scroll', function () { requestAnimationFrame(updateActive); }, { passive: true });
  window.addEventListener('resize', updateActive);
  updateActive();

  /* ---------- Fade-and-rise on scroll ---------- */
  var reveals = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    // Stagger siblings inside the same grid
    $$('.cards, .brand-list, .contact__list').forEach(function (group) {
      $$('.reveal', group).forEach(function (el, i) { el.style.setProperty('--delay', (i % 6) * 0.07 + 's'); });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Portfolio filters ---------- */
  var filters = $$('.filter');
  var workCards = $$('.cards--work .card');
  var status = $('#filter-status');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var shown = 0;
      workCards.forEach(function (card) {
        var match = f === 'all' || card.getAttribute('data-category') === f;
        card.classList.toggle('is-hidden', !match);
        card.classList.add('is-visible'); // make sure filtered-in cards are not stuck invisible
        if (match) {
          shown++;
          if (!reduceMotion) {
            card.classList.remove('is-entering');
            void card.offsetWidth; // restart animation
            card.classList.add('is-entering');
          }
        }
      });
      if (status) status.textContent = 'Showing ' + shown + ' item' + (shown === 1 ? '' : 's') + (f === 'all' ? '' : ' in ' + btn.textContent);
    });
  });

  /* Everything below is pointer-driven motion: skip on touch screens and for reduced motion */
  if (reduceMotion || !finePointerQuery.matches) return;

  /* ---------- Custom cursor ---------- */
  var cursor = $('.cursor');
  var dot = $('.cursor__dot');
  var ring = $('.cursor__ring');
  root.classList.add('has-cursor');
  var mx = -100, my = -100, rx = -100, ry = -100;
  window.addEventListener('pointermove', function (e) {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
    cursor.classList.remove('is-hidden');
  }, { passive: true });
  document.addEventListener('pointerleave', function () { cursor.classList.add('is-hidden'); });
  (function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = 'translate(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px)';
    requestAnimationFrame(loop);
  })();
  $$('a, button, .card, .pills li').forEach(function (el) {
    el.addEventListener('pointerenter', function () { cursor.classList.add('is-hover'); });
    el.addEventListener('pointerleave', function () { cursor.classList.remove('is-hover'); });
  });

  /* ---------- Magnetic buttons ---------- */
  $$('.magnetic').forEach(function (btn) {
    var label = btn.querySelector('span');
    btn.addEventListener('pointermove', function (e) {
      var r = btn.getBoundingClientRect();
      var x = e.clientX - (r.left + r.width / 2);
      var y = e.clientY - (r.top + r.height / 2);
      btn.style.transform = 'translate(' + x * 0.25 + 'px,' + y * 0.35 + 'px)';
      if (label) label.style.transform = 'translate(' + x * 0.12 + 'px,' + y * 0.15 + 'px)';
    });
    btn.addEventListener('pointerleave', function () {
      btn.style.transform = '';
      if (label) label.style.transform = '';
    });
  });

  /* ---------- Tile tilt + spotlight ---------- */
  $$('.tilt').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      card.classList.add('is-tilting');
      card.style.setProperty('--mx', px * 100 + '%');
      card.style.setProperty('--my', py * 100 + '%');
      card.style.setProperty('--ry', ((px - 0.5) * 8).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', function () {
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
})();
