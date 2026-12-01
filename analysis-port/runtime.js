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
  li.trans = function (dict) {
    function t(key) {
      var s = (dict && dict[key]) || key;
      for (var i = 1; i < arguments.length; i++) s = s.replace('%s', arguments[i]);
      return s;
    }
    t.noarg = function (key) { return (dict && dict[key]) || key; };
    t.plural = function (key, n) { return String(n) + ' ' + ((dict && dict[key]) || key); };
    t.vdom = function (key) { return (dict && dict[key]) || key; };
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
  li.sound = { set: function () {}, speech: function () { return false; }, move: function () {}, capture: function () {} };
  li.engineName = undefined;
  li.compiledScript = function () { return ''; };
  // No live socket on a static page: analysis only needs send() to exist.
  li.StrongSocket = function () { return { send: function () {}, receive: function () {}, destroy: function () {} }; };
  li.socket = { send: function () {} };
})();
