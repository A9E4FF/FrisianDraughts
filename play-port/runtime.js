// Minimal stand-in for the window.lidraughts site runtime, so the real analysis UI can run
// without the Lidraughts server. Only the members the analysis code touches are provided.
(function () {
  'use strict';
  var ls = (function () { try { return window.localStorage; } catch (e) { return null; } })();
  function sget(k) { try { return ls ? ls.getItem(k) : null; } catch (e) { return null; } }
  function sset(k, v) { try { if (ls) ls.setItem(k, v); } catch (e) { /* blocked storage */ } }
  var subs = {};
  var li = window.lidraughts = window.lidraughts || {};
  li.storage = {
    get: sget, set: sset,
    remove: function (k) { try { if (ls) ls.removeItem(k); } catch (e) { /* ignore */ } },
    make: function (key) {
      return {
        get: function () { return sget(key); },
        set: function (v) { sset(key, v); },
        listen: function (cb) { (subs[key] = subs[key] || []).push(cb); },
        fire: function (v) { (subs[key] || []).forEach(function (cb) { cb(v); }); }
      };
    },
    makeBoolean: function (key) {
      return {
        get: function () { return sget(key) === '1'; },
        set: function (v) { sset(key, v ? '1' : '0'); }
      };
    }
  };
  li.assetUrl = function (path) { return path; };
  li.quantity = function (n) { return n === 1 ? 'one' : 'other'; };
  li.trans = function (dict) {
    dict = dict || {};
    function fill(str, args) { for (var i = 0; i < args.length; i++) str = str.replace('%s', args[i]); return str; }
    function t(key) { return fill(dict[key] || key, Array.prototype.slice.call(arguments, 1)); }
    t.noarg = function (key) { return dict[key] || key; };
    t.plural = function (key, count) {
      var str = dict[key + ':' + li.quantity(count)] || dict[key] || key;
      return fill(str, Array.prototype.slice.call(arguments, 2).length ? Array.prototype.slice.call(arguments, 2) : [count]);
    };
    t.vdom = function (key) {
      var parts = (dict[key] || key).split('%s'), args = Array.prototype.slice.call(arguments, 1), out = [];
      parts.forEach(function (p, i) { if (p) out.push(p); if (i < parts.length - 1 && i < args.length) out.push(args[i]); });
      return out;
    };
    return t;
  };
  li.pubsub = {
    on: function (ev, cb) { (subs[ev] = subs[ev] || []).push(cb); },
    emit: function (ev, data) { (subs[ev] || []).forEach(function (cb) { cb(data); }); }
  };
  li.requestIdleCallback = function (fn) { return setTimeout(fn, 1); };
  li.raf = function (fn) { return window.requestAnimationFrame(fn); };
  li.debounce = function (fn, delay) {
    var t; return function () { var a = arguments, self = this; clearTimeout(t); t = setTimeout(function () { fn.apply(self, a); }, delay); };
  };
  li.once = function (key) { if (sget(key)) return false; sset(key, '1'); return true; };
  li.hasTouchEvents = 'ontouchstart' in window;
  li.mousedownEvent = 'mousedown';
  li.dispatchEvent = function (el, name, data) { el.dispatchEvent(new CustomEvent(name, { detail: data })); };
  li.loadScript = function () { return Promise.resolve(); };
  li.loadCssPath = function () {};
  li.numberFormat = function (n) { return Number(n).toLocaleString(); };
  li.escapeHtml = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  li.isCol = function (v) { return v; };
  li.isCol1 = function () { return window.matchMedia ? window.matchMedia('(max-width: 900px)').matches === false : true; };
  li.reload = function () {};
  li.pushSubscribe = function () {};
  li.userAutocomplete = function () {};
  li.powertip = { manualUserIn: function () {} };
  li.miniBoard = { init: function () {} };
  li.sound = new Proxy({}, { get: function (t, k) { return function () { return false; }; } });
  li.engineName = undefined;
  li.compiledScript = function () { return ''; };
  // No live socket on a static page: analysis only needs send() to exist.
  li.StrongSocket = function () { return { send: function () {}, receive: function () {}, destroy: function () {} }; };

  // Minimal Mousetrap: single keys by name.
  var binds = [];
  var names = { 37: 'left', 38: 'up', 39: 'right', 40: 'down', 27: 'esc', 13: 'return' };
  document.addEventListener('keydown', function (e) {
    var t = e.target && e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT' || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = names[e.keyCode] || String.fromCharCode(e.keyCode).toLowerCase();
    binds.forEach(function (b) { if (b.keys.indexOf(k) >= 0) b.fn(e); });
  });
  window.Mousetrap = { bind: function (keys, fn) { binds.push({ keys: [].concat(keys), fn: fn }); }, unbind: function () {} };
  li.socket = { send: function () {}, getVersion: function () { return 0; } };
})();
