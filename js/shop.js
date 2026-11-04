/* rom&nd — shop page interactions */
(function () {
  function single(selector) {
    var items = Array.prototype.slice.call(document.querySelectorAll(selector));
    items.forEach(function (el) {
      el.addEventListener('click', function () {
        items.forEach(function (o) { o.classList.toggle('is-on', o === el); o.setAttribute('aria-pressed', o === el ? 'true' : 'false'); });
      });
    });
  }
  single('[data-tab]');
  single('[data-chip]');
  single('[data-page]');

  /* page buttons: scroll back to the grid top */
  document.querySelectorAll('[data-page]').forEach(function (b) {
    b.addEventListener('click', function () {
      var top = document.querySelector('.shop__filter').getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
  });

  /* sort: 인기순 → 신상품순 → 낮은가격순 → 높은가격순 */
  var sort = document.querySelector('[data-sort]');
  if (sort) {
    var labels = ['인기순', '신상품순', '낮은가격순', '높은가격순'];
    var i = 0;
    sort.addEventListener('click', function () {
      i = (i + 1) % labels.length;
      sort.querySelector('span').textContent = labels[i];
      sort.classList.toggle('is-asc', i === 2);
    });
  }

  /* wish hearts (outline asset → same path recoloured pink) */
  document.querySelectorAll('.like').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var on = !b.classList.contains('is-on');
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });
})();
