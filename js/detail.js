/* rom&nd — detail page interactions */
(function () {
  var PRICE = 9900;
  function won(n) { return n.toLocaleString('ko-KR') + '원'; }

  /* gallery thumbs → main image */
  var main = document.querySelector('[data-main]');
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('.gallery__thumb'));
  thumbs.forEach(function (t) {
    t.addEventListener('click', function () {
      thumbs.forEach(function (o) { o.classList.toggle('is-on', o === t); });
      var img = main.querySelector('img');
      img.style.opacity = 0;
      setTimeout(function () {
        img.src = t.dataset.src;
        main.classList.toggle('is-crop', t.dataset.main === 'crop');
        img.style.opacity = 1;
      }, 150);
    });
  });

  /* option select / quantity / remove / totals */
  var select = document.querySelector('[data-select]');
  var opt = document.querySelector('[data-opt]');
  var qtyN = document.querySelector('[data-qty-n]');
  var minus = document.querySelector('[data-qty="-1"]');
  var qty = 1;
  function render() {
    var has = !opt.hidden;
    var q = has ? qty : 0;
    qtyN.textContent = qty;
    minus.disabled = qty <= 1;
    document.querySelector('[data-line-price]').textContent = won(PRICE * qty);
    document.querySelector('[data-total]').textContent = won(PRICE * q);
    document.querySelector('[data-count]').textContent = q + '개';
  }
  select.querySelector('.select__btn').addEventListener('click', function () {
    var open = !select.classList.contains('is-open');
    select.classList.toggle('is-open', open);
    this.setAttribute('aria-expanded', open);
  });
  select.querySelectorAll('[data-option]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (opt.hidden) { opt.hidden = false; qty = 1; } else { qty += 1; }
      select.classList.remove('is-open');
      render();
    });
  });
  document.addEventListener('click', function (e) { if (!select.contains(e.target)) select.classList.remove('is-open'); });
  document.querySelectorAll('[data-qty]').forEach(function (b) {
    b.addEventListener('click', function () { qty = Math.max(1, qty + Number(b.dataset.qty)); render(); });
  });
  document.querySelector('[data-remove]').addEventListener('click', function () { opt.hidden = true; render(); });
  render();

  /* wish */
  var wish = document.querySelector('[data-wish]');
  wish.addEventListener('click', function () {
    var on = !wish.classList.contains('is-on');
    wish.classList.toggle('is-on', on);
    wish.setAttribute('aria-pressed', on);
    var n = wish.querySelector('[data-wish-n]');
    n.textContent = Number(n.textContent) + (on ? 1 : -1);
  });

  /* info tabs: move the underline */
  var tabs = document.querySelector('[data-ptabs]');
  var tabBtns = Array.prototype.slice.call(tabs.querySelectorAll('button'));
  tabBtns.forEach(function (b, i) {
    b.addEventListener('click', function () {
      tabBtns.forEach(function (o) { o.classList.toggle('is-on', o === b); });
      tabs.style.setProperty('--tab', i);
    });
  });

  /* review sort + helpful toggles */
  var sorts = Array.prototype.slice.call(document.querySelectorAll('[data-rsort] button'));
  sorts.forEach(function (b) { b.addEventListener('click', function () { sorts.forEach(function (o) { o.classList.toggle('is-on', o === b); }); }); });
  document.querySelectorAll('[data-help]').forEach(function (b) { b.addEventListener('click', function () { b.classList.toggle('is-on'); }); });
})();
