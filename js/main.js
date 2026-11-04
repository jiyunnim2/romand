/* rom&nd — main page interactions */
(function () {
  /* gloss-series accordion: hover (fine pointer) or click/tap activates a shade */
  var list = document.querySelector('[data-accordion]');
  if (list) {
    var shades = Array.prototype.slice.call(list.querySelectorAll('[data-shade]'));
    var hoverable = window.matchMedia('(hover: hover) and (pointer: fine)');
    function activate(el) {
      shades.forEach(function (s) {
        var on = s === el;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    }
    shades.forEach(function (s) {
      s.addEventListener('click', function () { activate(s); });
      s.addEventListener('mouseenter', function () { if (hoverable.matches) activate(s); });
    });
    activate(list.querySelector('.is-active') || shades[0]);
  }

  /* hero chevrons: single visual in the design — give tactile feedback only */
  document.querySelectorAll('.hero__chev').forEach(function (b) {
    b.addEventListener('click', function () {
      var img = document.querySelector('.hero__media img');
      if (!img || !img.animate) return;
      var dir = b.classList.contains('hero__chev--prev') ? 1 : -1;
      img.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + dir * 12 + 'px)' }, { transform: 'translateX(0)' }], { duration: 450, easing: 'cubic-bezier(.4,0,.2,1)' });
    });
  });
})();
