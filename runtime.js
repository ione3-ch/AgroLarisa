/* Мини-движок демо-сайта «Арго»: шаблоны {{ }}, sc-for, sc-if, dc-import и состояние компонентов. */
(function () {
  var registry = {};
  var instances = {};
  var rootName = null;
  var scheduled = false;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var p = typeof patch === 'function' ? patch(this.state) : patch;
    this.state = Object.assign({}, this.state, p);
    schedule();
  };
  window.DCLogic = DCLogic;
  window.DC = { register: function (name, cls) { registry[name] = cls; }, start: start, refresh: function () { schedule(); } };

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var FULL = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function lookup(expr, ctx) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    var parts = expr.split('.');
    var v = ctx;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function interp(str, ctx) {
    return str.replace(HOLE, function (_, e) { var v = lookup(e, ctx); return v == null ? '' : String(v); });
  }

  var EVENTS = { onclick: 'click', oninput: 'input', onchange: 'change', onsubmit: 'submit', onmouseenter: 'mouseenter', onmouseleave: 'mouseleave', ontouchstart: 'touchstart', ontouchend: 'touchend', onkeydown: 'keydown', onerror: 'error', onload: 'load', onfocus: 'focus', onblur: 'blur' };

  function getInstance(name, key, props) {
    var inst = instances[key];
    if (!inst) {
      var Cls = registry[name];
      inst = new Cls(props);
      instances[key] = inst;
    } else {
      inst.props = props;
    }
    return inst;
  }

  function renderComponent(name, key, props) {
    var inst = getInstance(name, key, props);
    var vals = inst.renderVals ? inst.renderVals() : {};
    var tpl = document.getElementById('tpl-' + name);
    var frag = document.createDocumentFragment();
    renderChildren(tpl.content.childNodes, vals, frag, key, false);
    return frag;
  }

  function renderChildren(nodes, ctx, parent, key, inSvg) {
    var imp = 0;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.nodeType === 3) { parent.appendChild(document.createTextNode(interp(n.nodeValue, ctx))); continue; }
      if (n.nodeType !== 1) continue;
      var tag = n.localName;
      if (tag === 'sc-for') {
        var list = lookup(n.getAttribute('list').replace(/[{}]/g, ''), ctx) || [];
        var as = n.getAttribute('as');
        for (var j = 0; j < list.length; j++) {
          var c = Object.create(ctx); c[as] = list[j];
          renderChildren(n.childNodes, c, parent, key + '.' + i + '_' + j, inSvg);
        }
        continue;
      }
      if (tag === 'sc-if') {
        if (lookup(n.getAttribute('value').replace(/[{}]/g, ''), ctx)) renderChildren(n.childNodes, ctx, parent, key + '.' + i, inSvg);
        continue;
      }
      if (tag === 'dc-import') {
        var name = n.getAttribute('name');
        var props = {};
        for (var a = 0; a < n.attributes.length; a++) {
          var at = n.attributes[a];
          if (at.name === 'name' || at.name.indexOf('hint-') === 0) continue;
          var fm = at.value.match(FULL);
          props[at.name] = fm ? lookup(fm[1], ctx) : at.value;
        }
        var box = document.createElement('div');
        box.style.display = 'contents';
        box.appendChild(renderComponent(name, key + '/' + name + (imp++), props));
        parent.appendChild(box);
        continue;
      }
      var svg = inSvg || tag === 'svg';
      var el = svg ? document.createElementNS('http://www.w3.org/2000/svg', n.localName) : document.createElement(tag);
      el.__h = {};
      for (var b = 0; b < n.attributes.length; b++) {
        var attr = n.attributes[b];
        var lname = attr.name.toLowerCase();
        if (EVENTS[lname]) {
          var m = attr.value.match(FULL);
          if (m) { var fn = lookup(m[1], ctx); if (typeof fn === 'function') el.__h[EVENTS[lname]] = fn; }
          continue;
        }
        var fullm = attr.value.match(FULL);
        if (fullm) { var fv = lookup(fullm[1], ctx); if (fv === null || fv === undefined || fv === false) continue; }
        el.setAttribute(attr.name, interp(attr.value, ctx));
      }
      if (tag === 'template') { parent.appendChild(el); continue; }
      renderChildren(n.childNodes, ctx, el, key + '.' + i, svg && tag !== 'foreignobject');
      parent.appendChild(el);
    }
  }

  function bind(el) {
    if (!el.__h) return;
    if (!el.__bound) el.__bound = {};
    for (var ev in el.__h) {
      if (!el.__bound[ev]) {
        el.__bound[ev] = true;
        (function (evName) {
          el.addEventListener(evName, function (e) { var f = el.__h && el.__h[evName]; if (f) f(e); });
        })(ev);
      }
    }
  }
  function bindTree(node) {
    if (node.nodeType !== 1) return;
    bind(node);
    for (var i = 0; i < node.childNodes.length; i++) bindTree(node.childNodes[i]);
  }

  function morph(oldN, newN) {
    if (oldN.nodeType !== newN.nodeType || oldN.nodeName !== newN.nodeName) {
      bindTree(newN);
      oldN.parentNode.replaceChild(newN, oldN);
      return;
    }
    if (oldN.nodeType === 3) { if (oldN.nodeValue !== newN.nodeValue) oldN.nodeValue = newN.nodeValue; return; }
    if (oldN.nodeType !== 1) return;
    var oa = oldN.attributes, na = newN.attributes, i;
    for (i = oa.length - 1; i >= 0; i--) if (!newN.hasAttribute(oa[i].name)) oldN.removeAttribute(oa[i].name);
    for (i = 0; i < na.length; i++) {
      if (oldN.getAttribute(na[i].name) !== na[i].value) {
        oldN.setAttribute(na[i].name, na[i].value);
        if (na[i].name === 'value' && 'value' in oldN && document.activeElement !== oldN) oldN.value = na[i].value;
      }
    }
    oldN.__h = newN.__h || {};
    bind(oldN);
    var oc = oldN.childNodes, nc = Array.prototype.slice.call(newN.childNodes);
    for (i = 0; i < nc.length; i++) {
      if (i < oc.length) morph(oc[i], nc[i]);
      else { bindTree(nc[i]); oldN.appendChild(nc[i]); }
    }
    while (oc.length > nc.length) oldN.removeChild(oc[oc.length - 1]);
  }

  function render() {
    scheduled = false;
    var root = document.getElementById('app');
    var next = document.createElement('div');
    next.appendChild(renderComponent(rootName, 'root', {}));
    morph(root, (function () { next.id = 'app'; return next; })());
  }
  function schedule() {
    if (scheduled || !rootName) return;
    scheduled = true;
    requestAnimationFrame(render);
  }
  function start(name) {
    rootName = name;
    var root = document.getElementById('app');
    var first = document.createElement('div');
    first.appendChild(renderComponent(name, 'root', {}));
    while (first.firstChild) root.appendChild(first.firstChild);
    bindTree(root);
  }
})();
