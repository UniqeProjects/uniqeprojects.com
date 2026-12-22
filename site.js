// UNIQE Projects website: movement (Marketing, 11-26). Everything here is extra: with no script, or with the
// device set to reduce motion, every page shows complete and still. Movement only shows a program working.
// Caption test (Damian, 12-21: "run both and see which one works best", "on everything"). Each visitor sees one of two
// menu captions and keeps it. Add ?cap=a or ?cap=b to the address to see one. With no script, everyone sees caption a.
(function () {
  var cap = { a: "Make your menu <span style=\"color:var(--green)\">stand out.</span>", b: "Display your menu <span style=\"color:var(--green)\">the eye-catching, professional way.</span>" }, v;
  try { v = (location.search.match(/[?&]cap=([ab])/) || [])[1] || localStorage.getItem("uq-cap") || (Math.random() < 0.5 ? "a" : "b"); localStorage.setItem("uq-cap", v); } catch (e) { v = "a"; }
  Array.prototype.forEach.call(document.querySelectorAll("[data-cap]"), function (el) { el.innerHTML = cap[v]; });
  // On a page with the caption, the demo text says which caption the visitor saw (Damian, 12-22: "Publish, with the code").
  if (document.querySelector("[data-cap]")) Array.prototype.forEach.call(document.querySelectorAll('a[href^="sms:"]'), function (a) {
    a.setAttribute("href", a.getAttribute("href") + "%20Code%20" + v.toUpperCase() + ".");
  });
})();

(function () {
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) return;

  // Sections fade in as they scroll into view.
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main section:not(.hero) > .wrap').forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  function every(ms, delay, fn) { setTimeout(function () { fn(); setInterval(fn, ms); }, delay); }
  function flash(el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  // Menu board: an item goes sold out and comes back.
  each('[data-toggle-sold]', function (row, i) {
    every(5000, 2600 + i * 900, function () { row.classList.toggle('sold'); flash(row); });
  });
  // Menu board: a price changes.
  each('[data-prices]', function (el, i) {
    var list = el.getAttribute('data-prices').split(','), n = 0;
    every(5000, 5100 + i * 900, function () { n = (n + 1) % list.length; el.textContent = list[n]; flash(el.parentNode); });
  });
  // Lobby TV: the main window turns through its slides.
  each('[data-slides]', function (box, i) {
    var slides = JSON.parse(box.getAttribute('data-slides')), n = 0, b = box.querySelector('b'), s = box.querySelector('span');
    every(4500, 3200 + i * 800, function () {
      box.classList.add('swap');
      setTimeout(function () { n = (n + 1) % slides.length; b.textContent = slides[n][0]; if (s) s.textContent = slides[n][1]; box.classList.remove('swap'); }, 350);
    });
  });
  // Real screens: one picture fades to the next.
  each('.fade', function (box, i) {
    var imgs = box.querySelectorAll('img'), n = 0, cap = box.nextElementSibling;
    if (imgs.length < 2) return;
    every(+box.getAttribute('data-fade') || 6000, 4000 + i * 1100, function () {
      imgs[n].classList.remove('on'); n = (n + 1) % imgs.length; imgs[n].classList.add('on');
      var t = imgs[n].getAttribute('data-cap');
      if (t && cap && cap.classList.contains('caption')) cap.textContent = t;
    });
  });
})();
