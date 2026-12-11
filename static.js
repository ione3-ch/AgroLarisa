/* Только для демо-сайта: поиск из шапки и переход с карточек главной на настоящие товары. */
(function () {
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (e.key === 'Enter' && t && t.closest && t.closest('.h-search')) {
      e.preventDefault();
      location.href = 'catalog-list.html?q=' + encodeURIComponent(t.value.trim());
    }
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="product.html"]');
    if (!a || !window.ARGO_PRODUCTS) return;
    var box = a.closest('article, .card, [role="region"]') || a;
    var text = (box.innerText + ' ' + (a.getAttribute('aria-label') || '')).toLowerCase().replace(/[«»"]/g, '');
    var best = null, score = 0;
    window.ARGO_PRODUCTS.forEach(function (p) {
      var name = p.n.toLowerCase().replace(/[«»"]/g, '');
      var key = name.split(',')[0].replace(/^напиток безалкогольный тм литовит\s*/, '');
      if (text.indexOf(key) === -1) return;
      var sc = key.length * 10;
      name.split(/[\s,]+/).forEach(function (w) { if (w.length > 1 && text.indexOf(w) !== -1) sc += w.length; });
      if (sc > score) { best = p; score = sc; }
    });
    if (best) { e.preventDefault(); location.href = 'product.html?id=' + best.id; }
  }, true);
})();
