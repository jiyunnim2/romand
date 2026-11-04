/* rom&nd — common: mobile drawer */
(function () {
  var drawer = document.querySelector('[data-drawer]');
  if (!drawer) return;
  function set(open) {
    drawer.classList.toggle('is-open', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }
  document.querySelectorAll('[data-drawer-open]').forEach(function (b) { b.addEventListener('click', function () { set(true); }); });
  drawer.querySelectorAll('[data-drawer-close], .drawer__nav a').forEach(function (b) { b.addEventListener('click', function () { set(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  window.matchMedia('(min-width: 1280px)').addEventListener('change', function (m) { if (m.matches) set(false); });
})();
