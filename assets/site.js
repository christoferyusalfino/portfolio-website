(function () {
  var root = document.documentElement;
  var hero = document.querySelector('.hero');
  var scenes = [].slice.call(document.querySelectorAll('.scene'));
  var work = document.querySelector('.work');
  var items = [].slice.call(document.querySelectorAll('.work-item'));
  var picks = [].slice.call(document.querySelectorAll('.work-list button'));
  var titles = [].slice.call(document.querySelectorAll('.chapter-title'));
  var canPin = matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 640px), (prefers-reduced-motion: no-preference) and (min-height: 720px)');

  function step(el, count) {
    var r = el.getBoundingClientRect();
    var p = -r.top / (r.height - innerHeight);
    return Math.max(0, Math.min(count - 1, Math.floor(p * count)));
  }
  function show(list, i) { list.forEach(function (el, n) { el.classList.toggle('on', n === i); }); }

  function paint() {
    queued = false;
    if (!root.classList.contains('pin')) return;
    if (hero) {
      show(scenes, step(hero, scenes.length));
      var i = step(work, items.length);
      show(items, i);
      picks.forEach(function (b, n) { if (n === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }
    titles.forEach(function (t) {
      var p = (innerHeight * 0.95 - t.getBoundingClientRect().top) / (innerHeight * 0.55);
      t.style.setProperty('--fill', Math.max(0, Math.min(1, p)) * 100);
    });
  }
  var queued = false;
  function queue() { if (!queued) { queued = true; requestAnimationFrame(paint); } }
  function setPin() { root.classList.toggle('pin', canPin.matches); queue(); }
  canPin.addEventListener('change', setPin);
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  setPin();

  picks.forEach(function (b, n) {
    b.addEventListener('click', function () {
      var top = work.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + (work.offsetHeight - innerHeight) * (n + 0.5) / picks.length });
    });
  });

  var tabs = [].slice.call(document.querySelectorAll('[role="tab"]'));
  function pick(i, focus) {
    tabs.forEach(function (t, n) {
      t.setAttribute('aria-selected', String(n === i));
      t.tabIndex = n === i ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = n !== i;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { pick(n); });
    t.addEventListener('keydown', function (e) {
      var to = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      pick((to + tabs.length) % tabs.length, true);
    });
  });
  if (tabs.length) {
    document.querySelector('.tabs').hidden = false;
    pick(0);
  }

  // Contact clicks for Google Tag Manager: custom event "contact_click"
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var method = /^mailto:/.test(a.href) ? 'email' : /\/\/wa\.me\//.test(a.href) ? 'whatsapp' : /linkedin\.com\//.test(a.href) ? 'linkedin' : '';
    if (method) (window.dataLayer = window.dataLayer || []).push({ event: 'contact_click', contact_method: method });
  });

  var menu = document.getElementById('menu'), button = document.getElementById('menu-button');
  function toggle(open) { menu.classList.toggle('open', open); button.setAttribute('aria-expanded', String(open)); }
  button.addEventListener('click', function () { toggle(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) toggle(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { toggle(false); button.focus(); } });
})();
