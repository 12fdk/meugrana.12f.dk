/* Umami events that the data-umami-event attributes cannot cover.
   Loaded with `defer` after Umami's own script. Never sends what a visitor
   types: only names of pages, sections and links. Event list: CLAUDE.md. */
(function () {
  'use strict';

  // Umami only exists on the production hostname (data-domains in Layout.astro).
  function track(name, data) {
    if (window.umami) window.umami.track(name, data);
  }

  // Links written in Markdown carry no data-umami-event attribute.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('data-umami-event')) return;
    if (a.protocol === 'mailto:') return track('email-click');
    if (a.hostname === 'apps.apple.com') return track('app-store-click', { placement: 'texto' });
    if (/^https?:$/.test(a.protocol) && a.hostname !== location.hostname) {
      return track('link-externo', { destino: a.hostname + a.pathname });
    }
    // Which on-page link moves people between posts, tools and app pages.
    if (a.closest('main') && a.pathname !== location.pathname) {
      track('link-interno', { destino: a.pathname });
    }
  }, true);

  // `toggle` does not bubble, so listen in the capture phase.
  document.addEventListener('toggle', function (e) {
    if (e.target.matches('.faq-item') && e.target.open) {
      track('faq-aberta', { pergunta: e.target.querySelector('summary').textContent.trim().slice(0, 200) });
    }
  }, true);

  // How far down people get: 25, 50, 75 and 100% of the main content.
  var main = document.querySelector('main');
  var marks = [25, 50, 75, 100];
  function onScroll() {
    var box = main.getBoundingClientRect();
    var seen = ((innerHeight - box.top) / box.height) * 100;
    while (marks.length && seen >= marks[0] - 0.5) track('rolagem', { ate: marks.shift() + '%' });
    if (!marks.length) removeEventListener('scroll', onScroll);
  }
  if (main) addEventListener('scroll', onScroll, { passive: true });

  // 30 seconds with the tab visible: separates readers from bounces and bots.
  var seconds = 0;
  var timer = setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    seconds += 1;
    if (seconds === 30) {
      clearInterval(timer);
      track('leitura-30s');
    }
  }, 1000);

  // App Store buttons actually seen, once per placement: clicks / views = CTR.
  if ('IntersectionObserver' in window) {
    var seenPlacements = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var placement = entry.target.getAttribute('data-umami-event-placement');
        if (seenPlacements[placement]) return;
        seenPlacements[placement] = true;
        track('app-store-visto', { placement: placement });
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-umami-event="app-store-click"]').forEach(function (el) { io.observe(el); });
  }

  var close = document.getElementById('sticky-download-close');
  if (close) close.addEventListener('click', function () { track('barra-fechada'); });

  if (document.documentElement.hasAttribute('data-erro-404')) {
    track('erro-404', { caminho: location.pathname, origem: document.referrer || 'direto' });
  }
})();
