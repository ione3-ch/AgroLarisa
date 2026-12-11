/* Иконки категорий каталога (уникальные для каждой категории) */
window.ARGO_ICONS = {
  allergiya: 'M12 8a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z M12 21a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z M5.5 14.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z M18.5 14.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  lyapko: 'M5 5h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M8 9v.01M12 9v.01M16 9v.01M8 12v.01M12 12v.01M16 12v.01M8 15v.01M12 15v.01M16 15v.01',
  'baykal-yem': 'M5 8a3 3 0 0 1 6 0v4a3 3 0 0 1-6 0z M14 13a3 3 0 0 1 6 0v2a3 3 0 0 1-6 0z M16 6v.01M8 19v.01M19 9v.01',
  'boli-i-ushiby': 'M4.6 14.4l9.8-9.8a3.5 3.5 0 0 1 5 5l-9.8 9.8a3.5 3.5 0 0 1-5-5z M9 9l6 6 M11 12v.01M12 11v.01M13 12v.01M12 13v.01',
  vitaminy: 'M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7z M7 10l7 7',
  'glaza-i-mozg': 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  'dlya-volos': 'M4 7h16v4H4z M6 11v8M9 11v8M12 11v8M15 11v8M18 11v8',
  'dlya-detey': 'M12 5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15z M9.5 11v.01M14.5 11v.01M9.5 14.5a3 3 0 0 0 5 0 M12 5c0-1.5 1.5-2 2.5-1',
  'dlya-doma-i-byta': 'M3 11l9-7 9 7 M5 10v10h14V10 M10 20v-5h4v5',
  'dlya-zhivotnykh': 'M12 13c-3 0-5 3-5 5.2 0 1.3 1 1.8 2 1.8s1.8-.6 3-.6 2 .6 3 .6 2-.5 2-1.8C17 16 15 13 12 13z M6 12a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z M9.7 8.2a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z M14.3 8.2a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z M18 12a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z',
  drugoe: 'M4 11h16v9H4z M3 7.5h18V11H3z M12 7.5V20 M12 7.5C10.5 4 7 3.5 7 5.5s3 2 5 2 M12 7.5c1.5-3.5 5-4 5-2s-3 2-5 2',
  zhkt: 'M9 3v3.5C6.5 7.5 5 10 5 13.5 5 18 8 21 12.5 21c3.6 0 6.5-2.6 6.5-6 0-2.6-1.9-4.5-4.3-4.5-1.7 0-2.6 1.2-3.7 1.2-1 0-1.5-.8-1.5-2.2V3 M15 18.5c-1 .5-2.5.5-3.5 0',
  'zhenskoe-zdorove': 'M12 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 14v7M9 18h6',
  'zhivica-kedrovaya': 'M12 3l5 7h-3l4 6H6l4-6H7z M12 16v5',
  'zdorovoe-pitanie': 'M12 7.5C10 6 5 6.5 5 12c0 4 2.8 9 5 9 1 0 1.2-.6 2-.6s1 .6 2 .6c2.2 0 5-5 5-9 0-5.5-5-6-7-4.5z M12 7.5c0-2 1-3.6 3-4.5',
  immunitet: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z M12 9v6M9 12h6',
  kosmetika: 'M6 11h12v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z M5 7.5h14V11H5z M9.5 15.5h5 M9 7.5V5h6v2.5',
  'legkie-pochki-pechen': 'M12 3v8 M12 9l-2.5 2 M12 9l2.5 2 M9 6.5C6 6.5 4 11.5 4 16.5 4 19 5 20 7 20c2.2 0 3-1.5 3-4V9.5 M15 6.5c3 0 5 5 5 10 0 2.5-1 3.5-3 3.5-2.2 0-3-1.5-3-4V9.5',
  litovity: 'M7 4h10l4 5-9 11L3 9z M3 9h18 M10 4L8.5 9 12 20 M14 4l1.5 5L12 20',
  'massazhnye-sredstva': 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5',
  'muzhskoe-zdorove': 'M10 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M13.5 10.5L20 4M15 4h5v5',
  'nervnaya-sistema': 'M13 3L5 14h6l-1 7 8-11h-6z',
  omolozhenie: 'M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z M19 15v5M16.5 17.5h5',
  ortopediya: 'M9.5 3C6.5 3 5.5 7 5.5 11s1 10 4.5 10c2.5 0 3-2 3-4s-1-3-1-5 3-3 3-6S12.5 3 9.5 3z M18 6v.01M19.5 9.5v.01',
  cellyulit: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M8 11a4 4 0 0 1 8 0 M12 11l2-2.5',
  'problemnaya-kozha': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M8.5 9v.01M15 8.5v.01M10 15v.01M15.5 13.5v.01M12.5 11v.01',
  protivovirusnye: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M5.6 18.4l3.6-3.6M14.8 9.2l3.6-3.6',
  ricinioly: 'M9 10h6v9a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z M10 10V7h4v3 M11 7V3h2v4 M9 14.5h6',
  'sakharnyy-diabet': 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M8 6h8v5H8z M10 15v.01M14 15v.01M12 18v.01',
  'serdce-i-sosudy': 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z M7 11h3l1.5-2 2 4 1.5-2h2',
  'sportivnoe-pitanie': 'M6.5 7v10M3.5 9v6M17.5 7v10M20.5 9v6M6.5 12h11',
  'sredstva-gigieny': 'M4 12h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z M9 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M16 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  'sustavy-i-kostnaya-sistema': 'M9 7.5L16.5 15 M7.5 9L15 16.5 M9 7.5a2.3 2.3 0 1 0-3.2-2.3 2.3 2.3 0 1 0-0.6 3.4 2.3 2.3 0 0 0 2.3.4 M15 16.5a2.3 2.3 0 1 0 3.2 2.3 2.3 2.3 0 1 0 .6-3.4 2.3 2.3 0 0 0-2.3-.4',
  udobreniya: 'M12 21V11 M12 11C12 7 9 5 5 5c0 4 3 6 7 6z M12 14c0-3 2.5-5 6-5 0 3.5-2.5 5-6 5z M7 21h10',
  'filtry-dlya-vody': 'M6.5 3h11l-1.6 17a1 1 0 0 1-1 .9H9.1a1 1 0 0 1-1-.9z M7.2 9h9.6 M10.5 13.5a1.5 1.5 0 0 0 1.5 1.5',
  'chistka-organizma-protivoparazitarn': 'M20 12a8 8 0 0 1-14 5.3 M4 12a8 8 0 0 1 14-5.3 M18 3v4h-4 M6 21v-4h4',
  'shhitovidnaya-zheleza': 'M12 7v10 M12 9c-2-3-7-3-7 2s3.5 7 7 3 M12 9c2-3 7-3 7 2s-3.5 7-7 3'
};

/* Только для демо-сайта: корзина и избранное (общие для всех страниц), поиск из шапки, переходы по ссылкам с #. */
(function () {
  function store(key) {
    var mem = {};
    function read() { try { var v = JSON.parse(localStorage.getItem(key) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return mem; } }
    function write(v) { mem = v; try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} if (window.DC) DC.refresh(); }
    return { read: read, write: write };
  }
  var cs = store('argo-demo-cart'), fs = store('argo-demo-fav');
  var byId = null;
  function prod(id) {
    if (!byId) { byId = {}; (window.ARGO_PRODUCTS || []).forEach(function (p) { byId[p.id] = p; }); }
    return byId[id];
  }
  window.ArgoCart = {
    lines: function () { var c = cs.read(); return Object.keys(c).filter(function (id) { return prod(id) && c[id] > 0; }).map(function (id) { return { p: prod(id), qty: c[id] }; }); },
    count: function () { return this.lines().reduce(function (s, l) { return s + l.qty; }, 0); },
    has: function (id) { return (cs.read()[id] || 0) > 0; },
    qty: function (id) { return cs.read()[id] || 0; },
    add: function (id, n) { var c = cs.read(); c[id] = Math.min(99, (c[id] || 0) + (n || 1)); cs.write(c); },
    set: function (id, n) { var c = cs.read(); if (n > 0) c[id] = Math.min(99, n); else delete c[id]; cs.write(c); },
    remove: function (id) { this.set(id, 0); },
    clear: function () { cs.write({}); }
  };
  window.ArgoFav = {
    has: function (id) { return !!fs.read()[id]; },
    toggle: function (id) { var f = fs.read(); if (f[id]) delete f[id]; else f[id] = 1; fs.write(f); }
  };
  window.argoWord = function (n, one, few, many) { var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : (a >= 2 && a <= 4 && (b < 10 || b >= 20) ? few : many); };
  window.addEventListener('storage', function (e) { if (/^argo-demo-/.test(e.key || '') && window.DC) DC.refresh(); });
  // на страницах каталога и товара параметры живут в #: при их смене перерисовываем страницу заново
  window.addEventListener('hashchange', function () { if (/catalog-list|product/.test(location.pathname)) { location.reload(); } });
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (e.key === 'Enter' && t && t.closest && t.closest('.h-search')) {
      e.preventDefault();
      var q = t.value.trim();
      location.href = 'catalog-list.html' + (q ? '#q=' + encodeURIComponent(q) : '');
    }
  });
})();
/* мобильная лента категорий: прокручиваем к выбранной */
window.addEventListener('load', function () {
  setTimeout(function () {
    var a = document.querySelector('.cat-list a[aria-current="page"]'), box = a && a.parentElement;
    if (box && box.scrollWidth > box.clientWidth) box.scrollLeft += a.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - a.offsetWidth) / 2;
    if (box && box.scrollHeight > box.clientHeight) box.scrollTop += a.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 2 + a.offsetHeight / 2;
  }, 50);
});
