(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop2 in b || (b = {}))
      if (__hasOwnProp.call(b, prop2))
        __defNormalProp(a, prop2, b[prop2]);
    if (__getOwnPropSymbols)
      for (var prop2 of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop2))
          __defNormalProp(a, prop2, b[prop2]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // node_modules/jquery/dist/jquery.js
  var require_jquery = __commonJS({
    "node_modules/jquery/dist/jquery.js"(exports, module) {
      (function(global, factory) {
        "use strict";
        if (typeof module === "object" && typeof module.exports === "object") {
          module.exports = global.document ? factory(global, true) : function(w) {
            if (!w.document) {
              throw new Error("jQuery requires a window with a document");
            }
            return factory(w);
          };
        } else {
          factory(global);
        }
      })(typeof window !== "undefined" ? window : exports, function(window2, noGlobal) {
        "use strict";
        var arr = [];
        var getProto = Object.getPrototypeOf;
        var slice = arr.slice;
        var flat = arr.flat ? function(array) {
          return arr.flat.call(array);
        } : function(array) {
          return arr.concat.apply([], array);
        };
        var push = arr.push;
        var indexOf = arr.indexOf;
        var class2type = {};
        var toString = class2type.toString;
        var hasOwn = class2type.hasOwnProperty;
        var fnToString = hasOwn.toString;
        var ObjectFunctionString = fnToString.call(Object);
        var support = {};
        var isFunction = function isFunction2(obj) {
          return typeof obj === "function" && typeof obj.nodeType !== "number" && typeof obj.item !== "function";
        };
        var isWindow = function isWindow2(obj) {
          return obj != null && obj === obj.window;
        };
        var document2 = window2.document;
        var preservedScriptAttributes = {
          type: true,
          src: true,
          nonce: true,
          noModule: true
        };
        function DOMEval(code, node2, doc) {
          doc = doc || document2;
          var i, val, script = doc.createElement("script");
          script.text = code;
          if (node2) {
            for (i in preservedScriptAttributes) {
              val = node2[i] || node2.getAttribute && node2.getAttribute(i);
              if (val) {
                script.setAttribute(i, val);
              }
            }
          }
          doc.head.appendChild(script).parentNode.removeChild(script);
        }
        function toType(obj) {
          if (obj == null) {
            return obj + "";
          }
          return typeof obj === "object" || typeof obj === "function" ? class2type[toString.call(obj)] || "object" : typeof obj;
        }
        var version = "3.7.1", rhtmlSuffix = /HTML$/i, jQuery = function(selector2, context) {
          return new jQuery.fn.init(selector2, context);
        };
        jQuery.fn = jQuery.prototype = {
          // The current version of jQuery being used
          jquery: version,
          constructor: jQuery,
          // The default length of a jQuery object is 0
          length: 0,
          toArray: function() {
            return slice.call(this);
          },
          // Get the Nth element in the matched element set OR
          // Get the whole matched element set as a clean array
          get: function(num) {
            if (num == null) {
              return slice.call(this);
            }
            return num < 0 ? this[num + this.length] : this[num];
          },
          // Take an array of elements and push it onto the stack
          // (returning the new matched element set)
          pushStack: function(elems) {
            var ret = jQuery.merge(this.constructor(), elems);
            ret.prevObject = this;
            return ret;
          },
          // Execute a callback for every element in the matched set.
          each: function(callback) {
            return jQuery.each(this, callback);
          },
          map: function(callback) {
            return this.pushStack(jQuery.map(this, function(elem, i) {
              return callback.call(elem, i, elem);
            }));
          },
          slice: function() {
            return this.pushStack(slice.apply(this, arguments));
          },
          first: function() {
            return this.eq(0);
          },
          last: function() {
            return this.eq(-1);
          },
          even: function() {
            return this.pushStack(jQuery.grep(this, function(_elem, i) {
              return (i + 1) % 2;
            }));
          },
          odd: function() {
            return this.pushStack(jQuery.grep(this, function(_elem, i) {
              return i % 2;
            }));
          },
          eq: function(i) {
            var len = this.length, j = +i + (i < 0 ? len : 0);
            return this.pushStack(j >= 0 && j < len ? [this[j]] : []);
          },
          end: function() {
            return this.prevObject || this.constructor();
          },
          // For internal use only.
          // Behaves like an Array's method, not like a jQuery method.
          push,
          sort: arr.sort,
          splice: arr.splice
        };
        jQuery.extend = jQuery.fn.extend = function() {
          var options, name, src, copy, copyIsArray, clone, target = arguments[0] || {}, i = 1, length = arguments.length, deep = false;
          if (typeof target === "boolean") {
            deep = target;
            target = arguments[i] || {};
            i++;
          }
          if (typeof target !== "object" && !isFunction(target)) {
            target = {};
          }
          if (i === length) {
            target = this;
            i--;
          }
          for (; i < length; i++) {
            if ((options = arguments[i]) != null) {
              for (name in options) {
                copy = options[name];
                if (name === "__proto__" || target === copy) {
                  continue;
                }
                if (deep && copy && (jQuery.isPlainObject(copy) || (copyIsArray = Array.isArray(copy)))) {
                  src = target[name];
                  if (copyIsArray && !Array.isArray(src)) {
                    clone = [];
                  } else if (!copyIsArray && !jQuery.isPlainObject(src)) {
                    clone = {};
                  } else {
                    clone = src;
                  }
                  copyIsArray = false;
                  target[name] = jQuery.extend(deep, clone, copy);
                } else if (copy !== void 0) {
                  target[name] = copy;
                }
              }
            }
          }
          return target;
        };
        jQuery.extend({
          // Unique for each copy of jQuery on the page
          expando: "jQuery" + (version + Math.random()).replace(/\D/g, ""),
          // Assume jQuery is ready without the ready module
          isReady: true,
          error: function(msg) {
            throw new Error(msg);
          },
          noop: function() {
          },
          isPlainObject: function(obj) {
            var proto, Ctor;
            if (!obj || toString.call(obj) !== "[object Object]") {
              return false;
            }
            proto = getProto(obj);
            if (!proto) {
              return true;
            }
            Ctor = hasOwn.call(proto, "constructor") && proto.constructor;
            return typeof Ctor === "function" && fnToString.call(Ctor) === ObjectFunctionString;
          },
          isEmptyObject: function(obj) {
            var name;
            for (name in obj) {
              return false;
            }
            return true;
          },
          // Evaluates a script in a provided context; falls back to the global one
          // if not specified.
          globalEval: function(code, options, doc) {
            DOMEval(code, { nonce: options && options.nonce }, doc);
          },
          each: function(obj, callback) {
            var length, i = 0;
            if (isArrayLike(obj)) {
              length = obj.length;
              for (; i < length; i++) {
                if (callback.call(obj[i], i, obj[i]) === false) {
                  break;
                }
              }
            } else {
              for (i in obj) {
                if (callback.call(obj[i], i, obj[i]) === false) {
                  break;
                }
              }
            }
            return obj;
          },
          // Retrieve the text value of an array of DOM nodes
          text: function(elem) {
            var node2, ret = "", i = 0, nodeType = elem.nodeType;
            if (!nodeType) {
              while (node2 = elem[i++]) {
                ret += jQuery.text(node2);
              }
            }
            if (nodeType === 1 || nodeType === 11) {
              return elem.textContent;
            }
            if (nodeType === 9) {
              return elem.documentElement.textContent;
            }
            if (nodeType === 3 || nodeType === 4) {
              return elem.nodeValue;
            }
            return ret;
          },
          // results is for internal usage only
          makeArray: function(arr2, results) {
            var ret = results || [];
            if (arr2 != null) {
              if (isArrayLike(Object(arr2))) {
                jQuery.merge(
                  ret,
                  typeof arr2 === "string" ? [arr2] : arr2
                );
              } else {
                push.call(ret, arr2);
              }
            }
            return ret;
          },
          inArray: function(elem, arr2, i) {
            return arr2 == null ? -1 : indexOf.call(arr2, elem, i);
          },
          isXMLDoc: function(elem) {
            var namespace = elem && elem.namespaceURI, docElem = elem && (elem.ownerDocument || elem).documentElement;
            return !rhtmlSuffix.test(namespace || docElem && docElem.nodeName || "HTML");
          },
          // Support: Android <=4.0 only, PhantomJS 1 only
          // push.apply(_, arraylike) throws on ancient WebKit
          merge: function(first2, second) {
            var len = +second.length, j = 0, i = first2.length;
            for (; j < len; j++) {
              first2[i++] = second[j];
            }
            first2.length = i;
            return first2;
          },
          grep: function(elems, callback, invert) {
            var callbackInverse, matches = [], i = 0, length = elems.length, callbackExpect = !invert;
            for (; i < length; i++) {
              callbackInverse = !callback(elems[i], i);
              if (callbackInverse !== callbackExpect) {
                matches.push(elems[i]);
              }
            }
            return matches;
          },
          // arg is for internal usage only
          map: function(elems, callback, arg) {
            var length, value, i = 0, ret = [];
            if (isArrayLike(elems)) {
              length = elems.length;
              for (; i < length; i++) {
                value = callback(elems[i], i, arg);
                if (value != null) {
                  ret.push(value);
                }
              }
            } else {
              for (i in elems) {
                value = callback(elems[i], i, arg);
                if (value != null) {
                  ret.push(value);
                }
              }
            }
            return flat(ret);
          },
          // A global GUID counter for objects
          guid: 1,
          // jQuery.support is not used in Core but other projects attach their
          // properties to it so it needs to exist.
          support
        });
        if (typeof Symbol === "function") {
          jQuery.fn[Symbol.iterator] = arr[Symbol.iterator];
        }
        jQuery.each(
          "Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
          function(_i, name) {
            class2type["[object " + name + "]"] = name.toLowerCase();
          }
        );
        function isArrayLike(obj) {
          var length = !!obj && "length" in obj && obj.length, type = toType(obj);
          if (isFunction(obj) || isWindow(obj)) {
            return false;
          }
          return type === "array" || length === 0 || typeof length === "number" && length > 0 && length - 1 in obj;
        }
        function nodeName(elem, name) {
          return elem.nodeName && elem.nodeName.toLowerCase() === name.toLowerCase();
        }
        var pop = arr.pop;
        var sort = arr.sort;
        var splice = arr.splice;
        var whitespace = "[\\x20\\t\\r\\n\\f]";
        var rtrimCSS = new RegExp(
          "^" + whitespace + "+|((?:^|[^\\\\])(?:\\\\.)*)" + whitespace + "+$",
          "g"
        );
        jQuery.contains = function(a, b) {
          var bup = b && b.parentNode;
          return a === bup || !!(bup && bup.nodeType === 1 && // Support: IE 9 - 11+
          // IE doesn't have `contains` on SVG.
          (a.contains ? a.contains(bup) : a.compareDocumentPosition && a.compareDocumentPosition(bup) & 16));
        };
        var rcssescape = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;
        function fcssescape(ch, asCodePoint) {
          if (asCodePoint) {
            if (ch === "\0") {
              return "\uFFFD";
            }
            return ch.slice(0, -1) + "\\" + ch.charCodeAt(ch.length - 1).toString(16) + " ";
          }
          return "\\" + ch;
        }
        jQuery.escapeSelector = function(sel) {
          return (sel + "").replace(rcssescape, fcssescape);
        };
        var preferredDoc = document2, pushNative = push;
        (function() {
          var i, Expr, outermostContext, sortInput, hasDuplicate, push2 = pushNative, document3, documentElement2, documentIsHTML, rbuggyQSA, matches, expando = jQuery.expando, dirruns = 0, done = 0, classCache = createCache(), tokenCache = createCache(), compilerCache = createCache(), nonnativeSelectorCache = createCache(), sortOrder = function(a, b) {
            if (a === b) {
              hasDuplicate = true;
            }
            return 0;
          }, booleans = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped", identifier = "(?:\\\\[\\da-fA-F]{1,6}" + whitespace + "?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+", attributes3 = "\\[" + whitespace + "*(" + identifier + ")(?:" + whitespace + // Operator (capture 2)
          "*([*^$|!~]?=)" + whitespace + // "Attribute values must be CSS identifiers [capture 5] or strings [capture 3 or capture 4]"
          `*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(` + identifier + "))|)" + whitespace + "*\\]", pseudos = ":(" + identifier + `)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|` + attributes3 + ")*)|.*)\\)|)", rwhitespace = new RegExp(whitespace + "+", "g"), rcomma = new RegExp("^" + whitespace + "*," + whitespace + "*"), rleadingCombinator = new RegExp("^" + whitespace + "*([>+~]|" + whitespace + ")" + whitespace + "*"), rdescend = new RegExp(whitespace + "|>"), rpseudo = new RegExp(pseudos), ridentifier = new RegExp("^" + identifier + "$"), matchExpr = {
            ID: new RegExp("^#(" + identifier + ")"),
            CLASS: new RegExp("^\\.(" + identifier + ")"),
            TAG: new RegExp("^(" + identifier + "|[*])"),
            ATTR: new RegExp("^" + attributes3),
            PSEUDO: new RegExp("^" + pseudos),
            CHILD: new RegExp(
              "^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + whitespace + "*(even|odd|(([+-]|)(\\d*)n|)" + whitespace + "*(?:([+-]|)" + whitespace + "*(\\d+)|))" + whitespace + "*\\)|)",
              "i"
            ),
            bool: new RegExp("^(?:" + booleans + ")$", "i"),
            // For use in libraries implementing .is()
            // We use this for POS matching in `select`
            needsContext: new RegExp("^" + whitespace + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + whitespace + "*((?:-\\d)?\\d*)" + whitespace + "*\\)|)(?=[^-]|$)", "i")
          }, rinputs = /^(?:input|select|textarea|button)$/i, rheader = /^h\d$/i, rquickExpr2 = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/, rsibling = /[+~]/, runescape = new RegExp("\\\\[\\da-fA-F]{1,6}" + whitespace + "?|\\\\([^\\r\\n\\f])", "g"), funescape = function(escape, nonHex) {
            var high = "0x" + escape.slice(1) - 65536;
            if (nonHex) {
              return nonHex;
            }
            return high < 0 ? String.fromCharCode(high + 65536) : String.fromCharCode(high >> 10 | 55296, high & 1023 | 56320);
          }, unloadHandler = function() {
            setDocument();
          }, inDisabledFieldset = addCombinator(
            function(elem) {
              return elem.disabled === true && nodeName(elem, "fieldset");
            },
            { dir: "parentNode", next: "legend" }
          );
          function safeActiveElement() {
            try {
              return document3.activeElement;
            } catch (err) {
            }
          }
          try {
            push2.apply(
              arr = slice.call(preferredDoc.childNodes),
              preferredDoc.childNodes
            );
            arr[preferredDoc.childNodes.length].nodeType;
          } catch (e) {
            push2 = {
              apply: function(target, els) {
                pushNative.apply(target, slice.call(els));
              },
              call: function(target) {
                pushNative.apply(target, slice.call(arguments, 1));
              }
            };
          }
          function find(selector2, context, results, seed) {
            var m, i2, elem, nid, match, groups2, newSelector, newContext = context && context.ownerDocument, nodeType = context ? context.nodeType : 9;
            results = results || [];
            if (typeof selector2 !== "string" || !selector2 || nodeType !== 1 && nodeType !== 9 && nodeType !== 11) {
              return results;
            }
            if (!seed) {
              setDocument(context);
              context = context || document3;
              if (documentIsHTML) {
                if (nodeType !== 11 && (match = rquickExpr2.exec(selector2))) {
                  if (m = match[1]) {
                    if (nodeType === 9) {
                      if (elem = context.getElementById(m)) {
                        if (elem.id === m) {
                          push2.call(results, elem);
                          return results;
                        }
                      } else {
                        return results;
                      }
                    } else {
                      if (newContext && (elem = newContext.getElementById(m)) && find.contains(context, elem) && elem.id === m) {
                        push2.call(results, elem);
                        return results;
                      }
                    }
                  } else if (match[2]) {
                    push2.apply(results, context.getElementsByTagName(selector2));
                    return results;
                  } else if ((m = match[3]) && context.getElementsByClassName) {
                    push2.apply(results, context.getElementsByClassName(m));
                    return results;
                  }
                }
                if (!nonnativeSelectorCache[selector2 + " "] && (!rbuggyQSA || !rbuggyQSA.test(selector2))) {
                  newSelector = selector2;
                  newContext = context;
                  if (nodeType === 1 && (rdescend.test(selector2) || rleadingCombinator.test(selector2))) {
                    newContext = rsibling.test(selector2) && testContext(context.parentNode) || context;
                    if (newContext != context || !support.scope) {
                      if (nid = context.getAttribute("id")) {
                        nid = jQuery.escapeSelector(nid);
                      } else {
                        context.setAttribute("id", nid = expando);
                      }
                    }
                    groups2 = tokenize(selector2);
                    i2 = groups2.length;
                    while (i2--) {
                      groups2[i2] = (nid ? "#" + nid : ":scope") + " " + toSelector(groups2[i2]);
                    }
                    newSelector = groups2.join(",");
                  }
                  try {
                    push2.apply(
                      results,
                      newContext.querySelectorAll(newSelector)
                    );
                    return results;
                  } catch (qsaError) {
                    nonnativeSelectorCache(selector2, true);
                  } finally {
                    if (nid === expando) {
                      context.removeAttribute("id");
                    }
                  }
                }
              }
            }
            return select2(selector2.replace(rtrimCSS, "$1"), context, results, seed);
          }
          function createCache() {
            var keys = [];
            function cache(key, value) {
              if (keys.push(key + " ") > Expr.cacheLength) {
                delete cache[keys.shift()];
              }
              return cache[key + " "] = value;
            }
            return cache;
          }
          function markFunction(fn) {
            fn[expando] = true;
            return fn;
          }
          function assert(fn) {
            var el = document3.createElement("fieldset");
            try {
              return !!fn(el);
            } catch (e) {
              return false;
            } finally {
              if (el.parentNode) {
                el.parentNode.removeChild(el);
              }
              el = null;
            }
          }
          function createInputPseudo(type) {
            return function(elem) {
              return nodeName(elem, "input") && elem.type === type;
            };
          }
          function createButtonPseudo(type) {
            return function(elem) {
              return (nodeName(elem, "input") || nodeName(elem, "button")) && elem.type === type;
            };
          }
          function createDisabledPseudo(disabled2) {
            return function(elem) {
              if ("form" in elem) {
                if (elem.parentNode && elem.disabled === false) {
                  if ("label" in elem) {
                    if ("label" in elem.parentNode) {
                      return elem.parentNode.disabled === disabled2;
                    } else {
                      return elem.disabled === disabled2;
                    }
                  }
                  return elem.isDisabled === disabled2 || // Where there is no isDisabled, check manually
                  elem.isDisabled !== !disabled2 && inDisabledFieldset(elem) === disabled2;
                }
                return elem.disabled === disabled2;
              } else if ("label" in elem) {
                return elem.disabled === disabled2;
              }
              return false;
            };
          }
          function createPositionalPseudo(fn) {
            return markFunction(function(argument) {
              argument = +argument;
              return markFunction(function(seed, matches2) {
                var j, matchIndexes = fn([], seed.length, argument), i2 = matchIndexes.length;
                while (i2--) {
                  if (seed[j = matchIndexes[i2]]) {
                    seed[j] = !(matches2[j] = seed[j]);
                  }
                }
              });
            });
          }
          function testContext(context) {
            return context && typeof context.getElementsByTagName !== "undefined" && context;
          }
          function setDocument(node2) {
            var subWindow, doc = node2 ? node2.ownerDocument || node2 : preferredDoc;
            if (doc == document3 || doc.nodeType !== 9 || !doc.documentElement) {
              return document3;
            }
            document3 = doc;
            documentElement2 = document3.documentElement;
            documentIsHTML = !jQuery.isXMLDoc(document3);
            matches = documentElement2.matches || documentElement2.webkitMatchesSelector || documentElement2.msMatchesSelector;
            if (documentElement2.msMatchesSelector && // Support: IE 11+, Edge 17 - 18+
            // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
            // two documents; shallow comparisons work.
            // eslint-disable-next-line eqeqeq
            preferredDoc != document3 && (subWindow = document3.defaultView) && subWindow.top !== subWindow) {
              subWindow.addEventListener("unload", unloadHandler);
            }
            support.getById = assert(function(el) {
              documentElement2.appendChild(el).id = jQuery.expando;
              return !document3.getElementsByName || !document3.getElementsByName(jQuery.expando).length;
            });
            support.disconnectedMatch = assert(function(el) {
              return matches.call(el, "*");
            });
            support.scope = assert(function() {
              return document3.querySelectorAll(":scope");
            });
            support.cssHas = assert(function() {
              try {
                document3.querySelector(":has(*,:jqfake)");
                return false;
              } catch (e) {
                return true;
              }
            });
            if (support.getById) {
              Expr.filter.ID = function(id) {
                var attrId = id.replace(runescape, funescape);
                return function(elem) {
                  return elem.getAttribute("id") === attrId;
                };
              };
              Expr.find.ID = function(id, context) {
                if (typeof context.getElementById !== "undefined" && documentIsHTML) {
                  var elem = context.getElementById(id);
                  return elem ? [elem] : [];
                }
              };
            } else {
              Expr.filter.ID = function(id) {
                var attrId = id.replace(runescape, funescape);
                return function(elem) {
                  var node3 = typeof elem.getAttributeNode !== "undefined" && elem.getAttributeNode("id");
                  return node3 && node3.value === attrId;
                };
              };
              Expr.find.ID = function(id, context) {
                if (typeof context.getElementById !== "undefined" && documentIsHTML) {
                  var node3, i2, elems, elem = context.getElementById(id);
                  if (elem) {
                    node3 = elem.getAttributeNode("id");
                    if (node3 && node3.value === id) {
                      return [elem];
                    }
                    elems = context.getElementsByName(id);
                    i2 = 0;
                    while (elem = elems[i2++]) {
                      node3 = elem.getAttributeNode("id");
                      if (node3 && node3.value === id) {
                        return [elem];
                      }
                    }
                  }
                  return [];
                }
              };
            }
            Expr.find.TAG = function(tag, context) {
              if (typeof context.getElementsByTagName !== "undefined") {
                return context.getElementsByTagName(tag);
              } else {
                return context.querySelectorAll(tag);
              }
            };
            Expr.find.CLASS = function(className, context) {
              if (typeof context.getElementsByClassName !== "undefined" && documentIsHTML) {
                return context.getElementsByClassName(className);
              }
            };
            rbuggyQSA = [];
            assert(function(el) {
              var input;
              documentElement2.appendChild(el).innerHTML = "<a id='" + expando + "' href='' disabled='disabled'></a><select id='" + expando + "-\r\\' disabled='disabled'><option selected=''></option></select>";
              if (!el.querySelectorAll("[selected]").length) {
                rbuggyQSA.push("\\[" + whitespace + "*(?:value|" + booleans + ")");
              }
              if (!el.querySelectorAll("[id~=" + expando + "-]").length) {
                rbuggyQSA.push("~=");
              }
              if (!el.querySelectorAll("a#" + expando + "+*").length) {
                rbuggyQSA.push(".#.+[+~]");
              }
              if (!el.querySelectorAll(":checked").length) {
                rbuggyQSA.push(":checked");
              }
              input = document3.createElement("input");
              input.setAttribute("type", "hidden");
              el.appendChild(input).setAttribute("name", "D");
              documentElement2.appendChild(el).disabled = true;
              if (el.querySelectorAll(":disabled").length !== 2) {
                rbuggyQSA.push(":enabled", ":disabled");
              }
              input = document3.createElement("input");
              input.setAttribute("name", "");
              el.appendChild(input);
              if (!el.querySelectorAll("[name='']").length) {
                rbuggyQSA.push("\\[" + whitespace + "*name" + whitespace + "*=" + whitespace + `*(?:''|"")`);
              }
            });
            if (!support.cssHas) {
              rbuggyQSA.push(":has");
            }
            rbuggyQSA = rbuggyQSA.length && new RegExp(rbuggyQSA.join("|"));
            sortOrder = function(a, b) {
              if (a === b) {
                hasDuplicate = true;
                return 0;
              }
              var compare = !a.compareDocumentPosition - !b.compareDocumentPosition;
              if (compare) {
                return compare;
              }
              compare = (a.ownerDocument || a) == (b.ownerDocument || b) ? a.compareDocumentPosition(b) : (
                // Otherwise we know they are disconnected
                1
              );
              if (compare & 1 || !support.sortDetached && b.compareDocumentPosition(a) === compare) {
                if (a === document3 || a.ownerDocument == preferredDoc && find.contains(preferredDoc, a)) {
                  return -1;
                }
                if (b === document3 || b.ownerDocument == preferredDoc && find.contains(preferredDoc, b)) {
                  return 1;
                }
                return sortInput ? indexOf.call(sortInput, a) - indexOf.call(sortInput, b) : 0;
              }
              return compare & 4 ? -1 : 1;
            };
            return document3;
          }
          find.matches = function(expr, elements) {
            return find(expr, null, null, elements);
          };
          find.matchesSelector = function(elem, expr) {
            setDocument(elem);
            if (documentIsHTML && !nonnativeSelectorCache[expr + " "] && (!rbuggyQSA || !rbuggyQSA.test(expr))) {
              try {
                var ret = matches.call(elem, expr);
                if (ret || support.disconnectedMatch || // As well, disconnected nodes are said to be in a document
                // fragment in IE 9
                elem.document && elem.document.nodeType !== 11) {
                  return ret;
                }
              } catch (e) {
                nonnativeSelectorCache(expr, true);
              }
            }
            return find(expr, document3, null, [elem]).length > 0;
          };
          find.contains = function(context, elem) {
            if ((context.ownerDocument || context) != document3) {
              setDocument(context);
            }
            return jQuery.contains(context, elem);
          };
          find.attr = function(elem, name) {
            if ((elem.ownerDocument || elem) != document3) {
              setDocument(elem);
            }
            var fn = Expr.attrHandle[name.toLowerCase()], val = fn && hasOwn.call(Expr.attrHandle, name.toLowerCase()) ? fn(elem, name, !documentIsHTML) : void 0;
            if (val !== void 0) {
              return val;
            }
            return elem.getAttribute(name);
          };
          find.error = function(msg) {
            throw new Error("Syntax error, unrecognized expression: " + msg);
          };
          jQuery.uniqueSort = function(results) {
            var elem, duplicates = [], j = 0, i2 = 0;
            hasDuplicate = !support.sortStable;
            sortInput = !support.sortStable && slice.call(results, 0);
            sort.call(results, sortOrder);
            if (hasDuplicate) {
              while (elem = results[i2++]) {
                if (elem === results[i2]) {
                  j = duplicates.push(i2);
                }
              }
              while (j--) {
                splice.call(results, duplicates[j], 1);
              }
            }
            sortInput = null;
            return results;
          };
          jQuery.fn.uniqueSort = function() {
            return this.pushStack(jQuery.uniqueSort(slice.apply(this)));
          };
          Expr = jQuery.expr = {
            // Can be adjusted by the user
            cacheLength: 50,
            createPseudo: markFunction,
            match: matchExpr,
            attrHandle: {},
            find: {},
            relative: {
              ">": { dir: "parentNode", first: true },
              " ": { dir: "parentNode" },
              "+": { dir: "previousSibling", first: true },
              "~": { dir: "previousSibling" }
            },
            preFilter: {
              ATTR: function(match) {
                match[1] = match[1].replace(runescape, funescape);
                match[3] = (match[3] || match[4] || match[5] || "").replace(runescape, funescape);
                if (match[2] === "~=") {
                  match[3] = " " + match[3] + " ";
                }
                return match.slice(0, 4);
              },
              CHILD: function(match) {
                match[1] = match[1].toLowerCase();
                if (match[1].slice(0, 3) === "nth") {
                  if (!match[3]) {
                    find.error(match[0]);
                  }
                  match[4] = +(match[4] ? match[5] + (match[6] || 1) : 2 * (match[3] === "even" || match[3] === "odd"));
                  match[5] = +(match[7] + match[8] || match[3] === "odd");
                } else if (match[3]) {
                  find.error(match[0]);
                }
                return match;
              },
              PSEUDO: function(match) {
                var excess, unquoted = !match[6] && match[2];
                if (matchExpr.CHILD.test(match[0])) {
                  return null;
                }
                if (match[3]) {
                  match[2] = match[4] || match[5] || "";
                } else if (unquoted && rpseudo.test(unquoted) && // Get excess from tokenize (recursively)
                (excess = tokenize(unquoted, true)) && // advance to the next closing parenthesis
                (excess = unquoted.indexOf(")", unquoted.length - excess) - unquoted.length)) {
                  match[0] = match[0].slice(0, excess);
                  match[2] = unquoted.slice(0, excess);
                }
                return match.slice(0, 3);
              }
            },
            filter: {
              TAG: function(nodeNameSelector) {
                var expectedNodeName = nodeNameSelector.replace(runescape, funescape).toLowerCase();
                return nodeNameSelector === "*" ? function() {
                  return true;
                } : function(elem) {
                  return nodeName(elem, expectedNodeName);
                };
              },
              CLASS: function(className) {
                var pattern = classCache[className + " "];
                return pattern || (pattern = new RegExp("(^|" + whitespace + ")" + className + "(" + whitespace + "|$)")) && classCache(className, function(elem) {
                  return pattern.test(
                    typeof elem.className === "string" && elem.className || typeof elem.getAttribute !== "undefined" && elem.getAttribute("class") || ""
                  );
                });
              },
              ATTR: function(name, operator, check) {
                return function(elem) {
                  var result = find.attr(elem, name);
                  if (result == null) {
                    return operator === "!=";
                  }
                  if (!operator) {
                    return true;
                  }
                  result += "";
                  if (operator === "=") {
                    return result === check;
                  }
                  if (operator === "!=") {
                    return result !== check;
                  }
                  if (operator === "^=") {
                    return check && result.indexOf(check) === 0;
                  }
                  if (operator === "*=") {
                    return check && result.indexOf(check) > -1;
                  }
                  if (operator === "$=") {
                    return check && result.slice(-check.length) === check;
                  }
                  if (operator === "~=") {
                    return (" " + result.replace(rwhitespace, " ") + " ").indexOf(check) > -1;
                  }
                  if (operator === "|=") {
                    return result === check || result.slice(0, check.length + 1) === check + "-";
                  }
                  return false;
                };
              },
              CHILD: function(type, what, _argument, first2, last4) {
                var simple = type.slice(0, 3) !== "nth", forward = type.slice(-4) !== "last", ofType = what === "of-type";
                return first2 === 1 && last4 === 0 ? (
                  // Shortcut for :nth-*(n)
                  function(elem) {
                    return !!elem.parentNode;
                  }
                ) : function(elem, _context, xml) {
                  var cache, outerCache, node2, nodeIndex, start6, dir2 = simple !== forward ? "nextSibling" : "previousSibling", parent = elem.parentNode, name = ofType && elem.nodeName.toLowerCase(), useCache = !xml && !ofType, diff = false;
                  if (parent) {
                    if (simple) {
                      while (dir2) {
                        node2 = elem;
                        while (node2 = node2[dir2]) {
                          if (ofType ? nodeName(node2, name) : node2.nodeType === 1) {
                            return false;
                          }
                        }
                        start6 = dir2 = type === "only" && !start6 && "nextSibling";
                      }
                      return true;
                    }
                    start6 = [forward ? parent.firstChild : parent.lastChild];
                    if (forward && useCache) {
                      outerCache = parent[expando] || (parent[expando] = {});
                      cache = outerCache[type] || [];
                      nodeIndex = cache[0] === dirruns && cache[1];
                      diff = nodeIndex && cache[2];
                      node2 = nodeIndex && parent.childNodes[nodeIndex];
                      while (node2 = ++nodeIndex && node2 && node2[dir2] || // Fallback to seeking `elem` from the start
                      (diff = nodeIndex = 0) || start6.pop()) {
                        if (node2.nodeType === 1 && ++diff && node2 === elem) {
                          outerCache[type] = [dirruns, nodeIndex, diff];
                          break;
                        }
                      }
                    } else {
                      if (useCache) {
                        outerCache = elem[expando] || (elem[expando] = {});
                        cache = outerCache[type] || [];
                        nodeIndex = cache[0] === dirruns && cache[1];
                        diff = nodeIndex;
                      }
                      if (diff === false) {
                        while (node2 = ++nodeIndex && node2 && node2[dir2] || (diff = nodeIndex = 0) || start6.pop()) {
                          if ((ofType ? nodeName(node2, name) : node2.nodeType === 1) && ++diff) {
                            if (useCache) {
                              outerCache = node2[expando] || (node2[expando] = {});
                              outerCache[type] = [dirruns, diff];
                            }
                            if (node2 === elem) {
                              break;
                            }
                          }
                        }
                      }
                    }
                    diff -= last4;
                    return diff === first2 || diff % first2 === 0 && diff / first2 >= 0;
                  }
                };
              },
              PSEUDO: function(pseudo, argument) {
                var args, fn = Expr.pseudos[pseudo] || Expr.setFilters[pseudo.toLowerCase()] || find.error("unsupported pseudo: " + pseudo);
                if (fn[expando]) {
                  return fn(argument);
                }
                if (fn.length > 1) {
                  args = [pseudo, pseudo, "", argument];
                  return Expr.setFilters.hasOwnProperty(pseudo.toLowerCase()) ? markFunction(function(seed, matches2) {
                    var idx, matched = fn(seed, argument), i2 = matched.length;
                    while (i2--) {
                      idx = indexOf.call(seed, matched[i2]);
                      seed[idx] = !(matches2[idx] = matched[i2]);
                    }
                  }) : function(elem) {
                    return fn(elem, 0, args);
                  };
                }
                return fn;
              }
            },
            pseudos: {
              // Potentially complex pseudos
              not: markFunction(function(selector2) {
                var input = [], results = [], matcher = compile(selector2.replace(rtrimCSS, "$1"));
                return matcher[expando] ? markFunction(function(seed, matches2, _context, xml) {
                  var elem, unmatched = matcher(seed, null, xml, []), i2 = seed.length;
                  while (i2--) {
                    if (elem = unmatched[i2]) {
                      seed[i2] = !(matches2[i2] = elem);
                    }
                  }
                }) : function(elem, _context, xml) {
                  input[0] = elem;
                  matcher(input, null, xml, results);
                  input[0] = null;
                  return !results.pop();
                };
              }),
              has: markFunction(function(selector2) {
                return function(elem) {
                  return find(selector2, elem).length > 0;
                };
              }),
              contains: markFunction(function(text) {
                text = text.replace(runescape, funescape);
                return function(elem) {
                  return (elem.textContent || jQuery.text(elem)).indexOf(text) > -1;
                };
              }),
              // "Whether an element is represented by a :lang() selector
              // is based solely on the element's language value
              // being equal to the identifier C,
              // or beginning with the identifier C immediately followed by "-".
              // The matching of C against the element's language value is performed case-insensitively.
              // The identifier C does not have to be a valid language name."
              // https://www.w3.org/TR/selectors/#lang-pseudo
              lang: markFunction(function(lang) {
                if (!ridentifier.test(lang || "")) {
                  find.error("unsupported lang: " + lang);
                }
                lang = lang.replace(runescape, funescape).toLowerCase();
                return function(elem) {
                  var elemLang;
                  do {
                    if (elemLang = documentIsHTML ? elem.lang : elem.getAttribute("xml:lang") || elem.getAttribute("lang")) {
                      elemLang = elemLang.toLowerCase();
                      return elemLang === lang || elemLang.indexOf(lang + "-") === 0;
                    }
                  } while ((elem = elem.parentNode) && elem.nodeType === 1);
                  return false;
                };
              }),
              // Miscellaneous
              target: function(elem) {
                var hash = window2.location && window2.location.hash;
                return hash && hash.slice(1) === elem.id;
              },
              root: function(elem) {
                return elem === documentElement2;
              },
              focus: function(elem) {
                return elem === safeActiveElement() && document3.hasFocus() && !!(elem.type || elem.href || ~elem.tabIndex);
              },
              // Boolean properties
              enabled: createDisabledPseudo(false),
              disabled: createDisabledPseudo(true),
              checked: function(elem) {
                return nodeName(elem, "input") && !!elem.checked || nodeName(elem, "option") && !!elem.selected;
              },
              selected: function(elem) {
                if (elem.parentNode) {
                  elem.parentNode.selectedIndex;
                }
                return elem.selected === true;
              },
              // Contents
              empty: function(elem) {
                for (elem = elem.firstChild; elem; elem = elem.nextSibling) {
                  if (elem.nodeType < 6) {
                    return false;
                  }
                }
                return true;
              },
              parent: function(elem) {
                return !Expr.pseudos.empty(elem);
              },
              // Element/input types
              header: function(elem) {
                return rheader.test(elem.nodeName);
              },
              input: function(elem) {
                return rinputs.test(elem.nodeName);
              },
              button: function(elem) {
                return nodeName(elem, "input") && elem.type === "button" || nodeName(elem, "button");
              },
              text: function(elem) {
                var attr;
                return nodeName(elem, "input") && elem.type === "text" && // Support: IE <10 only
                // New HTML5 attribute values (e.g., "search") appear
                // with elem.type === "text"
                ((attr = elem.getAttribute("type")) == null || attr.toLowerCase() === "text");
              },
              // Position-in-collection
              first: createPositionalPseudo(function() {
                return [0];
              }),
              last: createPositionalPseudo(function(_matchIndexes, length) {
                return [length - 1];
              }),
              eq: createPositionalPseudo(function(_matchIndexes, length, argument) {
                return [argument < 0 ? argument + length : argument];
              }),
              even: createPositionalPseudo(function(matchIndexes, length) {
                var i2 = 0;
                for (; i2 < length; i2 += 2) {
                  matchIndexes.push(i2);
                }
                return matchIndexes;
              }),
              odd: createPositionalPseudo(function(matchIndexes, length) {
                var i2 = 1;
                for (; i2 < length; i2 += 2) {
                  matchIndexes.push(i2);
                }
                return matchIndexes;
              }),
              lt: createPositionalPseudo(function(matchIndexes, length, argument) {
                var i2;
                if (argument < 0) {
                  i2 = argument + length;
                } else if (argument > length) {
                  i2 = length;
                } else {
                  i2 = argument;
                }
                for (; --i2 >= 0; ) {
                  matchIndexes.push(i2);
                }
                return matchIndexes;
              }),
              gt: createPositionalPseudo(function(matchIndexes, length, argument) {
                var i2 = argument < 0 ? argument + length : argument;
                for (; ++i2 < length; ) {
                  matchIndexes.push(i2);
                }
                return matchIndexes;
              })
            }
          };
          Expr.pseudos.nth = Expr.pseudos.eq;
          for (i in { radio: true, checkbox: true, file: true, password: true, image: true }) {
            Expr.pseudos[i] = createInputPseudo(i);
          }
          for (i in { submit: true, reset: true }) {
            Expr.pseudos[i] = createButtonPseudo(i);
          }
          function setFilters() {
          }
          setFilters.prototype = Expr.filters = Expr.pseudos;
          Expr.setFilters = new setFilters();
          function tokenize(selector2, parseOnly) {
            var matched, match, tokens, type, soFar, groups2, preFilters, cached = tokenCache[selector2 + " "];
            if (cached) {
              return parseOnly ? 0 : cached.slice(0);
            }
            soFar = selector2;
            groups2 = [];
            preFilters = Expr.preFilter;
            while (soFar) {
              if (!matched || (match = rcomma.exec(soFar))) {
                if (match) {
                  soFar = soFar.slice(match[0].length) || soFar;
                }
                groups2.push(tokens = []);
              }
              matched = false;
              if (match = rleadingCombinator.exec(soFar)) {
                matched = match.shift();
                tokens.push({
                  value: matched,
                  // Cast descendant combinators to space
                  type: match[0].replace(rtrimCSS, " ")
                });
                soFar = soFar.slice(matched.length);
              }
              for (type in Expr.filter) {
                if ((match = matchExpr[type].exec(soFar)) && (!preFilters[type] || (match = preFilters[type](match)))) {
                  matched = match.shift();
                  tokens.push({
                    value: matched,
                    type,
                    matches: match
                  });
                  soFar = soFar.slice(matched.length);
                }
              }
              if (!matched) {
                break;
              }
            }
            if (parseOnly) {
              return soFar.length;
            }
            return soFar ? find.error(selector2) : (
              // Cache the tokens
              tokenCache(selector2, groups2).slice(0)
            );
          }
          function toSelector(tokens) {
            var i2 = 0, len = tokens.length, selector2 = "";
            for (; i2 < len; i2++) {
              selector2 += tokens[i2].value;
            }
            return selector2;
          }
          function addCombinator(matcher, combinator, base) {
            var dir2 = combinator.dir, skip2 = combinator.next, key = skip2 || dir2, checkNonElements = base && key === "parentNode", doneName = done++;
            return combinator.first ? (
              // Check against closest ancestor/preceding element
              function(elem, context, xml) {
                while (elem = elem[dir2]) {
                  if (elem.nodeType === 1 || checkNonElements) {
                    return matcher(elem, context, xml);
                  }
                }
                return false;
              }
            ) : (
              // Check against all ancestor/preceding elements
              function(elem, context, xml) {
                var oldCache, outerCache, newCache = [dirruns, doneName];
                if (xml) {
                  while (elem = elem[dir2]) {
                    if (elem.nodeType === 1 || checkNonElements) {
                      if (matcher(elem, context, xml)) {
                        return true;
                      }
                    }
                  }
                } else {
                  while (elem = elem[dir2]) {
                    if (elem.nodeType === 1 || checkNonElements) {
                      outerCache = elem[expando] || (elem[expando] = {});
                      if (skip2 && nodeName(elem, skip2)) {
                        elem = elem[dir2] || elem;
                      } else if ((oldCache = outerCache[key]) && oldCache[0] === dirruns && oldCache[1] === doneName) {
                        return newCache[2] = oldCache[2];
                      } else {
                        outerCache[key] = newCache;
                        if (newCache[2] = matcher(elem, context, xml)) {
                          return true;
                        }
                      }
                    }
                  }
                }
                return false;
              }
            );
          }
          function elementMatcher(matchers) {
            return matchers.length > 1 ? function(elem, context, xml) {
              var i2 = matchers.length;
              while (i2--) {
                if (!matchers[i2](elem, context, xml)) {
                  return false;
                }
              }
              return true;
            } : matchers[0];
          }
          function multipleContexts(selector2, contexts, results) {
            var i2 = 0, len = contexts.length;
            for (; i2 < len; i2++) {
              find(selector2, contexts[i2], results);
            }
            return results;
          }
          function condense(unmatched, map, filter, context, xml) {
            var elem, newUnmatched = [], i2 = 0, len = unmatched.length, mapped = map != null;
            for (; i2 < len; i2++) {
              if (elem = unmatched[i2]) {
                if (!filter || filter(elem, context, xml)) {
                  newUnmatched.push(elem);
                  if (mapped) {
                    map.push(i2);
                  }
                }
              }
            }
            return newUnmatched;
          }
          function setMatcher(preFilter, selector2, matcher, postFilter, postFinder, postSelector) {
            if (postFilter && !postFilter[expando]) {
              postFilter = setMatcher(postFilter);
            }
            if (postFinder && !postFinder[expando]) {
              postFinder = setMatcher(postFinder, postSelector);
            }
            return markFunction(function(seed, results, context, xml) {
              var temp, i2, elem, matcherOut, preMap = [], postMap = [], preexisting = results.length, elems = seed || multipleContexts(
                selector2 || "*",
                context.nodeType ? [context] : context,
                []
              ), matcherIn = preFilter && (seed || !selector2) ? condense(elems, preMap, preFilter, context, xml) : elems;
              if (matcher) {
                matcherOut = postFinder || (seed ? preFilter : preexisting || postFilter) ? (
                  // ...intermediate processing is necessary
                  []
                ) : (
                  // ...otherwise use results directly
                  results
                );
                matcher(matcherIn, matcherOut, context, xml);
              } else {
                matcherOut = matcherIn;
              }
              if (postFilter) {
                temp = condense(matcherOut, postMap);
                postFilter(temp, [], context, xml);
                i2 = temp.length;
                while (i2--) {
                  if (elem = temp[i2]) {
                    matcherOut[postMap[i2]] = !(matcherIn[postMap[i2]] = elem);
                  }
                }
              }
              if (seed) {
                if (postFinder || preFilter) {
                  if (postFinder) {
                    temp = [];
                    i2 = matcherOut.length;
                    while (i2--) {
                      if (elem = matcherOut[i2]) {
                        temp.push(matcherIn[i2] = elem);
                      }
                    }
                    postFinder(null, matcherOut = [], temp, xml);
                  }
                  i2 = matcherOut.length;
                  while (i2--) {
                    if ((elem = matcherOut[i2]) && (temp = postFinder ? indexOf.call(seed, elem) : preMap[i2]) > -1) {
                      seed[temp] = !(results[temp] = elem);
                    }
                  }
                }
              } else {
                matcherOut = condense(
                  matcherOut === results ? matcherOut.splice(preexisting, matcherOut.length) : matcherOut
                );
                if (postFinder) {
                  postFinder(null, results, matcherOut, xml);
                } else {
                  push2.apply(results, matcherOut);
                }
              }
            });
          }
          function matcherFromTokens(tokens) {
            var checkContext, matcher, j, len = tokens.length, leadingRelative = Expr.relative[tokens[0].type], implicitRelative = leadingRelative || Expr.relative[" "], i2 = leadingRelative ? 1 : 0, matchContext = addCombinator(function(elem) {
              return elem === checkContext;
            }, implicitRelative, true), matchAnyContext = addCombinator(function(elem) {
              return indexOf.call(checkContext, elem) > -1;
            }, implicitRelative, true), matchers = [function(elem, context, xml) {
              var ret = !leadingRelative && (xml || context != outermostContext) || ((checkContext = context).nodeType ? matchContext(elem, context, xml) : matchAnyContext(elem, context, xml));
              checkContext = null;
              return ret;
            }];
            for (; i2 < len; i2++) {
              if (matcher = Expr.relative[tokens[i2].type]) {
                matchers = [addCombinator(elementMatcher(matchers), matcher)];
              } else {
                matcher = Expr.filter[tokens[i2].type].apply(null, tokens[i2].matches);
                if (matcher[expando]) {
                  j = ++i2;
                  for (; j < len; j++) {
                    if (Expr.relative[tokens[j].type]) {
                      break;
                    }
                  }
                  return setMatcher(
                    i2 > 1 && elementMatcher(matchers),
                    i2 > 1 && toSelector(
                      // If the preceding token was a descendant combinator, insert an implicit any-element `*`
                      tokens.slice(0, i2 - 1).concat({ value: tokens[i2 - 2].type === " " ? "*" : "" })
                    ).replace(rtrimCSS, "$1"),
                    matcher,
                    i2 < j && matcherFromTokens(tokens.slice(i2, j)),
                    j < len && matcherFromTokens(tokens = tokens.slice(j)),
                    j < len && toSelector(tokens)
                  );
                }
                matchers.push(matcher);
              }
            }
            return elementMatcher(matchers);
          }
          function matcherFromGroupMatchers(elementMatchers, setMatchers) {
            var bySet = setMatchers.length > 0, byElement = elementMatchers.length > 0, superMatcher = function(seed, context, xml, results, outermost) {
              var elem, j, matcher, matchedCount = 0, i2 = "0", unmatched = seed && [], setMatched = [], contextBackup = outermostContext, elems = seed || byElement && Expr.find.TAG("*", outermost), dirrunsUnique = dirruns += contextBackup == null ? 1 : Math.random() || 0.1, len = elems.length;
              if (outermost) {
                outermostContext = context == document3 || context || outermost;
              }
              for (; i2 !== len && (elem = elems[i2]) != null; i2++) {
                if (byElement && elem) {
                  j = 0;
                  if (!context && elem.ownerDocument != document3) {
                    setDocument(elem);
                    xml = !documentIsHTML;
                  }
                  while (matcher = elementMatchers[j++]) {
                    if (matcher(elem, context || document3, xml)) {
                      push2.call(results, elem);
                      break;
                    }
                  }
                  if (outermost) {
                    dirruns = dirrunsUnique;
                  }
                }
                if (bySet) {
                  if (elem = !matcher && elem) {
                    matchedCount--;
                  }
                  if (seed) {
                    unmatched.push(elem);
                  }
                }
              }
              matchedCount += i2;
              if (bySet && i2 !== matchedCount) {
                j = 0;
                while (matcher = setMatchers[j++]) {
                  matcher(unmatched, setMatched, context, xml);
                }
                if (seed) {
                  if (matchedCount > 0) {
                    while (i2--) {
                      if (!(unmatched[i2] || setMatched[i2])) {
                        setMatched[i2] = pop.call(results);
                      }
                    }
                  }
                  setMatched = condense(setMatched);
                }
                push2.apply(results, setMatched);
                if (outermost && !seed && setMatched.length > 0 && matchedCount + setMatchers.length > 1) {
                  jQuery.uniqueSort(results);
                }
              }
              if (outermost) {
                dirruns = dirrunsUnique;
                outermostContext = contextBackup;
              }
              return unmatched;
            };
            return bySet ? markFunction(superMatcher) : superMatcher;
          }
          function compile(selector2, match) {
            var i2, setMatchers = [], elementMatchers = [], cached = compilerCache[selector2 + " "];
            if (!cached) {
              if (!match) {
                match = tokenize(selector2);
              }
              i2 = match.length;
              while (i2--) {
                cached = matcherFromTokens(match[i2]);
                if (cached[expando]) {
                  setMatchers.push(cached);
                } else {
                  elementMatchers.push(cached);
                }
              }
              cached = compilerCache(
                selector2,
                matcherFromGroupMatchers(elementMatchers, setMatchers)
              );
              cached.selector = selector2;
            }
            return cached;
          }
          function select2(selector2, context, results, seed) {
            var i2, tokens, token, type, find2, compiled = typeof selector2 === "function" && selector2, match = !seed && tokenize(selector2 = compiled.selector || selector2);
            results = results || [];
            if (match.length === 1) {
              tokens = match[0] = match[0].slice(0);
              if (tokens.length > 2 && (token = tokens[0]).type === "ID" && context.nodeType === 9 && documentIsHTML && Expr.relative[tokens[1].type]) {
                context = (Expr.find.ID(
                  token.matches[0].replace(runescape, funescape),
                  context
                ) || [])[0];
                if (!context) {
                  return results;
                } else if (compiled) {
                  context = context.parentNode;
                }
                selector2 = selector2.slice(tokens.shift().value.length);
              }
              i2 = matchExpr.needsContext.test(selector2) ? 0 : tokens.length;
              while (i2--) {
                token = tokens[i2];
                if (Expr.relative[type = token.type]) {
                  break;
                }
                if (find2 = Expr.find[type]) {
                  if (seed = find2(
                    token.matches[0].replace(runescape, funescape),
                    rsibling.test(tokens[0].type) && testContext(context.parentNode) || context
                  )) {
                    tokens.splice(i2, 1);
                    selector2 = seed.length && toSelector(tokens);
                    if (!selector2) {
                      push2.apply(results, seed);
                      return results;
                    }
                    break;
                  }
                }
              }
            }
            (compiled || compile(selector2, match))(
              seed,
              context,
              !documentIsHTML,
              results,
              !context || rsibling.test(selector2) && testContext(context.parentNode) || context
            );
            return results;
          }
          support.sortStable = expando.split("").sort(sortOrder).join("") === expando;
          setDocument();
          support.sortDetached = assert(function(el) {
            return el.compareDocumentPosition(document3.createElement("fieldset")) & 1;
          });
          jQuery.find = find;
          jQuery.expr[":"] = jQuery.expr.pseudos;
          jQuery.unique = jQuery.uniqueSort;
          find.compile = compile;
          find.select = select2;
          find.setDocument = setDocument;
          find.tokenize = tokenize;
          find.escape = jQuery.escapeSelector;
          find.getText = jQuery.text;
          find.isXML = jQuery.isXMLDoc;
          find.selectors = jQuery.expr;
          find.support = jQuery.support;
          find.uniqueSort = jQuery.uniqueSort;
        })();
        var dir = function(elem, dir2, until) {
          var matched = [], truncate = until !== void 0;
          while ((elem = elem[dir2]) && elem.nodeType !== 9) {
            if (elem.nodeType === 1) {
              if (truncate && jQuery(elem).is(until)) {
                break;
              }
              matched.push(elem);
            }
          }
          return matched;
        };
        var siblings = function(n, elem) {
          var matched = [];
          for (; n; n = n.nextSibling) {
            if (n.nodeType === 1 && n !== elem) {
              matched.push(n);
            }
          }
          return matched;
        };
        var rneedsContext = jQuery.expr.match.needsContext;
        var rsingleTag = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
        function winnow(elements, qualifier, not) {
          if (isFunction(qualifier)) {
            return jQuery.grep(elements, function(elem, i) {
              return !!qualifier.call(elem, i, elem) !== not;
            });
          }
          if (qualifier.nodeType) {
            return jQuery.grep(elements, function(elem) {
              return elem === qualifier !== not;
            });
          }
          if (typeof qualifier !== "string") {
            return jQuery.grep(elements, function(elem) {
              return indexOf.call(qualifier, elem) > -1 !== not;
            });
          }
          return jQuery.filter(qualifier, elements, not);
        }
        jQuery.filter = function(expr, elems, not) {
          var elem = elems[0];
          if (not) {
            expr = ":not(" + expr + ")";
          }
          if (elems.length === 1 && elem.nodeType === 1) {
            return jQuery.find.matchesSelector(elem, expr) ? [elem] : [];
          }
          return jQuery.find.matches(expr, jQuery.grep(elems, function(elem2) {
            return elem2.nodeType === 1;
          }));
        };
        jQuery.fn.extend({
          find: function(selector2) {
            var i, ret, len = this.length, self = this;
            if (typeof selector2 !== "string") {
              return this.pushStack(jQuery(selector2).filter(function() {
                for (i = 0; i < len; i++) {
                  if (jQuery.contains(self[i], this)) {
                    return true;
                  }
                }
              }));
            }
            ret = this.pushStack([]);
            for (i = 0; i < len; i++) {
              jQuery.find(selector2, self[i], ret);
            }
            return len > 1 ? jQuery.uniqueSort(ret) : ret;
          },
          filter: function(selector2) {
            return this.pushStack(winnow(this, selector2 || [], false));
          },
          not: function(selector2) {
            return this.pushStack(winnow(this, selector2 || [], true));
          },
          is: function(selector2) {
            return !!winnow(
              this,
              // If this is a positional/relative selector, check membership in the returned set
              // so $("p:first").is("p:last") won't return true for a doc with two "p".
              typeof selector2 === "string" && rneedsContext.test(selector2) ? jQuery(selector2) : selector2 || [],
              false
            ).length;
          }
        });
        var rootjQuery, rquickExpr = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/, init4 = jQuery.fn.init = function(selector2, context, root2) {
          var match, elem;
          if (!selector2) {
            return this;
          }
          root2 = root2 || rootjQuery;
          if (typeof selector2 === "string") {
            if (selector2[0] === "<" && selector2[selector2.length - 1] === ">" && selector2.length >= 3) {
              match = [null, selector2, null];
            } else {
              match = rquickExpr.exec(selector2);
            }
            if (match && (match[1] || !context)) {
              if (match[1]) {
                context = context instanceof jQuery ? context[0] : context;
                jQuery.merge(this, jQuery.parseHTML(
                  match[1],
                  context && context.nodeType ? context.ownerDocument || context : document2,
                  true
                ));
                if (rsingleTag.test(match[1]) && jQuery.isPlainObject(context)) {
                  for (match in context) {
                    if (isFunction(this[match])) {
                      this[match](context[match]);
                    } else {
                      this.attr(match, context[match]);
                    }
                  }
                }
                return this;
              } else {
                elem = document2.getElementById(match[2]);
                if (elem) {
                  this[0] = elem;
                  this.length = 1;
                }
                return this;
              }
            } else if (!context || context.jquery) {
              return (context || root2).find(selector2);
            } else {
              return this.constructor(context).find(selector2);
            }
          } else if (selector2.nodeType) {
            this[0] = selector2;
            this.length = 1;
            return this;
          } else if (isFunction(selector2)) {
            return root2.ready !== void 0 ? root2.ready(selector2) : (
              // Execute immediately if ready is not present
              selector2(jQuery)
            );
          }
          return jQuery.makeArray(selector2, this);
        };
        init4.prototype = jQuery.fn;
        rootjQuery = jQuery(document2);
        var rparentsprev = /^(?:parents|prev(?:Until|All))/, guaranteedUnique = {
          children: true,
          contents: true,
          next: true,
          prev: true
        };
        jQuery.fn.extend({
          has: function(target) {
            var targets = jQuery(target, this), l = targets.length;
            return this.filter(function() {
              var i = 0;
              for (; i < l; i++) {
                if (jQuery.contains(this, targets[i])) {
                  return true;
                }
              }
            });
          },
          closest: function(selectors, context) {
            var cur, i = 0, l = this.length, matched = [], targets = typeof selectors !== "string" && jQuery(selectors);
            if (!rneedsContext.test(selectors)) {
              for (; i < l; i++) {
                for (cur = this[i]; cur && cur !== context; cur = cur.parentNode) {
                  if (cur.nodeType < 11 && (targets ? targets.index(cur) > -1 : (
                    // Don't pass non-elements to jQuery#find
                    cur.nodeType === 1 && jQuery.find.matchesSelector(cur, selectors)
                  ))) {
                    matched.push(cur);
                    break;
                  }
                }
              }
            }
            return this.pushStack(matched.length > 1 ? jQuery.uniqueSort(matched) : matched);
          },
          // Determine the position of an element within the set
          index: function(elem) {
            if (!elem) {
              return this[0] && this[0].parentNode ? this.first().prevAll().length : -1;
            }
            if (typeof elem === "string") {
              return indexOf.call(jQuery(elem), this[0]);
            }
            return indexOf.call(
              this,
              // If it receives a jQuery object, the first element is used
              elem.jquery ? elem[0] : elem
            );
          },
          add: function(selector2, context) {
            return this.pushStack(
              jQuery.uniqueSort(
                jQuery.merge(this.get(), jQuery(selector2, context))
              )
            );
          },
          addBack: function(selector2) {
            return this.add(
              selector2 == null ? this.prevObject : this.prevObject.filter(selector2)
            );
          }
        });
        function sibling(cur, dir2) {
          while ((cur = cur[dir2]) && cur.nodeType !== 1) {
          }
          return cur;
        }
        jQuery.each({
          parent: function(elem) {
            var parent = elem.parentNode;
            return parent && parent.nodeType !== 11 ? parent : null;
          },
          parents: function(elem) {
            return dir(elem, "parentNode");
          },
          parentsUntil: function(elem, _i, until) {
            return dir(elem, "parentNode", until);
          },
          next: function(elem) {
            return sibling(elem, "nextSibling");
          },
          prev: function(elem) {
            return sibling(elem, "previousSibling");
          },
          nextAll: function(elem) {
            return dir(elem, "nextSibling");
          },
          prevAll: function(elem) {
            return dir(elem, "previousSibling");
          },
          nextUntil: function(elem, _i, until) {
            return dir(elem, "nextSibling", until);
          },
          prevUntil: function(elem, _i, until) {
            return dir(elem, "previousSibling", until);
          },
          siblings: function(elem) {
            return siblings((elem.parentNode || {}).firstChild, elem);
          },
          children: function(elem) {
            return siblings(elem.firstChild);
          },
          contents: function(elem) {
            if (elem.contentDocument != null && // Support: IE 11+
            // <object> elements with no `data` attribute has an object
            // `contentDocument` with a `null` prototype.
            getProto(elem.contentDocument)) {
              return elem.contentDocument;
            }
            if (nodeName(elem, "template")) {
              elem = elem.content || elem;
            }
            return jQuery.merge([], elem.childNodes);
          }
        }, function(name, fn) {
          jQuery.fn[name] = function(until, selector2) {
            var matched = jQuery.map(this, fn, until);
            if (name.slice(-5) !== "Until") {
              selector2 = until;
            }
            if (selector2 && typeof selector2 === "string") {
              matched = jQuery.filter(selector2, matched);
            }
            if (this.length > 1) {
              if (!guaranteedUnique[name]) {
                jQuery.uniqueSort(matched);
              }
              if (rparentsprev.test(name)) {
                matched.reverse();
              }
            }
            return this.pushStack(matched);
          };
        });
        var rnothtmlwhite = /[^\x20\t\r\n\f]+/g;
        function createOptions(options) {
          var object = {};
          jQuery.each(options.match(rnothtmlwhite) || [], function(_, flag2) {
            object[flag2] = true;
          });
          return object;
        }
        jQuery.Callbacks = function(options) {
          options = typeof options === "string" ? createOptions(options) : jQuery.extend({}, options);
          var firing, memory, fired, locked, list = [], queue = [], firingIndex = -1, fire = function() {
            locked = locked || options.once;
            fired = firing = true;
            for (; queue.length; firingIndex = -1) {
              memory = queue.shift();
              while (++firingIndex < list.length) {
                if (list[firingIndex].apply(memory[0], memory[1]) === false && options.stopOnFalse) {
                  firingIndex = list.length;
                  memory = false;
                }
              }
            }
            if (!options.memory) {
              memory = false;
            }
            firing = false;
            if (locked) {
              if (memory) {
                list = [];
              } else {
                list = "";
              }
            }
          }, self = {
            // Add a callback or a collection of callbacks to the list
            add: function() {
              if (list) {
                if (memory && !firing) {
                  firingIndex = list.length - 1;
                  queue.push(memory);
                }
                (function add(args) {
                  jQuery.each(args, function(_, arg) {
                    if (isFunction(arg)) {
                      if (!options.unique || !self.has(arg)) {
                        list.push(arg);
                      }
                    } else if (arg && arg.length && toType(arg) !== "string") {
                      add(arg);
                    }
                  });
                })(arguments);
                if (memory && !firing) {
                  fire();
                }
              }
              return this;
            },
            // Remove a callback from the list
            remove: function() {
              jQuery.each(arguments, function(_, arg) {
                var index;
                while ((index = jQuery.inArray(arg, list, index)) > -1) {
                  list.splice(index, 1);
                  if (index <= firingIndex) {
                    firingIndex--;
                  }
                }
              });
              return this;
            },
            // Check if a given callback is in the list.
            // If no argument is given, return whether or not list has callbacks attached.
            has: function(fn) {
              return fn ? jQuery.inArray(fn, list) > -1 : list.length > 0;
            },
            // Remove all callbacks from the list
            empty: function() {
              if (list) {
                list = [];
              }
              return this;
            },
            // Disable .fire and .add
            // Abort any current/pending executions
            // Clear all callbacks and values
            disable: function() {
              locked = queue = [];
              list = memory = "";
              return this;
            },
            disabled: function() {
              return !list;
            },
            // Disable .fire
            // Also disable .add unless we have memory (since it would have no effect)
            // Abort any pending executions
            lock: function() {
              locked = queue = [];
              if (!memory && !firing) {
                list = memory = "";
              }
              return this;
            },
            locked: function() {
              return !!locked;
            },
            // Call all callbacks with the given context and arguments
            fireWith: function(context, args) {
              if (!locked) {
                args = args || [];
                args = [context, args.slice ? args.slice() : args];
                queue.push(args);
                if (!firing) {
                  fire();
                }
              }
              return this;
            },
            // Call all the callbacks with the given arguments
            fire: function() {
              self.fireWith(this, arguments);
              return this;
            },
            // To know if the callbacks have already been called at least once
            fired: function() {
              return !!fired;
            }
          };
          return self;
        };
        function Identity(v) {
          return v;
        }
        function Thrower(ex) {
          throw ex;
        }
        function adoptValue(value, resolve, reject, noValue) {
          var method;
          try {
            if (value && isFunction(method = value.promise)) {
              method.call(value).done(resolve).fail(reject);
            } else if (value && isFunction(method = value.then)) {
              method.call(value, resolve, reject);
            } else {
              resolve.apply(void 0, [value].slice(noValue));
            }
          } catch (value2) {
            reject.apply(void 0, [value2]);
          }
        }
        jQuery.extend({
          Deferred: function(func) {
            var tuples = [
              // action, add listener, callbacks,
              // ... .then handlers, argument index, [final state]
              [
                "notify",
                "progress",
                jQuery.Callbacks("memory"),
                jQuery.Callbacks("memory"),
                2
              ],
              [
                "resolve",
                "done",
                jQuery.Callbacks("once memory"),
                jQuery.Callbacks("once memory"),
                0,
                "resolved"
              ],
              [
                "reject",
                "fail",
                jQuery.Callbacks("once memory"),
                jQuery.Callbacks("once memory"),
                1,
                "rejected"
              ]
            ], state = "pending", promise = {
              state: function() {
                return state;
              },
              always: function() {
                deferred.done(arguments).fail(arguments);
                return this;
              },
              "catch": function(fn) {
                return promise.then(null, fn);
              },
              // Keep pipe for back-compat
              pipe: function() {
                var fns = arguments;
                return jQuery.Deferred(function(newDefer) {
                  jQuery.each(tuples, function(_i, tuple) {
                    var fn = isFunction(fns[tuple[4]]) && fns[tuple[4]];
                    deferred[tuple[1]](function() {
                      var returned = fn && fn.apply(this, arguments);
                      if (returned && isFunction(returned.promise)) {
                        returned.promise().progress(newDefer.notify).done(newDefer.resolve).fail(newDefer.reject);
                      } else {
                        newDefer[tuple[0] + "With"](
                          this,
                          fn ? [returned] : arguments
                        );
                      }
                    });
                  });
                  fns = null;
                }).promise();
              },
              then: function(onFulfilled, onRejected, onProgress) {
                var maxDepth = 0;
                function resolve(depth, deferred2, handler, special) {
                  return function() {
                    var that = this, args = arguments, mightThrow = function() {
                      var returned, then;
                      if (depth < maxDepth) {
                        return;
                      }
                      returned = handler.apply(that, args);
                      if (returned === deferred2.promise()) {
                        throw new TypeError("Thenable self-resolution");
                      }
                      then = returned && // Support: Promises/A+ section 2.3.4
                      // https://promisesaplus.com/#point-64
                      // Only check objects and functions for thenability
                      (typeof returned === "object" || typeof returned === "function") && returned.then;
                      if (isFunction(then)) {
                        if (special) {
                          then.call(
                            returned,
                            resolve(maxDepth, deferred2, Identity, special),
                            resolve(maxDepth, deferred2, Thrower, special)
                          );
                        } else {
                          maxDepth++;
                          then.call(
                            returned,
                            resolve(maxDepth, deferred2, Identity, special),
                            resolve(maxDepth, deferred2, Thrower, special),
                            resolve(
                              maxDepth,
                              deferred2,
                              Identity,
                              deferred2.notifyWith
                            )
                          );
                        }
                      } else {
                        if (handler !== Identity) {
                          that = void 0;
                          args = [returned];
                        }
                        (special || deferred2.resolveWith)(that, args);
                      }
                    }, process = special ? mightThrow : function() {
                      try {
                        mightThrow();
                      } catch (e) {
                        if (jQuery.Deferred.exceptionHook) {
                          jQuery.Deferred.exceptionHook(
                            e,
                            process.error
                          );
                        }
                        if (depth + 1 >= maxDepth) {
                          if (handler !== Thrower) {
                            that = void 0;
                            args = [e];
                          }
                          deferred2.rejectWith(that, args);
                        }
                      }
                    };
                    if (depth) {
                      process();
                    } else {
                      if (jQuery.Deferred.getErrorHook) {
                        process.error = jQuery.Deferred.getErrorHook();
                      } else if (jQuery.Deferred.getStackHook) {
                        process.error = jQuery.Deferred.getStackHook();
                      }
                      window2.setTimeout(process);
                    }
                  };
                }
                return jQuery.Deferred(function(newDefer) {
                  tuples[0][3].add(
                    resolve(
                      0,
                      newDefer,
                      isFunction(onProgress) ? onProgress : Identity,
                      newDefer.notifyWith
                    )
                  );
                  tuples[1][3].add(
                    resolve(
                      0,
                      newDefer,
                      isFunction(onFulfilled) ? onFulfilled : Identity
                    )
                  );
                  tuples[2][3].add(
                    resolve(
                      0,
                      newDefer,
                      isFunction(onRejected) ? onRejected : Thrower
                    )
                  );
                }).promise();
              },
              // Get a promise for this deferred
              // If obj is provided, the promise aspect is added to the object
              promise: function(obj) {
                return obj != null ? jQuery.extend(obj, promise) : promise;
              }
            }, deferred = {};
            jQuery.each(tuples, function(i, tuple) {
              var list = tuple[2], stateString = tuple[5];
              promise[tuple[1]] = list.add;
              if (stateString) {
                list.add(
                  function() {
                    state = stateString;
                  },
                  // rejected_callbacks.disable
                  // fulfilled_callbacks.disable
                  tuples[3 - i][2].disable,
                  // rejected_handlers.disable
                  // fulfilled_handlers.disable
                  tuples[3 - i][3].disable,
                  // progress_callbacks.lock
                  tuples[0][2].lock,
                  // progress_handlers.lock
                  tuples[0][3].lock
                );
              }
              list.add(tuple[3].fire);
              deferred[tuple[0]] = function() {
                deferred[tuple[0] + "With"](this === deferred ? void 0 : this, arguments);
                return this;
              };
              deferred[tuple[0] + "With"] = list.fireWith;
            });
            promise.promise(deferred);
            if (func) {
              func.call(deferred, deferred);
            }
            return deferred;
          },
          // Deferred helper
          when: function(singleValue) {
            var remaining = arguments.length, i = remaining, resolveContexts = Array(i), resolveValues = slice.call(arguments), primary = jQuery.Deferred(), updateFunc = function(i2) {
              return function(value) {
                resolveContexts[i2] = this;
                resolveValues[i2] = arguments.length > 1 ? slice.call(arguments) : value;
                if (!--remaining) {
                  primary.resolveWith(resolveContexts, resolveValues);
                }
              };
            };
            if (remaining <= 1) {
              adoptValue(
                singleValue,
                primary.done(updateFunc(i)).resolve,
                primary.reject,
                !remaining
              );
              if (primary.state() === "pending" || isFunction(resolveValues[i] && resolveValues[i].then)) {
                return primary.then();
              }
            }
            while (i--) {
              adoptValue(resolveValues[i], updateFunc(i), primary.reject);
            }
            return primary.promise();
          }
        });
        var rerrorNames = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
        jQuery.Deferred.exceptionHook = function(error, asyncError) {
          if (window2.console && window2.console.warn && error && rerrorNames.test(error.name)) {
            window2.console.warn(
              "jQuery.Deferred exception: " + error.message,
              error.stack,
              asyncError
            );
          }
        };
        jQuery.readyException = function(error) {
          window2.setTimeout(function() {
            throw error;
          });
        };
        var readyList = jQuery.Deferred();
        jQuery.fn.ready = function(fn) {
          readyList.then(fn).catch(function(error) {
            jQuery.readyException(error);
          });
          return this;
        };
        jQuery.extend({
          // Is the DOM ready to be used? Set to true once it occurs.
          isReady: false,
          // A counter to track how many items to wait for before
          // the ready event fires. See trac-6781
          readyWait: 1,
          // Handle when the DOM is ready
          ready: function(wait) {
            if (wait === true ? --jQuery.readyWait : jQuery.isReady) {
              return;
            }
            jQuery.isReady = true;
            if (wait !== true && --jQuery.readyWait > 0) {
              return;
            }
            readyList.resolveWith(document2, [jQuery]);
          }
        });
        jQuery.ready.then = readyList.then;
        function completed() {
          document2.removeEventListener("DOMContentLoaded", completed);
          window2.removeEventListener("load", completed);
          jQuery.ready();
        }
        if (document2.readyState === "complete" || document2.readyState !== "loading" && !document2.documentElement.doScroll) {
          window2.setTimeout(jQuery.ready);
        } else {
          document2.addEventListener("DOMContentLoaded", completed);
          window2.addEventListener("load", completed);
        }
        var access = function(elems, fn, key, value, chainable, emptyGet, raw) {
          var i = 0, len = elems.length, bulk = key == null;
          if (toType(key) === "object") {
            chainable = true;
            for (i in key) {
              access(elems, fn, i, key[i], true, emptyGet, raw);
            }
          } else if (value !== void 0) {
            chainable = true;
            if (!isFunction(value)) {
              raw = true;
            }
            if (bulk) {
              if (raw) {
                fn.call(elems, value);
                fn = null;
              } else {
                bulk = fn;
                fn = function(elem, _key, value2) {
                  return bulk.call(jQuery(elem), value2);
                };
              }
            }
            if (fn) {
              for (; i < len; i++) {
                fn(
                  elems[i],
                  key,
                  raw ? value : value.call(elems[i], i, fn(elems[i], key))
                );
              }
            }
          }
          if (chainable) {
            return elems;
          }
          if (bulk) {
            return fn.call(elems);
          }
          return len ? fn(elems[0], key) : emptyGet;
        };
        var rmsPrefix = /^-ms-/, rdashAlpha = /-([a-z])/g;
        function fcamelCase(_all, letter) {
          return letter.toUpperCase();
        }
        function camelCase(string) {
          return string.replace(rmsPrefix, "ms-").replace(rdashAlpha, fcamelCase);
        }
        var acceptData = function(owner) {
          return owner.nodeType === 1 || owner.nodeType === 9 || !+owner.nodeType;
        };
        function Data() {
          this.expando = jQuery.expando + Data.uid++;
        }
        Data.uid = 1;
        Data.prototype = {
          cache: function(owner) {
            var value = owner[this.expando];
            if (!value) {
              value = {};
              if (acceptData(owner)) {
                if (owner.nodeType) {
                  owner[this.expando] = value;
                } else {
                  Object.defineProperty(owner, this.expando, {
                    value,
                    configurable: true
                  });
                }
              }
            }
            return value;
          },
          set: function(owner, data, value) {
            var prop2, cache = this.cache(owner);
            if (typeof data === "string") {
              cache[camelCase(data)] = value;
            } else {
              for (prop2 in data) {
                cache[camelCase(prop2)] = data[prop2];
              }
            }
            return cache;
          },
          get: function(owner, key) {
            return key === void 0 ? this.cache(owner) : (
              // Always use camelCase key (gh-2257)
              owner[this.expando] && owner[this.expando][camelCase(key)]
            );
          },
          access: function(owner, key, value) {
            if (key === void 0 || key && typeof key === "string" && value === void 0) {
              return this.get(owner, key);
            }
            this.set(owner, key, value);
            return value !== void 0 ? value : key;
          },
          remove: function(owner, key) {
            var i, cache = owner[this.expando];
            if (cache === void 0) {
              return;
            }
            if (key !== void 0) {
              if (Array.isArray(key)) {
                key = key.map(camelCase);
              } else {
                key = camelCase(key);
                key = key in cache ? [key] : key.match(rnothtmlwhite) || [];
              }
              i = key.length;
              while (i--) {
                delete cache[key[i]];
              }
            }
            if (key === void 0 || jQuery.isEmptyObject(cache)) {
              if (owner.nodeType) {
                owner[this.expando] = void 0;
              } else {
                delete owner[this.expando];
              }
            }
          },
          hasData: function(owner) {
            var cache = owner[this.expando];
            return cache !== void 0 && !jQuery.isEmptyObject(cache);
          }
        };
        var dataPriv = new Data();
        var dataUser = new Data();
        var rbrace = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/, rmultiDash = /[A-Z]/g;
        function getData(data) {
          if (data === "true") {
            return true;
          }
          if (data === "false") {
            return false;
          }
          if (data === "null") {
            return null;
          }
          if (data === +data + "") {
            return +data;
          }
          if (rbrace.test(data)) {
            return JSON.parse(data);
          }
          return data;
        }
        function dataAttr(elem, key, data) {
          var name;
          if (data === void 0 && elem.nodeType === 1) {
            name = "data-" + key.replace(rmultiDash, "-$&").toLowerCase();
            data = elem.getAttribute(name);
            if (typeof data === "string") {
              try {
                data = getData(data);
              } catch (e) {
              }
              dataUser.set(elem, key, data);
            } else {
              data = void 0;
            }
          }
          return data;
        }
        jQuery.extend({
          hasData: function(elem) {
            return dataUser.hasData(elem) || dataPriv.hasData(elem);
          },
          data: function(elem, name, data) {
            return dataUser.access(elem, name, data);
          },
          removeData: function(elem, name) {
            dataUser.remove(elem, name);
          },
          // TODO: Now that all calls to _data and _removeData have been replaced
          // with direct calls to dataPriv methods, these can be deprecated.
          _data: function(elem, name, data) {
            return dataPriv.access(elem, name, data);
          },
          _removeData: function(elem, name) {
            dataPriv.remove(elem, name);
          }
        });
        jQuery.fn.extend({
          data: function(key, value) {
            var i, name, data, elem = this[0], attrs = elem && elem.attributes;
            if (key === void 0) {
              if (this.length) {
                data = dataUser.get(elem);
                if (elem.nodeType === 1 && !dataPriv.get(elem, "hasDataAttrs")) {
                  i = attrs.length;
                  while (i--) {
                    if (attrs[i]) {
                      name = attrs[i].name;
                      if (name.indexOf("data-") === 0) {
                        name = camelCase(name.slice(5));
                        dataAttr(elem, name, data[name]);
                      }
                    }
                  }
                  dataPriv.set(elem, "hasDataAttrs", true);
                }
              }
              return data;
            }
            if (typeof key === "object") {
              return this.each(function() {
                dataUser.set(this, key);
              });
            }
            return access(this, function(value2) {
              var data2;
              if (elem && value2 === void 0) {
                data2 = dataUser.get(elem, key);
                if (data2 !== void 0) {
                  return data2;
                }
                data2 = dataAttr(elem, key);
                if (data2 !== void 0) {
                  return data2;
                }
                return;
              }
              this.each(function() {
                dataUser.set(this, key, value2);
              });
            }, null, value, arguments.length > 1, null, true);
          },
          removeData: function(key) {
            return this.each(function() {
              dataUser.remove(this, key);
            });
          }
        });
        jQuery.extend({
          queue: function(elem, type, data) {
            var queue;
            if (elem) {
              type = (type || "fx") + "queue";
              queue = dataPriv.get(elem, type);
              if (data) {
                if (!queue || Array.isArray(data)) {
                  queue = dataPriv.access(elem, type, jQuery.makeArray(data));
                } else {
                  queue.push(data);
                }
              }
              return queue || [];
            }
          },
          dequeue: function(elem, type) {
            type = type || "fx";
            var queue = jQuery.queue(elem, type), startLength = queue.length, fn = queue.shift(), hooks = jQuery._queueHooks(elem, type), next2 = function() {
              jQuery.dequeue(elem, type);
            };
            if (fn === "inprogress") {
              fn = queue.shift();
              startLength--;
            }
            if (fn) {
              if (type === "fx") {
                queue.unshift("inprogress");
              }
              delete hooks.stop;
              fn.call(elem, next2, hooks);
            }
            if (!startLength && hooks) {
              hooks.empty.fire();
            }
          },
          // Not public - generate a queueHooks object, or return the current one
          _queueHooks: function(elem, type) {
            var key = type + "queueHooks";
            return dataPriv.get(elem, key) || dataPriv.access(elem, key, {
              empty: jQuery.Callbacks("once memory").add(function() {
                dataPriv.remove(elem, [type + "queue", key]);
              })
            });
          }
        });
        jQuery.fn.extend({
          queue: function(type, data) {
            var setter = 2;
            if (typeof type !== "string") {
              data = type;
              type = "fx";
              setter--;
            }
            if (arguments.length < setter) {
              return jQuery.queue(this[0], type);
            }
            return data === void 0 ? this : this.each(function() {
              var queue = jQuery.queue(this, type, data);
              jQuery._queueHooks(this, type);
              if (type === "fx" && queue[0] !== "inprogress") {
                jQuery.dequeue(this, type);
              }
            });
          },
          dequeue: function(type) {
            return this.each(function() {
              jQuery.dequeue(this, type);
            });
          },
          clearQueue: function(type) {
            return this.queue(type || "fx", []);
          },
          // Get a promise resolved when queues of a certain type
          // are emptied (fx is the type by default)
          promise: function(type, obj) {
            var tmp, count = 1, defer2 = jQuery.Deferred(), elements = this, i = this.length, resolve = function() {
              if (!--count) {
                defer2.resolveWith(elements, [elements]);
              }
            };
            if (typeof type !== "string") {
              obj = type;
              type = void 0;
            }
            type = type || "fx";
            while (i--) {
              tmp = dataPriv.get(elements[i], type + "queueHooks");
              if (tmp && tmp.empty) {
                count++;
                tmp.empty.add(resolve);
              }
            }
            resolve();
            return defer2.promise(obj);
          }
        });
        var pnum = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source;
        var rcssNum = new RegExp("^(?:([+-])=|)(" + pnum + ")([a-z%]*)$", "i");
        var cssExpand = ["Top", "Right", "Bottom", "Left"];
        var documentElement = document2.documentElement;
        var isAttached = function(elem) {
          return jQuery.contains(elem.ownerDocument, elem);
        }, composed = { composed: true };
        if (documentElement.getRootNode) {
          isAttached = function(elem) {
            return jQuery.contains(elem.ownerDocument, elem) || elem.getRootNode(composed) === elem.ownerDocument;
          };
        }
        var isHiddenWithinTree = function(elem, el) {
          elem = el || elem;
          return elem.style.display === "none" || elem.style.display === "" && // Otherwise, check computed style
          // Support: Firefox <=43 - 45
          // Disconnected elements can have computed display: none, so first confirm that elem is
          // in the document.
          isAttached(elem) && jQuery.css(elem, "display") === "none";
        };
        function adjustCSS(elem, prop2, valueParts, tween) {
          var adjusted, scale, maxIterations = 20, currentValue = tween ? function() {
            return tween.cur();
          } : function() {
            return jQuery.css(elem, prop2, "");
          }, initial2 = currentValue(), unit = valueParts && valueParts[3] || (jQuery.cssNumber[prop2] ? "" : "px"), initialInUnit = elem.nodeType && (jQuery.cssNumber[prop2] || unit !== "px" && +initial2) && rcssNum.exec(jQuery.css(elem, prop2));
          if (initialInUnit && initialInUnit[3] !== unit) {
            initial2 = initial2 / 2;
            unit = unit || initialInUnit[3];
            initialInUnit = +initial2 || 1;
            while (maxIterations--) {
              jQuery.style(elem, prop2, initialInUnit + unit);
              if ((1 - scale) * (1 - (scale = currentValue() / initial2 || 0.5)) <= 0) {
                maxIterations = 0;
              }
              initialInUnit = initialInUnit / scale;
            }
            initialInUnit = initialInUnit * 2;
            jQuery.style(elem, prop2, initialInUnit + unit);
            valueParts = valueParts || [];
          }
          if (valueParts) {
            initialInUnit = +initialInUnit || +initial2 || 0;
            adjusted = valueParts[1] ? initialInUnit + (valueParts[1] + 1) * valueParts[2] : +valueParts[2];
            if (tween) {
              tween.unit = unit;
              tween.start = initialInUnit;
              tween.end = adjusted;
            }
          }
          return adjusted;
        }
        var defaultDisplayMap = {};
        function getDefaultDisplay(elem) {
          var temp, doc = elem.ownerDocument, nodeName2 = elem.nodeName, display = defaultDisplayMap[nodeName2];
          if (display) {
            return display;
          }
          temp = doc.body.appendChild(doc.createElement(nodeName2));
          display = jQuery.css(temp, "display");
          temp.parentNode.removeChild(temp);
          if (display === "none") {
            display = "block";
          }
          defaultDisplayMap[nodeName2] = display;
          return display;
        }
        function showHide(elements, show2) {
          var display, elem, values = [], index = 0, length = elements.length;
          for (; index < length; index++) {
            elem = elements[index];
            if (!elem.style) {
              continue;
            }
            display = elem.style.display;
            if (show2) {
              if (display === "none") {
                values[index] = dataPriv.get(elem, "display") || null;
                if (!values[index]) {
                  elem.style.display = "";
                }
              }
              if (elem.style.display === "" && isHiddenWithinTree(elem)) {
                values[index] = getDefaultDisplay(elem);
              }
            } else {
              if (display !== "none") {
                values[index] = "none";
                dataPriv.set(elem, "display", display);
              }
            }
          }
          for (index = 0; index < length; index++) {
            if (values[index] != null) {
              elements[index].style.display = values[index];
            }
          }
          return elements;
        }
        jQuery.fn.extend({
          show: function() {
            return showHide(this, true);
          },
          hide: function() {
            return showHide(this);
          },
          toggle: function(state) {
            if (typeof state === "boolean") {
              return state ? this.show() : this.hide();
            }
            return this.each(function() {
              if (isHiddenWithinTree(this)) {
                jQuery(this).show();
              } else {
                jQuery(this).hide();
              }
            });
          }
        });
        var rcheckableType = /^(?:checkbox|radio)$/i;
        var rtagName = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i;
        var rscriptType = /^$|^module$|\/(?:java|ecma)script/i;
        (function() {
          var fragment = document2.createDocumentFragment(), div = fragment.appendChild(document2.createElement("div")), input = document2.createElement("input");
          input.setAttribute("type", "radio");
          input.setAttribute("checked", "checked");
          input.setAttribute("name", "t");
          div.appendChild(input);
          support.checkClone = div.cloneNode(true).cloneNode(true).lastChild.checked;
          div.innerHTML = "<textarea>x</textarea>";
          support.noCloneChecked = !!div.cloneNode(true).lastChild.defaultValue;
          div.innerHTML = "<option></option>";
          support.option = !!div.lastChild;
        })();
        var wrapMap = {
          // XHTML parsers do not magically insert elements in the
          // same way that tag soup parsers do. So we cannot shorten
          // this by omitting <tbody> or other required elements.
          thead: [1, "<table>", "</table>"],
          col: [2, "<table><colgroup>", "</colgroup></table>"],
          tr: [2, "<table><tbody>", "</tbody></table>"],
          td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
          _default: [0, "", ""]
        };
        wrapMap.tbody = wrapMap.tfoot = wrapMap.colgroup = wrapMap.caption = wrapMap.thead;
        wrapMap.th = wrapMap.td;
        if (!support.option) {
          wrapMap.optgroup = wrapMap.option = [1, "<select multiple='multiple'>", "</select>"];
        }
        function getAll(context, tag) {
          var ret;
          if (typeof context.getElementsByTagName !== "undefined") {
            ret = context.getElementsByTagName(tag || "*");
          } else if (typeof context.querySelectorAll !== "undefined") {
            ret = context.querySelectorAll(tag || "*");
          } else {
            ret = [];
          }
          if (tag === void 0 || tag && nodeName(context, tag)) {
            return jQuery.merge([context], ret);
          }
          return ret;
        }
        function setGlobalEval(elems, refElements) {
          var i = 0, l = elems.length;
          for (; i < l; i++) {
            dataPriv.set(
              elems[i],
              "globalEval",
              !refElements || dataPriv.get(refElements[i], "globalEval")
            );
          }
        }
        var rhtml = /<|&#?\w+;/;
        function buildFragment(elems, context, scripts, selection, ignored) {
          var elem, tmp, tag, wrap2, attached, j, fragment = context.createDocumentFragment(), nodes = [], i = 0, l = elems.length;
          for (; i < l; i++) {
            elem = elems[i];
            if (elem || elem === 0) {
              if (toType(elem) === "object") {
                jQuery.merge(nodes, elem.nodeType ? [elem] : elem);
              } else if (!rhtml.test(elem)) {
                nodes.push(context.createTextNode(elem));
              } else {
                tmp = tmp || fragment.appendChild(context.createElement("div"));
                tag = (rtagName.exec(elem) || ["", ""])[1].toLowerCase();
                wrap2 = wrapMap[tag] || wrapMap._default;
                tmp.innerHTML = wrap2[1] + jQuery.htmlPrefilter(elem) + wrap2[2];
                j = wrap2[0];
                while (j--) {
                  tmp = tmp.lastChild;
                }
                jQuery.merge(nodes, tmp.childNodes);
                tmp = fragment.firstChild;
                tmp.textContent = "";
              }
            }
          }
          fragment.textContent = "";
          i = 0;
          while (elem = nodes[i++]) {
            if (selection && jQuery.inArray(elem, selection) > -1) {
              if (ignored) {
                ignored.push(elem);
              }
              continue;
            }
            attached = isAttached(elem);
            tmp = getAll(fragment.appendChild(elem), "script");
            if (attached) {
              setGlobalEval(tmp);
            }
            if (scripts) {
              j = 0;
              while (elem = tmp[j++]) {
                if (rscriptType.test(elem.type || "")) {
                  scripts.push(elem);
                }
              }
            }
          }
          return fragment;
        }
        var rtypenamespace = /^([^.]*)(?:\.(.+)|)/;
        function returnTrue() {
          return true;
        }
        function returnFalse() {
          return false;
        }
        function on(elem, types, selector2, data, fn, one) {
          var origFn, type;
          if (typeof types === "object") {
            if (typeof selector2 !== "string") {
              data = data || selector2;
              selector2 = void 0;
            }
            for (type in types) {
              on(elem, type, selector2, data, types[type], one);
            }
            return elem;
          }
          if (data == null && fn == null) {
            fn = selector2;
            data = selector2 = void 0;
          } else if (fn == null) {
            if (typeof selector2 === "string") {
              fn = data;
              data = void 0;
            } else {
              fn = data;
              data = selector2;
              selector2 = void 0;
            }
          }
          if (fn === false) {
            fn = returnFalse;
          } else if (!fn) {
            return elem;
          }
          if (one === 1) {
            origFn = fn;
            fn = function(event) {
              jQuery().off(event);
              return origFn.apply(this, arguments);
            };
            fn.guid = origFn.guid || (origFn.guid = jQuery.guid++);
          }
          return elem.each(function() {
            jQuery.event.add(this, types, fn, data, selector2);
          });
        }
        jQuery.event = {
          global: {},
          add: function(elem, types, handler, data, selector2) {
            var handleObjIn, eventHandle, tmp, events, t, handleObj, special, handlers, type, namespaces, origType, elemData = dataPriv.get(elem);
            if (!acceptData(elem)) {
              return;
            }
            if (handler.handler) {
              handleObjIn = handler;
              handler = handleObjIn.handler;
              selector2 = handleObjIn.selector;
            }
            if (selector2) {
              jQuery.find.matchesSelector(documentElement, selector2);
            }
            if (!handler.guid) {
              handler.guid = jQuery.guid++;
            }
            if (!(events = elemData.events)) {
              events = elemData.events = /* @__PURE__ */ Object.create(null);
            }
            if (!(eventHandle = elemData.handle)) {
              eventHandle = elemData.handle = function(e) {
                return typeof jQuery !== "undefined" && jQuery.event.triggered !== e.type ? jQuery.event.dispatch.apply(elem, arguments) : void 0;
              };
            }
            types = (types || "").match(rnothtmlwhite) || [""];
            t = types.length;
            while (t--) {
              tmp = rtypenamespace.exec(types[t]) || [];
              type = origType = tmp[1];
              namespaces = (tmp[2] || "").split(".").sort();
              if (!type) {
                continue;
              }
              special = jQuery.event.special[type] || {};
              type = (selector2 ? special.delegateType : special.bindType) || type;
              special = jQuery.event.special[type] || {};
              handleObj = jQuery.extend({
                type,
                origType,
                data,
                handler,
                guid: handler.guid,
                selector: selector2,
                needsContext: selector2 && jQuery.expr.match.needsContext.test(selector2),
                namespace: namespaces.join(".")
              }, handleObjIn);
              if (!(handlers = events[type])) {
                handlers = events[type] = [];
                handlers.delegateCount = 0;
                if (!special.setup || special.setup.call(elem, data, namespaces, eventHandle) === false) {
                  if (elem.addEventListener) {
                    elem.addEventListener(type, eventHandle);
                  }
                }
              }
              if (special.add) {
                special.add.call(elem, handleObj);
                if (!handleObj.handler.guid) {
                  handleObj.handler.guid = handler.guid;
                }
              }
              if (selector2) {
                handlers.splice(handlers.delegateCount++, 0, handleObj);
              } else {
                handlers.push(handleObj);
              }
              jQuery.event.global[type] = true;
            }
          },
          // Detach an event or set of events from an element
          remove: function(elem, types, handler, selector2, mappedTypes) {
            var j, origCount, tmp, events, t, handleObj, special, handlers, type, namespaces, origType, elemData = dataPriv.hasData(elem) && dataPriv.get(elem);
            if (!elemData || !(events = elemData.events)) {
              return;
            }
            types = (types || "").match(rnothtmlwhite) || [""];
            t = types.length;
            while (t--) {
              tmp = rtypenamespace.exec(types[t]) || [];
              type = origType = tmp[1];
              namespaces = (tmp[2] || "").split(".").sort();
              if (!type) {
                for (type in events) {
                  jQuery.event.remove(elem, type + types[t], handler, selector2, true);
                }
                continue;
              }
              special = jQuery.event.special[type] || {};
              type = (selector2 ? special.delegateType : special.bindType) || type;
              handlers = events[type] || [];
              tmp = tmp[2] && new RegExp("(^|\\.)" + namespaces.join("\\.(?:.*\\.|)") + "(\\.|$)");
              origCount = j = handlers.length;
              while (j--) {
                handleObj = handlers[j];
                if ((mappedTypes || origType === handleObj.origType) && (!handler || handler.guid === handleObj.guid) && (!tmp || tmp.test(handleObj.namespace)) && (!selector2 || selector2 === handleObj.selector || selector2 === "**" && handleObj.selector)) {
                  handlers.splice(j, 1);
                  if (handleObj.selector) {
                    handlers.delegateCount--;
                  }
                  if (special.remove) {
                    special.remove.call(elem, handleObj);
                  }
                }
              }
              if (origCount && !handlers.length) {
                if (!special.teardown || special.teardown.call(elem, namespaces, elemData.handle) === false) {
                  jQuery.removeEvent(elem, type, elemData.handle);
                }
                delete events[type];
              }
            }
            if (jQuery.isEmptyObject(events)) {
              dataPriv.remove(elem, "handle events");
            }
          },
          dispatch: function(nativeEvent) {
            var i, j, ret, matched, handleObj, handlerQueue, args = new Array(arguments.length), event = jQuery.event.fix(nativeEvent), handlers = (dataPriv.get(this, "events") || /* @__PURE__ */ Object.create(null))[event.type] || [], special = jQuery.event.special[event.type] || {};
            args[0] = event;
            for (i = 1; i < arguments.length; i++) {
              args[i] = arguments[i];
            }
            event.delegateTarget = this;
            if (special.preDispatch && special.preDispatch.call(this, event) === false) {
              return;
            }
            handlerQueue = jQuery.event.handlers.call(this, event, handlers);
            i = 0;
            while ((matched = handlerQueue[i++]) && !event.isPropagationStopped()) {
              event.currentTarget = matched.elem;
              j = 0;
              while ((handleObj = matched.handlers[j++]) && !event.isImmediatePropagationStopped()) {
                if (!event.rnamespace || handleObj.namespace === false || event.rnamespace.test(handleObj.namespace)) {
                  event.handleObj = handleObj;
                  event.data = handleObj.data;
                  ret = ((jQuery.event.special[handleObj.origType] || {}).handle || handleObj.handler).apply(matched.elem, args);
                  if (ret !== void 0) {
                    if ((event.result = ret) === false) {
                      event.preventDefault();
                      event.stopPropagation();
                    }
                  }
                }
              }
            }
            if (special.postDispatch) {
              special.postDispatch.call(this, event);
            }
            return event.result;
          },
          handlers: function(event, handlers) {
            var i, handleObj, sel, matchedHandlers, matchedSelectors, handlerQueue = [], delegateCount = handlers.delegateCount, cur = event.target;
            if (delegateCount && // Support: IE <=9
            // Black-hole SVG <use> instance trees (trac-13180)
            cur.nodeType && // Support: Firefox <=42
            // Suppress spec-violating clicks indicating a non-primary pointer button (trac-3861)
            // https://www.w3.org/TR/DOM-Level-3-Events/#event-type-click
            // Support: IE 11 only
            // ...but not arrow key "clicks" of radio inputs, which can have `button` -1 (gh-2343)
            !(event.type === "click" && event.button >= 1)) {
              for (; cur !== this; cur = cur.parentNode || this) {
                if (cur.nodeType === 1 && !(event.type === "click" && cur.disabled === true)) {
                  matchedHandlers = [];
                  matchedSelectors = {};
                  for (i = 0; i < delegateCount; i++) {
                    handleObj = handlers[i];
                    sel = handleObj.selector + " ";
                    if (matchedSelectors[sel] === void 0) {
                      matchedSelectors[sel] = handleObj.needsContext ? jQuery(sel, this).index(cur) > -1 : jQuery.find(sel, this, null, [cur]).length;
                    }
                    if (matchedSelectors[sel]) {
                      matchedHandlers.push(handleObj);
                    }
                  }
                  if (matchedHandlers.length) {
                    handlerQueue.push({ elem: cur, handlers: matchedHandlers });
                  }
                }
              }
            }
            cur = this;
            if (delegateCount < handlers.length) {
              handlerQueue.push({ elem: cur, handlers: handlers.slice(delegateCount) });
            }
            return handlerQueue;
          },
          addProp: function(name, hook) {
            Object.defineProperty(jQuery.Event.prototype, name, {
              enumerable: true,
              configurable: true,
              get: isFunction(hook) ? function() {
                if (this.originalEvent) {
                  return hook(this.originalEvent);
                }
              } : function() {
                if (this.originalEvent) {
                  return this.originalEvent[name];
                }
              },
              set: function(value) {
                Object.defineProperty(this, name, {
                  enumerable: true,
                  configurable: true,
                  writable: true,
                  value
                });
              }
            });
          },
          fix: function(originalEvent) {
            return originalEvent[jQuery.expando] ? originalEvent : new jQuery.Event(originalEvent);
          },
          special: {
            load: {
              // Prevent triggered image.load events from bubbling to window.load
              noBubble: true
            },
            click: {
              // Utilize native event to ensure correct state for checkable inputs
              setup: function(data) {
                var el = this || data;
                if (rcheckableType.test(el.type) && el.click && nodeName(el, "input")) {
                  leverageNative(el, "click", true);
                }
                return false;
              },
              trigger: function(data) {
                var el = this || data;
                if (rcheckableType.test(el.type) && el.click && nodeName(el, "input")) {
                  leverageNative(el, "click");
                }
                return true;
              },
              // For cross-browser consistency, suppress native .click() on links
              // Also prevent it if we're currently inside a leveraged native-event stack
              _default: function(event) {
                var target = event.target;
                return rcheckableType.test(target.type) && target.click && nodeName(target, "input") && dataPriv.get(target, "click") || nodeName(target, "a");
              }
            },
            beforeunload: {
              postDispatch: function(event) {
                if (event.result !== void 0 && event.originalEvent) {
                  event.originalEvent.returnValue = event.result;
                }
              }
            }
          }
        };
        function leverageNative(el, type, isSetup) {
          if (!isSetup) {
            if (dataPriv.get(el, type) === void 0) {
              jQuery.event.add(el, type, returnTrue);
            }
            return;
          }
          dataPriv.set(el, type, false);
          jQuery.event.add(el, type, {
            namespace: false,
            handler: function(event) {
              var result, saved = dataPriv.get(this, type);
              if (event.isTrigger & 1 && this[type]) {
                if (!saved) {
                  saved = slice.call(arguments);
                  dataPriv.set(this, type, saved);
                  this[type]();
                  result = dataPriv.get(this, type);
                  dataPriv.set(this, type, false);
                  if (saved !== result) {
                    event.stopImmediatePropagation();
                    event.preventDefault();
                    return result;
                  }
                } else if ((jQuery.event.special[type] || {}).delegateType) {
                  event.stopPropagation();
                }
              } else if (saved) {
                dataPriv.set(this, type, jQuery.event.trigger(
                  saved[0],
                  saved.slice(1),
                  this
                ));
                event.stopPropagation();
                event.isImmediatePropagationStopped = returnTrue;
              }
            }
          });
        }
        jQuery.removeEvent = function(elem, type, handle) {
          if (elem.removeEventListener) {
            elem.removeEventListener(type, handle);
          }
        };
        jQuery.Event = function(src, props) {
          if (!(this instanceof jQuery.Event)) {
            return new jQuery.Event(src, props);
          }
          if (src && src.type) {
            this.originalEvent = src;
            this.type = src.type;
            this.isDefaultPrevented = src.defaultPrevented || src.defaultPrevented === void 0 && // Support: Android <=2.3 only
            src.returnValue === false ? returnTrue : returnFalse;
            this.target = src.target && src.target.nodeType === 3 ? src.target.parentNode : src.target;
            this.currentTarget = src.currentTarget;
            this.relatedTarget = src.relatedTarget;
          } else {
            this.type = src;
          }
          if (props) {
            jQuery.extend(this, props);
          }
          this.timeStamp = src && src.timeStamp || Date.now();
          this[jQuery.expando] = true;
        };
        jQuery.Event.prototype = {
          constructor: jQuery.Event,
          isDefaultPrevented: returnFalse,
          isPropagationStopped: returnFalse,
          isImmediatePropagationStopped: returnFalse,
          isSimulated: false,
          preventDefault: function() {
            var e = this.originalEvent;
            this.isDefaultPrevented = returnTrue;
            if (e && !this.isSimulated) {
              e.preventDefault();
            }
          },
          stopPropagation: function() {
            var e = this.originalEvent;
            this.isPropagationStopped = returnTrue;
            if (e && !this.isSimulated) {
              e.stopPropagation();
            }
          },
          stopImmediatePropagation: function() {
            var e = this.originalEvent;
            this.isImmediatePropagationStopped = returnTrue;
            if (e && !this.isSimulated) {
              e.stopImmediatePropagation();
            }
            this.stopPropagation();
          }
        };
        jQuery.each({
          altKey: true,
          bubbles: true,
          cancelable: true,
          changedTouches: true,
          ctrlKey: true,
          detail: true,
          eventPhase: true,
          metaKey: true,
          pageX: true,
          pageY: true,
          shiftKey: true,
          view: true,
          "char": true,
          code: true,
          charCode: true,
          key: true,
          keyCode: true,
          button: true,
          buttons: true,
          clientX: true,
          clientY: true,
          offsetX: true,
          offsetY: true,
          pointerId: true,
          pointerType: true,
          screenX: true,
          screenY: true,
          targetTouches: true,
          toElement: true,
          touches: true,
          which: true
        }, jQuery.event.addProp);
        jQuery.each({ focus: "focusin", blur: "focusout" }, function(type, delegateType) {
          function focusMappedHandler(nativeEvent) {
            if (document2.documentMode) {
              var handle = dataPriv.get(this, "handle"), event = jQuery.event.fix(nativeEvent);
              event.type = nativeEvent.type === "focusin" ? "focus" : "blur";
              event.isSimulated = true;
              handle(nativeEvent);
              if (event.target === event.currentTarget) {
                handle(event);
              }
            } else {
              jQuery.event.simulate(
                delegateType,
                nativeEvent.target,
                jQuery.event.fix(nativeEvent)
              );
            }
          }
          jQuery.event.special[type] = {
            // Utilize native event if possible so blur/focus sequence is correct
            setup: function() {
              var attaches;
              leverageNative(this, type, true);
              if (document2.documentMode) {
                attaches = dataPriv.get(this, delegateType);
                if (!attaches) {
                  this.addEventListener(delegateType, focusMappedHandler);
                }
                dataPriv.set(this, delegateType, (attaches || 0) + 1);
              } else {
                return false;
              }
            },
            trigger: function() {
              leverageNative(this, type);
              return true;
            },
            teardown: function() {
              var attaches;
              if (document2.documentMode) {
                attaches = dataPriv.get(this, delegateType) - 1;
                if (!attaches) {
                  this.removeEventListener(delegateType, focusMappedHandler);
                  dataPriv.remove(this, delegateType);
                } else {
                  dataPriv.set(this, delegateType, attaches);
                }
              } else {
                return false;
              }
            },
            // Suppress native focus or blur if we're currently inside
            // a leveraged native-event stack
            _default: function(event) {
              return dataPriv.get(event.target, type);
            },
            delegateType
          };
          jQuery.event.special[delegateType] = {
            setup: function() {
              var doc = this.ownerDocument || this.document || this, dataHolder = document2.documentMode ? this : doc, attaches = dataPriv.get(dataHolder, delegateType);
              if (!attaches) {
                if (document2.documentMode) {
                  this.addEventListener(delegateType, focusMappedHandler);
                } else {
                  doc.addEventListener(type, focusMappedHandler, true);
                }
              }
              dataPriv.set(dataHolder, delegateType, (attaches || 0) + 1);
            },
            teardown: function() {
              var doc = this.ownerDocument || this.document || this, dataHolder = document2.documentMode ? this : doc, attaches = dataPriv.get(dataHolder, delegateType) - 1;
              if (!attaches) {
                if (document2.documentMode) {
                  this.removeEventListener(delegateType, focusMappedHandler);
                } else {
                  doc.removeEventListener(type, focusMappedHandler, true);
                }
                dataPriv.remove(dataHolder, delegateType);
              } else {
                dataPriv.set(dataHolder, delegateType, attaches);
              }
            }
          };
        });
        jQuery.each({
          mouseenter: "mouseover",
          mouseleave: "mouseout",
          pointerenter: "pointerover",
          pointerleave: "pointerout"
        }, function(orig, fix) {
          jQuery.event.special[orig] = {
            delegateType: fix,
            bindType: fix,
            handle: function(event) {
              var ret, target = this, related = event.relatedTarget, handleObj = event.handleObj;
              if (!related || related !== target && !jQuery.contains(target, related)) {
                event.type = handleObj.origType;
                ret = handleObj.handler.apply(this, arguments);
                event.type = fix;
              }
              return ret;
            }
          };
        });
        jQuery.fn.extend({
          on: function(types, selector2, data, fn) {
            return on(this, types, selector2, data, fn);
          },
          one: function(types, selector2, data, fn) {
            return on(this, types, selector2, data, fn, 1);
          },
          off: function(types, selector2, fn) {
            var handleObj, type;
            if (types && types.preventDefault && types.handleObj) {
              handleObj = types.handleObj;
              jQuery(types.delegateTarget).off(
                handleObj.namespace ? handleObj.origType + "." + handleObj.namespace : handleObj.origType,
                handleObj.selector,
                handleObj.handler
              );
              return this;
            }
            if (typeof types === "object") {
              for (type in types) {
                this.off(type, selector2, types[type]);
              }
              return this;
            }
            if (selector2 === false || typeof selector2 === "function") {
              fn = selector2;
              selector2 = void 0;
            }
            if (fn === false) {
              fn = returnFalse;
            }
            return this.each(function() {
              jQuery.event.remove(this, types, fn, selector2);
            });
          }
        });
        var rnoInnerhtml = /<script|<style|<link/i, rchecked = /checked\s*(?:[^=]|=\s*.checked.)/i, rcleanScript = /^\s*<!\[CDATA\[|\]\]>\s*$/g;
        function manipulationTarget(elem, content) {
          if (nodeName(elem, "table") && nodeName(content.nodeType !== 11 ? content : content.firstChild, "tr")) {
            return jQuery(elem).children("tbody")[0] || elem;
          }
          return elem;
        }
        function disableScript(elem) {
          elem.type = (elem.getAttribute("type") !== null) + "/" + elem.type;
          return elem;
        }
        function restoreScript(elem) {
          if ((elem.type || "").slice(0, 5) === "true/") {
            elem.type = elem.type.slice(5);
          } else {
            elem.removeAttribute("type");
          }
          return elem;
        }
        function cloneCopyEvent(src, dest) {
          var i, l, type, pdataOld, udataOld, udataCur, events;
          if (dest.nodeType !== 1) {
            return;
          }
          if (dataPriv.hasData(src)) {
            pdataOld = dataPriv.get(src);
            events = pdataOld.events;
            if (events) {
              dataPriv.remove(dest, "handle events");
              for (type in events) {
                for (i = 0, l = events[type].length; i < l; i++) {
                  jQuery.event.add(dest, type, events[type][i]);
                }
              }
            }
          }
          if (dataUser.hasData(src)) {
            udataOld = dataUser.access(src);
            udataCur = jQuery.extend({}, udataOld);
            dataUser.set(dest, udataCur);
          }
        }
        function fixInput(src, dest) {
          var nodeName2 = dest.nodeName.toLowerCase();
          if (nodeName2 === "input" && rcheckableType.test(src.type)) {
            dest.checked = src.checked;
          } else if (nodeName2 === "input" || nodeName2 === "textarea") {
            dest.defaultValue = src.defaultValue;
          }
        }
        function domManip(collection, args, callback, ignored) {
          args = flat(args);
          var fragment, first2, scripts, hasScripts, node2, doc, i = 0, l = collection.length, iNoClone = l - 1, value = args[0], valueIsFunction = isFunction(value);
          if (valueIsFunction || l > 1 && typeof value === "string" && !support.checkClone && rchecked.test(value)) {
            return collection.each(function(index) {
              var self = collection.eq(index);
              if (valueIsFunction) {
                args[0] = value.call(this, index, self.html());
              }
              domManip(self, args, callback, ignored);
            });
          }
          if (l) {
            fragment = buildFragment(args, collection[0].ownerDocument, false, collection, ignored);
            first2 = fragment.firstChild;
            if (fragment.childNodes.length === 1) {
              fragment = first2;
            }
            if (first2 || ignored) {
              scripts = jQuery.map(getAll(fragment, "script"), disableScript);
              hasScripts = scripts.length;
              for (; i < l; i++) {
                node2 = fragment;
                if (i !== iNoClone) {
                  node2 = jQuery.clone(node2, true, true);
                  if (hasScripts) {
                    jQuery.merge(scripts, getAll(node2, "script"));
                  }
                }
                callback.call(collection[i], node2, i);
              }
              if (hasScripts) {
                doc = scripts[scripts.length - 1].ownerDocument;
                jQuery.map(scripts, restoreScript);
                for (i = 0; i < hasScripts; i++) {
                  node2 = scripts[i];
                  if (rscriptType.test(node2.type || "") && !dataPriv.access(node2, "globalEval") && jQuery.contains(doc, node2)) {
                    if (node2.src && (node2.type || "").toLowerCase() !== "module") {
                      if (jQuery._evalUrl && !node2.noModule) {
                        jQuery._evalUrl(node2.src, {
                          nonce: node2.nonce || node2.getAttribute("nonce")
                        }, doc);
                      }
                    } else {
                      DOMEval(node2.textContent.replace(rcleanScript, ""), node2, doc);
                    }
                  }
                }
              }
            }
          }
          return collection;
        }
        function remove(elem, selector2, keepData) {
          var node2, nodes = selector2 ? jQuery.filter(selector2, elem) : elem, i = 0;
          for (; (node2 = nodes[i]) != null; i++) {
            if (!keepData && node2.nodeType === 1) {
              jQuery.cleanData(getAll(node2));
            }
            if (node2.parentNode) {
              if (keepData && isAttached(node2)) {
                setGlobalEval(getAll(node2, "script"));
              }
              node2.parentNode.removeChild(node2);
            }
          }
          return elem;
        }
        jQuery.extend({
          htmlPrefilter: function(html) {
            return html;
          },
          clone: function(elem, dataAndEvents, deepDataAndEvents) {
            var i, l, srcElements, destElements, clone = elem.cloneNode(true), inPage = isAttached(elem);
            if (!support.noCloneChecked && (elem.nodeType === 1 || elem.nodeType === 11) && !jQuery.isXMLDoc(elem)) {
              destElements = getAll(clone);
              srcElements = getAll(elem);
              for (i = 0, l = srcElements.length; i < l; i++) {
                fixInput(srcElements[i], destElements[i]);
              }
            }
            if (dataAndEvents) {
              if (deepDataAndEvents) {
                srcElements = srcElements || getAll(elem);
                destElements = destElements || getAll(clone);
                for (i = 0, l = srcElements.length; i < l; i++) {
                  cloneCopyEvent(srcElements[i], destElements[i]);
                }
              } else {
                cloneCopyEvent(elem, clone);
              }
            }
            destElements = getAll(clone, "script");
            if (destElements.length > 0) {
              setGlobalEval(destElements, !inPage && getAll(elem, "script"));
            }
            return clone;
          },
          cleanData: function(elems) {
            var data, elem, type, special = jQuery.event.special, i = 0;
            for (; (elem = elems[i]) !== void 0; i++) {
              if (acceptData(elem)) {
                if (data = elem[dataPriv.expando]) {
                  if (data.events) {
                    for (type in data.events) {
                      if (special[type]) {
                        jQuery.event.remove(elem, type);
                      } else {
                        jQuery.removeEvent(elem, type, data.handle);
                      }
                    }
                  }
                  elem[dataPriv.expando] = void 0;
                }
                if (elem[dataUser.expando]) {
                  elem[dataUser.expando] = void 0;
                }
              }
            }
          }
        });
        jQuery.fn.extend({
          detach: function(selector2) {
            return remove(this, selector2, true);
          },
          remove: function(selector2) {
            return remove(this, selector2);
          },
          text: function(value) {
            return access(this, function(value2) {
              return value2 === void 0 ? jQuery.text(this) : this.empty().each(function() {
                if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
                  this.textContent = value2;
                }
              });
            }, null, value, arguments.length);
          },
          append: function() {
            return domManip(this, arguments, function(elem) {
              if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
                var target = manipulationTarget(this, elem);
                target.appendChild(elem);
              }
            });
          },
          prepend: function() {
            return domManip(this, arguments, function(elem) {
              if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
                var target = manipulationTarget(this, elem);
                target.insertBefore(elem, target.firstChild);
              }
            });
          },
          before: function() {
            return domManip(this, arguments, function(elem) {
              if (this.parentNode) {
                this.parentNode.insertBefore(elem, this);
              }
            });
          },
          after: function() {
            return domManip(this, arguments, function(elem) {
              if (this.parentNode) {
                this.parentNode.insertBefore(elem, this.nextSibling);
              }
            });
          },
          empty: function() {
            var elem, i = 0;
            for (; (elem = this[i]) != null; i++) {
              if (elem.nodeType === 1) {
                jQuery.cleanData(getAll(elem, false));
                elem.textContent = "";
              }
            }
            return this;
          },
          clone: function(dataAndEvents, deepDataAndEvents) {
            dataAndEvents = dataAndEvents == null ? false : dataAndEvents;
            deepDataAndEvents = deepDataAndEvents == null ? dataAndEvents : deepDataAndEvents;
            return this.map(function() {
              return jQuery.clone(this, dataAndEvents, deepDataAndEvents);
            });
          },
          html: function(value) {
            return access(this, function(value2) {
              var elem = this[0] || {}, i = 0, l = this.length;
              if (value2 === void 0 && elem.nodeType === 1) {
                return elem.innerHTML;
              }
              if (typeof value2 === "string" && !rnoInnerhtml.test(value2) && !wrapMap[(rtagName.exec(value2) || ["", ""])[1].toLowerCase()]) {
                value2 = jQuery.htmlPrefilter(value2);
                try {
                  for (; i < l; i++) {
                    elem = this[i] || {};
                    if (elem.nodeType === 1) {
                      jQuery.cleanData(getAll(elem, false));
                      elem.innerHTML = value2;
                    }
                  }
                  elem = 0;
                } catch (e) {
                }
              }
              if (elem) {
                this.empty().append(value2);
              }
            }, null, value, arguments.length);
          },
          replaceWith: function() {
            var ignored = [];
            return domManip(this, arguments, function(elem) {
              var parent = this.parentNode;
              if (jQuery.inArray(this, ignored) < 0) {
                jQuery.cleanData(getAll(this));
                if (parent) {
                  parent.replaceChild(elem, this);
                }
              }
            }, ignored);
          }
        });
        jQuery.each({
          appendTo: "append",
          prependTo: "prepend",
          insertBefore: "before",
          insertAfter: "after",
          replaceAll: "replaceWith"
        }, function(name, original) {
          jQuery.fn[name] = function(selector2) {
            var elems, ret = [], insert = jQuery(selector2), last4 = insert.length - 1, i = 0;
            for (; i <= last4; i++) {
              elems = i === last4 ? this : this.clone(true);
              jQuery(insert[i])[original](elems);
              push.apply(ret, elems.get());
            }
            return this.pushStack(ret);
          };
        });
        var rnumnonpx = new RegExp("^(" + pnum + ")(?!px)[a-z%]+$", "i");
        var rcustomProp = /^--/;
        var getStyles = function(elem) {
          var view20 = elem.ownerDocument.defaultView;
          if (!view20 || !view20.opener) {
            view20 = window2;
          }
          return view20.getComputedStyle(elem);
        };
        var swap = function(elem, options, callback) {
          var ret, name, old = {};
          for (name in options) {
            old[name] = elem.style[name];
            elem.style[name] = options[name];
          }
          ret = callback.call(elem);
          for (name in options) {
            elem.style[name] = old[name];
          }
          return ret;
        };
        var rboxStyle = new RegExp(cssExpand.join("|"), "i");
        (function() {
          function computeStyleTests() {
            if (!div) {
              return;
            }
            container.style.cssText = "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0";
            div.style.cssText = "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%";
            documentElement.appendChild(container).appendChild(div);
            var divStyle = window2.getComputedStyle(div);
            pixelPositionVal = divStyle.top !== "1%";
            reliableMarginLeftVal = roundPixelMeasures(divStyle.marginLeft) === 12;
            div.style.right = "60%";
            pixelBoxStylesVal = roundPixelMeasures(divStyle.right) === 36;
            boxSizingReliableVal = roundPixelMeasures(divStyle.width) === 36;
            div.style.position = "absolute";
            scrollboxSizeVal = roundPixelMeasures(div.offsetWidth / 3) === 12;
            documentElement.removeChild(container);
            div = null;
          }
          function roundPixelMeasures(measure) {
            return Math.round(parseFloat(measure));
          }
          var pixelPositionVal, boxSizingReliableVal, scrollboxSizeVal, pixelBoxStylesVal, reliableTrDimensionsVal, reliableMarginLeftVal, container = document2.createElement("div"), div = document2.createElement("div");
          if (!div.style) {
            return;
          }
          div.style.backgroundClip = "content-box";
          div.cloneNode(true).style.backgroundClip = "";
          support.clearCloneStyle = div.style.backgroundClip === "content-box";
          jQuery.extend(support, {
            boxSizingReliable: function() {
              computeStyleTests();
              return boxSizingReliableVal;
            },
            pixelBoxStyles: function() {
              computeStyleTests();
              return pixelBoxStylesVal;
            },
            pixelPosition: function() {
              computeStyleTests();
              return pixelPositionVal;
            },
            reliableMarginLeft: function() {
              computeStyleTests();
              return reliableMarginLeftVal;
            },
            scrollboxSize: function() {
              computeStyleTests();
              return scrollboxSizeVal;
            },
            // Support: IE 9 - 11+, Edge 15 - 18+
            // IE/Edge misreport `getComputedStyle` of table rows with width/height
            // set in CSS while `offset*` properties report correct values.
            // Behavior in IE 9 is more subtle than in newer versions & it passes
            // some versions of this test; make sure not to make it pass there!
            //
            // Support: Firefox 70+
            // Only Firefox includes border widths
            // in computed dimensions. (gh-4529)
            reliableTrDimensions: function() {
              var table, tr, trChild, trStyle;
              if (reliableTrDimensionsVal == null) {
                table = document2.createElement("table");
                tr = document2.createElement("tr");
                trChild = document2.createElement("div");
                table.style.cssText = "position:absolute;left:-11111px;border-collapse:separate";
                tr.style.cssText = "box-sizing:content-box;border:1px solid";
                tr.style.height = "1px";
                trChild.style.height = "9px";
                trChild.style.display = "block";
                documentElement.appendChild(table).appendChild(tr).appendChild(trChild);
                trStyle = window2.getComputedStyle(tr);
                reliableTrDimensionsVal = parseInt(trStyle.height, 10) + parseInt(trStyle.borderTopWidth, 10) + parseInt(trStyle.borderBottomWidth, 10) === tr.offsetHeight;
                documentElement.removeChild(table);
              }
              return reliableTrDimensionsVal;
            }
          });
        })();
        function curCSS(elem, name, computed) {
          var width, minWidth, maxWidth, ret, isCustomProp = rcustomProp.test(name), style = elem.style;
          computed = computed || getStyles(elem);
          if (computed) {
            ret = computed.getPropertyValue(name) || computed[name];
            if (isCustomProp && ret) {
              ret = ret.replace(rtrimCSS, "$1") || void 0;
            }
            if (ret === "" && !isAttached(elem)) {
              ret = jQuery.style(elem, name);
            }
            if (!support.pixelBoxStyles() && rnumnonpx.test(ret) && rboxStyle.test(name)) {
              width = style.width;
              minWidth = style.minWidth;
              maxWidth = style.maxWidth;
              style.minWidth = style.maxWidth = style.width = ret;
              ret = computed.width;
              style.width = width;
              style.minWidth = minWidth;
              style.maxWidth = maxWidth;
            }
          }
          return ret !== void 0 ? (
            // Support: IE <=9 - 11 only
            // IE returns zIndex value as an integer.
            ret + ""
          ) : ret;
        }
        function addGetHookIf(conditionFn, hookFn) {
          return {
            get: function() {
              if (conditionFn()) {
                delete this.get;
                return;
              }
              return (this.get = hookFn).apply(this, arguments);
            }
          };
        }
        var cssPrefixes = ["Webkit", "Moz", "ms"], emptyStyle = document2.createElement("div").style, vendorProps = {};
        function vendorPropName(name) {
          var capName = name[0].toUpperCase() + name.slice(1), i = cssPrefixes.length;
          while (i--) {
            name = cssPrefixes[i] + capName;
            if (name in emptyStyle) {
              return name;
            }
          }
        }
        function finalPropName(name) {
          var final = jQuery.cssProps[name] || vendorProps[name];
          if (final) {
            return final;
          }
          if (name in emptyStyle) {
            return name;
          }
          return vendorProps[name] = vendorPropName(name) || name;
        }
        var rdisplayswap = /^(none|table(?!-c[ea]).+)/, cssShow = { position: "absolute", visibility: "hidden", display: "block" }, cssNormalTransform = {
          letterSpacing: "0",
          fontWeight: "400"
        };
        function setPositiveNumber(_elem, value, subtract) {
          var matches = rcssNum.exec(value);
          return matches ? (
            // Guard against undefined "subtract", e.g., when used as in cssHooks
            Math.max(0, matches[2] - (subtract || 0)) + (matches[3] || "px")
          ) : value;
        }
        function boxModelAdjustment(elem, dimension, box, isBorderBox, styles, computedVal) {
          var i = dimension === "width" ? 1 : 0, extra = 0, delta = 0, marginDelta = 0;
          if (box === (isBorderBox ? "border" : "content")) {
            return 0;
          }
          for (; i < 4; i += 2) {
            if (box === "margin") {
              marginDelta += jQuery.css(elem, box + cssExpand[i], true, styles);
            }
            if (!isBorderBox) {
              delta += jQuery.css(elem, "padding" + cssExpand[i], true, styles);
              if (box !== "padding") {
                delta += jQuery.css(elem, "border" + cssExpand[i] + "Width", true, styles);
              } else {
                extra += jQuery.css(elem, "border" + cssExpand[i] + "Width", true, styles);
              }
            } else {
              if (box === "content") {
                delta -= jQuery.css(elem, "padding" + cssExpand[i], true, styles);
              }
              if (box !== "margin") {
                delta -= jQuery.css(elem, "border" + cssExpand[i] + "Width", true, styles);
              }
            }
          }
          if (!isBorderBox && computedVal >= 0) {
            delta += Math.max(0, Math.ceil(
              elem["offset" + dimension[0].toUpperCase() + dimension.slice(1)] - computedVal - delta - extra - 0.5
              // If offsetWidth/offsetHeight is unknown, then we can't determine content-box scroll gutter
              // Use an explicit zero to avoid NaN (gh-3964)
            )) || 0;
          }
          return delta + marginDelta;
        }
        function getWidthOrHeight(elem, dimension, extra) {
          var styles = getStyles(elem), boxSizingNeeded = !support.boxSizingReliable() || extra, isBorderBox = boxSizingNeeded && jQuery.css(elem, "boxSizing", false, styles) === "border-box", valueIsBorderBox = isBorderBox, val = curCSS(elem, dimension, styles), offsetProp = "offset" + dimension[0].toUpperCase() + dimension.slice(1);
          if (rnumnonpx.test(val)) {
            if (!extra) {
              return val;
            }
            val = "auto";
          }
          if ((!support.boxSizingReliable() && isBorderBox || // Support: IE 10 - 11+, Edge 15 - 18+
          // IE/Edge misreport `getComputedStyle` of table rows with width/height
          // set in CSS while `offset*` properties report correct values.
          // Interestingly, in some cases IE 9 doesn't suffer from this issue.
          !support.reliableTrDimensions() && nodeName(elem, "tr") || // Fall back to offsetWidth/offsetHeight when value is "auto"
          // This happens for inline elements with no explicit setting (gh-3571)
          val === "auto" || // Support: Android <=4.1 - 4.3 only
          // Also use offsetWidth/offsetHeight for misreported inline dimensions (gh-3602)
          !parseFloat(val) && jQuery.css(elem, "display", false, styles) === "inline") && // Make sure the element is visible & connected
          elem.getClientRects().length) {
            isBorderBox = jQuery.css(elem, "boxSizing", false, styles) === "border-box";
            valueIsBorderBox = offsetProp in elem;
            if (valueIsBorderBox) {
              val = elem[offsetProp];
            }
          }
          val = parseFloat(val) || 0;
          return val + boxModelAdjustment(
            elem,
            dimension,
            extra || (isBorderBox ? "border" : "content"),
            valueIsBorderBox,
            styles,
            // Provide the current computed size to request scroll gutter calculation (gh-3589)
            val
          ) + "px";
        }
        jQuery.extend({
          // Add in style property hooks for overriding the default
          // behavior of getting and setting a style property
          cssHooks: {
            opacity: {
              get: function(elem, computed) {
                if (computed) {
                  var ret = curCSS(elem, "opacity");
                  return ret === "" ? "1" : ret;
                }
              }
            }
          },
          // Don't automatically add "px" to these possibly-unitless properties
          cssNumber: {
            animationIterationCount: true,
            aspectRatio: true,
            borderImageSlice: true,
            columnCount: true,
            flexGrow: true,
            flexShrink: true,
            fontWeight: true,
            gridArea: true,
            gridColumn: true,
            gridColumnEnd: true,
            gridColumnStart: true,
            gridRow: true,
            gridRowEnd: true,
            gridRowStart: true,
            lineHeight: true,
            opacity: true,
            order: true,
            orphans: true,
            scale: true,
            widows: true,
            zIndex: true,
            zoom: true,
            // SVG-related
            fillOpacity: true,
            floodOpacity: true,
            stopOpacity: true,
            strokeMiterlimit: true,
            strokeOpacity: true
          },
          // Add in properties whose names you wish to fix before
          // setting or getting the value
          cssProps: {},
          // Get and set the style property on a DOM Node
          style: function(elem, name, value, extra) {
            if (!elem || elem.nodeType === 3 || elem.nodeType === 8 || !elem.style) {
              return;
            }
            var ret, type, hooks, origName = camelCase(name), isCustomProp = rcustomProp.test(name), style = elem.style;
            if (!isCustomProp) {
              name = finalPropName(origName);
            }
            hooks = jQuery.cssHooks[name] || jQuery.cssHooks[origName];
            if (value !== void 0) {
              type = typeof value;
              if (type === "string" && (ret = rcssNum.exec(value)) && ret[1]) {
                value = adjustCSS(elem, name, ret);
                type = "number";
              }
              if (value == null || value !== value) {
                return;
              }
              if (type === "number" && !isCustomProp) {
                value += ret && ret[3] || (jQuery.cssNumber[origName] ? "" : "px");
              }
              if (!support.clearCloneStyle && value === "" && name.indexOf("background") === 0) {
                style[name] = "inherit";
              }
              if (!hooks || !("set" in hooks) || (value = hooks.set(elem, value, extra)) !== void 0) {
                if (isCustomProp) {
                  style.setProperty(name, value);
                } else {
                  style[name] = value;
                }
              }
            } else {
              if (hooks && "get" in hooks && (ret = hooks.get(elem, false, extra)) !== void 0) {
                return ret;
              }
              return style[name];
            }
          },
          css: function(elem, name, extra, styles) {
            var val, num, hooks, origName = camelCase(name), isCustomProp = rcustomProp.test(name);
            if (!isCustomProp) {
              name = finalPropName(origName);
            }
            hooks = jQuery.cssHooks[name] || jQuery.cssHooks[origName];
            if (hooks && "get" in hooks) {
              val = hooks.get(elem, true, extra);
            }
            if (val === void 0) {
              val = curCSS(elem, name, styles);
            }
            if (val === "normal" && name in cssNormalTransform) {
              val = cssNormalTransform[name];
            }
            if (extra === "" || extra) {
              num = parseFloat(val);
              return extra === true || isFinite(num) ? num || 0 : val;
            }
            return val;
          }
        });
        jQuery.each(["height", "width"], function(_i, dimension) {
          jQuery.cssHooks[dimension] = {
            get: function(elem, computed, extra) {
              if (computed) {
                return rdisplayswap.test(jQuery.css(elem, "display")) && // Support: Safari 8+
                // Table columns in Safari have non-zero offsetWidth & zero
                // getBoundingClientRect().width unless display is changed.
                // Support: IE <=11 only
                // Running getBoundingClientRect on a disconnected node
                // in IE throws an error.
                (!elem.getClientRects().length || !elem.getBoundingClientRect().width) ? swap(elem, cssShow, function() {
                  return getWidthOrHeight(elem, dimension, extra);
                }) : getWidthOrHeight(elem, dimension, extra);
              }
            },
            set: function(elem, value, extra) {
              var matches, styles = getStyles(elem), scrollboxSizeBuggy = !support.scrollboxSize() && styles.position === "absolute", boxSizingNeeded = scrollboxSizeBuggy || extra, isBorderBox = boxSizingNeeded && jQuery.css(elem, "boxSizing", false, styles) === "border-box", subtract = extra ? boxModelAdjustment(
                elem,
                dimension,
                extra,
                isBorderBox,
                styles
              ) : 0;
              if (isBorderBox && scrollboxSizeBuggy) {
                subtract -= Math.ceil(
                  elem["offset" + dimension[0].toUpperCase() + dimension.slice(1)] - parseFloat(styles[dimension]) - boxModelAdjustment(elem, dimension, "border", false, styles) - 0.5
                );
              }
              if (subtract && (matches = rcssNum.exec(value)) && (matches[3] || "px") !== "px") {
                elem.style[dimension] = value;
                value = jQuery.css(elem, dimension);
              }
              return setPositiveNumber(elem, value, subtract);
            }
          };
        });
        jQuery.cssHooks.marginLeft = addGetHookIf(
          support.reliableMarginLeft,
          function(elem, computed) {
            if (computed) {
              return (parseFloat(curCSS(elem, "marginLeft")) || elem.getBoundingClientRect().left - swap(elem, { marginLeft: 0 }, function() {
                return elem.getBoundingClientRect().left;
              })) + "px";
            }
          }
        );
        jQuery.each({
          margin: "",
          padding: "",
          border: "Width"
        }, function(prefix, suffix) {
          jQuery.cssHooks[prefix + suffix] = {
            expand: function(value) {
              var i = 0, expanded = {}, parts = typeof value === "string" ? value.split(" ") : [value];
              for (; i < 4; i++) {
                expanded[prefix + cssExpand[i] + suffix] = parts[i] || parts[i - 2] || parts[0];
              }
              return expanded;
            }
          };
          if (prefix !== "margin") {
            jQuery.cssHooks[prefix + suffix].set = setPositiveNumber;
          }
        });
        jQuery.fn.extend({
          css: function(name, value) {
            return access(this, function(elem, name2, value2) {
              var styles, len, map = {}, i = 0;
              if (Array.isArray(name2)) {
                styles = getStyles(elem);
                len = name2.length;
                for (; i < len; i++) {
                  map[name2[i]] = jQuery.css(elem, name2[i], false, styles);
                }
                return map;
              }
              return value2 !== void 0 ? jQuery.style(elem, name2, value2) : jQuery.css(elem, name2);
            }, name, value, arguments.length > 1);
          }
        });
        function Tween(elem, options, prop2, end3, easing2) {
          return new Tween.prototype.init(elem, options, prop2, end3, easing2);
        }
        jQuery.Tween = Tween;
        Tween.prototype = {
          constructor: Tween,
          init: function(elem, options, prop2, end3, easing2, unit) {
            this.elem = elem;
            this.prop = prop2;
            this.easing = easing2 || jQuery.easing._default;
            this.options = options;
            this.start = this.now = this.cur();
            this.end = end3;
            this.unit = unit || (jQuery.cssNumber[prop2] ? "" : "px");
          },
          cur: function() {
            var hooks = Tween.propHooks[this.prop];
            return hooks && hooks.get ? hooks.get(this) : Tween.propHooks._default.get(this);
          },
          run: function(percent) {
            var eased, hooks = Tween.propHooks[this.prop];
            if (this.options.duration) {
              this.pos = eased = jQuery.easing[this.easing](
                percent,
                this.options.duration * percent,
                0,
                1,
                this.options.duration
              );
            } else {
              this.pos = eased = percent;
            }
            this.now = (this.end - this.start) * eased + this.start;
            if (this.options.step) {
              this.options.step.call(this.elem, this.now, this);
            }
            if (hooks && hooks.set) {
              hooks.set(this);
            } else {
              Tween.propHooks._default.set(this);
            }
            return this;
          }
        };
        Tween.prototype.init.prototype = Tween.prototype;
        Tween.propHooks = {
          _default: {
            get: function(tween) {
              var result;
              if (tween.elem.nodeType !== 1 || tween.elem[tween.prop] != null && tween.elem.style[tween.prop] == null) {
                return tween.elem[tween.prop];
              }
              result = jQuery.css(tween.elem, tween.prop, "");
              return !result || result === "auto" ? 0 : result;
            },
            set: function(tween) {
              if (jQuery.fx.step[tween.prop]) {
                jQuery.fx.step[tween.prop](tween);
              } else if (tween.elem.nodeType === 1 && (jQuery.cssHooks[tween.prop] || tween.elem.style[finalPropName(tween.prop)] != null)) {
                jQuery.style(tween.elem, tween.prop, tween.now + tween.unit);
              } else {
                tween.elem[tween.prop] = tween.now;
              }
            }
          }
        };
        Tween.propHooks.scrollTop = Tween.propHooks.scrollLeft = {
          set: function(tween) {
            if (tween.elem.nodeType && tween.elem.parentNode) {
              tween.elem[tween.prop] = tween.now;
            }
          }
        };
        jQuery.easing = {
          linear: function(p) {
            return p;
          },
          swing: function(p) {
            return 0.5 - Math.cos(p * Math.PI) / 2;
          },
          _default: "swing"
        };
        jQuery.fx = Tween.prototype.init;
        jQuery.fx.step = {};
        var fxNow, inProgress, rfxtypes = /^(?:toggle|show|hide)$/, rrun = /queueHooks$/;
        function schedule() {
          if (inProgress) {
            if (document2.hidden === false && window2.requestAnimationFrame) {
              window2.requestAnimationFrame(schedule);
            } else {
              window2.setTimeout(schedule, jQuery.fx.interval);
            }
            jQuery.fx.tick();
          }
        }
        function createFxNow() {
          window2.setTimeout(function() {
            fxNow = void 0;
          });
          return fxNow = Date.now();
        }
        function genFx(type, includeWidth) {
          var which, i = 0, attrs = { height: type };
          includeWidth = includeWidth ? 1 : 0;
          for (; i < 4; i += 2 - includeWidth) {
            which = cssExpand[i];
            attrs["margin" + which] = attrs["padding" + which] = type;
          }
          if (includeWidth) {
            attrs.opacity = attrs.width = type;
          }
          return attrs;
        }
        function createTween(value, prop2, animation) {
          var tween, collection = (Animation.tweeners[prop2] || []).concat(Animation.tweeners["*"]), index = 0, length = collection.length;
          for (; index < length; index++) {
            if (tween = collection[index].call(animation, prop2, value)) {
              return tween;
            }
          }
        }
        function defaultPrefilter(elem, props, opts) {
          var prop2, value, toggle, hooks, oldfire, propTween, restoreDisplay, display, isBox = "width" in props || "height" in props, anim2 = this, orig = {}, style = elem.style, hidden = elem.nodeType && isHiddenWithinTree(elem), dataShow = dataPriv.get(elem, "fxshow");
          if (!opts.queue) {
            hooks = jQuery._queueHooks(elem, "fx");
            if (hooks.unqueued == null) {
              hooks.unqueued = 0;
              oldfire = hooks.empty.fire;
              hooks.empty.fire = function() {
                if (!hooks.unqueued) {
                  oldfire();
                }
              };
            }
            hooks.unqueued++;
            anim2.always(function() {
              anim2.always(function() {
                hooks.unqueued--;
                if (!jQuery.queue(elem, "fx").length) {
                  hooks.empty.fire();
                }
              });
            });
          }
          for (prop2 in props) {
            value = props[prop2];
            if (rfxtypes.test(value)) {
              delete props[prop2];
              toggle = toggle || value === "toggle";
              if (value === (hidden ? "hide" : "show")) {
                if (value === "show" && dataShow && dataShow[prop2] !== void 0) {
                  hidden = true;
                } else {
                  continue;
                }
              }
              orig[prop2] = dataShow && dataShow[prop2] || jQuery.style(elem, prop2);
            }
          }
          propTween = !jQuery.isEmptyObject(props);
          if (!propTween && jQuery.isEmptyObject(orig)) {
            return;
          }
          if (isBox && elem.nodeType === 1) {
            opts.overflow = [style.overflow, style.overflowX, style.overflowY];
            restoreDisplay = dataShow && dataShow.display;
            if (restoreDisplay == null) {
              restoreDisplay = dataPriv.get(elem, "display");
            }
            display = jQuery.css(elem, "display");
            if (display === "none") {
              if (restoreDisplay) {
                display = restoreDisplay;
              } else {
                showHide([elem], true);
                restoreDisplay = elem.style.display || restoreDisplay;
                display = jQuery.css(elem, "display");
                showHide([elem]);
              }
            }
            if (display === "inline" || display === "inline-block" && restoreDisplay != null) {
              if (jQuery.css(elem, "float") === "none") {
                if (!propTween) {
                  anim2.done(function() {
                    style.display = restoreDisplay;
                  });
                  if (restoreDisplay == null) {
                    display = style.display;
                    restoreDisplay = display === "none" ? "" : display;
                  }
                }
                style.display = "inline-block";
              }
            }
          }
          if (opts.overflow) {
            style.overflow = "hidden";
            anim2.always(function() {
              style.overflow = opts.overflow[0];
              style.overflowX = opts.overflow[1];
              style.overflowY = opts.overflow[2];
            });
          }
          propTween = false;
          for (prop2 in orig) {
            if (!propTween) {
              if (dataShow) {
                if ("hidden" in dataShow) {
                  hidden = dataShow.hidden;
                }
              } else {
                dataShow = dataPriv.access(elem, "fxshow", { display: restoreDisplay });
              }
              if (toggle) {
                dataShow.hidden = !hidden;
              }
              if (hidden) {
                showHide([elem], true);
              }
              anim2.done(function() {
                if (!hidden) {
                  showHide([elem]);
                }
                dataPriv.remove(elem, "fxshow");
                for (prop2 in orig) {
                  jQuery.style(elem, prop2, orig[prop2]);
                }
              });
            }
            propTween = createTween(hidden ? dataShow[prop2] : 0, prop2, anim2);
            if (!(prop2 in dataShow)) {
              dataShow[prop2] = propTween.start;
              if (hidden) {
                propTween.end = propTween.start;
                propTween.start = 0;
              }
            }
          }
        }
        function propFilter(props, specialEasing) {
          var index, name, easing2, value, hooks;
          for (index in props) {
            name = camelCase(index);
            easing2 = specialEasing[name];
            value = props[index];
            if (Array.isArray(value)) {
              easing2 = value[1];
              value = props[index] = value[0];
            }
            if (index !== name) {
              props[name] = value;
              delete props[index];
            }
            hooks = jQuery.cssHooks[name];
            if (hooks && "expand" in hooks) {
              value = hooks.expand(value);
              delete props[name];
              for (index in value) {
                if (!(index in props)) {
                  props[index] = value[index];
                  specialEasing[index] = easing2;
                }
              }
            } else {
              specialEasing[name] = easing2;
            }
          }
        }
        function Animation(elem, properties, options) {
          var result, stopped, index = 0, length = Animation.prefilters.length, deferred = jQuery.Deferred().always(function() {
            delete tick.elem;
          }), tick = function() {
            if (stopped) {
              return false;
            }
            var currentTime = fxNow || createFxNow(), remaining = Math.max(0, animation.startTime + animation.duration - currentTime), temp = remaining / animation.duration || 0, percent = 1 - temp, index2 = 0, length2 = animation.tweens.length;
            for (; index2 < length2; index2++) {
              animation.tweens[index2].run(percent);
            }
            deferred.notifyWith(elem, [animation, percent, remaining]);
            if (percent < 1 && length2) {
              return remaining;
            }
            if (!length2) {
              deferred.notifyWith(elem, [animation, 1, 0]);
            }
            deferred.resolveWith(elem, [animation]);
            return false;
          }, animation = deferred.promise({
            elem,
            props: jQuery.extend({}, properties),
            opts: jQuery.extend(true, {
              specialEasing: {},
              easing: jQuery.easing._default
            }, options),
            originalProperties: properties,
            originalOptions: options,
            startTime: fxNow || createFxNow(),
            duration: options.duration,
            tweens: [],
            createTween: function(prop2, end3) {
              var tween = jQuery.Tween(
                elem,
                animation.opts,
                prop2,
                end3,
                animation.opts.specialEasing[prop2] || animation.opts.easing
              );
              animation.tweens.push(tween);
              return tween;
            },
            stop: function(gotoEnd) {
              var index2 = 0, length2 = gotoEnd ? animation.tweens.length : 0;
              if (stopped) {
                return this;
              }
              stopped = true;
              for (; index2 < length2; index2++) {
                animation.tweens[index2].run(1);
              }
              if (gotoEnd) {
                deferred.notifyWith(elem, [animation, 1, 0]);
                deferred.resolveWith(elem, [animation, gotoEnd]);
              } else {
                deferred.rejectWith(elem, [animation, gotoEnd]);
              }
              return this;
            }
          }), props = animation.props;
          propFilter(props, animation.opts.specialEasing);
          for (; index < length; index++) {
            result = Animation.prefilters[index].call(animation, elem, props, animation.opts);
            if (result) {
              if (isFunction(result.stop)) {
                jQuery._queueHooks(animation.elem, animation.opts.queue).stop = result.stop.bind(result);
              }
              return result;
            }
          }
          jQuery.map(props, createTween, animation);
          if (isFunction(animation.opts.start)) {
            animation.opts.start.call(elem, animation);
          }
          animation.progress(animation.opts.progress).done(animation.opts.done, animation.opts.complete).fail(animation.opts.fail).always(animation.opts.always);
          jQuery.fx.timer(
            jQuery.extend(tick, {
              elem,
              anim: animation,
              queue: animation.opts.queue
            })
          );
          return animation;
        }
        jQuery.Animation = jQuery.extend(Animation, {
          tweeners: {
            "*": [function(prop2, value) {
              var tween = this.createTween(prop2, value);
              adjustCSS(tween.elem, prop2, rcssNum.exec(value), tween);
              return tween;
            }]
          },
          tweener: function(props, callback) {
            if (isFunction(props)) {
              callback = props;
              props = ["*"];
            } else {
              props = props.match(rnothtmlwhite);
            }
            var prop2, index = 0, length = props.length;
            for (; index < length; index++) {
              prop2 = props[index];
              Animation.tweeners[prop2] = Animation.tweeners[prop2] || [];
              Animation.tweeners[prop2].unshift(callback);
            }
          },
          prefilters: [defaultPrefilter],
          prefilter: function(callback, prepend) {
            if (prepend) {
              Animation.prefilters.unshift(callback);
            } else {
              Animation.prefilters.push(callback);
            }
          }
        });
        jQuery.speed = function(speed, easing2, fn) {
          var opt = speed && typeof speed === "object" ? jQuery.extend({}, speed) : {
            complete: fn || !fn && easing2 || isFunction(speed) && speed,
            duration: speed,
            easing: fn && easing2 || easing2 && !isFunction(easing2) && easing2
          };
          if (jQuery.fx.off) {
            opt.duration = 0;
          } else {
            if (typeof opt.duration !== "number") {
              if (opt.duration in jQuery.fx.speeds) {
                opt.duration = jQuery.fx.speeds[opt.duration];
              } else {
                opt.duration = jQuery.fx.speeds._default;
              }
            }
          }
          if (opt.queue == null || opt.queue === true) {
            opt.queue = "fx";
          }
          opt.old = opt.complete;
          opt.complete = function() {
            if (isFunction(opt.old)) {
              opt.old.call(this);
            }
            if (opt.queue) {
              jQuery.dequeue(this, opt.queue);
            }
          };
          return opt;
        };
        jQuery.fn.extend({
          fadeTo: function(speed, to, easing2, callback) {
            return this.filter(isHiddenWithinTree).css("opacity", 0).show().end().animate({ opacity: to }, speed, easing2, callback);
          },
          animate: function(prop2, speed, easing2, callback) {
            var empty2 = jQuery.isEmptyObject(prop2), optall = jQuery.speed(speed, easing2, callback), doAnimation = function() {
              var anim2 = Animation(this, jQuery.extend({}, prop2), optall);
              if (empty2 || dataPriv.get(this, "finish")) {
                anim2.stop(true);
              }
            };
            doAnimation.finish = doAnimation;
            return empty2 || optall.queue === false ? this.each(doAnimation) : this.queue(optall.queue, doAnimation);
          },
          stop: function(type, clearQueue, gotoEnd) {
            var stopQueue = function(hooks) {
              var stop2 = hooks.stop;
              delete hooks.stop;
              stop2(gotoEnd);
            };
            if (typeof type !== "string") {
              gotoEnd = clearQueue;
              clearQueue = type;
              type = void 0;
            }
            if (clearQueue) {
              this.queue(type || "fx", []);
            }
            return this.each(function() {
              var dequeue = true, index = type != null && type + "queueHooks", timers = jQuery.timers, data = dataPriv.get(this);
              if (index) {
                if (data[index] && data[index].stop) {
                  stopQueue(data[index]);
                }
              } else {
                for (index in data) {
                  if (data[index] && data[index].stop && rrun.test(index)) {
                    stopQueue(data[index]);
                  }
                }
              }
              for (index = timers.length; index--; ) {
                if (timers[index].elem === this && (type == null || timers[index].queue === type)) {
                  timers[index].anim.stop(gotoEnd);
                  dequeue = false;
                  timers.splice(index, 1);
                }
              }
              if (dequeue || !gotoEnd) {
                jQuery.dequeue(this, type);
              }
            });
          },
          finish: function(type) {
            if (type !== false) {
              type = type || "fx";
            }
            return this.each(function() {
              var index, data = dataPriv.get(this), queue = data[type + "queue"], hooks = data[type + "queueHooks"], timers = jQuery.timers, length = queue ? queue.length : 0;
              data.finish = true;
              jQuery.queue(this, type, []);
              if (hooks && hooks.stop) {
                hooks.stop.call(this, true);
              }
              for (index = timers.length; index--; ) {
                if (timers[index].elem === this && timers[index].queue === type) {
                  timers[index].anim.stop(true);
                  timers.splice(index, 1);
                }
              }
              for (index = 0; index < length; index++) {
                if (queue[index] && queue[index].finish) {
                  queue[index].finish.call(this);
                }
              }
              delete data.finish;
            });
          }
        });
        jQuery.each(["toggle", "show", "hide"], function(_i, name) {
          var cssFn = jQuery.fn[name];
          jQuery.fn[name] = function(speed, easing2, callback) {
            return speed == null || typeof speed === "boolean" ? cssFn.apply(this, arguments) : this.animate(genFx(name, true), speed, easing2, callback);
          };
        });
        jQuery.each({
          slideDown: genFx("show"),
          slideUp: genFx("hide"),
          slideToggle: genFx("toggle"),
          fadeIn: { opacity: "show" },
          fadeOut: { opacity: "hide" },
          fadeToggle: { opacity: "toggle" }
        }, function(name, props) {
          jQuery.fn[name] = function(speed, easing2, callback) {
            return this.animate(props, speed, easing2, callback);
          };
        });
        jQuery.timers = [];
        jQuery.fx.tick = function() {
          var timer2, i = 0, timers = jQuery.timers;
          fxNow = Date.now();
          for (; i < timers.length; i++) {
            timer2 = timers[i];
            if (!timer2() && timers[i] === timer2) {
              timers.splice(i--, 1);
            }
          }
          if (!timers.length) {
            jQuery.fx.stop();
          }
          fxNow = void 0;
        };
        jQuery.fx.timer = function(timer2) {
          jQuery.timers.push(timer2);
          jQuery.fx.start();
        };
        jQuery.fx.interval = 13;
        jQuery.fx.start = function() {
          if (inProgress) {
            return;
          }
          inProgress = true;
          schedule();
        };
        jQuery.fx.stop = function() {
          inProgress = null;
        };
        jQuery.fx.speeds = {
          slow: 600,
          fast: 200,
          // Default speed
          _default: 400
        };
        jQuery.fn.delay = function(time, type) {
          time = jQuery.fx ? jQuery.fx.speeds[time] || time : time;
          type = type || "fx";
          return this.queue(type, function(next2, hooks) {
            var timeout = window2.setTimeout(next2, time);
            hooks.stop = function() {
              window2.clearTimeout(timeout);
            };
          });
        };
        (function() {
          var input = document2.createElement("input"), select2 = document2.createElement("select"), opt = select2.appendChild(document2.createElement("option"));
          input.type = "checkbox";
          support.checkOn = input.value !== "";
          support.optSelected = opt.selected;
          input = document2.createElement("input");
          input.value = "t";
          input.type = "radio";
          support.radioValue = input.value === "t";
        })();
        var boolHook, attrHandle = jQuery.expr.attrHandle;
        jQuery.fn.extend({
          attr: function(name, value) {
            return access(this, jQuery.attr, name, value, arguments.length > 1);
          },
          removeAttr: function(name) {
            return this.each(function() {
              jQuery.removeAttr(this, name);
            });
          }
        });
        jQuery.extend({
          attr: function(elem, name, value) {
            var ret, hooks, nType = elem.nodeType;
            if (nType === 3 || nType === 8 || nType === 2) {
              return;
            }
            if (typeof elem.getAttribute === "undefined") {
              return jQuery.prop(elem, name, value);
            }
            if (nType !== 1 || !jQuery.isXMLDoc(elem)) {
              hooks = jQuery.attrHooks[name.toLowerCase()] || (jQuery.expr.match.bool.test(name) ? boolHook : void 0);
            }
            if (value !== void 0) {
              if (value === null) {
                jQuery.removeAttr(elem, name);
                return;
              }
              if (hooks && "set" in hooks && (ret = hooks.set(elem, value, name)) !== void 0) {
                return ret;
              }
              elem.setAttribute(name, value + "");
              return value;
            }
            if (hooks && "get" in hooks && (ret = hooks.get(elem, name)) !== null) {
              return ret;
            }
            ret = jQuery.find.attr(elem, name);
            return ret == null ? void 0 : ret;
          },
          attrHooks: {
            type: {
              set: function(elem, value) {
                if (!support.radioValue && value === "radio" && nodeName(elem, "input")) {
                  var val = elem.value;
                  elem.setAttribute("type", value);
                  if (val) {
                    elem.value = val;
                  }
                  return value;
                }
              }
            }
          },
          removeAttr: function(elem, value) {
            var name, i = 0, attrNames = value && value.match(rnothtmlwhite);
            if (attrNames && elem.nodeType === 1) {
              while (name = attrNames[i++]) {
                elem.removeAttribute(name);
              }
            }
          }
        });
        boolHook = {
          set: function(elem, value, name) {
            if (value === false) {
              jQuery.removeAttr(elem, name);
            } else {
              elem.setAttribute(name, name);
            }
            return name;
          }
        };
        jQuery.each(jQuery.expr.match.bool.source.match(/\w+/g), function(_i, name) {
          var getter = attrHandle[name] || jQuery.find.attr;
          attrHandle[name] = function(elem, name2, isXML) {
            var ret, handle, lowercaseName = name2.toLowerCase();
            if (!isXML) {
              handle = attrHandle[lowercaseName];
              attrHandle[lowercaseName] = ret;
              ret = getter(elem, name2, isXML) != null ? lowercaseName : null;
              attrHandle[lowercaseName] = handle;
            }
            return ret;
          };
        });
        var rfocusable = /^(?:input|select|textarea|button)$/i, rclickable = /^(?:a|area)$/i;
        jQuery.fn.extend({
          prop: function(name, value) {
            return access(this, jQuery.prop, name, value, arguments.length > 1);
          },
          removeProp: function(name) {
            return this.each(function() {
              delete this[jQuery.propFix[name] || name];
            });
          }
        });
        jQuery.extend({
          prop: function(elem, name, value) {
            var ret, hooks, nType = elem.nodeType;
            if (nType === 3 || nType === 8 || nType === 2) {
              return;
            }
            if (nType !== 1 || !jQuery.isXMLDoc(elem)) {
              name = jQuery.propFix[name] || name;
              hooks = jQuery.propHooks[name];
            }
            if (value !== void 0) {
              if (hooks && "set" in hooks && (ret = hooks.set(elem, value, name)) !== void 0) {
                return ret;
              }
              return elem[name] = value;
            }
            if (hooks && "get" in hooks && (ret = hooks.get(elem, name)) !== null) {
              return ret;
            }
            return elem[name];
          },
          propHooks: {
            tabIndex: {
              get: function(elem) {
                var tabindex = jQuery.find.attr(elem, "tabindex");
                if (tabindex) {
                  return parseInt(tabindex, 10);
                }
                if (rfocusable.test(elem.nodeName) || rclickable.test(elem.nodeName) && elem.href) {
                  return 0;
                }
                return -1;
              }
            }
          },
          propFix: {
            "for": "htmlFor",
            "class": "className"
          }
        });
        if (!support.optSelected) {
          jQuery.propHooks.selected = {
            get: function(elem) {
              var parent = elem.parentNode;
              if (parent && parent.parentNode) {
                parent.parentNode.selectedIndex;
              }
              return null;
            },
            set: function(elem) {
              var parent = elem.parentNode;
              if (parent) {
                parent.selectedIndex;
                if (parent.parentNode) {
                  parent.parentNode.selectedIndex;
                }
              }
            }
          };
        }
        jQuery.each([
          "tabIndex",
          "readOnly",
          "maxLength",
          "cellSpacing",
          "cellPadding",
          "rowSpan",
          "colSpan",
          "useMap",
          "frameBorder",
          "contentEditable"
        ], function() {
          jQuery.propFix[this.toLowerCase()] = this;
        });
        function stripAndCollapse(value) {
          var tokens = value.match(rnothtmlwhite) || [];
          return tokens.join(" ");
        }
        function getClass(elem) {
          return elem.getAttribute && elem.getAttribute("class") || "";
        }
        function classesToArray(value) {
          if (Array.isArray(value)) {
            return value;
          }
          if (typeof value === "string") {
            return value.match(rnothtmlwhite) || [];
          }
          return [];
        }
        jQuery.fn.extend({
          addClass: function(value) {
            var classNames, cur, curValue, className, i, finalValue;
            if (isFunction(value)) {
              return this.each(function(j) {
                jQuery(this).addClass(value.call(this, j, getClass(this)));
              });
            }
            classNames = classesToArray(value);
            if (classNames.length) {
              return this.each(function() {
                curValue = getClass(this);
                cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
                if (cur) {
                  for (i = 0; i < classNames.length; i++) {
                    className = classNames[i];
                    if (cur.indexOf(" " + className + " ") < 0) {
                      cur += className + " ";
                    }
                  }
                  finalValue = stripAndCollapse(cur);
                  if (curValue !== finalValue) {
                    this.setAttribute("class", finalValue);
                  }
                }
              });
            }
            return this;
          },
          removeClass: function(value) {
            var classNames, cur, curValue, className, i, finalValue;
            if (isFunction(value)) {
              return this.each(function(j) {
                jQuery(this).removeClass(value.call(this, j, getClass(this)));
              });
            }
            if (!arguments.length) {
              return this.attr("class", "");
            }
            classNames = classesToArray(value);
            if (classNames.length) {
              return this.each(function() {
                curValue = getClass(this);
                cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
                if (cur) {
                  for (i = 0; i < classNames.length; i++) {
                    className = classNames[i];
                    while (cur.indexOf(" " + className + " ") > -1) {
                      cur = cur.replace(" " + className + " ", " ");
                    }
                  }
                  finalValue = stripAndCollapse(cur);
                  if (curValue !== finalValue) {
                    this.setAttribute("class", finalValue);
                  }
                }
              });
            }
            return this;
          },
          toggleClass: function(value, stateVal) {
            var classNames, className, i, self, type = typeof value, isValidValue = type === "string" || Array.isArray(value);
            if (isFunction(value)) {
              return this.each(function(i2) {
                jQuery(this).toggleClass(
                  value.call(this, i2, getClass(this), stateVal),
                  stateVal
                );
              });
            }
            if (typeof stateVal === "boolean" && isValidValue) {
              return stateVal ? this.addClass(value) : this.removeClass(value);
            }
            classNames = classesToArray(value);
            return this.each(function() {
              if (isValidValue) {
                self = jQuery(this);
                for (i = 0; i < classNames.length; i++) {
                  className = classNames[i];
                  if (self.hasClass(className)) {
                    self.removeClass(className);
                  } else {
                    self.addClass(className);
                  }
                }
              } else if (value === void 0 || type === "boolean") {
                className = getClass(this);
                if (className) {
                  dataPriv.set(this, "__className__", className);
                }
                if (this.setAttribute) {
                  this.setAttribute(
                    "class",
                    className || value === false ? "" : dataPriv.get(this, "__className__") || ""
                  );
                }
              }
            });
          },
          hasClass: function(selector2) {
            var className, elem, i = 0;
            className = " " + selector2 + " ";
            while (elem = this[i++]) {
              if (elem.nodeType === 1 && (" " + stripAndCollapse(getClass(elem)) + " ").indexOf(className) > -1) {
                return true;
              }
            }
            return false;
          }
        });
        var rreturn = /\r/g;
        jQuery.fn.extend({
          val: function(value) {
            var hooks, ret, valueIsFunction, elem = this[0];
            if (!arguments.length) {
              if (elem) {
                hooks = jQuery.valHooks[elem.type] || jQuery.valHooks[elem.nodeName.toLowerCase()];
                if (hooks && "get" in hooks && (ret = hooks.get(elem, "value")) !== void 0) {
                  return ret;
                }
                ret = elem.value;
                if (typeof ret === "string") {
                  return ret.replace(rreturn, "");
                }
                return ret == null ? "" : ret;
              }
              return;
            }
            valueIsFunction = isFunction(value);
            return this.each(function(i) {
              var val;
              if (this.nodeType !== 1) {
                return;
              }
              if (valueIsFunction) {
                val = value.call(this, i, jQuery(this).val());
              } else {
                val = value;
              }
              if (val == null) {
                val = "";
              } else if (typeof val === "number") {
                val += "";
              } else if (Array.isArray(val)) {
                val = jQuery.map(val, function(value2) {
                  return value2 == null ? "" : value2 + "";
                });
              }
              hooks = jQuery.valHooks[this.type] || jQuery.valHooks[this.nodeName.toLowerCase()];
              if (!hooks || !("set" in hooks) || hooks.set(this, val, "value") === void 0) {
                this.value = val;
              }
            });
          }
        });
        jQuery.extend({
          valHooks: {
            option: {
              get: function(elem) {
                var val = jQuery.find.attr(elem, "value");
                return val != null ? val : (
                  // Support: IE <=10 - 11 only
                  // option.text throws exceptions (trac-14686, trac-14858)
                  // Strip and collapse whitespace
                  // https://html.spec.whatwg.org/#strip-and-collapse-whitespace
                  stripAndCollapse(jQuery.text(elem))
                );
              }
            },
            select: {
              get: function(elem) {
                var value, option2, i, options = elem.options, index = elem.selectedIndex, one = elem.type === "select-one", values = one ? null : [], max = one ? index + 1 : options.length;
                if (index < 0) {
                  i = max;
                } else {
                  i = one ? index : 0;
                }
                for (; i < max; i++) {
                  option2 = options[i];
                  if ((option2.selected || i === index) && // Don't return options that are disabled or in a disabled optgroup
                  !option2.disabled && (!option2.parentNode.disabled || !nodeName(option2.parentNode, "optgroup"))) {
                    value = jQuery(option2).val();
                    if (one) {
                      return value;
                    }
                    values.push(value);
                  }
                }
                return values;
              },
              set: function(elem, value) {
                var optionSet, option2, options = elem.options, values = jQuery.makeArray(value), i = options.length;
                while (i--) {
                  option2 = options[i];
                  if (option2.selected = jQuery.inArray(jQuery.valHooks.option.get(option2), values) > -1) {
                    optionSet = true;
                  }
                }
                if (!optionSet) {
                  elem.selectedIndex = -1;
                }
                return values;
              }
            }
          }
        });
        jQuery.each(["radio", "checkbox"], function() {
          jQuery.valHooks[this] = {
            set: function(elem, value) {
              if (Array.isArray(value)) {
                return elem.checked = jQuery.inArray(jQuery(elem).val(), value) > -1;
              }
            }
          };
          if (!support.checkOn) {
            jQuery.valHooks[this].get = function(elem) {
              return elem.getAttribute("value") === null ? "on" : elem.value;
            };
          }
        });
        var location2 = window2.location;
        var nonce = { guid: Date.now() };
        var rquery = /\?/;
        jQuery.parseXML = function(data) {
          var xml, parserErrorElem;
          if (!data || typeof data !== "string") {
            return null;
          }
          try {
            xml = new window2.DOMParser().parseFromString(data, "text/xml");
          } catch (e) {
          }
          parserErrorElem = xml && xml.getElementsByTagName("parsererror")[0];
          if (!xml || parserErrorElem) {
            jQuery.error("Invalid XML: " + (parserErrorElem ? jQuery.map(parserErrorElem.childNodes, function(el) {
              return el.textContent;
            }).join("\n") : data));
          }
          return xml;
        };
        var rfocusMorph = /^(?:focusinfocus|focusoutblur)$/, stopPropagationCallback = function(e) {
          e.stopPropagation();
        };
        jQuery.extend(jQuery.event, {
          trigger: function(event, data, elem, onlyHandlers) {
            var i, cur, tmp, bubbleType, ontype, handle, special, lastElement, eventPath2 = [elem || document2], type = hasOwn.call(event, "type") ? event.type : event, namespaces = hasOwn.call(event, "namespace") ? event.namespace.split(".") : [];
            cur = lastElement = tmp = elem = elem || document2;
            if (elem.nodeType === 3 || elem.nodeType === 8) {
              return;
            }
            if (rfocusMorph.test(type + jQuery.event.triggered)) {
              return;
            }
            if (type.indexOf(".") > -1) {
              namespaces = type.split(".");
              type = namespaces.shift();
              namespaces.sort();
            }
            ontype = type.indexOf(":") < 0 && "on" + type;
            event = event[jQuery.expando] ? event : new jQuery.Event(type, typeof event === "object" && event);
            event.isTrigger = onlyHandlers ? 2 : 3;
            event.namespace = namespaces.join(".");
            event.rnamespace = event.namespace ? new RegExp("(^|\\.)" + namespaces.join("\\.(?:.*\\.|)") + "(\\.|$)") : null;
            event.result = void 0;
            if (!event.target) {
              event.target = elem;
            }
            data = data == null ? [event] : jQuery.makeArray(data, [event]);
            special = jQuery.event.special[type] || {};
            if (!onlyHandlers && special.trigger && special.trigger.apply(elem, data) === false) {
              return;
            }
            if (!onlyHandlers && !special.noBubble && !isWindow(elem)) {
              bubbleType = special.delegateType || type;
              if (!rfocusMorph.test(bubbleType + type)) {
                cur = cur.parentNode;
              }
              for (; cur; cur = cur.parentNode) {
                eventPath2.push(cur);
                tmp = cur;
              }
              if (tmp === (elem.ownerDocument || document2)) {
                eventPath2.push(tmp.defaultView || tmp.parentWindow || window2);
              }
            }
            i = 0;
            while ((cur = eventPath2[i++]) && !event.isPropagationStopped()) {
              lastElement = cur;
              event.type = i > 1 ? bubbleType : special.bindType || type;
              handle = (dataPriv.get(cur, "events") || /* @__PURE__ */ Object.create(null))[event.type] && dataPriv.get(cur, "handle");
              if (handle) {
                handle.apply(cur, data);
              }
              handle = ontype && cur[ontype];
              if (handle && handle.apply && acceptData(cur)) {
                event.result = handle.apply(cur, data);
                if (event.result === false) {
                  event.preventDefault();
                }
              }
            }
            event.type = type;
            if (!onlyHandlers && !event.isDefaultPrevented()) {
              if ((!special._default || special._default.apply(eventPath2.pop(), data) === false) && acceptData(elem)) {
                if (ontype && isFunction(elem[type]) && !isWindow(elem)) {
                  tmp = elem[ontype];
                  if (tmp) {
                    elem[ontype] = null;
                  }
                  jQuery.event.triggered = type;
                  if (event.isPropagationStopped()) {
                    lastElement.addEventListener(type, stopPropagationCallback);
                  }
                  elem[type]();
                  if (event.isPropagationStopped()) {
                    lastElement.removeEventListener(type, stopPropagationCallback);
                  }
                  jQuery.event.triggered = void 0;
                  if (tmp) {
                    elem[ontype] = tmp;
                  }
                }
              }
            }
            return event.result;
          },
          // Piggyback on a donor event to simulate a different one
          // Used only for `focus(in | out)` events
          simulate: function(type, elem, event) {
            var e = jQuery.extend(
              new jQuery.Event(),
              event,
              {
                type,
                isSimulated: true
              }
            );
            jQuery.event.trigger(e, null, elem);
          }
        });
        jQuery.fn.extend({
          trigger: function(type, data) {
            return this.each(function() {
              jQuery.event.trigger(type, data, this);
            });
          },
          triggerHandler: function(type, data) {
            var elem = this[0];
            if (elem) {
              return jQuery.event.trigger(type, data, elem, true);
            }
          }
        });
        var rbracket = /\[\]$/, rCRLF = /\r?\n/g, rsubmitterTypes = /^(?:submit|button|image|reset|file)$/i, rsubmittable = /^(?:input|select|textarea|keygen)/i;
        function buildParams(prefix, obj, traditional, add) {
          var name;
          if (Array.isArray(obj)) {
            jQuery.each(obj, function(i, v) {
              if (traditional || rbracket.test(prefix)) {
                add(prefix, v);
              } else {
                buildParams(
                  prefix + "[" + (typeof v === "object" && v != null ? i : "") + "]",
                  v,
                  traditional,
                  add
                );
              }
            });
          } else if (!traditional && toType(obj) === "object") {
            for (name in obj) {
              buildParams(prefix + "[" + name + "]", obj[name], traditional, add);
            }
          } else {
            add(prefix, obj);
          }
        }
        jQuery.param = function(a, traditional) {
          var prefix, s = [], add = function(key, valueOrFunction) {
            var value = isFunction(valueOrFunction) ? valueOrFunction() : valueOrFunction;
            s[s.length] = encodeURIComponent(key) + "=" + encodeURIComponent(value == null ? "" : value);
          };
          if (a == null) {
            return "";
          }
          if (Array.isArray(a) || a.jquery && !jQuery.isPlainObject(a)) {
            jQuery.each(a, function() {
              add(this.name, this.value);
            });
          } else {
            for (prefix in a) {
              buildParams(prefix, a[prefix], traditional, add);
            }
          }
          return s.join("&");
        };
        jQuery.fn.extend({
          serialize: function() {
            return jQuery.param(this.serializeArray());
          },
          serializeArray: function() {
            return this.map(function() {
              var elements = jQuery.prop(this, "elements");
              return elements ? jQuery.makeArray(elements) : this;
            }).filter(function() {
              var type = this.type;
              return this.name && !jQuery(this).is(":disabled") && rsubmittable.test(this.nodeName) && !rsubmitterTypes.test(type) && (this.checked || !rcheckableType.test(type));
            }).map(function(_i, elem) {
              var val = jQuery(this).val();
              if (val == null) {
                return null;
              }
              if (Array.isArray(val)) {
                return jQuery.map(val, function(val2) {
                  return { name: elem.name, value: val2.replace(rCRLF, "\r\n") };
                });
              }
              return { name: elem.name, value: val.replace(rCRLF, "\r\n") };
            }).get();
          }
        });
        var r20 = /%20/g, rhash = /#.*$/, rantiCache = /([?&])_=[^&]*/, rheaders = /^(.*?):[ \t]*([^\r\n]*)$/mg, rlocalProtocol = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/, rnoContent = /^(?:GET|HEAD)$/, rprotocol = /^\/\//, prefilters = {}, transports = {}, allTypes = "*/".concat("*"), originAnchor = document2.createElement("a");
        originAnchor.href = location2.href;
        function addToPrefiltersOrTransports(structure) {
          return function(dataTypeExpression, func) {
            if (typeof dataTypeExpression !== "string") {
              func = dataTypeExpression;
              dataTypeExpression = "*";
            }
            var dataType, i = 0, dataTypes = dataTypeExpression.toLowerCase().match(rnothtmlwhite) || [];
            if (isFunction(func)) {
              while (dataType = dataTypes[i++]) {
                if (dataType[0] === "+") {
                  dataType = dataType.slice(1) || "*";
                  (structure[dataType] = structure[dataType] || []).unshift(func);
                } else {
                  (structure[dataType] = structure[dataType] || []).push(func);
                }
              }
            }
          };
        }
        function inspectPrefiltersOrTransports(structure, options, originalOptions, jqXHR) {
          var inspected = {}, seekingTransport = structure === transports;
          function inspect(dataType) {
            var selected;
            inspected[dataType] = true;
            jQuery.each(structure[dataType] || [], function(_, prefilterOrFactory) {
              var dataTypeOrTransport = prefilterOrFactory(options, originalOptions, jqXHR);
              if (typeof dataTypeOrTransport === "string" && !seekingTransport && !inspected[dataTypeOrTransport]) {
                options.dataTypes.unshift(dataTypeOrTransport);
                inspect(dataTypeOrTransport);
                return false;
              } else if (seekingTransport) {
                return !(selected = dataTypeOrTransport);
              }
            });
            return selected;
          }
          return inspect(options.dataTypes[0]) || !inspected["*"] && inspect("*");
        }
        function ajaxExtend(target, src) {
          var key, deep, flatOptions = jQuery.ajaxSettings.flatOptions || {};
          for (key in src) {
            if (src[key] !== void 0) {
              (flatOptions[key] ? target : deep || (deep = {}))[key] = src[key];
            }
          }
          if (deep) {
            jQuery.extend(true, target, deep);
          }
          return target;
        }
        function ajaxHandleResponses(s, jqXHR, responses) {
          var ct, type, finalDataType, firstDataType, contents = s.contents, dataTypes = s.dataTypes;
          while (dataTypes[0] === "*") {
            dataTypes.shift();
            if (ct === void 0) {
              ct = s.mimeType || jqXHR.getResponseHeader("Content-Type");
            }
          }
          if (ct) {
            for (type in contents) {
              if (contents[type] && contents[type].test(ct)) {
                dataTypes.unshift(type);
                break;
              }
            }
          }
          if (dataTypes[0] in responses) {
            finalDataType = dataTypes[0];
          } else {
            for (type in responses) {
              if (!dataTypes[0] || s.converters[type + " " + dataTypes[0]]) {
                finalDataType = type;
                break;
              }
              if (!firstDataType) {
                firstDataType = type;
              }
            }
            finalDataType = finalDataType || firstDataType;
          }
          if (finalDataType) {
            if (finalDataType !== dataTypes[0]) {
              dataTypes.unshift(finalDataType);
            }
            return responses[finalDataType];
          }
        }
        function ajaxConvert(s, response, jqXHR, isSuccess) {
          var conv2, current, conv, tmp, prev2, converters = {}, dataTypes = s.dataTypes.slice();
          if (dataTypes[1]) {
            for (conv in s.converters) {
              converters[conv.toLowerCase()] = s.converters[conv];
            }
          }
          current = dataTypes.shift();
          while (current) {
            if (s.responseFields[current]) {
              jqXHR[s.responseFields[current]] = response;
            }
            if (!prev2 && isSuccess && s.dataFilter) {
              response = s.dataFilter(response, s.dataType);
            }
            prev2 = current;
            current = dataTypes.shift();
            if (current) {
              if (current === "*") {
                current = prev2;
              } else if (prev2 !== "*" && prev2 !== current) {
                conv = converters[prev2 + " " + current] || converters["* " + current];
                if (!conv) {
                  for (conv2 in converters) {
                    tmp = conv2.split(" ");
                    if (tmp[1] === current) {
                      conv = converters[prev2 + " " + tmp[0]] || converters["* " + tmp[0]];
                      if (conv) {
                        if (conv === true) {
                          conv = converters[conv2];
                        } else if (converters[conv2] !== true) {
                          current = tmp[0];
                          dataTypes.unshift(tmp[1]);
                        }
                        break;
                      }
                    }
                  }
                }
                if (conv !== true) {
                  if (conv && s.throws) {
                    response = conv(response);
                  } else {
                    try {
                      response = conv(response);
                    } catch (e) {
                      return {
                        state: "parsererror",
                        error: conv ? e : "No conversion from " + prev2 + " to " + current
                      };
                    }
                  }
                }
              }
            }
          }
          return { state: "success", data: response };
        }
        jQuery.extend({
          // Counter for holding the number of active queries
          active: 0,
          // Last-Modified header cache for next request
          lastModified: {},
          etag: {},
          ajaxSettings: {
            url: location2.href,
            type: "GET",
            isLocal: rlocalProtocol.test(location2.protocol),
            global: true,
            processData: true,
            async: true,
            contentType: "application/x-www-form-urlencoded; charset=UTF-8",
            /*
            timeout: 0,
            data: null,
            dataType: null,
            username: null,
            password: null,
            cache: null,
            throws: false,
            traditional: false,
            headers: {},
            */
            accepts: {
              "*": allTypes,
              text: "text/plain",
              html: "text/html",
              xml: "application/xml, text/xml",
              json: "application/json, text/javascript"
            },
            contents: {
              xml: /\bxml\b/,
              html: /\bhtml/,
              json: /\bjson\b/
            },
            responseFields: {
              xml: "responseXML",
              text: "responseText",
              json: "responseJSON"
            },
            // Data converters
            // Keys separate source (or catchall "*") and destination types with a single space
            converters: {
              // Convert anything to text
              "* text": String,
              // Text to html (true = no transformation)
              "text html": true,
              // Evaluate text as a json expression
              "text json": JSON.parse,
              // Parse text as xml
              "text xml": jQuery.parseXML
            },
            // For options that shouldn't be deep extended:
            // you can add your own custom options here if
            // and when you create one that shouldn't be
            // deep extended (see ajaxExtend)
            flatOptions: {
              url: true,
              context: true
            }
          },
          // Creates a full fledged settings object into target
          // with both ajaxSettings and settings fields.
          // If target is omitted, writes into ajaxSettings.
          ajaxSetup: function(target, settings) {
            return settings ? (
              // Building a settings object
              ajaxExtend(ajaxExtend(target, jQuery.ajaxSettings), settings)
            ) : (
              // Extending ajaxSettings
              ajaxExtend(jQuery.ajaxSettings, target)
            );
          },
          ajaxPrefilter: addToPrefiltersOrTransports(prefilters),
          ajaxTransport: addToPrefiltersOrTransports(transports),
          // Main method
          ajax: function(url, options) {
            if (typeof url === "object") {
              options = url;
              url = void 0;
            }
            options = options || {};
            var transport, cacheURL, responseHeadersString, responseHeaders, timeoutTimer, urlAnchor, completed2, fireGlobals, i, uncached, s = jQuery.ajaxSetup({}, options), callbackContext = s.context || s, globalEventContext = s.context && (callbackContext.nodeType || callbackContext.jquery) ? jQuery(callbackContext) : jQuery.event, deferred = jQuery.Deferred(), completeDeferred = jQuery.Callbacks("once memory"), statusCode = s.statusCode || {}, requestHeaders = {}, requestHeadersNames = {}, strAbort = "canceled", jqXHR = {
              readyState: 0,
              // Builds headers hashtable if needed
              getResponseHeader: function(key) {
                var match;
                if (completed2) {
                  if (!responseHeaders) {
                    responseHeaders = {};
                    while (match = rheaders.exec(responseHeadersString)) {
                      responseHeaders[match[1].toLowerCase() + " "] = (responseHeaders[match[1].toLowerCase() + " "] || []).concat(match[2]);
                    }
                  }
                  match = responseHeaders[key.toLowerCase() + " "];
                }
                return match == null ? null : match.join(", ");
              },
              // Raw string
              getAllResponseHeaders: function() {
                return completed2 ? responseHeadersString : null;
              },
              // Caches the header
              setRequestHeader: function(name, value) {
                if (completed2 == null) {
                  name = requestHeadersNames[name.toLowerCase()] = requestHeadersNames[name.toLowerCase()] || name;
                  requestHeaders[name] = value;
                }
                return this;
              },
              // Overrides response content-type header
              overrideMimeType: function(type) {
                if (completed2 == null) {
                  s.mimeType = type;
                }
                return this;
              },
              // Status-dependent callbacks
              statusCode: function(map) {
                var code;
                if (map) {
                  if (completed2) {
                    jqXHR.always(map[jqXHR.status]);
                  } else {
                    for (code in map) {
                      statusCode[code] = [statusCode[code], map[code]];
                    }
                  }
                }
                return this;
              },
              // Cancel the request
              abort: function(statusText) {
                var finalText = statusText || strAbort;
                if (transport) {
                  transport.abort(finalText);
                }
                done(0, finalText);
                return this;
              }
            };
            deferred.promise(jqXHR);
            s.url = ((url || s.url || location2.href) + "").replace(rprotocol, location2.protocol + "//");
            s.type = options.method || options.type || s.method || s.type;
            s.dataTypes = (s.dataType || "*").toLowerCase().match(rnothtmlwhite) || [""];
            if (s.crossDomain == null) {
              urlAnchor = document2.createElement("a");
              try {
                urlAnchor.href = s.url;
                urlAnchor.href = urlAnchor.href;
                s.crossDomain = originAnchor.protocol + "//" + originAnchor.host !== urlAnchor.protocol + "//" + urlAnchor.host;
              } catch (e) {
                s.crossDomain = true;
              }
            }
            if (s.data && s.processData && typeof s.data !== "string") {
              s.data = jQuery.param(s.data, s.traditional);
            }
            inspectPrefiltersOrTransports(prefilters, s, options, jqXHR);
            if (completed2) {
              return jqXHR;
            }
            fireGlobals = jQuery.event && s.global;
            if (fireGlobals && jQuery.active++ === 0) {
              jQuery.event.trigger("ajaxStart");
            }
            s.type = s.type.toUpperCase();
            s.hasContent = !rnoContent.test(s.type);
            cacheURL = s.url.replace(rhash, "");
            if (!s.hasContent) {
              uncached = s.url.slice(cacheURL.length);
              if (s.data && (s.processData || typeof s.data === "string")) {
                cacheURL += (rquery.test(cacheURL) ? "&" : "?") + s.data;
                delete s.data;
              }
              if (s.cache === false) {
                cacheURL = cacheURL.replace(rantiCache, "$1");
                uncached = (rquery.test(cacheURL) ? "&" : "?") + "_=" + nonce.guid++ + uncached;
              }
              s.url = cacheURL + uncached;
            } else if (s.data && s.processData && (s.contentType || "").indexOf("application/x-www-form-urlencoded") === 0) {
              s.data = s.data.replace(r20, "+");
            }
            if (s.ifModified) {
              if (jQuery.lastModified[cacheURL]) {
                jqXHR.setRequestHeader("If-Modified-Since", jQuery.lastModified[cacheURL]);
              }
              if (jQuery.etag[cacheURL]) {
                jqXHR.setRequestHeader("If-None-Match", jQuery.etag[cacheURL]);
              }
            }
            if (s.data && s.hasContent && s.contentType !== false || options.contentType) {
              jqXHR.setRequestHeader("Content-Type", s.contentType);
            }
            jqXHR.setRequestHeader(
              "Accept",
              s.dataTypes[0] && s.accepts[s.dataTypes[0]] ? s.accepts[s.dataTypes[0]] + (s.dataTypes[0] !== "*" ? ", " + allTypes + "; q=0.01" : "") : s.accepts["*"]
            );
            for (i in s.headers) {
              jqXHR.setRequestHeader(i, s.headers[i]);
            }
            if (s.beforeSend && (s.beforeSend.call(callbackContext, jqXHR, s) === false || completed2)) {
              return jqXHR.abort();
            }
            strAbort = "abort";
            completeDeferred.add(s.complete);
            jqXHR.done(s.success);
            jqXHR.fail(s.error);
            transport = inspectPrefiltersOrTransports(transports, s, options, jqXHR);
            if (!transport) {
              done(-1, "No Transport");
            } else {
              jqXHR.readyState = 1;
              if (fireGlobals) {
                globalEventContext.trigger("ajaxSend", [jqXHR, s]);
              }
              if (completed2) {
                return jqXHR;
              }
              if (s.async && s.timeout > 0) {
                timeoutTimer = window2.setTimeout(function() {
                  jqXHR.abort("timeout");
                }, s.timeout);
              }
              try {
                completed2 = false;
                transport.send(requestHeaders, done);
              } catch (e) {
                if (completed2) {
                  throw e;
                }
                done(-1, e);
              }
            }
            function done(status2, nativeStatusText, responses, headers2) {
              var isSuccess, success, error, response, modified, statusText = nativeStatusText;
              if (completed2) {
                return;
              }
              completed2 = true;
              if (timeoutTimer) {
                window2.clearTimeout(timeoutTimer);
              }
              transport = void 0;
              responseHeadersString = headers2 || "";
              jqXHR.readyState = status2 > 0 ? 4 : 0;
              isSuccess = status2 >= 200 && status2 < 300 || status2 === 304;
              if (responses) {
                response = ajaxHandleResponses(s, jqXHR, responses);
              }
              if (!isSuccess && jQuery.inArray("script", s.dataTypes) > -1 && jQuery.inArray("json", s.dataTypes) < 0) {
                s.converters["text script"] = function() {
                };
              }
              response = ajaxConvert(s, response, jqXHR, isSuccess);
              if (isSuccess) {
                if (s.ifModified) {
                  modified = jqXHR.getResponseHeader("Last-Modified");
                  if (modified) {
                    jQuery.lastModified[cacheURL] = modified;
                  }
                  modified = jqXHR.getResponseHeader("etag");
                  if (modified) {
                    jQuery.etag[cacheURL] = modified;
                  }
                }
                if (status2 === 204 || s.type === "HEAD") {
                  statusText = "nocontent";
                } else if (status2 === 304) {
                  statusText = "notmodified";
                } else {
                  statusText = response.state;
                  success = response.data;
                  error = response.error;
                  isSuccess = !error;
                }
              } else {
                error = statusText;
                if (status2 || !statusText) {
                  statusText = "error";
                  if (status2 < 0) {
                    status2 = 0;
                  }
                }
              }
              jqXHR.status = status2;
              jqXHR.statusText = (nativeStatusText || statusText) + "";
              if (isSuccess) {
                deferred.resolveWith(callbackContext, [success, statusText, jqXHR]);
              } else {
                deferred.rejectWith(callbackContext, [jqXHR, statusText, error]);
              }
              jqXHR.statusCode(statusCode);
              statusCode = void 0;
              if (fireGlobals) {
                globalEventContext.trigger(
                  isSuccess ? "ajaxSuccess" : "ajaxError",
                  [jqXHR, s, isSuccess ? success : error]
                );
              }
              completeDeferred.fireWith(callbackContext, [jqXHR, statusText]);
              if (fireGlobals) {
                globalEventContext.trigger("ajaxComplete", [jqXHR, s]);
                if (!--jQuery.active) {
                  jQuery.event.trigger("ajaxStop");
                }
              }
            }
            return jqXHR;
          },
          getJSON: function(url, data, callback) {
            return jQuery.get(url, data, callback, "json");
          },
          getScript: function(url, callback) {
            return jQuery.get(url, void 0, callback, "script");
          }
        });
        jQuery.each(["get", "post"], function(_i, method) {
          jQuery[method] = function(url, data, callback, type) {
            if (isFunction(data)) {
              type = type || callback;
              callback = data;
              data = void 0;
            }
            return jQuery.ajax(jQuery.extend({
              url,
              type: method,
              dataType: type,
              data,
              success: callback
            }, jQuery.isPlainObject(url) && url));
          };
        });
        jQuery.ajaxPrefilter(function(s) {
          var i;
          for (i in s.headers) {
            if (i.toLowerCase() === "content-type") {
              s.contentType = s.headers[i] || "";
            }
          }
        });
        jQuery._evalUrl = function(url, options, doc) {
          return jQuery.ajax({
            url,
            // Make this explicit, since user can override this through ajaxSetup (trac-11264)
            type: "GET",
            dataType: "script",
            cache: true,
            async: false,
            global: false,
            // Only evaluate the response if it is successful (gh-4126)
            // dataFilter is not invoked for failure responses, so using it instead
            // of the default converter is kludgy but it works.
            converters: {
              "text script": function() {
              }
            },
            dataFilter: function(response) {
              jQuery.globalEval(response, options, doc);
            }
          });
        };
        jQuery.fn.extend({
          wrapAll: function(html) {
            var wrap2;
            if (this[0]) {
              if (isFunction(html)) {
                html = html.call(this[0]);
              }
              wrap2 = jQuery(html, this[0].ownerDocument).eq(0).clone(true);
              if (this[0].parentNode) {
                wrap2.insertBefore(this[0]);
              }
              wrap2.map(function() {
                var elem = this;
                while (elem.firstElementChild) {
                  elem = elem.firstElementChild;
                }
                return elem;
              }).append(this);
            }
            return this;
          },
          wrapInner: function(html) {
            if (isFunction(html)) {
              return this.each(function(i) {
                jQuery(this).wrapInner(html.call(this, i));
              });
            }
            return this.each(function() {
              var self = jQuery(this), contents = self.contents();
              if (contents.length) {
                contents.wrapAll(html);
              } else {
                self.append(html);
              }
            });
          },
          wrap: function(html) {
            var htmlIsFunction = isFunction(html);
            return this.each(function(i) {
              jQuery(this).wrapAll(htmlIsFunction ? html.call(this, i) : html);
            });
          },
          unwrap: function(selector2) {
            this.parent(selector2).not("body").each(function() {
              jQuery(this).replaceWith(this.childNodes);
            });
            return this;
          }
        });
        jQuery.expr.pseudos.hidden = function(elem) {
          return !jQuery.expr.pseudos.visible(elem);
        };
        jQuery.expr.pseudos.visible = function(elem) {
          return !!(elem.offsetWidth || elem.offsetHeight || elem.getClientRects().length);
        };
        jQuery.ajaxSettings.xhr = function() {
          try {
            return new window2.XMLHttpRequest();
          } catch (e) {
          }
        };
        var xhrSuccessStatus = {
          // File protocol always yields status code 0, assume 200
          0: 200,
          // Support: IE <=9 only
          // trac-1450: sometimes IE returns 1223 when it should be 204
          1223: 204
        }, xhrSupported = jQuery.ajaxSettings.xhr();
        support.cors = !!xhrSupported && "withCredentials" in xhrSupported;
        support.ajax = xhrSupported = !!xhrSupported;
        jQuery.ajaxTransport(function(options) {
          var callback, errorCallback;
          if (support.cors || xhrSupported && !options.crossDomain) {
            return {
              send: function(headers2, complete) {
                var i, xhr2 = options.xhr();
                xhr2.open(
                  options.type,
                  options.url,
                  options.async,
                  options.username,
                  options.password
                );
                if (options.xhrFields) {
                  for (i in options.xhrFields) {
                    xhr2[i] = options.xhrFields[i];
                  }
                }
                if (options.mimeType && xhr2.overrideMimeType) {
                  xhr2.overrideMimeType(options.mimeType);
                }
                if (!options.crossDomain && !headers2["X-Requested-With"]) {
                  headers2["X-Requested-With"] = "XMLHttpRequest";
                }
                for (i in headers2) {
                  xhr2.setRequestHeader(i, headers2[i]);
                }
                callback = function(type) {
                  return function() {
                    if (callback) {
                      callback = errorCallback = xhr2.onload = xhr2.onerror = xhr2.onabort = xhr2.ontimeout = xhr2.onreadystatechange = null;
                      if (type === "abort") {
                        xhr2.abort();
                      } else if (type === "error") {
                        if (typeof xhr2.status !== "number") {
                          complete(0, "error");
                        } else {
                          complete(
                            // File: protocol always yields status 0; see trac-8605, trac-14207
                            xhr2.status,
                            xhr2.statusText
                          );
                        }
                      } else {
                        complete(
                          xhrSuccessStatus[xhr2.status] || xhr2.status,
                          xhr2.statusText,
                          // Support: IE <=9 only
                          // IE9 has no XHR2 but throws on binary (trac-11426)
                          // For XHR2 non-text, let the caller handle it (gh-2498)
                          (xhr2.responseType || "text") !== "text" || typeof xhr2.responseText !== "string" ? { binary: xhr2.response } : { text: xhr2.responseText },
                          xhr2.getAllResponseHeaders()
                        );
                      }
                    }
                  };
                };
                xhr2.onload = callback();
                errorCallback = xhr2.onerror = xhr2.ontimeout = callback("error");
                if (xhr2.onabort !== void 0) {
                  xhr2.onabort = errorCallback;
                } else {
                  xhr2.onreadystatechange = function() {
                    if (xhr2.readyState === 4) {
                      window2.setTimeout(function() {
                        if (callback) {
                          errorCallback();
                        }
                      });
                    }
                  };
                }
                callback = callback("abort");
                try {
                  xhr2.send(options.hasContent && options.data || null);
                } catch (e) {
                  if (callback) {
                    throw e;
                  }
                }
              },
              abort: function() {
                if (callback) {
                  callback();
                }
              }
            };
          }
        });
        jQuery.ajaxPrefilter(function(s) {
          if (s.crossDomain) {
            s.contents.script = false;
          }
        });
        jQuery.ajaxSetup({
          accepts: {
            script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
          },
          contents: {
            script: /\b(?:java|ecma)script\b/
          },
          converters: {
            "text script": function(text) {
              jQuery.globalEval(text);
              return text;
            }
          }
        });
        jQuery.ajaxPrefilter("script", function(s) {
          if (s.cache === void 0) {
            s.cache = false;
          }
          if (s.crossDomain) {
            s.type = "GET";
          }
        });
        jQuery.ajaxTransport("script", function(s) {
          if (s.crossDomain || s.scriptAttrs) {
            var script, callback;
            return {
              send: function(_, complete) {
                script = jQuery("<script>").attr(s.scriptAttrs || {}).prop({ charset: s.scriptCharset, src: s.url }).on("load error", callback = function(evt) {
                  script.remove();
                  callback = null;
                  if (evt) {
                    complete(evt.type === "error" ? 404 : 200, evt.type);
                  }
                });
                document2.head.appendChild(script[0]);
              },
              abort: function() {
                if (callback) {
                  callback();
                }
              }
            };
          }
        });
        var oldCallbacks = [], rjsonp = /(=)\?(?=&|$)|\?\?/;
        jQuery.ajaxSetup({
          jsonp: "callback",
          jsonpCallback: function() {
            var callback = oldCallbacks.pop() || jQuery.expando + "_" + nonce.guid++;
            this[callback] = true;
            return callback;
          }
        });
        jQuery.ajaxPrefilter("json jsonp", function(s, originalSettings, jqXHR) {
          var callbackName, overwritten, responseContainer, jsonProp = s.jsonp !== false && (rjsonp.test(s.url) ? "url" : typeof s.data === "string" && (s.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 && rjsonp.test(s.data) && "data");
          if (jsonProp || s.dataTypes[0] === "jsonp") {
            callbackName = s.jsonpCallback = isFunction(s.jsonpCallback) ? s.jsonpCallback() : s.jsonpCallback;
            if (jsonProp) {
              s[jsonProp] = s[jsonProp].replace(rjsonp, "$1" + callbackName);
            } else if (s.jsonp !== false) {
              s.url += (rquery.test(s.url) ? "&" : "?") + s.jsonp + "=" + callbackName;
            }
            s.converters["script json"] = function() {
              if (!responseContainer) {
                jQuery.error(callbackName + " was not called");
              }
              return responseContainer[0];
            };
            s.dataTypes[0] = "json";
            overwritten = window2[callbackName];
            window2[callbackName] = function() {
              responseContainer = arguments;
            };
            jqXHR.always(function() {
              if (overwritten === void 0) {
                jQuery(window2).removeProp(callbackName);
              } else {
                window2[callbackName] = overwritten;
              }
              if (s[callbackName]) {
                s.jsonpCallback = originalSettings.jsonpCallback;
                oldCallbacks.push(callbackName);
              }
              if (responseContainer && isFunction(overwritten)) {
                overwritten(responseContainer[0]);
              }
              responseContainer = overwritten = void 0;
            });
            return "script";
          }
        });
        support.createHTMLDocument = (function() {
          var body = document2.implementation.createHTMLDocument("").body;
          body.innerHTML = "<form></form><form></form>";
          return body.childNodes.length === 2;
        })();
        jQuery.parseHTML = function(data, context, keepScripts) {
          if (typeof data !== "string") {
            return [];
          }
          if (typeof context === "boolean") {
            keepScripts = context;
            context = false;
          }
          var base, parsed, scripts;
          if (!context) {
            if (support.createHTMLDocument) {
              context = document2.implementation.createHTMLDocument("");
              base = context.createElement("base");
              base.href = document2.location.href;
              context.head.appendChild(base);
            } else {
              context = document2;
            }
          }
          parsed = rsingleTag.exec(data);
          scripts = !keepScripts && [];
          if (parsed) {
            return [context.createElement(parsed[1])];
          }
          parsed = buildFragment([data], context, scripts);
          if (scripts && scripts.length) {
            jQuery(scripts).remove();
          }
          return jQuery.merge([], parsed.childNodes);
        };
        jQuery.fn.load = function(url, params, callback) {
          var selector2, type, response, self = this, off = url.indexOf(" ");
          if (off > -1) {
            selector2 = stripAndCollapse(url.slice(off));
            url = url.slice(0, off);
          }
          if (isFunction(params)) {
            callback = params;
            params = void 0;
          } else if (params && typeof params === "object") {
            type = "POST";
          }
          if (self.length > 0) {
            jQuery.ajax({
              url,
              // If "type" variable is undefined, then "GET" method will be used.
              // Make value of this field explicit since
              // user can override it through ajaxSetup method
              type: type || "GET",
              dataType: "html",
              data: params
            }).done(function(responseText) {
              response = arguments;
              self.html(selector2 ? (
                // If a selector was specified, locate the right elements in a dummy div
                // Exclude scripts to avoid IE 'Permission Denied' errors
                jQuery("<div>").append(jQuery.parseHTML(responseText)).find(selector2)
              ) : (
                // Otherwise use the full result
                responseText
              ));
            }).always(callback && function(jqXHR, status2) {
              self.each(function() {
                callback.apply(this, response || [jqXHR.responseText, status2, jqXHR]);
              });
            });
          }
          return this;
        };
        jQuery.expr.pseudos.animated = function(elem) {
          return jQuery.grep(jQuery.timers, function(fn) {
            return elem === fn.elem;
          }).length;
        };
        jQuery.offset = {
          setOffset: function(elem, options, i) {
            var curPosition, curLeft, curCSSTop, curTop, curOffset, curCSSLeft, calculatePosition, position = jQuery.css(elem, "position"), curElem = jQuery(elem), props = {};
            if (position === "static") {
              elem.style.position = "relative";
            }
            curOffset = curElem.offset();
            curCSSTop = jQuery.css(elem, "top");
            curCSSLeft = jQuery.css(elem, "left");
            calculatePosition = (position === "absolute" || position === "fixed") && (curCSSTop + curCSSLeft).indexOf("auto") > -1;
            if (calculatePosition) {
              curPosition = curElem.position();
              curTop = curPosition.top;
              curLeft = curPosition.left;
            } else {
              curTop = parseFloat(curCSSTop) || 0;
              curLeft = parseFloat(curCSSLeft) || 0;
            }
            if (isFunction(options)) {
              options = options.call(elem, i, jQuery.extend({}, curOffset));
            }
            if (options.top != null) {
              props.top = options.top - curOffset.top + curTop;
            }
            if (options.left != null) {
              props.left = options.left - curOffset.left + curLeft;
            }
            if ("using" in options) {
              options.using.call(elem, props);
            } else {
              curElem.css(props);
            }
          }
        };
        jQuery.fn.extend({
          // offset() relates an element's border box to the document origin
          offset: function(options) {
            if (arguments.length) {
              return options === void 0 ? this : this.each(function(i) {
                jQuery.offset.setOffset(this, options, i);
              });
            }
            var rect, win, elem = this[0];
            if (!elem) {
              return;
            }
            if (!elem.getClientRects().length) {
              return { top: 0, left: 0 };
            }
            rect = elem.getBoundingClientRect();
            win = elem.ownerDocument.defaultView;
            return {
              top: rect.top + win.pageYOffset,
              left: rect.left + win.pageXOffset
            };
          },
          // position() relates an element's margin box to its offset parent's padding box
          // This corresponds to the behavior of CSS absolute positioning
          position: function() {
            if (!this[0]) {
              return;
            }
            var offsetParent, offset, doc, elem = this[0], parentOffset = { top: 0, left: 0 };
            if (jQuery.css(elem, "position") === "fixed") {
              offset = elem.getBoundingClientRect();
            } else {
              offset = this.offset();
              doc = elem.ownerDocument;
              offsetParent = elem.offsetParent || doc.documentElement;
              while (offsetParent && (offsetParent === doc.body || offsetParent === doc.documentElement) && jQuery.css(offsetParent, "position") === "static") {
                offsetParent = offsetParent.parentNode;
              }
              if (offsetParent && offsetParent !== elem && offsetParent.nodeType === 1) {
                parentOffset = jQuery(offsetParent).offset();
                parentOffset.top += jQuery.css(offsetParent, "borderTopWidth", true);
                parentOffset.left += jQuery.css(offsetParent, "borderLeftWidth", true);
              }
            }
            return {
              top: offset.top - parentOffset.top - jQuery.css(elem, "marginTop", true),
              left: offset.left - parentOffset.left - jQuery.css(elem, "marginLeft", true)
            };
          },
          // This method will return documentElement in the following cases:
          // 1) For the element inside the iframe without offsetParent, this method will return
          //    documentElement of the parent window
          // 2) For the hidden or detached element
          // 3) For body or html element, i.e. in case of the html node - it will return itself
          //
          // but those exceptions were never presented as a real life use-cases
          // and might be considered as more preferable results.
          //
          // This logic, however, is not guaranteed and can change at any point in the future
          offsetParent: function() {
            return this.map(function() {
              var offsetParent = this.offsetParent;
              while (offsetParent && jQuery.css(offsetParent, "position") === "static") {
                offsetParent = offsetParent.offsetParent;
              }
              return offsetParent || documentElement;
            });
          }
        });
        jQuery.each({ scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function(method, prop2) {
          var top = "pageYOffset" === prop2;
          jQuery.fn[method] = function(val) {
            return access(this, function(elem, method2, val2) {
              var win;
              if (isWindow(elem)) {
                win = elem;
              } else if (elem.nodeType === 9) {
                win = elem.defaultView;
              }
              if (val2 === void 0) {
                return win ? win[prop2] : elem[method2];
              }
              if (win) {
                win.scrollTo(
                  !top ? val2 : win.pageXOffset,
                  top ? val2 : win.pageYOffset
                );
              } else {
                elem[method2] = val2;
              }
            }, method, val, arguments.length);
          };
        });
        jQuery.each(["top", "left"], function(_i, prop2) {
          jQuery.cssHooks[prop2] = addGetHookIf(
            support.pixelPosition,
            function(elem, computed) {
              if (computed) {
                computed = curCSS(elem, prop2);
                return rnumnonpx.test(computed) ? jQuery(elem).position()[prop2] + "px" : computed;
              }
            }
          );
        });
        jQuery.each({ Height: "height", Width: "width" }, function(name, type) {
          jQuery.each({
            padding: "inner" + name,
            content: type,
            "": "outer" + name
          }, function(defaultExtra, funcName) {
            jQuery.fn[funcName] = function(margin, value) {
              var chainable = arguments.length && (defaultExtra || typeof margin !== "boolean"), extra = defaultExtra || (margin === true || value === true ? "margin" : "border");
              return access(this, function(elem, type2, value2) {
                var doc;
                if (isWindow(elem)) {
                  return funcName.indexOf("outer") === 0 ? elem["inner" + name] : elem.document.documentElement["client" + name];
                }
                if (elem.nodeType === 9) {
                  doc = elem.documentElement;
                  return Math.max(
                    elem.body["scroll" + name],
                    doc["scroll" + name],
                    elem.body["offset" + name],
                    doc["offset" + name],
                    doc["client" + name]
                  );
                }
                return value2 === void 0 ? (
                  // Get width or height on the element, requesting but not forcing parseFloat
                  jQuery.css(elem, type2, extra)
                ) : (
                  // Set width or height on the element
                  jQuery.style(elem, type2, value2, extra)
                );
              }, type, chainable ? margin : void 0, chainable);
            };
          });
        });
        jQuery.each([
          "ajaxStart",
          "ajaxStop",
          "ajaxComplete",
          "ajaxError",
          "ajaxSuccess",
          "ajaxSend"
        ], function(_i, type) {
          jQuery.fn[type] = function(fn) {
            return this.on(type, fn);
          };
        });
        jQuery.fn.extend({
          bind: function(types, data, fn) {
            return this.on(types, null, data, fn);
          },
          unbind: function(types, fn) {
            return this.off(types, null, fn);
          },
          delegate: function(selector2, types, data, fn) {
            return this.on(types, selector2, data, fn);
          },
          undelegate: function(selector2, types, fn) {
            return arguments.length === 1 ? this.off(selector2, "**") : this.off(types, selector2 || "**", fn);
          },
          hover: function(fnOver, fnOut) {
            return this.on("mouseenter", fnOver).on("mouseleave", fnOut || fnOver);
          }
        });
        jQuery.each(
          "blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
          function(_i, name) {
            jQuery.fn[name] = function(data, fn) {
              return arguments.length > 0 ? this.on(name, null, data, fn) : this.trigger(name);
            };
          }
        );
        var rtrim = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;
        jQuery.proxy = function(fn, context) {
          var tmp, args, proxy;
          if (typeof context === "string") {
            tmp = fn[context];
            context = fn;
            fn = tmp;
          }
          if (!isFunction(fn)) {
            return void 0;
          }
          args = slice.call(arguments, 2);
          proxy = function() {
            return fn.apply(context || this, args.concat(slice.call(arguments)));
          };
          proxy.guid = fn.guid = fn.guid || jQuery.guid++;
          return proxy;
        };
        jQuery.holdReady = function(hold) {
          if (hold) {
            jQuery.readyWait++;
          } else {
            jQuery.ready(true);
          }
        };
        jQuery.isArray = Array.isArray;
        jQuery.parseJSON = JSON.parse;
        jQuery.nodeName = nodeName;
        jQuery.isFunction = isFunction;
        jQuery.isWindow = isWindow;
        jQuery.camelCase = camelCase;
        jQuery.type = toType;
        jQuery.now = Date.now;
        jQuery.isNumeric = function(obj) {
          var type = jQuery.type(obj);
          return (type === "number" || type === "string") && // parseFloat NaNs numeric-cast false positives ("")
          // ...but misinterprets leading-number strings, particularly hex literals ("0x...")
          // subtraction forces infinities to NaN
          !isNaN(obj - parseFloat(obj));
        };
        jQuery.trim = function(text) {
          return text == null ? "" : (text + "").replace(rtrim, "$1");
        };
        if (typeof define === "function" && define.amd) {
          define("jquery", [], function() {
            return jQuery;
          });
        }
        var _jQuery = window2.jQuery, _$ = window2.$;
        jQuery.noConflict = function(deep) {
          if (window2.$ === jQuery) {
            window2.$ = _$;
          }
          if (deep && window2.jQuery === jQuery) {
            window2.jQuery = _jQuery;
          }
          return jQuery;
        };
        if (typeof noGlobal === "undefined") {
          window2.jQuery = window2.$ = jQuery;
        }
        return jQuery;
      });
    }
  });

  // ../lidraughts/ui/draughtsground/src/util.ts
  function memo(f) {
    let v;
    const ret = () => {
      if (v === void 0) v = f();
      return v;
    };
    ret.clear = () => {
      v = void 0;
    };
    return ret;
  }
  function decomposeUci(uci) {
    const ucis = [];
    if (uci && uci.length > 1) {
      for (let i = 0; i < uci.length; i += 2) {
        ucis.push(uci.substr(i, 2));
      }
    }
    return ucis;
  }
  function containsX(xs, x) {
    return xs !== void 0 && xs.indexOf(x) !== -1;
  }
  function isObjectEmpty(o) {
    for (let _ in o) return false;
    return true;
  }
  var colors, allKeys, algebraicKeys, san2alg, ranksRev, files, pos2key, field2key, key2pos, key2posn, timer, opposite, distanceSq, samePiece, posToTranslateBase, posToTranslateAbs, posToTranslateRel, translateAbs, translateRel, translateAway, eventPosition, isRightButton, createEl, movesDown100, movesDown64, movesUp100, movesUp64, movesHorizontal100, movesHorizontal64;
  var init_util = __esm({
    "../lidraughts/ui/draughtsground/src/util.ts"() {
      colors = ["white", "black"];
      allKeys = Array.from({ length: 72 }, (_, i) => (i < 9 ? "0" : "") + (i + 1));
      algebraicKeys = ["b8", "d8", "f8", "h8", "a7", "c7", "e7", "g7", "b6", "d6", "f6", "h6", "a5", "c5", "e5", "g5", "b4", "d4", "f4", "h4", "a3", "c3", "e3", "g3", "b2", "d2", "f2", "h2", "a1", "c1", "e1", "g1"];
      san2alg = { "1": "b8", "2": "d8", "3": "f8", "4": "h8", "5": "a7", "6": "c7", "7": "e7", "8": "g7", "9": "b6", "10": "d6", "11": "f6", "12": "h6", "13": "a5", "14": "c5", "15": "e5", "16": "g5", "17": "b4", "18": "d4", "19": "f4", "20": "h4", "21": "a3", "22": "c3", "23": "e3", "24": "g3", "25": "b2", "26": "d2", "27": "f2", "28": "h2", "29": "a1", "30": "c1", "31": "e1", "32": "g1" };
      ranksRev = ["8", "7", "6", "5", "4", "3", "2", "1"];
      files = ["a", "b", "c", "d", "e", "f", "g", "h"];
      pos2key = (pos, s) => allKeys[pos[0] + s[0] / 2 * (pos[1] - 1) - 1];
      field2key = (n) => n < 10 ? "0" + n.toString() : n.toString();
      key2pos = (k, s) => key2posn(parseInt(k), s);
      key2posn = (k, s) => [(k - 1) % (s[0] / 2) + 1, (k - 1 + (s[0] / 2 - (k - 1) % (s[0] / 2))) / (s[1] / 2)];
      timer = () => {
        let startAt;
        return {
          start() {
            startAt = performance.now();
          },
          cancel() {
            startAt = void 0;
          },
          stop() {
            if (!startAt) return 0;
            const time = performance.now() - startAt;
            startAt = void 0;
            return time;
          }
        };
      };
      opposite = (c) => c === "white" ? "black" : "white";
      distanceSq = (pos1, pos2) => {
        const dx = pos1[0] - pos2[0], dy = pos1[1] - pos2[1];
        return dx * dx + dy * dy;
      };
      samePiece = (p1, p2) => p1.role === p2.role && p1.color === p2.color;
      posToTranslateBase = (pos, boardSize, asWhite, xFactor, yFactor, shift) => {
        const xf = boardSize[0] / 2 - 0.5;
        if (shift !== 0) {
          return [
            (!asWhite ? xf - (shift - 0.5 + pos[0]) : shift - 0.5 + pos[0]) * xFactor,
            (!asWhite ? boardSize[1] - pos[1] : pos[1] - 1) * yFactor
          ];
        } else {
          return [
            (!asWhite ? xf - ((pos[1] % 2 !== 0 ? -0.5 : -1) + pos[0]) : (pos[1] % 2 !== 0 ? -0.5 : -1) + pos[0]) * xFactor,
            (!asWhite ? boardSize[1] - pos[1] : pos[1] - 1) * yFactor
          ];
        }
      };
      posToTranslateAbs = (bounds, boardSize) => {
        const xFactor = bounds.width / (boardSize[0] / 2), yFactor = bounds.height / boardSize[1];
        return (pos, asWhite, shift) => posToTranslateBase(pos, boardSize, asWhite, xFactor, yFactor, shift);
      };
      posToTranslateRel = (boardSize) => {
        return (pos, asWhite, shift) => posToTranslateBase(pos, boardSize, asWhite, 2 * 100 / boardSize[0], 100 / boardSize[1], shift);
      };
      translateAbs = (el, pos) => {
        el.style.transform = `translate(${pos[0]}px,${pos[1]}px)`;
      };
      translateRel = (el, percents) => {
        el.style.left = percents[0] + "%";
        el.style.top = percents[1] + "%";
      };
      translateAway = (el) => translateAbs(el, [-99999, -99999]);
      eventPosition = (e) => {
        if (e.clientX || e.clientX === 0) return [e.clientX, e.clientY];
        if (e.touches && e.targetTouches[0]) return [e.targetTouches[0].clientX, e.targetTouches[0].clientY];
        return void 0;
      };
      isRightButton = (e) => e.buttons === 2 || e.button === 2;
      createEl = (tagName, className) => {
        const el = document.createElement(tagName);
        if (className) el.className = className;
        return el;
      };
      movesDown100 = [
        [-1, -1, -1],
        [6, 7, 11],
        [7, 8, 12],
        [8, 9, 13],
        [9, 10, 14],
        [10, -1, 15],
        [-1, 11, 16],
        [11, 12, 17],
        [12, 13, 18],
        [13, 14, 19],
        [14, 15, 20],
        [16, 17, 21],
        [17, 18, 22],
        [18, 19, 23],
        [19, 20, 24],
        [20, -1, 25],
        [-1, 21, 26],
        [21, 22, 27],
        [22, 23, 28],
        [23, 24, 29],
        [24, 25, 30],
        [26, 27, 31],
        [27, 28, 32],
        [28, 29, 33],
        [29, 30, 34],
        [30, -1, 35],
        [-1, 31, 36],
        [31, 32, 37],
        [32, 33, 38],
        [33, 34, 39],
        [34, 35, 40],
        [36, 37, 41],
        [37, 38, 42],
        [38, 39, 43],
        [39, 40, 44],
        [40, -1, 45],
        [-1, 41, 46],
        [41, 42, 47],
        [42, 43, 48],
        [43, 44, 49],
        [44, 45, 50],
        [46, 47, -1],
        [47, 48, -1],
        [48, 49, -1],
        [49, 50, -1],
        [50, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1]
      ];
      movesDown64 = [
        [-1, -1, -1],
        [5, 6, 9],
        [6, 7, 10],
        [7, 8, 11],
        [8, -1, 12],
        [-1, 9, 13],
        [9, 10, 14],
        [10, 11, 15],
        [11, 12, 16],
        [13, 14, 17],
        [14, 15, 18],
        [15, 16, 19],
        [16, -1, 20],
        [-1, 17, 21],
        [17, 18, 22],
        [18, 19, 23],
        [19, 20, 24],
        [21, 22, 25],
        [22, 23, 26],
        [23, 24, 27],
        [24, -1, 28],
        [-1, 25, 29],
        [25, 26, 30],
        [26, 27, 31],
        [27, 28, 32],
        [29, 30, -1],
        [30, 31, -1],
        [31, 32, -1],
        [32, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1]
      ];
      movesUp100 = [
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, 1, -1],
        [1, 2, -1],
        [2, 3, -1],
        [3, 4, -1],
        [4, 5, -1],
        [6, 7, 1],
        [7, 8, 2],
        [8, 9, 3],
        [9, 10, 4],
        [10, -1, 5],
        [-1, 11, 6],
        [11, 12, 7],
        [12, 13, 8],
        [13, 14, 9],
        [14, 15, 10],
        [16, 17, 11],
        [17, 18, 12],
        [18, 19, 13],
        [19, 20, 14],
        [20, -1, 15],
        [-1, 21, 16],
        [21, 22, 17],
        [22, 23, 18],
        [23, 24, 19],
        [24, 25, 20],
        [26, 27, 21],
        [27, 28, 22],
        [28, 29, 23],
        [29, 30, 24],
        [30, -1, 25],
        [-1, 31, 26],
        [31, 32, 27],
        [32, 33, 28],
        [33, 34, 29],
        [34, 35, 30],
        [36, 37, 31],
        [37, 38, 32],
        [38, 39, 33],
        [39, 40, 34],
        [40, -1, 35],
        [-1, 41, 36],
        [41, 42, 37],
        [42, 43, 38],
        [43, 44, 39],
        [44, 45, 40]
      ];
      movesUp64 = [
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, 1, -1],
        [1, 2, -1],
        [2, 3, -1],
        [3, 4, -1],
        [5, 6, 1],
        [6, 7, 2],
        [7, 8, 3],
        [8, -1, 4],
        [-1, 9, 5],
        [9, 10, 6],
        [10, 11, 7],
        [11, 12, 8],
        [13, 14, 9],
        [14, 15, 10],
        [15, 16, 11],
        [16, -1, 12],
        [-1, 17, 13],
        [17, 18, 14],
        [18, 19, 15],
        [19, 20, 16],
        [21, 22, 17],
        [22, 23, 18],
        [23, 24, 19],
        [24, -1, 20],
        [-1, 25, 21],
        [25, 26, 22],
        [26, 27, 23],
        [27, 28, 24]
      ];
      movesHorizontal100 = [
        [-1, -1],
        [-1, 2],
        [1, 3],
        [2, 4],
        [3, 5],
        [4, -1],
        [-1, 7],
        [6, 8],
        [7, 9],
        [8, 10],
        [9, -1],
        [-1, 12],
        [11, 13],
        [12, 14],
        [13, 15],
        [14, -1],
        [-1, 17],
        [16, 18],
        [17, 19],
        [18, 20],
        [19, -1],
        [-1, 22],
        [21, 23],
        [22, 24],
        [23, 25],
        [24, -1],
        [-1, 27],
        [26, 28],
        [27, 29],
        [28, 30],
        [29, -1],
        [-1, 32],
        [31, 33],
        [32, 34],
        [33, 35],
        [34, -1],
        [-1, 37],
        [36, 38],
        [37, 39],
        [38, 40],
        [39, -1],
        [-1, 42],
        [41, 43],
        [42, 44],
        [43, 45],
        [44, -1],
        [-1, 47],
        [46, 48],
        [47, 49],
        [48, 50],
        [49, -1]
      ];
      movesHorizontal64 = [
        [-1, -1],
        [-1, 2],
        [1, 3],
        [2, 4],
        [3, -1],
        [-1, 6],
        [5, 7],
        [6, 8],
        [7, -1],
        [-1, 10],
        [9, 11],
        [10, 12],
        [11, -1],
        [-1, 14],
        [13, 15],
        [14, 16],
        [15, -1],
        [-1, 18],
        [17, 19],
        [18, 20],
        [19, -1],
        [-1, 22],
        [21, 23],
        [22, 24],
        [23, -1],
        [-1, 26],
        [25, 27],
        [26, 28],
        [27, -1],
        [-1, 30],
        [29, 31],
        [30, 32],
        [31, -1]
      ];
    }
  });

  // ../lidraughts/ui/draughtsground/src/fen.ts
  function read(fen, fields) {
    const pieces = {};
    if (!fen) return pieces;
    if (fen === "start") fen = initial;
    for (let fenPart of fen.split(":")) {
      if (fenPart.length <= 1) continue;
      let first2 = fenPart.slice(0, 1), clr;
      if (first2 === "W") clr = "white";
      else if (first2 === "B") clr = "black";
      else continue;
      const fenPieces = fenPart.slice(1).split(",");
      for (let fenPiece of fenPieces) {
        if (!fenPiece) continue;
        let fieldStr, role;
        switch (fenPiece.slice(0, 1)) {
          case "K":
            role = "king";
            fieldStr = fenPiece.slice(1);
            break;
          case "G":
            role = "ghostman";
            fieldStr = fenPiece.slice(1);
            break;
          case "P":
            role = "ghostking";
            fieldStr = fenPiece.slice(1);
            break;
          default:
            role = "man";
            fieldStr = fenPiece;
            break;
        }
        if (fieldStr.length === 1) fieldStr = "0" + fieldStr;
        let fieldNumber = parseInt(fieldStr);
        if (!fieldNumber) {
          fieldNumber = algebraicKeys.indexOf(fieldStr) + 1;
        }
        if (fieldNumber && (!fields || fieldNumber <= fields)) {
          pieces[fieldStr] = {
            color: clr,
            role
          };
        }
      }
    }
    return pieces;
  }
  function write(pieces, fields, algebraic) {
    const max = fields || 50;
    let fenW = "W", fenB = "B";
    for (let f = 1; f <= max; f++) {
      const key = allKeys[f - 1], piece = pieces[key];
      if (!piece) continue;
      if (piece.color === "white") {
        if (fenW.length > 1) fenW += ",";
        if (piece.role === "king")
          fenW += "K";
        else if (piece.role === "ghostman")
          fenW += "G";
        else if (piece.role === "ghostking")
          fenW += "P";
        if (algebraic) fenW += algebraicKeys[f - 1];
        else fenW += f.toString();
      } else {
        if (fenB.length > 1) fenB += ",";
        if (piece.role === "king")
          fenB += "K";
        else if (piece.role === "ghostman")
          fenB += "G";
        else if (piece.role === "ghostking")
          fenB += "P";
        if (algebraic) fenB += algebraicKeys[f - 1];
        else fenB += f.toString();
      }
    }
    return fenW + ":" + fenB;
  }
  function toggleCoordinates(fen, algebraic, fields) {
    if (!fen) return fen;
    if (fen === "start") fen = initial;
    const extraParts = [];
    let prefix = "", fenW = "W", fenB = "B";
    for (let fenPart of fen.split(":")) {
      let first2 = fenPart.slice(0, 1), clr;
      if (first2 === "W") clr = true;
      else if (first2 === "B") clr = false;
      else {
        extraParts.push(fenPart);
        continue;
      }
      if (fenPart.length === 1) {
        if (!prefix && !extraParts.length) prefix = first2;
        continue;
      }
      const fenPieces = fenPart.slice(1).split(",");
      for (let fenPiece of fenPieces) {
        if (!fenPiece) continue;
        let fieldStr, role = fenPiece.slice(0, 1);
        switch (role) {
          case "K":
          case "G":
          case "P":
            fieldStr = fenPiece.slice(1);
            break;
          default:
            fieldStr = fenPiece;
            role = "";
            break;
        }
        if (algebraic) {
          const fieldNumber = parseInt(fieldStr);
          if (fieldNumber && (!fields || fieldNumber <= fields)) {
            if (clr) {
              if (fenW.length > 1) fenW += ",";
              fenW += role + algebraicKeys[fieldNumber - 1];
            } else {
              if (fenB.length > 1) fenB += ",";
              fenB += role + algebraicKeys[fieldNumber - 1];
            }
          } else if (!fieldNumber && algebraicKeys.includes(fieldStr)) {
            return fen;
          }
        } else {
          const coordIndex = algebraicKeys.indexOf(fieldStr);
          if (coordIndex !== -1 && (!fields || coordIndex < fields)) {
            if (clr) {
              if (fenW.length > 1) fenW += ",";
              fenW += role + (coordIndex + 1).toString();
            } else {
              if (fenB.length > 1) fenB += ",";
              fenB += role + (coordIndex + 1).toString();
            }
          } else if (coordIndex === -1 && parseInt(fieldStr)) {
            return fen;
          }
        }
      }
    }
    const partsOut = prefix ? [prefix, fenW, fenB] : [fenW, fenB];
    return partsOut.concat(extraParts).join(":");
  }
  function countGhosts(fen) {
    if (!fen || fen === "start") return 0;
    let ghosts = 0;
    for (let fenPart of fen.split(":")) {
      if (fenPart.length <= 1) continue;
      let first2 = fenPart.slice(0, 1);
      if (first2 === "W" || first2 === "B") {
        const fenPieces = fenPart.slice(1).split(",");
        for (let fenPiece of fenPieces) {
          first2 = fenPiece.slice(0, 1);
          if (first2 === "G" || first2 === "P")
            ghosts++;
        }
      }
    }
    return ghosts;
  }
  function countKings(fen, side3) {
    if (!fen || fen === "start" || !fen.includes("K")) return 0;
    let kings = 0, sideStr;
    if (side3 == "white") sideStr = "W";
    else if (side3 === "black") sideStr = "B";
    else sideStr = "";
    for (let fenPart of fen.split(":")) {
      if (fenPart.length <= 1) continue;
      let color = fenPart.slice(0, 1);
      if ((color === "W" || color === "B") && (!sideStr || sideStr === color)) {
        const fenPieces = fenPart.slice(1).split(",");
        for (let fenPiece of fenPieces) {
          if (fenPiece.slice(0, 1) === "K") {
            kings++;
          }
        }
      }
    }
    return kings;
  }
  function readKingMoves(fen) {
    if (!fen) return void 0;
    if (fen === "start") fen = initial;
    const fenParts = fen.split(":"), kingMoves = fenParts.length ? fenParts[fenParts.length - 1] : "";
    if (kingMoves.indexOf("+") !== 0)
      return void 0;
    const playerMoves = kingMoves.split("+").filter(function(e) {
      return e.length != 0;
    });
    if (playerMoves.length !== 2)
      return void 0;
    const whiteMoves = parseInt(playerMoves[1].slice(0, 1)), blackMoves = parseInt(playerMoves[0].slice(0, 1)), result = {
      white: { count: whiteMoves },
      black: { count: blackMoves }
    };
    if (whiteMoves > 0)
      result.white.key = playerMoves[1].slice(1);
    if (blackMoves > 0)
      result.black.key = playerMoves[0].slice(1);
    return result;
  }
  var initial;
  var init_fen = __esm({
    "../lidraughts/ui/draughtsground/src/fen.ts"() {
      "use strict";
      init_util();
      initial = "W31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50:B1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20";
    }
  });

  // ../lidraughts/ui/draughts/src/piotr.ts
  var piotr, piotr_default;
  var init_piotr = __esm({
    "../lidraughts/ui/draughts/src/piotr.ts"() {
      "use strict";
      piotr = {
        "a": "01",
        "b": "02",
        "c": "03",
        "d": "04",
        "e": "05",
        "f": "06",
        "g": "07",
        "h": "08",
        "i": "09",
        "j": "10",
        "k": "11",
        "l": "12",
        "m": "13",
        "n": "14",
        "o": "15",
        "p": "16",
        "q": "17",
        "r": "18",
        "s": "19",
        "t": "20",
        "u": "21",
        "v": "22",
        "w": "23",
        "x": "24",
        "y": "25",
        "z": "26",
        "A": "27",
        "B": "28",
        "C": "29",
        "D": "30",
        "E": "31",
        "F": "32",
        "G": "33",
        "H": "34",
        "I": "35",
        "J": "36",
        "K": "37",
        "L": "38",
        "M": "39",
        "N": "40",
        "O": "41",
        "P": "42",
        "Q": "43",
        "R": "44",
        "S": "45",
        "T": "46",
        "U": "47",
        "V": "48",
        "W": "49",
        "X": "50",
        "0": "51",
        "1": "52",
        "2": "53",
        "3": "54",
        "4": "55",
        "5": "56",
        "6": "57",
        "7": "58",
        "8": "59",
        "9": "60",
        "!": "61",
        "$": "62",
        "%": "63",
        "&": "64",
        "(": "65",
        ")": "66",
        "*": "67",
        "+": "68",
        ",": "69",
        ".": "70",
        "/": "71",
        ":": "72"
      };
      piotr_default = piotr;
    }
  });

  // ../lidraughts/ui/draughts/src/main.ts
  function decomposeUci2(uci) {
    const ucis = [];
    if (uci && uci.length > 1) {
      for (let i = 0; i < uci.length; i += 2) {
        ucis.push(uci.substr(i, 2));
      }
    }
    return ucis;
  }
  function fenFromTag(tag) {
    if (!tag || !tag.startsWith("[") || !tag.endsWith("]") || !tag.includes("FEN")) {
      return tag;
    }
    const fenStart = tag.indexOf('"'), fenEnd = tag.lastIndexOf('"');
    if (fenStart === -1 || fenEnd === -1 || fenStart === fenEnd) {
      return tag;
    }
    return tag.slice(fenStart + 1, fenEnd);
  }
  function san2alg2(san) {
    if (!san) return "";
    const capture = san.includes("x"), fields = san.split(capture ? "x" : "-"), algs = fields.map((f) => san2alg[f]);
    return algs.join(capture ? ":" : "-");
  }
  function renderEval(e) {
    e = Math.max(Math.min(Math.round(e / 10) / 10, 99), -99);
    return (e > 0 ? "+" : "") + e;
  }
  function fenCompare(fen1, fen2) {
    const fenParts1 = fen1.split(":");
    const fenParts2 = fen2.split(":");
    if (fenParts1.length < 3 || fenParts2.length < 3) return false;
    for (let i = 0; i < 3; i++) {
      if (fenParts1[i] !== fenParts2[i]) return false;
    }
    return true;
  }
  function readDests(lines) {
    if (typeof lines === "undefined") return null;
    const dests = {};
    if (lines) lines.split(" ").forEach((line) => {
      if (line[0] !== "#")
        dests[piotr_default[line[0]]] = line.slice(1).split("").map((c) => piotr_default[c]);
    });
    return dests;
  }
  function readCaptureLength(lines) {
    if (lines) {
      const lineSplit = lines.split(" ");
      if (lineSplit.length && lineSplit[0][0] === "#") {
        const captLen = parseInt(lineSplit[0].slice(1));
        if (!isNaN(captLen))
          return captLen;
      }
    }
    return 0;
  }
  var initialFen;
  var init_main = __esm({
    "../lidraughts/ui/draughts/src/main.ts"() {
      init_piotr();
      init_util();
      initialFen = "W:W31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50:B1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20:H0:F1";
    }
  });

  // ../lidraughts/ui/common/src/common.ts
  function defined(v) {
    return typeof v !== "undefined";
  }
  function empty(a) {
    return !a || a.length === 0;
  }
  function prop(initialValue) {
    let value = initialValue;
    const fun = function(v) {
      if (defined(v)) value = v;
      return value;
    };
    return fun;
  }
  var init_common = __esm({
    "../lidraughts/ui/common/src/common.ts"() {
    }
  });

  // node_modules/snabbdom/vnode.js
  var require_vnode = __commonJS({
    "node_modules/snabbdom/vnode.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      function vnode(sel, data, children, text, elm) {
        var key = data === void 0 ? void 0 : data.key;
        return {
          sel,
          data,
          children,
          text,
          elm,
          key
        };
      }
      exports.vnode = vnode;
      exports.default = vnode;
    }
  });

  // node_modules/snabbdom/is.js
  var require_is = __commonJS({
    "node_modules/snabbdom/is.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.array = Array.isArray;
      function primitive(s) {
        return typeof s === "string" || typeof s === "number";
      }
      exports.primitive = primitive;
    }
  });

  // node_modules/snabbdom/htmldomapi.js
  var require_htmldomapi = __commonJS({
    "node_modules/snabbdom/htmldomapi.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      function createElement2(tagName2) {
        return document.createElement(tagName2);
      }
      function createElementNS(namespaceURI, qualifiedName) {
        return document.createElementNS(namespaceURI, qualifiedName);
      }
      function createTextNode(text) {
        return document.createTextNode(text);
      }
      function createComment(text) {
        return document.createComment(text);
      }
      function insertBefore(parentNode2, newNode, referenceNode) {
        parentNode2.insertBefore(newNode, referenceNode);
      }
      function removeChild2(node2, child) {
        node2.removeChild(child);
      }
      function appendChild(node2, child) {
        node2.appendChild(child);
      }
      function parentNode(node2) {
        return node2.parentNode;
      }
      function nextSibling(node2) {
        return node2.nextSibling;
      }
      function tagName(elm) {
        return elm.tagName;
      }
      function setTextContent(node2, text) {
        node2.textContent = text;
      }
      function getTextContent(node2) {
        return node2.textContent;
      }
      function isElement(node2) {
        return node2.nodeType === 1;
      }
      function isText(node2) {
        return node2.nodeType === 3;
      }
      function isComment(node2) {
        return node2.nodeType === 8;
      }
      exports.htmlDomApi = {
        createElement: createElement2,
        createElementNS,
        createTextNode,
        createComment,
        insertBefore,
        removeChild: removeChild2,
        appendChild,
        parentNode,
        nextSibling,
        tagName,
        setTextContent,
        getTextContent,
        isElement,
        isText,
        isComment
      };
      exports.default = exports.htmlDomApi;
    }
  });

  // node_modules/snabbdom/h.js
  var require_h = __commonJS({
    "node_modules/snabbdom/h.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var vnode_1 = require_vnode();
      var is = require_is();
      function addNS(data, children, sel) {
        data.ns = "http://www.w3.org/2000/svg";
        if (sel !== "foreignObject" && children !== void 0) {
          for (var i = 0; i < children.length; ++i) {
            var childData = children[i].data;
            if (childData !== void 0) {
              addNS(childData, children[i].children, children[i].sel);
            }
          }
        }
      }
      function h52(sel, b, c) {
        var data = {}, children, text, i;
        if (c !== void 0) {
          data = b;
          if (is.array(c)) {
            children = c;
          } else if (is.primitive(c)) {
            text = c;
          } else if (c && c.sel) {
            children = [c];
          }
        } else if (b !== void 0) {
          if (is.array(b)) {
            children = b;
          } else if (is.primitive(b)) {
            text = b;
          } else if (b && b.sel) {
            children = [b];
          } else {
            data = b;
          }
        }
        if (is.array(children)) {
          for (i = 0; i < children.length; ++i) {
            if (is.primitive(children[i]))
              children[i] = vnode_1.vnode(void 0, void 0, void 0, children[i], void 0);
          }
        }
        if (sel[0] === "s" && sel[1] === "v" && sel[2] === "g" && (sel.length === 3 || sel[3] === "." || sel[3] === "#")) {
          addNS(data, children, sel);
        }
        return vnode_1.vnode(sel, data, children, text, void 0);
      }
      exports.h = h52;
      exports.default = h52;
    }
  });

  // node_modules/snabbdom/thunk.js
  var require_thunk = __commonJS({
    "node_modules/snabbdom/thunk.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var h_1 = require_h();
      function copyToThunk(vnode, thunk5) {
        thunk5.elm = vnode.elm;
        vnode.data.fn = thunk5.data.fn;
        vnode.data.args = thunk5.data.args;
        thunk5.data = vnode.data;
        thunk5.children = vnode.children;
        thunk5.text = vnode.text;
        thunk5.elm = vnode.elm;
      }
      function init4(thunk5) {
        var cur = thunk5.data;
        var vnode = cur.fn.apply(void 0, cur.args);
        copyToThunk(vnode, thunk5);
      }
      function prepatch(oldVnode, thunk5) {
        var i, old = oldVnode.data, cur = thunk5.data;
        var oldArgs = old.args, args = cur.args;
        if (old.fn !== cur.fn || oldArgs.length !== args.length) {
          copyToThunk(cur.fn.apply(void 0, args), thunk5);
          return;
        }
        for (i = 0; i < args.length; ++i) {
          if (oldArgs[i] !== args[i]) {
            copyToThunk(cur.fn.apply(void 0, args), thunk5);
            return;
          }
        }
        copyToThunk(oldVnode, thunk5);
      }
      exports.thunk = function thunk5(sel, key, fn, args) {
        if (args === void 0) {
          args = fn;
          fn = key;
          key = void 0;
        }
        return h_1.h(sel, {
          key,
          hook: { init: init4, prepatch },
          fn,
          args
        });
      };
      exports.default = exports.thunk;
    }
  });

  // node_modules/snabbdom/snabbdom.js
  var require_snabbdom = __commonJS({
    "node_modules/snabbdom/snabbdom.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var vnode_1 = require_vnode();
      var is = require_is();
      var htmldomapi_1 = require_htmldomapi();
      function isUndef(s) {
        return s === void 0;
      }
      function isDef(s) {
        return s !== void 0;
      }
      var emptyNode = vnode_1.default("", {}, [], void 0, void 0);
      function sameVnode(vnode1, vnode2) {
        return vnode1.key === vnode2.key && vnode1.sel === vnode2.sel;
      }
      function isVnode(vnode) {
        return vnode.sel !== void 0;
      }
      function createKeyToOldIdx(children, beginIdx, endIdx) {
        var i, map = {}, key, ch;
        for (i = beginIdx; i <= endIdx; ++i) {
          ch = children[i];
          if (ch != null) {
            key = ch.key;
            if (key !== void 0)
              map[key] = i;
          }
        }
        return map;
      }
      var hooks = ["create", "update", "remove", "destroy", "pre", "post"];
      var h_1 = require_h();
      exports.h = h_1.h;
      var thunk_1 = require_thunk();
      exports.thunk = thunk_1.thunk;
      function init4(modules, domApi) {
        var i, j, cbs = {};
        var api = domApi !== void 0 ? domApi : htmldomapi_1.default;
        for (i = 0; i < hooks.length; ++i) {
          cbs[hooks[i]] = [];
          for (j = 0; j < modules.length; ++j) {
            var hook = modules[j][hooks[i]];
            if (hook !== void 0) {
              cbs[hooks[i]].push(hook);
            }
          }
        }
        function emptyNodeAt(elm) {
          var id = elm.id ? "#" + elm.id : "";
          var c = elm.className ? "." + elm.className.split(" ").join(".") : "";
          return vnode_1.default(api.tagName(elm).toLowerCase() + id + c, {}, [], void 0, elm);
        }
        function createRmCb(childElm, listeners) {
          return function rmCb() {
            if (--listeners === 0) {
              var parent_1 = api.parentNode(childElm);
              api.removeChild(parent_1, childElm);
            }
          };
        }
        function createElm(vnode, insertedVnodeQueue) {
          var i2, data = vnode.data;
          if (data !== void 0) {
            if (isDef(i2 = data.hook) && isDef(i2 = i2.init)) {
              i2(vnode);
              data = vnode.data;
            }
          }
          var children = vnode.children, sel = vnode.sel;
          if (sel === "!") {
            if (isUndef(vnode.text)) {
              vnode.text = "";
            }
            vnode.elm = api.createComment(vnode.text);
          } else if (sel !== void 0) {
            var hashIdx = sel.indexOf("#");
            var dotIdx = sel.indexOf(".", hashIdx);
            var hash = hashIdx > 0 ? hashIdx : sel.length;
            var dot = dotIdx > 0 ? dotIdx : sel.length;
            var tag = hashIdx !== -1 || dotIdx !== -1 ? sel.slice(0, Math.min(hash, dot)) : sel;
            var elm = vnode.elm = isDef(data) && isDef(i2 = data.ns) ? api.createElementNS(i2, tag) : api.createElement(tag);
            if (hash < dot)
              elm.setAttribute("id", sel.slice(hash + 1, dot));
            if (dotIdx > 0)
              elm.setAttribute("class", sel.slice(dot + 1).replace(/\./g, " "));
            for (i2 = 0; i2 < cbs.create.length; ++i2)
              cbs.create[i2](emptyNode, vnode);
            if (is.array(children)) {
              for (i2 = 0; i2 < children.length; ++i2) {
                var ch = children[i2];
                if (ch != null) {
                  api.appendChild(elm, createElm(ch, insertedVnodeQueue));
                }
              }
            } else if (is.primitive(vnode.text)) {
              api.appendChild(elm, api.createTextNode(vnode.text));
            }
            i2 = vnode.data.hook;
            if (isDef(i2)) {
              if (i2.create)
                i2.create(emptyNode, vnode);
              if (i2.insert)
                insertedVnodeQueue.push(vnode);
            }
          } else {
            vnode.elm = api.createTextNode(vnode.text);
          }
          return vnode.elm;
        }
        function addVnodes(parentElm, before, vnodes, startIdx, endIdx, insertedVnodeQueue) {
          for (; startIdx <= endIdx; ++startIdx) {
            var ch = vnodes[startIdx];
            if (ch != null) {
              api.insertBefore(parentElm, createElm(ch, insertedVnodeQueue), before);
            }
          }
        }
        function invokeDestroyHook(vnode) {
          var i2, j2, data = vnode.data;
          if (data !== void 0) {
            if (isDef(i2 = data.hook) && isDef(i2 = i2.destroy))
              i2(vnode);
            for (i2 = 0; i2 < cbs.destroy.length; ++i2)
              cbs.destroy[i2](vnode);
            if (vnode.children !== void 0) {
              for (j2 = 0; j2 < vnode.children.length; ++j2) {
                i2 = vnode.children[j2];
                if (i2 != null && typeof i2 !== "string") {
                  invokeDestroyHook(i2);
                }
              }
            }
          }
        }
        function removeVnodes(parentElm, vnodes, startIdx, endIdx) {
          for (; startIdx <= endIdx; ++startIdx) {
            var i_1 = void 0, listeners = void 0, rm = void 0, ch = vnodes[startIdx];
            if (ch != null) {
              if (isDef(ch.sel)) {
                invokeDestroyHook(ch);
                listeners = cbs.remove.length + 1;
                rm = createRmCb(ch.elm, listeners);
                for (i_1 = 0; i_1 < cbs.remove.length; ++i_1)
                  cbs.remove[i_1](ch, rm);
                if (isDef(i_1 = ch.data) && isDef(i_1 = i_1.hook) && isDef(i_1 = i_1.remove)) {
                  i_1(ch, rm);
                } else {
                  rm();
                }
              } else {
                api.removeChild(parentElm, ch.elm);
              }
            }
          }
        }
        function updateChildren2(parentElm, oldCh, newCh, insertedVnodeQueue) {
          var oldStartIdx = 0, newStartIdx = 0;
          var oldEndIdx = oldCh.length - 1;
          var oldStartVnode = oldCh[0];
          var oldEndVnode = oldCh[oldEndIdx];
          var newEndIdx = newCh.length - 1;
          var newStartVnode = newCh[0];
          var newEndVnode = newCh[newEndIdx];
          var oldKeyToIdx;
          var idxInOld;
          var elmToMove;
          var before;
          while (oldStartIdx <= oldEndIdx && newStartIdx <= newEndIdx) {
            if (oldStartVnode == null) {
              oldStartVnode = oldCh[++oldStartIdx];
            } else if (oldEndVnode == null) {
              oldEndVnode = oldCh[--oldEndIdx];
            } else if (newStartVnode == null) {
              newStartVnode = newCh[++newStartIdx];
            } else if (newEndVnode == null) {
              newEndVnode = newCh[--newEndIdx];
            } else if (sameVnode(oldStartVnode, newStartVnode)) {
              patchVnode(oldStartVnode, newStartVnode, insertedVnodeQueue);
              oldStartVnode = oldCh[++oldStartIdx];
              newStartVnode = newCh[++newStartIdx];
            } else if (sameVnode(oldEndVnode, newEndVnode)) {
              patchVnode(oldEndVnode, newEndVnode, insertedVnodeQueue);
              oldEndVnode = oldCh[--oldEndIdx];
              newEndVnode = newCh[--newEndIdx];
            } else if (sameVnode(oldStartVnode, newEndVnode)) {
              patchVnode(oldStartVnode, newEndVnode, insertedVnodeQueue);
              api.insertBefore(parentElm, oldStartVnode.elm, api.nextSibling(oldEndVnode.elm));
              oldStartVnode = oldCh[++oldStartIdx];
              newEndVnode = newCh[--newEndIdx];
            } else if (sameVnode(oldEndVnode, newStartVnode)) {
              patchVnode(oldEndVnode, newStartVnode, insertedVnodeQueue);
              api.insertBefore(parentElm, oldEndVnode.elm, oldStartVnode.elm);
              oldEndVnode = oldCh[--oldEndIdx];
              newStartVnode = newCh[++newStartIdx];
            } else {
              if (oldKeyToIdx === void 0) {
                oldKeyToIdx = createKeyToOldIdx(oldCh, oldStartIdx, oldEndIdx);
              }
              idxInOld = oldKeyToIdx[newStartVnode.key];
              if (isUndef(idxInOld)) {
                api.insertBefore(parentElm, createElm(newStartVnode, insertedVnodeQueue), oldStartVnode.elm);
                newStartVnode = newCh[++newStartIdx];
              } else {
                elmToMove = oldCh[idxInOld];
                if (elmToMove.sel !== newStartVnode.sel) {
                  api.insertBefore(parentElm, createElm(newStartVnode, insertedVnodeQueue), oldStartVnode.elm);
                } else {
                  patchVnode(elmToMove, newStartVnode, insertedVnodeQueue);
                  oldCh[idxInOld] = void 0;
                  api.insertBefore(parentElm, elmToMove.elm, oldStartVnode.elm);
                }
                newStartVnode = newCh[++newStartIdx];
              }
            }
          }
          if (oldStartIdx <= oldEndIdx || newStartIdx <= newEndIdx) {
            if (oldStartIdx > oldEndIdx) {
              before = newCh[newEndIdx + 1] == null ? null : newCh[newEndIdx + 1].elm;
              addVnodes(parentElm, before, newCh, newStartIdx, newEndIdx, insertedVnodeQueue);
            } else {
              removeVnodes(parentElm, oldCh, oldStartIdx, oldEndIdx);
            }
          }
        }
        function patchVnode(oldVnode, vnode, insertedVnodeQueue) {
          var i2, hook2;
          if (isDef(i2 = vnode.data) && isDef(hook2 = i2.hook) && isDef(i2 = hook2.prepatch)) {
            i2(oldVnode, vnode);
          }
          var elm = vnode.elm = oldVnode.elm;
          var oldCh = oldVnode.children;
          var ch = vnode.children;
          if (oldVnode === vnode)
            return;
          if (vnode.data !== void 0) {
            for (i2 = 0; i2 < cbs.update.length; ++i2)
              cbs.update[i2](oldVnode, vnode);
            i2 = vnode.data.hook;
            if (isDef(i2) && isDef(i2 = i2.update))
              i2(oldVnode, vnode);
          }
          if (isUndef(vnode.text)) {
            if (isDef(oldCh) && isDef(ch)) {
              if (oldCh !== ch)
                updateChildren2(elm, oldCh, ch, insertedVnodeQueue);
            } else if (isDef(ch)) {
              if (isDef(oldVnode.text))
                api.setTextContent(elm, "");
              addVnodes(elm, null, ch, 0, ch.length - 1, insertedVnodeQueue);
            } else if (isDef(oldCh)) {
              removeVnodes(elm, oldCh, 0, oldCh.length - 1);
            } else if (isDef(oldVnode.text)) {
              api.setTextContent(elm, "");
            }
          } else if (oldVnode.text !== vnode.text) {
            api.setTextContent(elm, vnode.text);
          }
          if (isDef(hook2) && isDef(i2 = hook2.postpatch)) {
            i2(oldVnode, vnode);
          }
        }
        return function patch2(oldVnode, vnode) {
          var i2, elm, parent;
          var insertedVnodeQueue = [];
          for (i2 = 0; i2 < cbs.pre.length; ++i2)
            cbs.pre[i2]();
          if (!isVnode(oldVnode)) {
            oldVnode = emptyNodeAt(oldVnode);
          }
          if (sameVnode(oldVnode, vnode)) {
            patchVnode(oldVnode, vnode, insertedVnodeQueue);
          } else {
            elm = oldVnode.elm;
            parent = api.parentNode(elm);
            createElm(vnode, insertedVnodeQueue);
            if (parent !== null) {
              api.insertBefore(parent, vnode.elm, api.nextSibling(elm));
              removeVnodes(parent, [oldVnode], 0, 0);
            }
          }
          for (i2 = 0; i2 < insertedVnodeQueue.length; ++i2) {
            insertedVnodeQueue[i2].data.hook.insert(insertedVnodeQueue[i2]);
          }
          for (i2 = 0; i2 < cbs.post.length; ++i2)
            cbs.post[i2]();
          return vnode;
        };
      }
      exports.init = init4;
    }
  });

  // ../lidraughts/ui/analyse/src/util.ts
  function plyColor(ply) {
    return ply % 2 === 0 ? "white" : "black";
  }
  function bindMobileMousedown(el, f, redraw) {
    el.addEventListener(window.lidraughts.mousedownEvent, (e) => {
      f(e);
      e.preventDefault();
      if (redraw) redraw();
    });
  }
  function listenTo(el, eventName, f, redraw) {
    el.addEventListener(eventName, (e) => {
      const res = f(e);
      if (res === false) e.preventDefault();
      if (redraw) redraw();
      return res;
    });
  }
  function bind(eventName, f, redraw) {
    return onInsert((el) => listenTo(el, eventName, f, redraw));
  }
  function bindSubmit(f, redraw) {
    return bind("submit", (e) => {
      e.preventDefault();
      return f(e);
    }, redraw);
  }
  function onInsert(f) {
    return {
      insert: (vnode) => f(vnode.elm)
    };
  }
  function readOnlyProp(value) {
    return function() {
      return value;
    };
  }
  function dataIcon(icon) {
    return {
      "data-icon": icon
    };
  }
  function iconTag(icon) {
    return (0, import_snabbdom.h)("i", { attrs: dataIcon(icon) });
  }
  function plyToTurn(ply) {
    return Math.floor((ply - 1) / 2) + 1;
  }
  function nodeFullName(node2) {
    const renderPly = node2.displayPly ? node2.displayPly : node2.ply;
    if (node2.san) return plyToTurn(renderPly) + (renderPly % 2 === 1 ? "." : "...") + " " + (node2.alg || node2.san);
    return "Initial position";
  }
  function plural(noun, nb) {
    return nb + " " + (nb === 1 ? noun : noun + "s");
  }
  function titleNameToId(titleName) {
    if (!titleName) return "";
    const split = titleName.split(" ");
    return (split.length === 1 ? split[0] : split[1]).toLowerCase();
  }
  function shortenTitleName(titleName) {
    const split = titleName.split(" ");
    if (split.length <= 1) {
      return split[0];
    } else if (split[0].endsWith("-64")) {
      return split[0].slice(0, split[0].length - 3) + " " + split[1];
    }
    return titleName;
  }
  function spinner() {
    return (0, import_snabbdom.h)("div.spinner", [
      (0, import_snabbdom.h)("svg", { attrs: { viewBox: "0 0 40 40" } }, [
        (0, import_snabbdom.h)("circle", {
          attrs: { cx: 20, cy: 20, r: 18, fill: "none" }
        })
      ])
    ]);
  }
  function innerHTML(a, toHtml) {
    return {
      insert(vnode) {
        vnode.elm.innerHTML = toHtml(a);
        vnode.data.cachedA = a;
      },
      postpatch(old, vnode) {
        if (old.data.cachedA !== a) {
          vnode.elm.innerHTML = toHtml(a);
        }
        vnode.data.cachedA = a;
      }
    };
  }
  function richHTML(text, newLines = true) {
    return innerHTML(text, (t) => enrichText(t, newLines));
  }
  function baseUrl() {
    return `${window.location.protocol}//${window.location.host}`;
  }
  function toYouTubeEmbed(url) {
    const embedUrl = toYouTubeEmbedUrl(url);
    if (embedUrl) return `<div class="embed"><iframe width="100%" src="${embedUrl}" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
  }
  function toTwitchEmbed(url) {
    const embedUrl = toTwitchEmbedUrl(url);
    if (embedUrl) return `<div class="embed"><iframe width="100%" src="${embedUrl}" frameborder="0" allowfullscreen></iframe></div>`;
  }
  function toTwitchEmbedUrl(url) {
    if (!url) return;
    var m = url.match(/(?:https?:\/\/)?(?:www\.)?(?:twitch.tv)\/([^"&?/ ]+)/i);
    if (m) return `https://player.twitch.tv/?channel=${m[1]}&parent=${location.hostname}&autoplay=false`;
  }
  function toYouTubeEmbedUrl(url) {
    if (!url) return;
    var m = url.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)\/(?:watch)?(?:\?v=)?([^"&?\/ ]{11})(?:\?|&|)(\S*)/i);
    if (!m) return;
    var start6 = 0;
    m[2].split("&").forEach(function(p) {
      var s = p.split("=");
      if (s[0] === "t" || s[0] === "start") {
        if (s[1].match(/^\d+$/)) start6 = parseInt(s[1]);
        else {
          var n = s[1].match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/);
          start6 = (parseInt(n[1]) || 0) * 3600 + (parseInt(n[2]) || 0) * 60 + (parseInt(n[3]) || 0);
        }
      }
    });
    var params = "modestbranding=1&rel=0&controls=2&iv_load_policy=3" + (start6 ? "&start=" + start6 : "");
    return "https://www.youtube.com/embed/" + m[1] + "?" + params;
  }
  function imageTag(url) {
    if (imgUrlRegex.test(url)) return `<img src="${url}" class="embed"/>`;
  }
  function toLink(url) {
    if (commentYoutubeRegex.test(url)) return toYouTubeEmbed(url) || url;
    if (commentTwitchRegex.test(url)) return toTwitchEmbed(url) || url;
    const show2 = imageTag(url) || url.replace(/https?:\/\//, "");
    return '<a target="_blank" rel="nofollow noopener noreferrer" href="' + url + '">' + show2 + "</a>";
  }
  function enrichText(text, allowNewlines = true) {
    let html = autolink(window.lidraughts.escapeHtml(text), toLink);
    if (allowNewlines) html = html.replace(newLineRegex, "<br>");
    return html;
  }
  function autolink(str, callback) {
    return str.replace(linkRegex, (_, space, url) => space + callback(url));
  }
  function option(value, current, name) {
    return (0, import_snabbdom.h)("option", {
      attrs: {
        value,
        selected: value === current
      }
    }, name);
  }
  function scrollTo(el, target) {
    if (el && target) el.scrollTop = target.offsetTop - el.offsetHeight / 2 + target.offsetHeight / 2;
  }
  function pieceCount(fen) {
    return fen.split(",").length + 1;
  }
  var import_snabbdom, emptyRedButton, commentYoutubeRegex, commentTwitchRegex, imgUrlRegex, newLineRegex, linkRegex;
  var init_util2 = __esm({
    "../lidraughts/ui/analyse/src/util.ts"() {
      "use strict";
      import_snabbdom = __toESM(require_snabbdom());
      emptyRedButton = "button.button.button-red.button-empty";
      commentYoutubeRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:.*?(?:[?&]v=)|v\/)|youtu\.be\/)(?:[^"&?\/ ]{11})\b/i;
      commentTwitchRegex = /(?:https?:\/\/)?(?:www\.)?(?:twitch.tv)\/([^"&?/ ]+)(?:\?|&|)(\S*)/i;
      imgUrlRegex = /\.(jpg|jpeg|png|gif)$/;
      newLineRegex = /\n/g;
      linkRegex = /(^|[\s\n]|<[A-Za-z]*\/?>)((?:https?|ftp):\/\/[\-A-Z0-9+\u0026\u2019@#\/%?=()~_|!:,.;]*[\-A-Z0-9+\u0026@#\/%=~()_|])/gi;
    }
  });

  // ../lidraughts/ui/analyse/src/modal.ts
  function modal(d) {
    return (0, import_snabbdom2.h)("div#modal-overlay", {
      hook: bind("mousedown", d.onClose)
    }, [
      (0, import_snabbdom2.h)("div#modal-wrap.study__modal." + d.class, {
        hook: onInsert((el) => {
          el.addEventListener("mousedown", (e) => e.stopPropagation());
          d.onInsert && d.onInsert(el);
        })
      }, [
        (0, import_snabbdom2.h)("span.close", {
          attrs: { "data-icon": "L" },
          hook: bind("click", d.onClose)
        }),
        (0, import_snabbdom2.h)("div", d.content)
      ])
    ]);
  }
  function button(name) {
    return (0, import_snabbdom2.h)(
      "div.form-actions.single",
      (0, import_snabbdom2.h)("button.button", {
        attrs: { type: "submit" }
      }, name)
    );
  }
  var import_snabbdom2;
  var init_modal = __esm({
    "../lidraughts/ui/analyse/src/modal.ts"() {
      "use strict";
      import_snabbdom2 = __toESM(require_snabbdom());
      init_util2();
    }
  });

  // ../lidraughts/ui/analyse/src/boolSetting.ts
  function boolSetting(o, trans, redraw) {
    const fullId = "abset-" + o.id;
    return (0, import_snabbdom4.h)("div.setting." + fullId, o.title ? {
      attrs: { title: trans.noarg(o.title) }
    } : {}, [
      (0, import_snabbdom4.h)("label", { attrs: { "for": fullId } }, trans.noarg(o.name)),
      (0, import_snabbdom4.h)("div.switch", [
        (0, import_snabbdom4.h)("input#" + fullId + ".cmn-toggle", {
          attrs: {
            type: "checkbox",
            checked: o.checked
          },
          hook: bind("change", (e) => o.change(e.target.checked), redraw)
        }),
        (0, import_snabbdom4.h)("label", { attrs: { "for": fullId } })
      ])
    ]);
  }
  var import_snabbdom4;
  var init_boolSetting = __esm({
    "../lidraughts/ui/analyse/src/boolSetting.ts"() {
      "use strict";
      import_snabbdom4 = __toESM(require_snabbdom());
      init_util2();
    }
  });

  // ../lidraughts/ui/common/src/throttle.ts
  function throttle(delay, callback) {
    let timer2;
    let lastExec = 0;
    return function(...args) {
      const self = this;
      const elapsed = performance.now() - lastExec;
      function exec() {
        timer2 = void 0;
        lastExec = performance.now();
        callback.apply(self, args);
      }
      if (timer2) clearTimeout(timer2);
      if (elapsed > delay) exec();
      else timer2 = setTimeout(exec, delay - elapsed);
    };
  }
  var init_throttle = __esm({
    "../lidraughts/ui/common/src/throttle.ts"() {
    }
  });

  // ../lidraughts/ui/common/src/storage.ts
  function storedProp(k, defaultValue) {
    const sk = "analyse." + k;
    const isBoolean = defaultValue === true || defaultValue === false;
    let value;
    return function(v) {
      if (defined(v) && v != value) {
        value = v + "";
        storage.set(sk, v);
      } else if (!defined(value)) {
        value = storage.get(sk);
        if (value === null) value = defaultValue + "";
      }
      return isBoolean ? value === "true" : value;
    };
  }
  function storedJsonProp(key, defaultValue) {
    return function(v) {
      if (defined(v)) {
        storage.set(key, JSON.stringify(v));
        return v;
      }
      const ret = JSON.parse(storage.get(key));
      return ret !== null ? ret : defaultValue;
    };
  }
  var storage;
  var init_storage = __esm({
    "../lidraughts/ui/common/src/storage.ts"() {
      init_common();
      storage = window.lidraughts.storage;
    }
  });

  // ../lidraughts/ui/ceval/src/scanProtocol.ts
  function scanPieces(fen) {
    const pieces = new Array(50);
    const fenParts = fen.split(":");
    for (let i = 0; i < fenParts.length; i++) {
      if (fenParts[i].length > 1) {
        const color = fenParts[i].slice(0, 1);
        if (color === "W" || color === "B") {
          const fenPieces = fenParts[i].slice(1).split(",");
          for (let k = 0; k < fenPieces.length; k++) {
            const p = fenPieces[k].slice(0, 1);
            if (p === "K") {
              pieces[parseInt(fenPieces[k].slice(1)) - 1] = color;
            } else if (p !== "G" && p !== "P") {
              pieces[parseInt(fenPieces[k]) - 1] = color.toLowerCase();
            }
          }
        }
      }
    }
    return pieces;
  }
  function scanFen(fen) {
    let result = fen.slice(0, 1);
    const pieces = scanPieces(fen);
    for (let i = 0; i < pieces.length; i++)
      result += pieces[i] !== void 0 ? pieces[i] : "e";
    return result;
  }
  function scanHash(hashSize) {
    return Math.floor(Math.log(hashSize * 1024 * 1024 / 16) / Math.log(2));
  }
  function parseVariant(variant) {
    let result = variant.toLowerCase();
    if (result === "standard" || result === "fromposition")
      return "normal";
    else if (result === "breakthrough")
      return "bt";
    else if (result === "antidraughts")
      return "losing";
    else if (result === "frysk")
      return "frisian";
    return result;
  }
  function defer() {
    const deferred = {};
    deferred.promise = new Promise(function(resolve, reject) {
      deferred.resolve = resolve;
      deferred.reject = reject;
    });
    return deferred;
  }
  var EVAL_REGEX, fieldXMap, fieldYMap, Protocol;
  var init_scanProtocol = __esm({
    "../lidraughts/ui/ceval/src/scanProtocol.ts"() {
      "use strict";
      init_fen();
      init_util();
      EVAL_REGEX = new RegExp("" + /^info depth=(\d+) mean-depth=\S+ /.source + /score=(\S+) nodes=(\d+) /.source + /(?:time=(\S+) )?(?:nps=\S+ )?/.source + /pv=\"?([0-9\-xX\s]+)\"?/.source);
      fieldXMap = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5];
      fieldYMap = [1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10];
      Protocol = class {
        constructor(send, opts) {
          this.send = send;
          this.opts = opts;
          this.work = null;
          this.curEval = null;
          this.expectedPvs = 1;
          this.uciCache = {};
          const scanVariant = parseVariant(opts.variant);
          this.frisianVariant = scanVariant === "frisian";
          this.stopped = defer();
          this.stopped.resolve();
          this.send("hub");
          const newHashSize = this.opts.hashSize ? this.opts.hashSize() : 64;
          this.send("set-param name=tt-size value=" + scanHash(newHashSize));
          this.curHashSize = newHashSize;
          this.send("set-param name=variant value=" + scanVariant);
          switch (scanVariant) {
            case "normal":
            case "frisian":
            case "losing":
              this.send("set-param name=bb-size value=3");
              break;
            case "bt":
              this.send("set-param name=bb-size value=4");
              break;
          }
          this.send("init");
        }
        received(text) {
          text = String(text);
          if (text.startsWith("id name=")) {
            const nameText = text.substring(8).replace("version=", "");
            this.engineName = nameText.substring(0, nameText.indexOf("author=")).trim();
          } else if (text.startsWith("done")) {
            if (!this.stopped) this.stopped = defer();
            this.stopped.resolve();
            if (this.work && this.curEval) this.work.emit(this.curEval);
            return;
          }
          if (!this.work) return;
          let matches = text.match(EVAL_REGEX);
          if (!matches) return;
          let depth = parseInt(matches[1]), ev = Math.round(parseFloat(matches[2]) * 100), nodes = parseInt(matches[3]), elapsedMs = parseFloat(matches[4]) * 1e3 || 0, multiPv = 1, win = void 0;
          const walkLine = (pieces, king, srcF, dstF, forbiddenDsts, eyesF, eyesStraight) => {
            const srcY = fieldYMap[srcF], srcX = fieldXMap[srcF];
            const dstY = fieldYMap[dstF], dstX = fieldXMap[dstF];
            const up = dstY > srcY;
            const right = dstX > srcX || dstX == srcX && srcY % 2 == 0;
            const vertical = this.frisianVariant && dstY !== srcY && dstX === srcX && Math.abs(dstY - srcY) % 2 === 0;
            const horizontal = this.frisianVariant && dstX !== srcX && dstY === srcY;
            let walker = eyesF ? dstF : srcF, steps = 0, touchedDst = false;
            while ((king || steps < 1) && (steps === 0 || eyesF !== void 0 || walker !== dstF && !touchedDst)) {
              const walkerY = fieldYMap[walker];
              if (up) {
                walker += 5;
                if (vertical) walker += 5;
                else if (right) walker += walkerY % 2 == 1 ? 1 : 0;
                else walker += walkerY % 2 == 0 ? -1 : 0;
              } else if (horizontal) {
                if (right) {
                  if (fieldXMap[walker] < 5) walker += 1;
                  else return void 0;
                } else {
                  if (fieldXMap[walker] > 1) walker -= 1;
                  else return void 0;
                }
              } else {
                walker -= 5;
                if (vertical) walker -= 5;
                else if (right) walker += walkerY % 2 == 1 ? 1 : 0;
                else walker += walkerY % 2 == 0 ? -1 : 0;
              }
              if (walker < 0 || walker > 49) return void 0;
              if (!(horizontal || vertical) && Math.abs(fieldYMap[walker] - walkerY) !== 1) return void 0;
              if (pieces[walker]) {
                if (walker !== dstF)
                  return void 0;
                if (eyesF === void 0)
                  touchedDst = true;
                steps = 0;
              } else {
                steps++;
              }
              if (eyesF !== void 0) {
                if (eyesStraight) {
                  if (eyesF === walker) return walker;
                } else if ((!forbiddenDsts || !forbiddenDsts.includes(walker)) && walkLine(pieces, king, walker, eyesF) !== void 0) {
                  return walker;
                }
              }
            }
            return walker === dstF || touchedDst ? srcF : void 0;
          };
          const tryCaptures = (pieces, capts, cur, dest) => {
            const p = pieces[cur], king = p === "W" || p === "B";
            for (let i = 0; i < capts.length; i++) {
              const capt = capts[i];
              if (walkLine(pieces, king, cur, capt) !== void 0) {
                for (let k = 0; k < capts.length; k++) {
                  const captNext = i !== k ? capts[k] : capts.length === 1 ? dest : -1;
                  if (captNext !== -1) {
                    const pivots = [];
                    let pivot2;
                    do {
                      pivot2 = walkLine(pieces, king, cur, capt, pivots, captNext, i === k && capts.length === 1);
                      if (pivot2 !== void 0) {
                        const newCapts = capts.slice();
                        newCapts.splice(i, 1);
                        const newPieces = pieces.slice();
                        newPieces[capt] = "x";
                        newPieces[pivot2] = p;
                        newPieces[cur] = "";
                        const sequence = [pivot2].concat(tryCaptures(newPieces, newCapts, pivot2, dest));
                        if (sequence.length == capts.length) return sequence;
                        pivots.push(pivot2);
                      }
                    } while (pivot2 !== void 0);
                  }
                }
              }
            }
            return [];
          };
          let moveNr = 0;
          const moves = matches[5].split(" ").map((m) => {
            moveNr++;
            const takes = m.indexOf("x");
            if (takes != -1) {
              const cached = this.work && this.uciCache[this.work.currentFen + moveNr + m];
              if (cached) return cached;
              const fields = m.split("x").map((f) => parseInt(f) - 1);
              const orig = fields[0], dest = fields[1];
              let uci = [(orig + 1).toString()];
              if (fields.length > 3 && moveNr === 1) {
                const sequence = tryCaptures(scanPieces(this.work.currentFen), fields.slice(2), orig, dest);
                if (sequence) uci = uci.concat(sequence.map((m2) => (m2 + 1).toString()));
              } else uci.push((dest + 1).toString());
              const result = uci.join("x");
              if (this.work) this.uciCache[this.work.currentFen + moveNr + m] = result;
              return result;
            } else return m;
          });
          if (Math.abs(ev) > 9e3) {
            const ply = ev > 0 ? 1e4 - ev : -(1e4 + ev);
            win = Math.round((ply + ply % 2) / 2);
          } else if (Math.abs(ev) > 8e3) {
            const ply = ev > 0 ? 9e3 - ev : -(9e3 + ev);
            win = Math.round((ply + ply % 2) / 2);
          }
          if (this.expectedPvs < multiPv) this.expectedPvs = multiPv;
          if (depth < this.opts.minDepth) return;
          const pivot = this.work.threatMode ? 0 : 1;
          if (this.work.ply % 2 === pivot) {
            if (win) win = -win;
            else ev = -ev;
          }
          let pvData = {
            moves,
            cp: win ? void 0 : ev,
            win: win ? win : void 0,
            depth
          };
          if (multiPv === 1) {
            this.curEval = {
              fen: this.work.currentFen,
              maxDepth: this.work.maxDepth,
              depth,
              knps: elapsedMs ? nodes / elapsedMs : 0,
              nodes,
              cp: win ? void 0 : ev,
              win: win ? win : void 0,
              pvs: [pvData],
              millis: elapsedMs
            };
          } else if (this.curEval) {
            this.curEval.pvs.push(pvData);
            this.curEval.depth = Math.min(this.curEval.depth, depth);
          }
          if (multiPv === this.expectedPvs && this.curEval) {
            this.work.emit(this.curEval);
          }
        }
        start(w) {
          this.work = w;
          this.curEval = null;
          this.stopped = null;
          this.expectedPvs = 1;
          if (this.opts.threads) this.send("set-param name=threads value=" + this.opts.threads());
          if (this.opts.hashSize) {
            const newHashSize = this.opts.hashSize();
            if (newHashSize != this.curHashSize) {
              this.send("set-param name=tt-size value=" + scanHash(newHashSize));
              this.send("init");
              this.curHashSize = newHashSize;
            }
          }
          let command = `pos pos=${scanFen(this.work.initialFen)}`;
          if (this.frisianVariant) {
            const kingMoves = readKingMoves(this.work.initialFen);
            if ((kingMoves == null ? void 0 : kingMoves.black.key) && (kingMoves == null ? void 0 : kingMoves.black.count) || (kingMoves == null ? void 0 : kingMoves.white.key) && (kingMoves == null ? void 0 : kingMoves.white.count)) {
              let wolf = "";
              if (kingMoves.white.key && kingMoves.white.count) {
                wolf += `W${kingMoves.white.key}=${kingMoves.white.count}`;
              }
              if (kingMoves.black.key && kingMoves.black.count) {
                if (wolf) wolf += " ";
                wolf += `B${kingMoves.black.key}=${kingMoves.black.count}`;
              }
              command += ` wolf="${wolf}"`;
            }
          }
          const moves = this.work.moves.map((m) => {
            const parts = decomposeUci(m);
            if (parts.length > 2) return parts.join("x");
            return parts[0] + "-" + parts[parts.length - 1];
          });
          if (moves.length) {
            command += ` moves="${moves.join(" ")}"`;
          }
          this.send(command);
          if (this.work.maxDepth >= 99)
            this.send("level infinite");
          else {
            this.send("level move-time=90");
            this.send("level depth=" + this.work.maxDepth);
          }
          this.send("go analyze");
        }
        stop() {
          if (!this.stopped) {
            this.work = null;
            this.stopped = defer();
            this.send("stop");
          }
          return this.stopped.promise;
        }
        isComputing() {
          return !this.stopped;
        }
      };
    }
  });

  // ../lidraughts/ui/common/src/sync.ts
  function sync(promise) {
    const sync2 = {
      sync: void 0,
      promise: promise.then((v) => {
        sync2.sync = v;
        return v;
      })
    };
    return sync2;
  }
  var init_sync = __esm({
    "../lidraughts/ui/common/src/sync.ts"() {
    }
  });

  // ../lidraughts/ui/ceval/src/pool.ts
  var AbstractWorker, WebWorker, PNaClWorker, Pool;
  var init_pool = __esm({
    "../lidraughts/ui/ceval/src/pool.ts"() {
      "use strict";
      init_sync();
      init_scanProtocol();
      AbstractWorker = class {
        constructor(url, poolOpts, workerOpts) {
          this.url = url;
          this.poolOpts = poolOpts;
          this.workerOpts = workerOpts;
          this.isComputing = () => !!this.protocol.sync && this.protocol.sync.isComputing();
          this.engineName = () => this.protocol.sync && this.protocol.sync.engineName;
          this.protocol = sync(this.boot());
        }
        stop() {
          return this.protocol.promise.then((protocol) => protocol.stop());
        }
        start(work) {
          this.protocol.promise.then((protocol) => {
            const timeout = new Promise((_, reject) => setTimeout(reject, 1e3));
            Promise.race([protocol.stop(), timeout]).catch(() => {
              this.destroy();
              this.protocol = sync(this.boot());
            }).then(() => {
              this.protocol.promise.then((protocol2) => protocol2.start(work));
            });
          });
        }
      };
      WebWorker = class extends AbstractWorker {
        boot() {
          this.worker = new Worker(this.url);
          const protocol = new Protocol(this.send.bind(this), this.workerOpts);
          this.worker.addEventListener("message", (e) => {
            protocol.received(e.data);
          }, true);
          return Promise.resolve(protocol);
        }
        destroy() {
          this.worker.terminate();
        }
        send(cmd) {
          this.worker.postMessage(cmd);
        }
      };
      PNaClWorker = class extends AbstractWorker {
        boot() {
          return new Promise((resolve, reject) => {
            try {
              const listener = this.listener = document.createElement("div");
              listener.addEventListener("load", () => {
                resolve(new Protocol(this.send.bind(this), this.workerOpts));
              }, true);
              this.listener.addEventListener("error", (e) => {
                this.poolOpts.onCrash(e);
                reject(e);
              }, true);
              this.listener.addEventListener("message", (e) => {
                if (this.protocol.sync) this.protocol.sync.received(e.data);
              }, true);
              this.listener.addEventListener("crash", (e) => {
                const err = this.worker ? this.worker.lastError + " (exitStatus " + this.worker.exitStatus + ")" : e;
                this.poolOpts.onCrash(err);
              }, true);
              document.body.appendChild(listener);
              const worker = this.worker = document.createElement("object");
              worker.width = "0";
              worker.height = "0";
              worker.data = this.url;
              worker.type = "application/x-pnacl";
              listener.appendChild(worker);
            } catch (err) {
              console.log("exception while booting pnacl", err);
              this.destroy();
              this.poolOpts.onCrash(err);
              reject(err);
            }
          });
        }
        destroy() {
          if (this.worker) this.worker.remove();
          delete this.worker;
          if (this.listener) this.listener.remove();
          delete this.listener;
        }
        send(cmd) {
          if (this.worker) this.worker.postMessage(cmd);
        }
      };
      Pool = class {
        constructor(poolOpts, protocolOpts) {
          this.poolOpts = poolOpts;
          this.protocolOpts = protocolOpts;
          this.workers = [];
          this.token = 0;
          this.warmup = () => {
            if (this.workers.length) return;
            if (this.poolOpts.pnacl)
              this.workers.push(new PNaClWorker(this.poolOpts.pnacl, this.poolOpts, this.protocolOpts));
            else
              for (var i = 1; i <= 2; i++)
                this.workers.push(new WebWorker(this.poolOpts.wasm || this.poolOpts.asmjs, this.poolOpts, this.protocolOpts));
          };
          this.stop = () => this.workers.forEach((w) => w.stop());
          this.destroy = () => {
            this.stop();
            this.workers.forEach((w) => w.destroy());
          };
          this.isComputing = () => !!this.workers.length && this.workers[this.token].isComputing();
          this.engineName = () => this.workers[this.token] && this.workers[this.token].engineName();
        }
        getWorker() {
          this.warmup();
          const worker = new Promise((resolve, reject) => {
            const currentWorker = this.workers[this.token];
            currentWorker.stop().then(() => resolve(currentWorker));
            setTimeout(() => reject(), 300);
          });
          return worker.catch(() => {
            if (!this.poolOpts.pnacl) {
              this.workers[this.token].destroy();
              this.workers[this.token] = new WebWorker(this.poolOpts.wasm || this.poolOpts.asmjs, this.poolOpts, this.protocolOpts);
            }
            this.token = (this.token + 1) % this.workers.length;
            return Promise.resolve(this.workers[this.token]);
          });
        }
        start(work) {
          window.lidraughts.storage.set("ceval.pool.start", Date.now().toString());
          this.getWorker().then(function(worker) {
            worker.start(work);
          });
        }
      };
    }
  });

  // ../lidraughts/ui/ceval/src/winningChances.ts
  var winningChances_exports = {};
  __export(winningChances_exports, {
    povChances: () => povChances,
    povDiff: () => povDiff
  });
  function toPov(color, diff) {
    return color === "white" ? diff : -diff;
  }
  function rawWinningChances(cp) {
    return 2 / (1 + Math.exp(-4e-3 * cp)) - 1;
  }
  function cpWinningChances(cp) {
    return rawWinningChances(Math.min(Math.max(-1e3, cp), 1e3));
  }
  function winWinningChances(win) {
    var cp = (21 - Math.min(10, Math.abs(win))) * 100;
    var signed = cp * (win > 0 ? 1 : -1);
    return rawWinningChances(signed);
  }
  function evalWinningChances(ev) {
    return typeof ev.win !== "undefined" ? winWinningChances(ev.win) : cpWinningChances(ev.cp);
  }
  function povChances(color, ev) {
    return toPov(color, evalWinningChances(ev));
  }
  function povDiff(color, e1, e2) {
    return (povChances(color, e1) - povChances(color, e2)) / 2;
  }
  var init_winningChances = __esm({
    "../lidraughts/ui/ceval/src/winningChances.ts"() {
      "use strict";
    }
  });

  // ../lidraughts/ui/ceval/src/ctrl.ts
  function median(values) {
    values.sort((a, b) => a - b);
    const half = Math.floor(values.length / 2);
    return values.length % 2 ? values[half] : (values[half - 1] + values[half]) / 2;
  }
  function ctrl_default(opts) {
    const storageKey = function(k) {
      return opts.storageKeyPrefix ? opts.storageKeyPrefix + "." + k : k;
    };
    const pnaclSupported = false;
    const wasmSupported = typeof WebAssembly === "object" && WebAssembly.validate(Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0));
    const minDepth2 = 6;
    const maxDepth = opts.variant.key === "antidraughts" ? storedProp(storageKey("ceval.max-depth-ant"), 5) : storedProp(storageKey("ceval.max-depth"), 16);
    const multiPv = prop("1");
    const threads = storedProp(storageKey("ceval.threads"), Math.ceil((navigator.hardwareConcurrency || 1) / 2));
    const hashSize = storedProp(storageKey("ceval.hash-size"), 128);
    const infinite = storedProp("ceval.infinite", false);
    let curEval = void 0;
    const enableStorage = li.storage.makeBoolean(storageKey("client-eval-enabled"));
    const allowed = prop(opts.variant.key !== "russian" && opts.variant.key !== "brazilian");
    const enabled = prop(opts.possible && allowed() && enableStorage.get() && !document.hidden);
    let started = false;
    let lastStarted = false;
    const hovering = prop(null);
    const isDeeper = prop(false);
    const scanVariant = parseVariant(opts.variant.key);
    const scanPath = "vendor/scan/scan";
    const pool = new Pool({
      asmjs: li.assetUrl(scanPath + "_" + scanVariant + ".js", { sameDomain: true }),
      pnacl: pnaclSupported && li.assetUrl(scanPath + ".nmf"),
      wasm: wasmSupported && li.assetUrl(scanPath + "_" + scanVariant + ".wasm.js", { sameDomain: true }),
      onCrash: opts.onCrash
    }, {
      minDepth: minDepth2,
      variant: opts.variant.key,
      threads: pnaclSupported && threads,
      hashSize: pnaclSupported && hashSize
    });
    const npsRecorder = /* @__PURE__ */ (function() {
      const valuesNormal = [];
      const valuesAnti = [];
      const applies = function(ev, minDepth3) {
        return ev.knps && ev.depth >= minDepth3 && typeof ev.cp !== "undefined" && Math.abs(ev.cp) < 500 && ev.fen.split(",").length - 1 >= 10;
      };
      return function(ev, v) {
        if (!applies(ev, v === "antidraughts" ? 3 : 12)) return;
        const values = v === "antidraughts" ? valuesAnti : valuesNormal;
        values.push(ev.knps);
        if (values.length > 9) {
          const knps = median(values) || 0;
          let depth;
          if (v === "antidraughts") {
            depth = 5;
            if (knps > 500) depth = 6;
            if (knps > 1e3) depth = 7;
            if (knps > 2e3) depth = 8;
            if (knps > 3e3) depth = 9;
            if (knps > 5e3) depth = 10;
            if (knps > 8e3) depth = 11;
            if (knps > 11e3) depth = 12;
          } else {
            depth = 16;
            if (knps > 150) depth = 17;
            if (knps > 250) depth = 18;
            if (knps > 500) depth = 19;
            if (knps > 1e3) depth = 20;
            if (knps > 2e3) depth = 21;
            if (knps > 3e3) depth = 22;
            if (knps > 5e3) depth = 23;
            if (knps > 8e3) depth = 24;
            if (knps > 11e3) depth = 25;
          }
          maxDepth(depth);
          if (values.length > 40) values.shift();
        }
      };
    })();
    let lastEmitFen = null;
    const onEmit = throttle(200, (ev, work) => {
      sortPvsInPlace(ev.pvs, work.ply % 2 === (work.threatMode ? 1 : 0) ? "white" : "black");
      npsRecorder(ev, opts.variant.key);
      curEval = ev;
      opts.emit(ev, work);
      if (ev.fen !== lastEmitFen) {
        lastEmitFen = ev.fen;
        li.storage.set("ceval.fen", ev.fen);
      }
    });
    const effectiveMaxDepth = (forceMaxDepth = false) => forceMaxDepth || isDeeper() || infinite() ? 99 : parseInt(maxDepth());
    const sortPvsInPlace = (pvs, color) => pvs.sort(function(a, b) {
      return povChances(color, b) - povChances(color, a);
    });
    const start6 = (path, steps, threatMode, forceMaxDepth, deeper) => {
      if (!enabled() || !opts.possible) return;
      if (opts.variant.board && (opts.variant.board.key === "144" || opts.variant.board.key === "64")) return;
      if (window.lidraughts && window.lidraughts.cfg && window.lidraughts.cfg.key === "malay") return;
      isDeeper(deeper);
      const maxDepth2 = effectiveMaxDepth(forceMaxDepth);
      const step2 = steps[steps.length - 1];
      const existing = threatMode ? step2.threat : step2.ceval;
      if (existing && existing.depth >= maxDepth2) return;
      const work = {
        initialFen: steps[0].fen,
        moves: [],
        currentFen: step2.fen,
        path,
        ply: step2.ply,
        maxDepth: maxDepth2,
        multiPv: 1,
        // forceMaxDepth ? 1 : parseInt(multiPv()),
        threatMode,
        emit(ev) {
          if (enabled()) onEmit(ev, work);
        }
      };
      if (threatMode) {
        const c = step2.ply % 2 === 1 ? "W" : "B";
        const fen = c + step2.fen.slice(1);
        work.currentFen = fen;
        work.initialFen = fen;
      } else {
        for (let i = 1; i < steps.length; i++) {
          let s = steps[i];
          if (s.san.includes("x")) {
            work.moves = [];
            work.initialFen = s.fen;
          } else work.moves.push(s.uci);
        }
      }
      curEval = void 0;
      pool.start(work);
      started = {
        path,
        steps,
        threatMode
      };
    };
    function goDeeper() {
      const s = started || lastStarted;
      if (s) {
        stop2();
        start6(s.path, s.steps, s.threatMode, false, true);
      }
    }
    ;
    function stop2() {
      if (!enabled() || !started) return;
      pool.stop();
      lastStarted = started;
      started = false;
    }
    ;
    if (enabled()) {
      li.storage.set("ceval.fen", "start:" + Math.random());
      li.storage.make("round.ongoing").listen((_) => {
        enabled(false);
        opts.redraw();
      });
    }
    const curDepth = () => curEval ? curEval.depth : 0;
    const isComputing = () => !!started && pool.isComputing();
    return {
      pnaclSupported,
      wasmSupported,
      start: start6,
      stop: stop2,
      allowed,
      possible: opts.possible,
      enabled,
      multiPv,
      threads,
      hashSize,
      infinite,
      hovering,
      setHovering(fen, uci) {
        hovering(uci ? {
          fen,
          uci
        } : null);
        opts.setAutoShapes();
      },
      toggle() {
        if (!opts.possible || !allowed()) return;
        stop2();
        enabled(!enabled());
        if (document.visibilityState !== "hidden")
          enableStorage.set(enabled());
      },
      curDepth,
      effectiveMaxDepth,
      variant: opts.variant,
      isDeeper,
      goDeeper,
      canGoDeeper: () => curDepth() < 99 && !isDeeper() && !isComputing(),
      isComputing,
      engineName: pool.engineName,
      destroy: pool.destroy,
      redraw: opts.redraw
    };
  }
  var li;
  var init_ctrl = __esm({
    "../lidraughts/ui/ceval/src/ctrl.ts"() {
      "use strict";
      init_scanProtocol();
      init_pool();
      init_common();
      init_storage();
      init_throttle();
      init_winningChances();
      li = window.lidraughts;
    }
  });

  // ../lidraughts/ui/ceval/src/pv2san.ts
  function pv2san_default(fen, threat, moves, win, ply) {
    let turn = fen.slice(0, 1) === "W";
    if (threat) turn = !turn;
    let mvnr = ply ? Math.floor(ply / 2) + 1 : 1, first2 = true, s;
    const line = moves.map(function(sm) {
      s = "";
      if (turn) s = mvnr + ". ";
      else if (first2) s = mvnr + "... ";
      first2 = false;
      if (sm.includes("x")) {
        const parts = sm.split("x");
        s += parts[0] + "x" + parts[parts.length - 1];
      } else s += sm;
      if (!turn) mvnr++;
      turn = !turn;
      return s;
    }).join(" ");
    if (win !== void 0) {
      let winPlies = win * 2;
      if (win > 0 === turn) winPlies--;
      if (moves.length >= winPlies) return line.replace(/\+?$/, "#");
    }
    return line;
  }
  var init_pv2san = __esm({
    "../lidraughts/ui/ceval/src/pv2san.ts"() {
      "use strict";
    }
  });

  // ../lidraughts/ui/ceval/src/view.ts
  var view_exports = {};
  __export(view_exports, {
    getBestEval: () => getBestEval,
    renderCeval: () => renderCeval,
    renderGauge: () => renderGauge,
    renderPvs: () => renderPvs
  });
  function localEvalInfo(ctrl14, evs) {
    const ceval = ctrl14.getCeval(), trans = ctrl14.trans;
    if (!evs.client) return [
      evs.server && ctrl14.nextNodeBest() ? trans.noarg("usingServerAnalysis") : trans.noarg("loadingEngine")
    ];
    const t = evs.client.cloud ? [
      trans("depthX", evs.client.depth || 0),
      (0, import_snabbdom7.h)("span.cloud", { attrs: { title: trans.noarg("cloudAnalysis") } }, "Cloud")
    ] : [
      trans("depthX", (evs.client.depth || 0) + "/" + evs.client.maxDepth)
    ];
    if (ceval.canGoDeeper()) t.push((0, import_snabbdom7.h)("a.deeper", {
      attrs: {
        title: trans.noarg("goDeeper"),
        "data-icon": "O"
      },
      hook: {
        insert: (vnode) => vnode.elm.addEventListener("click", () => {
          ceval.goDeeper();
          ceval.redraw();
        })
      }
    }));
    else if (!evs.client.cloud && evs.client.knps) t.push(", " + Math.round(evs.client.knps) + " knodes/s");
    return t;
  }
  function threatInfo(ctrl14, threat) {
    if (!threat) return ctrl14.trans.noarg("loadingEngine");
    let t = ctrl14.trans("depthX", (threat.depth || 0) + "/" + threat.maxDepth);
    if (threat.knps) t += ", " + Math.round(threat.knps) + " knodes/s";
    return t;
  }
  function threatButton(ctrl14) {
    if (ctrl14.disableThreatMode && ctrl14.disableThreatMode()) return null;
    const node2 = ctrl14.getNode();
    return (0, import_snabbdom7.h)("a.show-threat", {
      class: {
        active: ctrl14.threatMode(),
        hidden: node2.displayPly !== void 0 && node2.displayPly !== node2.ply
      },
      attrs: {
        "data-icon": "7",
        title: ctrl14.trans.noarg("showThreat") + " (x)"
      },
      hook: {
        insert: (vnode) => vnode.elm.addEventListener("click", ctrl14.toggleThreatMode)
      }
    });
  }
  function engineName(ctrl14) {
    const version = ctrl14.engineName();
    return [
      (0, import_snabbdom7.h)("span", version ? {
        attrs: { title: version }
      } : {}, window.lidraughts.engineName),
      ctrl14.pnaclSupported ? (0, import_snabbdom7.h)("span.native", "pnacl") : ctrl14.wasmSupported ? (0, import_snabbdom7.h)("span.native", "wasm") : (0, import_snabbdom7.h)("span.asmjs", "asmjs")
    ];
  }
  function getBestEval(evs) {
    const serverEv = evs.server, localEv = evs.client;
    if (!serverEv) return localEv;
    if (!localEv) return serverEv;
    if (localEv.nodes > serverNodes || typeof localEv.win !== "undefined" && (typeof serverEv.win === "undefined" || Math.abs(localEv.win) < Math.abs(serverEv.win)))
      return localEv;
    return serverEv;
  }
  function renderGauge(ctrl14) {
    if (ctrl14.ongoing || !ctrl14.showEvalGauge()) return;
    let ev, bestEv = getBestEval(ctrl14.currentEvals());
    if (bestEv) {
      ev = povChances("white", bestEv);
      gaugeLast = ev;
    } else ev = gaugeLast;
    return (0, import_snabbdom7.h)("div.eval-gauge", {
      class: {
        empty: ev === null,
        reverse: ctrl14.getOrientation() === "black"
      }
    }, [
      (0, import_snabbdom7.h)("div.black", { attrs: { style: `height: ${100 - (ev + 1) * 50}%` } }),
      ...gaugeTicks
    ]);
  }
  function renderCeval(ctrl14) {
    const instance = ctrl14.getCeval(), trans = ctrl14.trans;
    if (!instance.allowed() || !instance.possible || !ctrl14.showComputer()) return;
    const enabled = instance.enabled(), evs = ctrl14.currentEvals(), threatMode = ctrl14.threatMode(), threat = threatMode && ctrl14.getNode().threat, bestEv = threat || getBestEval(evs);
    let pearl, percent;
    if (bestEv && typeof bestEv.cp !== "undefined") {
      pearl = renderEval(bestEv.cp);
      percent = evs.client ? Math.min(100, Math.round(100 * evs.client.depth / (evs.client.maxDepth || instance.effectiveMaxDepth()))) : 0;
    } else if (bestEv && defined(bestEv.win)) {
      pearl = "#" + bestEv.win;
      percent = 100;
    } else if (ctrl14.gameOver()) {
      pearl = "-";
      percent = 0;
    } else {
      pearl = enabled ? (0, import_snabbdom7.h)("i.ddloader") : (0, import_snabbdom7.h)("i");
      percent = 0;
    }
    if (threatMode) {
      if (threat) percent = Math.min(100, Math.round(100 * threat.depth / threat.maxDepth));
      else percent = 0;
    }
    const progressBar = enabled ? (0, import_snabbdom7.h)("div.bar", (0, import_snabbdom7.h)("span", {
      class: { threat: threatMode },
      attrs: { style: `width: ${percent}%` },
      hook: {
        postpatch: (old, vnode) => {
          if (old.data.percent > percent || !!old.data.threatMode != threatMode) {
            const el = vnode.elm;
            const p = el.parentNode;
            p.removeChild(el);
            p.appendChild(el);
          }
          vnode.data.percent = percent;
          vnode.data.threatMode = threatMode;
        }
      }
    })) : null;
    const body = enabled ? [
      (0, import_snabbdom7.h)("pearl", [pearl]),
      (0, import_snabbdom7.h)("div.engine", [
        ...threatMode ? [trans.noarg("showThreat")] : engineName(instance),
        (0, import_snabbdom7.h)(
          "span.info",
          ctrl14.gameOver() ? [trans.noarg("gameOver")] : threatMode ? [threatInfo(ctrl14, threat)] : localEvalInfo(ctrl14, evs)
        )
      ])
    ] : [
      pearl ? (0, import_snabbdom7.h)("pearl", [pearl]) : null,
      (0, import_snabbdom7.h)("help", [
        ...engineName(instance),
        (0, import_snabbdom7.h)("br"),
        trans.noarg("inLocalBrowser")
      ])
    ];
    const switchButton = ctrl14.mandatoryCeval && ctrl14.mandatoryCeval() ? null : (0, import_snabbdom7.h)("div.switch", {
      attrs: { title: trans.noarg("toggleLocalEvaluation") + " (l)" }
    }, [
      (0, import_snabbdom7.h)("input#analyse-toggle-ceval.cmn-toggle.cmn-toggle--subtle", {
        attrs: {
          type: "checkbox",
          checked: enabled
        },
        hook: {
          insert: (vnode) => vnode.elm.addEventListener("change", ctrl14.toggleCeval)
        }
      }),
      (0, import_snabbdom7.h)("label", { attrs: { "for": "analyse-toggle-ceval" } })
    ]);
    return (0, import_snabbdom7.h)("div.ceval" + (enabled ? ".enabled" : ""), {
      class: {
        computing: percent < 100 && instance.isComputing()
      }
    }, [
      progressBar,
      ...body,
      threatButton(ctrl14),
      switchButton
    ]);
  }
  function getElFen(el) {
    return el.getAttribute("data-fen");
  }
  function getElUci(e) {
    return $(e.target).closest("div.pv").attr("data-uci");
  }
  function checkHover(el, instance) {
    window.lidraughts.requestIdleCallback(() => {
      instance.setHovering(getElFen(el), $(el).find("div.pv:hover").attr("data-uci"));
    });
  }
  function renderPvs(ctrl14) {
    const instance = ctrl14.getCeval();
    if (!instance.allowed() || !instance.possible || !instance.enabled() || ctrl14.gameOver() === "checkmate") return;
    const multiPv = parseInt(instance.multiPv()), node2 = ctrl14.getCevalNode();
    let pvs, threat = false;
    if (ctrl14.threatMode() && node2.threat) {
      pvs = node2.threat.pvs;
      threat = true;
    } else if (node2.ceval) pvs = node2.ceval.pvs;
    else pvs = [];
    return (0, import_snabbdom7.h)("div.pv_box", {
      attrs: { "data-fen": node2.fen },
      hook: {
        insert: (vnode) => {
          const el = vnode.elm;
          el.addEventListener("mouseover", (e) => {
            instance.setHovering(getElFen(el), getElUci(e));
          });
          el.addEventListener("mouseout", () => {
            instance.setHovering(getElFen(el));
          });
          el.addEventListener("mousedown", (e) => {
            const uci = getElUci(e);
            if (uci) ctrl14.playUci(uci);
          });
          checkHover(el, instance);
        },
        postpatch: (_, vnode) => checkHover(vnode.elm, instance)
      }
    }, [...Array(multiPv).keys()].map(function(i) {
      if (!pvs[i]) return (0, import_snabbdom7.h)("div.pv");
      const san = pv2san_default(node2.fen, threat, pvs[i].moves.slice(0, 12), pvs[i].win, node2.ply);
      return (0, import_snabbdom7.h)("div.pv", threat ? {} : {
        attrs: { "data-uci": scan2uci(pvs[i].moves[0]) }
      }, [
        multiPv > 1 ? (0, import_snabbdom7.h)("strong", defined(pvs[i].win) ? "#" + pvs[i].win : renderEval(pvs[i].cp)) : null,
        (0, import_snabbdom7.h)("span", san)
      ]);
    }));
  }
  var import_snabbdom7, gaugeLast, gaugeTicks, serverNodes;
  var init_view = __esm({
    "../lidraughts/ui/ceval/src/view.ts"() {
      "use strict";
      init_winningChances();
      init_common();
      init_main();
      init_pv2san();
      import_snabbdom7 = __toESM(require_snabbdom());
      init_main2();
      gaugeLast = 0;
      gaugeTicks = [...Array(8).keys()].map(
        (i) => (0, import_snabbdom7.h)(i === 3 ? "tick.zero" : "tick", { attrs: { style: `height: ${(i + 1) * 12.5}%` } })
      );
      serverNodes = 5e6;
    }
  });

  // ../lidraughts/ui/ceval/src/main.ts
  function isEvalBetter(a, b) {
    return !b || a.depth > b.depth || a.depth === b.depth && a.nodes > b.nodes;
  }
  function scan2uci(san) {
    if (!san)
      return san;
    else if (san.includes("x"))
      return san.split("x").map((m) => m.length == 1 ? "0" + m : m).join("");
    else if (san.includes("-"))
      return san.split("-").map((m) => m.length == 1 ? "0" + m : m).join("");
    else
      return san;
  }
  function scan2san(san) {
    if (!san) return san;
    const sep = san.includes("x") ? "x" : "-", parts = san.split(sep);
    if (parts.length < 2) return san;
    return parts[0] + sep + parts[parts.length - 1];
  }
  var init_main2 = __esm({
    "../lidraughts/ui/ceval/src/main.ts"() {
      init_ctrl();
      init_view();
      init_winningChances();
      init_pv2san();
      window.lidraughts.storage.make("ceval.pool.start").listen(() => {
        const toggle = document.getElementById("analyse-toggle-ceval");
        if (toggle && toggle.checked) toggle.click();
      });
    }
  });

  // ../lidraughts/ui/analyse/src/explorer/explorerXhr.ts
  var explorerXhr_exports = {};
  __export(explorerXhr_exports, {
    opening: () => opening,
    tablebase: () => tablebase
  });
  function opening(endpoint, variant, fen, config, withGames) {
    let url;
    const params = {
      fen,
      moves: 12
    };
    if (!withGames) params.topGames = params.recentGames = 0;
    if (config.db.selected() === "masters") url = "/master";
    else {
      url = "/lidraughts";
      params["variant"] = variant;
      params["speeds[]"] = config.speed.selected();
      params["ratings[]"] = config.rating.selected();
      params["years[]"] = config.year.selected();
      params["player"] = config.player.selected();
      params["noTimeouts"] = config.noTimeouts() ? 1 : 0;
      params["noProvisional"] = config.noProvisional() ? 1 : 0;
    }
    return $.ajax({
      url: endpoint + url,
      data: params,
      cache: true
    }).then((data) => {
      data.opening = true;
      data.fen = fen;
      return data;
    });
  }
  function tablebase(endpoint, variant, fen) {
    const effectiveVariant = variant === "fromPosition" ? "standard" : variant;
    return $.ajax({
      url: endpoint + "/" + effectiveVariant,
      data: { fen },
      cache: true
    }).then((data) => {
      data.tablebase = true;
      data.fen = fen;
      return data;
    });
  }
  var init_explorerXhr = __esm({
    "../lidraughts/ui/analyse/src/explorer/explorerXhr.ts"() {
      "use strict";
    }
  });

  // ../lidraughts/ui/analyse/src/study/inviteForm.ts
  function ctrl(send, members, setTab, redraw, trans) {
    const open = prop(false);
    let followings = [];
    let spectators = [];
    function updateFollowings(f) {
      followings = f(followings);
      if (open()) redraw();
    }
    ;
    return {
      open,
      candidates() {
        const existing = members();
        return followings.concat(spectators).map(shortenTitleName).filter(function(elem, idx, arr) {
          return arr.indexOf(elem) >= idx && // remove duplicates
          !existing.hasOwnProperty(titleNameToId(elem));
        }).sort();
      },
      members,
      setSpectators(usernames) {
        spectators = usernames;
      },
      setFollowings(usernames) {
        updateFollowings((_) => usernames);
      },
      delFollowing(username) {
        updateFollowings(function(prevs) {
          return prevs.filter(function(u) {
            return username !== u;
          });
        });
      },
      addFollowing(username) {
        updateFollowings(function(prevs) {
          return prevs.concat([username]);
        });
      },
      toggle() {
        open(!open());
        if (open()) send("following_onlines");
      },
      invite(titleName) {
        if (titleName) {
          send("invite", titleNameToId(titleName));
          setTab();
        }
      },
      redraw,
      trans
    };
  }
  function view4(ctrl14) {
    const candidates = ctrl14.candidates();
    return modal({
      class: "study__invite",
      onClose() {
        ctrl14.open(false);
        ctrl14.redraw();
      },
      content: [
        (0, import_snabbdom9.h)("h2", ctrl14.trans.noarg("inviteToTheStudy")),
        (0, import_snabbdom9.h)("p.info", { attrs: { "data-icon": "\uE005" } }, ctrl14.trans.noarg("pleaseOnlyInvitePeopleYouKnow")),
        (0, import_snabbdom9.h)("div.input-wrapper", [
          // because typeahead messes up with snabbdom
          (0, import_snabbdom9.h)("input", {
            attrs: { placeholder: ctrl14.trans.noarg("searchByUsername") },
            hook: onInsert((el) => {
              window.lidraughts.userAutocomplete($(el), {
                tag: "span",
                onSelect(v) {
                  ctrl14.invite(v.name);
                  $(el).typeahead("close");
                  el.value = "";
                  ctrl14.redraw();
                }
              });
            })
          })
        ]),
        candidates.length ? (0, import_snabbdom9.h)("div.users", candidates.map(function(username) {
          return (0, import_snabbdom9.h)("span.button.button-metal", {
            key: username,
            hook: bind("click", (_) => ctrl14.invite(username))
          }, username);
        })) : void 0
      ]
    });
  }
  var import_snabbdom9;
  var init_inviteForm = __esm({
    "../lidraughts/ui/analyse/src/study/inviteForm.ts"() {
      "use strict";
      import_snabbdom9 = __toESM(require_snabbdom());
      init_util2();
      init_common();
      init_modal();
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyMembers.ts
  function memberActivity(onIdle) {
    let timeout;
    let schedule = function() {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(onIdle, 100);
    };
    schedule();
    return schedule;
  }
  function ctrl2(opts) {
    const dict = prop(opts.initDict);
    const confing = prop(void 0);
    let active = {};
    let online = {};
    let spectatorIds = [];
    const max = 30;
    function owner() {
      return dict()[opts.ownerId];
    }
    ;
    function isOwner() {
      return opts.myId === opts.ownerId;
    }
    ;
    function myMember() {
      return opts.myId ? dict()[opts.myId] : null;
    }
    ;
    function canContribute() {
      var m = myMember();
      return m && m.role === "w";
    }
    ;
    const inviteForm = ctrl(opts.send, dict, () => opts.tab("members"), opts.redraw, opts.trans);
    function setActive(id) {
      if (opts.tab() !== "members") return;
      if (active[id]) active[id]();
      else active[id] = memberActivity(function() {
        delete active[id];
        opts.redraw();
      });
      opts.redraw();
    }
    ;
    function updateOnline() {
      online = {};
      const members = dict();
      spectatorIds.forEach(function(id) {
        if (members[id]) online[id] = true;
      });
      if (opts.tab() === "members") opts.redraw();
    }
    return {
      dict,
      confing,
      myId: opts.myId,
      inviteForm,
      update(members) {
        if (isOwner()) confing(Object.keys(members).find(function(uid) {
          return !dict()[uid];
        }));
        const wasViewer = myMember() && !canContribute();
        const wasContrib = myMember() && canContribute();
        dict(members);
        if (wasViewer && canContribute()) {
          if (window.lidraughts.once("study-tour")) opts.startTour();
          opts.onBecomingContributor();
          opts.notif.set({
            text: opts.trans.noarg("youAreNowAContributor"),
            duration: 3e3
          });
        } else if (wasContrib && !canContribute()) opts.notif.set({
          text: opts.trans.noarg("youAreNowASpectator"),
          duration: 3e3
        });
        updateOnline();
      },
      setActive,
      isActive(id) {
        return !!active[id];
      },
      owner,
      myMember,
      isOwner,
      canContribute,
      max,
      setRole(id, role) {
        setActive(id);
        opts.send("setRole", {
          userId: id,
          role
        });
        confing(void 0);
      },
      kick(id) {
        opts.send("kick", id);
        confing(void 0);
      },
      leave() {
        opts.send("leave");
      },
      ordered() {
        const d = dict();
        return Object.keys(d).map((id) => d[id]).sort((a, b) => a.role === "r" && b.role === "w" ? 1 : a.role === "w" && b.role === "r" ? -1 : 0);
      },
      size() {
        return Object.keys(dict()).length;
      },
      setSpectators(usernames) {
        const names = usernames || [];
        this.inviteForm.setSpectators(names);
        spectatorIds = names.map(titleNameToId);
        updateOnline();
      },
      isOnline(userId) {
        return online[userId];
      },
      hasOnlineContributor() {
        const members = dict();
        for (let i in members) if (online[i] && members[i].role === "w") return true;
        return false;
      }
    };
  }
  function view5(ctrl14) {
    const isOwner = ctrl14.members.isOwner();
    function username(member) {
      var u = member.user;
      return (0, import_snabbdom10.h)("span.user-link.ulpt", {
        attrs: { "data-href": "/@/" + u.name }
      }, (u.title ? (u.title.endsWith("-64") ? u.title.slice(0, u.title.length - 3) : u.title) + " " : "") + u.name);
    }
    ;
    function statusIcon(member) {
      const contrib = member.role === "w";
      return (0, import_snabbdom10.h)("span.status", {
        class: {
          contrib,
          active: ctrl14.members.isActive(member.user.id),
          online: ctrl14.members.isOnline(member.user.id)
        },
        attrs: { title: ctrl14.trans.noarg(contrib ? "contributor" : "spectator") }
      }, [
        iconTag(contrib ? "r" : "v")
      ]);
    }
    ;
    function configButton(ctrl15, member) {
      if (isOwner && member.user.id !== ctrl15.members.myId)
        return (0, import_snabbdom10.h)("act", {
          key: "cfg-" + member.user.id,
          attrs: dataIcon("%"),
          hook: bind("click", (_) => {
            ctrl15.members.confing(ctrl15.members.confing() === member.user.id ? null : member.user.id);
          }, ctrl15.redraw)
        });
      if (!isOwner && member.user.id === ctrl15.members.myId)
        return (0, import_snabbdom10.h)("act.leave", {
          key: "leave",
          attrs: {
            "data-icon": "F",
            title: ctrl15.trans.noarg("leaveTheStudy")
          },
          hook: bind("click", ctrl15.members.leave, ctrl15.redraw)
        });
    }
    ;
    function memberConfig(member) {
      const roleId = "member-role";
      return (0, import_snabbdom10.h)("m-config", {
        key: member.user.id + "-config",
        hook: onInsert((el) => scrollTo($(el).parent(".members")[0], el))
      }, [
        (0, import_snabbdom10.h)("div.role", [
          (0, import_snabbdom10.h)("div.switch", [
            (0, import_snabbdom10.h)("input.cmn-toggle", {
              attrs: {
                id: roleId,
                type: "checkbox",
                checked: member.role === "w"
              },
              hook: bind("change", (e) => {
                ctrl14.members.setRole(member.user.id, e.target.checked ? "w" : "r");
              }, ctrl14.redraw)
            }),
            (0, import_snabbdom10.h)("label", { attrs: { "for": roleId } })
          ]),
          (0, import_snabbdom10.h)("label", { attrs: { "for": roleId } }, ctrl14.trans.noarg("contributor"))
        ]),
        (0, import_snabbdom10.h)("div.kick", (0, import_snabbdom10.h)("a.button.button-red.button-empty.text", {
          attrs: dataIcon("L"),
          hook: bind("click", (_) => ctrl14.members.kick(member.user.id), ctrl14.redraw)
        }, ctrl14.trans.noarg("kick")))
      ]);
    }
    ;
    var ordered = ctrl14.members.ordered();
    return (0, import_snabbdom10.h)("div.study__members", {
      hook: {
        insert: (_) => {
          window.lidraughts.pubsub.emit("content_loaded");
          window.lidraughts.pubsub.emit("chat.resize");
        }
      }
    }, [
      ...ordered.map(function(member) {
        const confing = ctrl14.members.confing() === member.user.id;
        return [
          (0, import_snabbdom10.h)("div", {
            key: member.user.id,
            class: { editing: !!confing }
          }, [
            (0, import_snabbdom10.h)("div.left", [
              statusIcon(member),
              username(member)
            ]),
            configButton(ctrl14, member)
          ]),
          confing ? memberConfig(member) : null
        ];
      }).reduce((a, b) => a.concat(b), []),
      isOwner && ordered.length < ctrl14.members.max ? (0, import_snabbdom10.h)("div.add", {
        key: "add",
        hook: bind("click", ctrl14.members.inviteForm.toggle, ctrl14.redraw)
      }, [
        (0, import_snabbdom10.h)("div.left", [
          (0, import_snabbdom10.h)("span.status", iconTag("O")),
          (0, import_snabbdom10.h)("div.user-link", ctrl14.trans.noarg("addMembers"))
        ])
      ]) : null
    ]);
  }
  var import_snabbdom10;
  var init_studyMembers = __esm({
    "../lidraughts/ui/analyse/src/study/studyMembers.ts"() {
      "use strict";
      import_snabbdom10 = __toESM(require_snabbdom());
      init_util2();
      init_common();
      init_inviteForm();
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyXhr.ts
  function reload(baseUrl3, id, chapterId) {
    let url = "/" + baseUrl3 + "/" + id;
    if (chapterId) url += "/" + chapterId;
    return $.ajax({
      url,
      headers
    });
  }
  function variants() {
    return $.ajax({
      url: "/variant",
      headers,
      cache: true
    });
  }
  function glyphs() {
    return $.ajax({
      url: window.lidraughts.assetUrl("glyphs.json", { noVersion: true }),
      headers,
      cache: true
    });
  }
  function chapterConfig(studyId, chapterId) {
    return $.ajax({
      url: `/study/${studyId}/${chapterId}/meta`,
      headers
    });
  }
  function practiceComplete(chapterId, nbMoves) {
    return $.ajax({
      method: "POST",
      url: `/practice/complete/${chapterId}/${nbMoves}`,
      headers
    });
  }
  function importPdn(studyId, data, sri) {
    return $.ajax({
      method: "POST",
      url: `/study/${studyId}/import-pdn?sri=${sri}`,
      data,
      headers
    });
  }
  function multiBoard(studyId, page, playing) {
    return $.ajax({
      url: `/study/${studyId}/multi-board?page=${page}&playing=${playing}`,
      headers
    });
  }
  var headers;
  var init_studyXhr = __esm({
    "../lidraughts/ui/analyse/src/study/studyXhr.ts"() {
      "use strict";
      headers = {
        "Accept": "application/vnd.lidraughts.v2+json"
      };
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyTour.ts
  function study(ctrl14) {
    window.lidraughts.loadScript("javascripts/study/tour.js").then(() => {
      window.lidraughts["studyTour"]({
        userId: ctrl14.opts.userId,
        isContrib: ctrl14.study.members.canContribute(),
        isOwner: ctrl14.study.members.isOwner(),
        setTab: (tab) => {
          ctrl14.study.vm.tab(tab);
          ctrl14.redraw();
        }
      });
    });
  }
  function chapter(setTab) {
    window.lidraughts.loadScript("javascripts/study/tour-chapter.js").then(() => {
      window.lidraughts["studyTourChapter"]({
        setTab
      });
    });
  }
  var init_studyTour = __esm({
    "../lidraughts/ui/analyse/src/study/studyTour.ts"() {
      "use strict";
    }
  });

  // ../lidraughts/ui/analyse/src/study/chapterNewForm.ts
  function fieldValue(e, id) {
    const el = e.target.querySelector("#chapter-" + id);
    return el ? el.value : null;
  }
  function ctrl3(send, chapters, setTab, root2) {
    const multiPdnMax = 20;
    const vm = {
      variants: [],
      open: false,
      initial: prop(false),
      tab: storedProp("study.form.tab", "init"),
      editor: null,
      editorFen: prop(null)
    };
    function loadVariants() {
      if (!vm.variants.length) variants().then(function(vs) {
        vm.variants = vs;
        root2.redraw();
      });
    }
    ;
    function open() {
      vm.open = true;
      loadVariants();
      vm.initial(false);
    }
    function close() {
      vm.open = false;
    }
    return {
      vm,
      open,
      root: root2,
      openInitial() {
        open();
        vm.initial(true);
      },
      close,
      toggle() {
        if (vm.open) close();
        else open();
      },
      submit(d) {
        const study2 = root2.study;
        d.initial = vm.initial();
        d.sticky = study2.vm.mode.sticky;
        if (!d.pdn) send("addChapter", d);
        else importPdn(study2.data.id, d, study2.sri);
        close();
        setTab();
      },
      chapters,
      startTour: () => chapter((tab) => {
        vm.tab(tab);
        root2.redraw();
      }),
      multiPdnMax,
      redraw: root2.redraw
    };
  }
  function view6(ctrl14) {
    const trans = ctrl14.root.trans;
    const activeTab = ctrl14.vm.tab();
    const makeTab = function(key, name, title) {
      return (0, import_snabbdom11.h)("span." + key, {
        class: { active: activeTab === key },
        attrs: { title },
        hook: bind("click", () => ctrl14.vm.tab(key), ctrl14.root.redraw)
      }, name);
    };
    const gameOrPdn = activeTab === "game" || activeTab === "pdn";
    const currentChapter = ctrl14.root.study.data.chapter;
    const mode = currentChapter.practice ? "practice" : defined(currentChapter.conceal) ? "conceal" : currentChapter.gamebook ? "gamebook" : "normal";
    return modal({
      class: "chapter-new",
      onClose() {
        ctrl14.close();
        ctrl14.redraw();
      },
      content: [
        activeTab === "edit" ? null : (0, import_snabbdom11.h)("h2", [
          trans.noarg("newChapter"),
          (0, import_snabbdom11.h)("i.help", {
            attrs: { "data-icon": "\uE005" },
            hook: bind("click", ctrl14.startTour)
          })
        ]),
        (0, import_snabbdom11.h)("form.form3", {
          hook: bindSubmit((e) => {
            const o = {
              fen: fieldValue(e, "fen") || (ctrl14.vm.tab() === "edit" ? ctrl14.vm.editorFen() : null)
            };
            "name game variant pdn orientation mode".split(" ").forEach((field) => {
              o[field] = fieldValue(e, field);
            });
            ctrl14.submit(o);
          }, ctrl14.redraw)
        }, [
          (0, import_snabbdom11.h)("div.form-group", [
            (0, import_snabbdom11.h)("label.form-label", {
              attrs: { for: "chapter-name" }
            }, trans.noarg("name")),
            (0, import_snabbdom11.h)("input#chapter-name.form-control", {
              attrs: {
                minlength: 2,
                maxlength: 80
              },
              hook: onInsert((el) => {
                if (!el.value) {
                  el.value = trans("chapterX", ctrl14.vm.initial() ? 1 : ctrl14.chapters().length + 1);
                  el.select();
                  el.focus();
                }
              })
            })
          ]),
          (0, import_snabbdom11.h)("div.tabs-horiz", [
            makeTab("init", trans.noarg("empty"), trans.noarg("startFromInitialPosition")),
            makeTab("edit", trans.noarg("editor"), trans.noarg("startFromCustomPosition")),
            makeTab("game", "URL", trans.noarg("loadAGameByUrl")),
            makeTab("fen", "FEN", trans.noarg("loadAPositionFromFen")),
            makeTab("pdn", "PDN", trans.noarg("loadAGameFromPdn"))
          ]),
          activeTab === "edit" ? (0, import_snabbdom11.h)("div.board-editor-wrap.is2d", {
            hook: {
              insert: (vnode) => {
                $.when(
                  window.lidraughts.loadScript("compiled/lidraughts.editor.min.js"),
                  $.get("/editor.json", {
                    fen: ctrl14.root.node.fen,
                    variant: currentChapter.setup.variant.key
                  })
                ).then(function(_, b) {
                  const data = b[0];
                  data.embed = true;
                  data.options = {
                    onChange: ctrl14.vm.editorFen
                  };
                  ctrl14.vm.editor = window["LidraughtsEditor"](vnode.elm, data);
                  ctrl14.vm.editorFen(ctrl14.vm.editor.getFen());
                  const el = vnode.elm.parentElement, elVariant = el && el.querySelector("#chapter-variant"), elOrientation = el && el.querySelector("#chapter-orientation");
                  if (elVariant) ctrl14.vm.editor.changeVariant(elVariant.value);
                  if (elOrientation) ctrl14.vm.editor.setOrientation(elOrientation.value);
                });
              },
              destroy: (_) => {
                ctrl14.vm.editor = null;
              }
            }
          }, [spinner()]) : null,
          activeTab === "game" ? (0, import_snabbdom11.h)("div.form-group", [
            (0, import_snabbdom11.h)("label.form-label", {
              attrs: { "for": "chapter-game" }
            }, "Load a game from lidraughts.org"),
            (0, import_snabbdom11.h)("input#chapter-game.form-control", {
              attrs: { placeholder: trans.noarg("urlOfTheGame") }
            })
          ]) : null,
          activeTab === "fen" ? (0, import_snabbdom11.h)("div.form-group", [
            (0, import_snabbdom11.h)("input#chapter-fen.form-control", {
              attrs: {
                value: ctrl14.root.node.fen,
                placeholder: trans.noarg("loadAPositionFromFen")
              }
            })
          ]) : null,
          activeTab === "pdn" ? (0, import_snabbdom11.h)("div.form-group", [
            (0, import_snabbdom11.h)("textarea#chapter-pdn.form-control", {
              attrs: { placeholder: trans.plural("pasteYourPdnTextHereUpToNbGames", ctrl14.multiPdnMax) }
            }),
            window.FileReader ? (0, import_snabbdom11.h)("input#chapter-pdn-file.form-control", {
              attrs: {
                type: "file",
                accept: ".pdn"
              },
              hook: bind("change", (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function() {
                  document.getElementById("chapter-pdn").value = reader.result;
                };
                reader.readAsText(file);
              })
            }) : null
          ]) : null,
          (0, import_snabbdom11.h)("div.form-split", [
            (0, import_snabbdom11.h)("div.form-group.form-half", [
              (0, import_snabbdom11.h)("label.form-label", {
                attrs: { "for": "chapter-variant" }
              }, trans.noarg("variant")),
              (0, import_snabbdom11.h)("select#chapter-variant.form-control", {
                attrs: { disabled: gameOrPdn },
                hook: bind("change", (e) => {
                  ctrl14.vm.editor && ctrl14.vm.editor.changeVariant(e.target.value);
                })
              }, gameOrPdn ? [
                (0, import_snabbdom11.h)("option", trans.noarg("automatic"))
              ] : ctrl14.vm.variants.map((v) => option(v.key, currentChapter.setup.variant.key, v.name)))
            ]),
            (0, import_snabbdom11.h)("div.form-group.form-half", [
              (0, import_snabbdom11.h)("label.form-label", {
                attrs: { "for": "chapter-orientation" }
              }, trans.noarg("orientation")),
              (0, import_snabbdom11.h)("select#chapter-orientation.form-control", {
                hook: bind("change", (e) => {
                  ctrl14.vm.editor && ctrl14.vm.editor.setOrientation(e.target.value);
                })
              }, ["white", "black"].map(function(color) {
                return option(color, currentChapter.setup.orientation, trans.noarg(color));
              }))
            ])
          ]),
          (0, import_snabbdom11.h)("div.form-group", [
            (0, import_snabbdom11.h)("label.form-label", {
              attrs: { "for": "chapter-mode" }
            }, trans.noarg("analysisMode")),
            (0, import_snabbdom11.h)("select#chapter-mode.form-control", modeChoices.map((c) => option(c[0], mode, trans.noarg(c[1]))))
          ]),
          button(trans.noarg("createChapter"))
        ])
      ]
    });
  }
  var import_snabbdom11, modeChoices;
  var init_chapterNewForm = __esm({
    "../lidraughts/ui/analyse/src/study/chapterNewForm.ts"() {
      "use strict";
      import_snabbdom11 = __toESM(require_snabbdom());
      init_common();
      init_storage();
      init_util2();
      init_studyXhr();
      init_modal();
      init_studyTour();
      modeChoices = [
        ["normal", "normalAnalysis"],
        ["practice", "practiceWithComputer"],
        ["conceal", "hideNextMoves"],
        ["gamebook", "interactiveLesson"]
      ];
    }
  });

  // ../lidraughts/ui/analyse/src/study/chapterEditForm.ts
  function ctrl4(send, chapterConfig2, trans, redraw) {
    const current = prop(null);
    function open(data) {
      current({
        id: data.id,
        name: data.name
      });
      chapterConfig2(data.id).then((d) => {
        current(d);
        redraw();
      });
    }
    ;
    function isEditing(id) {
      const c = current();
      return c ? c.id === id : false;
    }
    ;
    return {
      open,
      toggle(data) {
        if (isEditing(data.id)) current(null);
        else open(data);
      },
      current,
      submit(data) {
        const c = current();
        if (c) {
          data.id = c.id;
          send("editChapter", data);
          current(null);
        }
        redraw();
      },
      delete(id) {
        send("deleteChapter", id);
        current(null);
      },
      clearAnnotations(id) {
        send("clearAnnotations", id);
        current(null);
      },
      isEditing,
      trans,
      redraw
    };
  }
  function view7(ctrl14) {
    const data = ctrl14.current();
    return data ? modal({
      class: "edit-" + data.id,
      // full redraw when changing chapter
      onClose() {
        ctrl14.current(null);
        ctrl14.redraw();
      },
      content: [
        (0, import_snabbdom12.h)("h2", ctrl14.trans.noarg("editChapter")),
        (0, import_snabbdom12.h)("form.form3", {
          hook: bindSubmit((e) => {
            const o = {};
            "name mode orientation description".split(" ").forEach((field) => {
              o[field] = fieldValue(e, field);
            });
            ctrl14.submit(o);
          })
        }, [
          (0, import_snabbdom12.h)("div.form-group", [
            (0, import_snabbdom12.h)("label.form-label", {
              attrs: { for: "chapter-name" }
            }, ctrl14.trans.noarg("name")),
            (0, import_snabbdom12.h)("input#chapter-name.form-control", {
              attrs: {
                minlength: 2,
                maxlength: 80
              },
              hook: onInsert((el) => {
                if (!el.value) {
                  el.value = data.name;
                  el.select();
                  el.focus();
                }
              })
            })
          ]),
          ...isLoaded(data) ? viewLoaded(ctrl14, data) : [spinner()]
        ]),
        (0, import_snabbdom12.h)("div.destructive", [
          (0, import_snabbdom12.h)(emptyRedButton, {
            hook: bind("click", (_) => {
              if (confirm(ctrl14.trans.noarg("clearAllCommentsInThisChapter")))
                ctrl14.clearAnnotations(data.id);
            })
          }, ctrl14.trans.noarg("clearAnnotations")),
          (0, import_snabbdom12.h)(emptyRedButton, {
            hook: bind("click", (_) => {
              if (confirm(ctrl14.trans.noarg("deleteThisChapter")))
                ctrl14.delete(data.id);
            })
          }, ctrl14.trans.noarg("deleteChapter"))
        ])
      ]
    }) : void 0;
  }
  function isLoaded(data) {
    return !!data["orientation"];
  }
  function viewLoaded(ctrl14, data) {
    const mode = data.practice ? "practice" : defined(data.conceal) ? "conceal" : data.gamebook ? "gamebook" : "normal";
    return [
      (0, import_snabbdom12.h)("div.form-split", [
        (0, import_snabbdom12.h)("div.form-group.form-half", [
          (0, import_snabbdom12.h)("label.form-label", {
            attrs: { for: "chapter-orientation" }
          }, ctrl14.trans.noarg("orientation")),
          (0, import_snabbdom12.h)("select#chapter-orientation.form-control", ["white", "black"].map(function(color) {
            return option(color, data.orientation, ctrl14.trans.noarg(color));
          }))
        ]),
        (0, import_snabbdom12.h)("div.form-group.form-half", [
          (0, import_snabbdom12.h)("label.form-label", {
            attrs: { for: "chapter-mode" }
          }, ctrl14.trans.noarg("analysisMode")),
          (0, import_snabbdom12.h)("select#chapter-mode.form-control", modeChoices.map((c) => {
            return option(c[0], mode, ctrl14.trans.noarg(c[1]));
          }))
        ])
      ]),
      (0, import_snabbdom12.h)("div.form-group", [
        (0, import_snabbdom12.h)("label.form-label", {
          attrs: { for: "chapter-description" }
        }, ctrl14.trans.noarg("pinnedChapterComment")),
        (0, import_snabbdom12.h)("select#chapter-description.form-control", [
          ["", ctrl14.trans.noarg("noPinnedComment")],
          ["1", ctrl14.trans.noarg("rightUnderTheBoard")]
        ].map((v) => option(v[0], data.description ? "1" : "", v[1])))
      ]),
      button(ctrl14.trans.noarg("saveChapter"))
    ];
  }
  var import_snabbdom12;
  var init_chapterEditForm = __esm({
    "../lidraughts/ui/analyse/src/study/chapterEditForm.ts"() {
      "use strict";
      import_snabbdom12 = __toESM(require_snabbdom());
      init_common();
      init_util2();
      init_modal();
      init_chapterNewForm();
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyChapters.ts
  function ctrl5(initChapters, send, setTab, chapterConfig2, root2) {
    const list = prop(initChapters);
    const newForm = ctrl3(send, list, setTab, root2);
    const editForm = ctrl4(send, chapterConfig2, root2.trans, root2.redraw);
    const localPaths = {};
    return {
      newForm,
      editForm,
      list,
      get(id) {
        return list().find((c) => c.id === id);
      },
      size() {
        return list().length;
      },
      sort(ids2) {
        send("sortChapters", ids2);
      },
      firstChapterId() {
        return list()[0].id;
      },
      toggleNewForm() {
        if (newForm.vm.open || list().length < 64) newForm.toggle();
        else alert("You have reached the limit of 64 chapters per study. Please create a new study.");
      },
      localPaths
    };
  }
  function isFinished(c) {
    const result = findTag(c.tags, "result");
    return result && result !== "*";
  }
  function findTag(tags, name) {
    const t = tags.find((t2) => t2[0].toLowerCase() === name);
    return t && t[1];
  }
  function resultOf(tags, isWhite, draughtsResult) {
    switch (findTag(tags, "result")) {
      case "1-0":
      case "2-0":
        return isWhite ? draughtsResult ? "2" : "1" : "0";
      case "0-1":
      case "0-2":
        return isWhite ? "0" : draughtsResult ? "2" : "1";
      case "1-1":
      case "1/2-1/2":
      case "\xBD-\xBD":
      case "0.5-0.5":
        return draughtsResult ? "1" : "\xBD";
      default:
        return;
    }
  }
  function view8(ctrl14) {
    const canContribute = ctrl14.members.canContribute(), current = ctrl14.currentChapter();
    function update(vnode) {
      const newCount = ctrl14.chapters.list().length, vData = vnode.data.li, el = vnode.elm;
      if (vData.count !== newCount) {
        if (current.id !== ctrl14.chapters.firstChapterId()) {
          scrollTo(el, el.querySelector(".active"));
        }
      } else if (ctrl14.vm.loading && vData.loadingId !== ctrl14.vm.nextChapterId) {
        vData.loadingId = ctrl14.vm.nextChapterId;
        scrollTo(el, el.querySelector(".loading"));
      }
      vData.count = newCount;
      if (!window.lidraughts.hasTouchEvents && canContribute && newCount > 1 && !vData.sortable) {
        const makeSortable = function() {
          vData.sortable = window["Sortable"].create(el, {
            draggable: ".draggable",
            onSort() {
              ctrl14.chapters.sort(vData.sortable.toArray());
            }
          });
        };
        if (window["Sortable"]) makeSortable();
        else window.lidraughts.loadScript("javascripts/vendor/Sortable.min.js").done(makeSortable);
      }
    }
    const introActive = ctrl14.relay && ctrl14.relay.intro.active;
    return (0, import_snabbdom13.h)("div.study__chapters" + (ctrl14.relay ? ".relay" : ""), {
      hook: {
        insert(vnode) {
          vnode.elm.addEventListener("click", (e) => {
            const target = e.target;
            const id = target.parentNode.getAttribute("data-id") || target.getAttribute("data-id");
            if (!id) return;
            if (target.tagName === "ACT") ctrl14.chapters.editForm.toggle(ctrl14.chapters.get(id));
            else ctrl14.setChapter(id);
          });
          vnode.data.li = {};
          update(vnode);
          window.lidraughts.pubsub.emit("chat.resize");
        },
        postpatch(old, vnode) {
          vnode.data.li = old.data.li;
          update(vnode);
        },
        destroy: (vnode) => {
          const sortable = vnode.data.li.sortable;
          if (sortable) sortable.destroy();
        }
      }
    }, ctrl14.chapters.list().map((chapter2, i) => {
      const editing = ctrl14.chapters.editForm.isEditing(chapter2.id), loading = ctrl14.vm.loading && chapter2.id === ctrl14.vm.nextChapterId, active = !ctrl14.vm.loading && current && !introActive && current.id === chapter2.id;
      return (0, import_snabbdom13.h)("div", {
        key: chapter2.id,
        attrs: { "data-id": chapter2.id },
        class: { active, editing, loading, draggable: canContribute }
      }, [
        (0, import_snabbdom13.h)("span", loading ? (0, import_snabbdom13.h)("span.ddloader") : ["" + (i + 1)]),
        (0, import_snabbdom13.h)("h3", chapter2.name),
        canContribute ? (0, import_snabbdom13.h)("act", { attrs: dataIcon("%") }) : null
      ]);
    }).concat(
      canContribute ? [
        (0, import_snabbdom13.h)("div.add", {
          hook: bind("click", ctrl14.chapters.toggleNewForm, ctrl14.redraw)
        }, [
          (0, import_snabbdom13.h)("span", iconTag("O")),
          (0, import_snabbdom13.h)("h3", ctrl14.trans.noarg("addNewChapter"))
        ])
      ] : []
    ));
  }
  var import_snabbdom13;
  var init_studyChapters = __esm({
    "../lidraughts/ui/analyse/src/study/studyChapters.ts"() {
      "use strict";
      import_snabbdom13 = __toESM(require_snabbdom());
      init_common();
      init_util2();
      init_chapterNewForm();
      init_chapterEditForm();
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyComments.ts
  function authorDom(author) {
    if (!author) return "Unknown";
    if (!author.name) return author;
    return (0, import_snabbdom14.h)("span.user-link.ulpt", {
      attrs: { "data-href": "/@/" + author.id }
    }, author.name);
  }
  function authorText(author) {
    if (!author) return "Unknown";
    if (!author.name) return author;
    return author.name;
  }
  function currentComments(ctrl14, includingMine) {
    if (!ctrl14.node.comments) return;
    const node2 = ctrl14.node, study2 = ctrl14.study, chapter2 = study2.currentChapter(), comments = node2.comments;
    if (!comments.length) return;
    return (0, import_snabbdom14.h)("div", comments.map((comment) => {
      const by = comment.by;
      const isMine = by.id && ctrl14.opts.userId === by.id;
      if (!includingMine && isMine) return;
      const canDelete = isMine || study2.members.isOwner();
      return (0, import_snabbdom14.h)("div.study__comment." + comment.id, [
        canDelete && study2.vm.mode.write ? (0, import_snabbdom14.h)("a.edit", {
          attrs: {
            "data-icon": "q",
            title: ctrl14.trans.noarg("delete")
          },
          hook: bind("click", (_) => {
            if (confirm("Delete " + authorText(by) + "'s comment?"))
              study2.commentForm.delete(chapter2.id, ctrl14.path, comment.id);
          }, ctrl14.redraw)
        }) : null,
        isMine && study2.vm.mode.write ? (0, import_snabbdom14.h)("a.edit", {
          attrs: {
            "data-icon": "m",
            title: ctrl14.trans.noarg("edit")
          },
          hook: bind("click", (_) => {
            study2.commentForm.start(chapter2.id, ctrl14.path, node2);
          }, ctrl14.redraw)
        }) : null,
        authorDom(by),
        ...node2.san ? [
          " on ",
          (0, import_snabbdom14.h)("span.node", nodeFullName(node2))
        ] : [],
        ": ",
        (0, import_snabbdom14.h)("div.text", { hook: richHTML(comment.text) })
      ]);
    }));
  }
  var import_snabbdom14;
  var init_studyComments = __esm({
    "../lidraughts/ui/analyse/src/study/studyComments.ts"() {
      "use strict";
      import_snabbdom14 = __toESM(require_snabbdom());
      init_util2();
    }
  });

  // ../lidraughts/ui/analyse/src/study/commentForm.ts
  function ctrl6(root2) {
    const current = prop(null), focus = prop(false), opening2 = prop(false);
    function submit(text) {
      if (!current()) return;
      doSubmit(text);
    }
    ;
    const doSubmit = throttle(500, (text) => {
      const cur = current();
      if (cur) root2.study.makeChange("setComment", {
        ch: cur.chapterId,
        path: cur.path,
        text
      });
    });
    function start6(chapterId, path, node2) {
      opening2(true);
      current({
        chapterId,
        path,
        node: node2
      });
      root2.userJump(path);
    }
    ;
    return {
      root: root2,
      current,
      focus,
      opening: opening2,
      submit,
      start: start6,
      onSetPath(chapterId, path, node2, playedMyself) {
        setTimeout(() => {
          const cur = current();
          if (cur && (path !== cur.path || chapterId !== cur.chapterId) && (!focus() || playedMyself)) {
            cur.chapterId = chapterId;
            cur.path = path;
            cur.node = node2;
            root2.redraw();
          }
        }, 100);
      },
      redraw: root2.redraw,
      delete(chapterId, path, id) {
        root2.study.makeChange("deleteComment", {
          ch: chapterId,
          path,
          id
        });
      }
    };
  }
  function viewDisabled(root2, why) {
    return (0, import_snabbdom15.h)("div.study__comments", [
      currentComments(root2, true),
      (0, import_snabbdom15.h)("div.study__message", why)
    ]);
  }
  function view9(root2) {
    const study2 = root2.study, ctrl14 = study2.commentForm, current = ctrl14.current();
    if (!current) return viewDisabled(root2, "Select a move to comment");
    function setupTextarea(vnode) {
      const el = vnode.elm, mine = (current.node.comments || []).find(function(c) {
        return c.by && c.by.id && c.by.id === ctrl14.root.opts.userId;
      });
      el.value = mine ? mine.text : "";
      if (ctrl14.opening() || ctrl14.focus()) window.lidraughts.raf(() => el.focus());
      ctrl14.opening(false);
    }
    return (0, import_snabbdom15.h)("div.study__comments", [
      currentComments(root2, !study2.members.canContribute()),
      (0, import_snabbdom15.h)("form.form3", [
        ctrl14.focus() && ctrl14.root.path !== current.path ? (0, import_snabbdom15.h)("p", [
          "Commenting position after ",
          (0, import_snabbdom15.h)("a", {
            hook: bind("mousedown", () => ctrl14.root.userJump(current.path), ctrl14.redraw)
          }, nodeFullName(current.node))
        ]) : null,
        (0, import_snabbdom15.h)("div.form-group", [
          (0, import_snabbdom15.h)("textarea#comment-text.form-control", {
            hook: {
              insert(vnode) {
                setupTextarea(vnode);
                const el = vnode.elm;
                function onChange2() {
                  setTimeout(function() {
                    ctrl14.submit(el.value);
                  }, 50);
                }
                el.onkeyup = el.onpaste = onChange2;
                el.onfocus = function() {
                  ctrl14.focus(true);
                  ctrl14.redraw();
                };
                el.onblur = function() {
                  ctrl14.focus(false);
                };
                vnode.data.hash = current.chapterId + current.path;
              },
              postpatch(old, vnode) {
                const newKey = current.chapterId + current.path;
                if (old.data.path !== newKey) setupTextarea(vnode);
                vnode.data.path = newKey;
              }
            }
          })
        ])
      ])
    ]);
  }
  var import_snabbdom15;
  var init_commentForm = __esm({
    "../lidraughts/ui/analyse/src/study/commentForm.ts"() {
      "use strict";
      import_snabbdom15 = __toESM(require_snabbdom());
      init_studyComments();
      init_util2();
      init_common();
      init_throttle();
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyGlyph.ts
  function renderGlyph(ctrl14, node2) {
    return function(glyph) {
      return (0, import_snabbdom16.h)("a", {
        hook: bind("click", (_) => {
          ctrl14.toggleGlyph(glyph.id);
          return false;
        }, ctrl14.redraw),
        attrs: { "data-symbol": glyph.symbol },
        class: {
          active: !!node2.glyphs && !!node2.glyphs.find((g) => g.id === glyph.id)
        }
      }, [
        glyph.name
      ]);
    };
  }
  function ctrl7(root2) {
    const all = prop(null);
    function loadGlyphs() {
      if (!all()) glyphs().then((gs) => {
        all(gs);
        root2.redraw();
      });
    }
    ;
    const toggleGlyph = throttle(500, (id) => {
      root2.study.makeChange("toggleGlyph", root2.study.withPosition({
        id
      }));
    });
    return {
      root: root2,
      all,
      loadGlyphs,
      toggleGlyph,
      redraw: root2.redraw
    };
  }
  function viewDisabled2(why) {
    return (0, import_snabbdom16.h)("div.study__glyphs", [
      (0, import_snabbdom16.h)("div.study__message", why)
    ]);
  }
  function view10(ctrl14) {
    const all = ctrl14.all(), node2 = ctrl14.root.node;
    return (0, import_snabbdom16.h)(
      "div.study__glyphs" + (all ? "" : ".empty"),
      {
        hook: { insert: ctrl14.loadGlyphs }
      },
      all ? [
        (0, import_snabbdom16.h)("div.move", all.move.map(renderGlyph(ctrl14, node2))),
        (0, import_snabbdom16.h)("div.position", all.position.map(renderGlyph(ctrl14, node2))),
        (0, import_snabbdom16.h)("div.observation", all.observation.map(renderGlyph(ctrl14, node2)))
      ] : [(0, import_snabbdom16.h)("div.study__message", spinner())]
    );
  }
  var import_snabbdom16;
  var init_studyGlyph = __esm({
    "../lidraughts/ui/analyse/src/study/studyGlyph.ts"() {
      "use strict";
      import_snabbdom16 = __toESM(require_snabbdom());
      init_studyXhr();
      init_common();
      init_throttle();
      init_util2();
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyForm.ts
  function select(s) {
    return [
      (0, import_snabbdom17.h)("label.form-label", {
        attrs: { for: "study-" + s.key }
      }, s.name),
      (0, import_snabbdom17.h)(`select#study-${s.key}.form-control`, s.choices.map(function(o) {
        return (0, import_snabbdom17.h)("option", {
          attrs: {
            value: o[0],
            selected: s.selected === o[0]
          }
        }, o[1]);
      }))
    ];
  }
  function ctrl8(save, getData, trans, redraw, relay) {
    const initAt = Date.now();
    function isNew() {
      const d = getData();
      return d.from === "scratch" && !!d.isNew && Date.now() - initAt < 9e3;
    }
    const open = prop(false);
    return {
      open,
      openIfNew() {
        if (isNew()) open(true);
      },
      save(data, isNew2) {
        save(data, isNew2);
        open(false);
      },
      getData,
      isNew,
      trans,
      redraw,
      relay
    };
  }
  function view11(ctrl14) {
    const data = ctrl14.getData();
    const isNew = ctrl14.isNew();
    const updateName = function(vnode, isUpdate) {
      const el = vnode.elm;
      if (!isUpdate && !el.value) {
        el.value = data.name;
        if (isNew) el.select();
        el.focus();
      }
    };
    const userSelectionChoices = [
      ["nobody", ctrl14.trans.noarg("nobody")],
      ["owner", ctrl14.trans.noarg("onlyMe")],
      ["contributor", ctrl14.trans.noarg("contributors")],
      ["member", ctrl14.trans.noarg("members")],
      ["everyone", ctrl14.trans.noarg("everyone")]
    ];
    return modal({
      class: "study-edit",
      onClose: function() {
        ctrl14.open(false);
        ctrl14.redraw();
      },
      content: [
        (0, import_snabbdom17.h)("h2", ctrl14.trans.noarg(ctrl14.relay ? "configureLiveBroadcast" : isNew ? "createStudy" : "editStudy")),
        (0, import_snabbdom17.h)("form.form3", {
          hook: bindSubmit((e) => {
            const obj = {};
            "name visibility computer explorer cloneable chat sticky description".split(" ").forEach((n) => {
              if (n === "explorer") obj[n] = "nobody";
              else {
                const el = e.target.querySelector("#study-" + n);
                if (el) obj[n] = el.value;
              }
            });
            ctrl14.save(obj, isNew);
          }, ctrl14.redraw)
        }, [
          (0, import_snabbdom17.h)("div.form-group" + (ctrl14.relay ? ".none" : ""), [
            (0, import_snabbdom17.h)("label.form-label", { attrs: { "for": "study-name" } }, ctrl14.trans.noarg("name")),
            (0, import_snabbdom17.h)("input#study-name.form-control", {
              attrs: {
                minlength: 3,
                maxlength: 100
              },
              hook: {
                insert: (vnode) => updateName(vnode, false),
                postpatch: (_, vnode) => updateName(vnode, true)
              }
            })
          ]),
          (0, import_snabbdom17.h)("div.form-split", [
            (0, import_snabbdom17.h)("div.form-group.form-half", select({
              key: "visibility",
              name: ctrl14.trans.noarg("visibility"),
              choices: [
                ["public", ctrl14.trans.noarg("public")],
                ["unlisted", ctrl14.trans.noarg("unlisted")],
                ["private", ctrl14.trans.noarg("inviteOnly")]
              ],
              selected: data.visibility
            })),
            (0, import_snabbdom17.h)("div.form-group.form-half", select({
              key: "cloneable",
              name: ctrl14.trans.noarg("allowCloning"),
              choices: userSelectionChoices,
              selected: data.settings.cloneable
            }))
          ]),
          (0, import_snabbdom17.h)("div.form-split", [
            (0, import_snabbdom17.h)("div.form-group.form-half", select({
              key: "computer",
              name: ctrl14.trans.noarg("computerAnalysis"),
              choices: userSelectionChoices.map((c) => [c[0], ctrl14.trans.noarg(c[1])]),
              selected: data.settings.computer
            })),
            /*h('div.form-group.form-half', select({
              key: 'explorer',
              name: ctrl.trans.noarg('openingExplorer'),
              choices: userSelectionChoices,
              selected: data.settings.explorer
            })),*/
            (0, import_snabbdom17.h)("div.form-group.form-half", select({
              key: "chat",
              name: ctrl14.trans.noarg("chat"),
              choices: userSelectionChoices,
              selected: data.settings.chat
            }))
          ]),
          (0, import_snabbdom17.h)("div.form-split", [
            (0, import_snabbdom17.h)("div.form-group.form-half", select({
              key: "sticky",
              name: ctrl14.trans.noarg("enableSync"),
              choices: [
                ["true", ctrl14.trans.noarg("yesKeepEveryoneOnTheSamePosition")],
                ["false", ctrl14.trans.noarg("noLetPeopleBrowseFreely")]
              ],
              selected: "" + data.settings.sticky
            })),
            (0, import_snabbdom17.h)("div.form-group.form-half", select({
              key: "description",
              name: ctrl14.trans.noarg("pinnedStudyComment"),
              choices: [
                ["false", ctrl14.trans.noarg("noPinnedComment")],
                ["true", ctrl14.trans.noarg("rightUnderTheBoard")]
              ],
              selected: "" + data.settings.description
            }))
          ]),
          button(ctrl14.trans.noarg(isNew ? "start" : "save"))
        ]),
        (0, import_snabbdom17.h)("div.destructive", [
          isNew ? null : (0, import_snabbdom17.h)("form", {
            attrs: {
              action: "/study/" + data.id + "/clear-chat",
              method: "post"
            },
            hook: bind("submit", (_) => {
              return confirm(ctrl14.trans.noarg("deleteTheStudyChatHistory"));
            })
          }, [
            (0, import_snabbdom17.h)(emptyRedButton, ctrl14.trans.noarg("clearChat"))
          ]),
          (0, import_snabbdom17.h)("form", {
            attrs: {
              action: "/study/" + data.id + "/delete",
              method: "post"
            },
            hook: bind("submit", (_) => {
              return isNew || confirm(ctrl14.trans.noarg("deleteTheEntireStudy"));
            })
          }, [
            (0, import_snabbdom17.h)(emptyRedButton, ctrl14.trans.noarg(isNew ? "cancel" : "deleteStudy"))
          ])
        ])
      ]
    });
  }
  var import_snabbdom17;
  var init_studyForm = __esm({
    "../lidraughts/ui/analyse/src/study/studyForm.ts"() {
      "use strict";
      import_snabbdom17 = __toESM(require_snabbdom());
      init_modal();
      init_common();
      init_util2();
    }
  });

  // ../lidraughts/ui/analyse/src/study/notif.ts
  function ctrl9(redraw) {
    let current;
    let timeout;
    return {
      set(n) {
        clearTimeout(timeout);
        current = n;
        timeout = setTimeout(function() {
          current = void 0;
          redraw();
        }, n.duration);
      },
      get: () => current
    };
  }
  function view12(ctrl14) {
    const c = ctrl14.get();
    return c ? (0, import_snabbdom18.h)("div.notif." + c.class, c.text) : void 0;
  }
  var import_snabbdom18;
  var init_notif = __esm({
    "../lidraughts/ui/analyse/src/study/notif.ts"() {
      "use strict";
      import_snabbdom18 = __toESM(require_snabbdom());
    }
  });

  // ../lidraughts/ui/analyse/src/moveView.ts
  function plyToTurn2(ply) {
    return Math.floor((ply - 1) / 2) + 1;
  }
  function renderGlyphs(glyphs2) {
    return glyphs2.map((glyph) => (0, import_snabbdom19.h)("glyph", {
      attrs: { title: glyph.name }
    }, glyph.symbol));
  }
  function renderEval2(e) {
    return (0, import_snabbdom19.h)("eval", e);
  }
  function renderIndexText(ply, withDots) {
    return plyToTurn2(ply) + (withDots ? ply % 2 === 1 ? "." : "..." : "");
  }
  function renderIndex(ply, withDots) {
    return (0, import_snabbdom19.h)("index", renderIndexText(ply, withDots));
  }
  function renderMove(ctx, node2) {
    const ev = view_exports.getBestEval({ client: node2.ceval, server: node2.eval }) || {};
    return [(0, import_snabbdom19.h)("san", node2.alg || node2.san)].concat(node2.glyphs && ctx.showGlyphs ? renderGlyphs(node2.glyphs) : []).concat(ctx.showEval ? defined(ev.cp) ? [renderEval2(renderEval(ev.cp))] : defined(ev.win) ? [renderEval2("#" + ev.win)] : [] : []);
  }
  function renderIndexAndMove(ctx, node2) {
    if (!node2.san) return;
    return [renderIndex(node2.displayPly ? node2.displayPly : node2.ply, ctx.withDots), ...renderMove(ctx, node2)];
  }
  var import_snabbdom19;
  var init_moveView = __esm({
    "../lidraughts/ui/analyse/src/moveView.ts"() {
      "use strict";
      import_snabbdom19 = __toESM(require_snabbdom());
      init_main();
      init_common();
      init_main2();
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyShare.ts
  function fromPly(ctrl14) {
    const renderedMove = renderIndexAndMove({
      withDots: true,
      showEval: false
    }, ctrl14.currentNode());
    return (0, import_snabbdom20.h)("div.ply-wrap", (0, import_snabbdom20.h)("label.ply", [
      (0, import_snabbdom20.h)("input", {
        attrs: { type: "checkbox" },
        hook: bind("change", (e) => {
          ctrl14.withPly(e.target.checked);
        }, ctrl14.redraw)
      }),
      ...renderedMove ? ctrl14.trans.vdom("startAtX", (0, import_snabbdom20.h)("strong", renderedMove)) : [ctrl14.trans.noarg("startAtInitialPosition")]
    ]));
  }
  function ctrl10(data, currentChapter, currentNode, redraw, trans, isAlgebraic) {
    const withPly = prop(false);
    return {
      studyId: data.id,
      chapter: currentChapter,
      isPrivate() {
        return data.visibility === "private";
      },
      currentNode,
      withPly,
      cloneable: data.features.cloneable,
      redraw,
      trans,
      isAlgebraic
    };
  }
  function view13(ctrl14) {
    const studyId = ctrl14.studyId, chapter2 = ctrl14.chapter();
    let fullUrl = `${baseUrl()}/study/${studyId}/${chapter2.id}`;
    let embedUrl = `${baseUrl()}/study/embed/${studyId}/${chapter2.id}`;
    const isPrivate = ctrl14.isPrivate();
    if (ctrl14.withPly()) {
      const dp = ctrl14.currentNode().displayPly;
      const p = dp ? dp : ctrl14.currentNode().ply;
      fullUrl += "#" + p;
      embedUrl += "#" + p;
    }
    return (0, import_snabbdom20.h)("div.study__share", [
      (0, import_snabbdom20.h)("div.downloads", [
        ctrl14.cloneable ? (0, import_snabbdom20.h)("a.button.text", {
          attrs: {
            "data-icon": "4",
            href: "/study/" + studyId + "/clone"
          }
        }, ctrl14.trans.noarg("cloneStudy")) : null,
        (0, import_snabbdom20.h)("a.button.text", {
          attrs: {
            "data-icon": "x",
            href: "/study/" + studyId + ".pdn"
          }
        }, ctrl14.trans.noarg("studyPdn")),
        (0, import_snabbdom20.h)("a.button.text", {
          attrs: {
            "data-icon": "x",
            href: "/study/" + studyId + "/" + chapter2.id + ".pdn"
          }
        }, ctrl14.trans.noarg("chapterPdn"))
      ]),
      (0, import_snabbdom20.h)("form.form3", [
        (0, import_snabbdom20.h)("div.form-group", [
          (0, import_snabbdom20.h)("label.form-label", ctrl14.trans.noarg("studyUrl")),
          (0, import_snabbdom20.h)("input.form-control.autoselect", {
            attrs: {
              readonly: true,
              value: `${baseUrl()}/study/${studyId}`
            }
          })
        ]),
        (0, import_snabbdom20.h)("div.form-group", [
          (0, import_snabbdom20.h)("label.form-label", ctrl14.trans.noarg("currentChapterUrl")),
          (0, import_snabbdom20.h)("input.form-control.autoselect", {
            attrs: {
              readonly: true,
              value: fullUrl
            }
          }),
          fromPly(ctrl14),
          !isPrivate ? (0, import_snabbdom20.h)("p.form-help.text", {
            attrs: { "data-icon": "\uE005" }
          }, ctrl14.trans.noarg("youCanPasteThisInTheForumToEmbedTheChapter")) : null
        ]),
        (0, import_snabbdom20.h)(
          "div.form-group",
          [
            (0, import_snabbdom20.h)("label.form-label", ctrl14.trans.noarg("embedThisChapter")),
            (0, import_snabbdom20.h)("input.form-control.autoselect", {
              attrs: {
                readonly: true,
                disabled: isPrivate,
                value: !isPrivate ? '<iframe width="600" height="371" src="' + embedUrl + '" frameborder="0"></iframe>' : ctrl14.trans.noarg("onlyPublicStudiesCanBeEmbedded")
              }
            })
          ].concat(
            !isPrivate ? [
              fromPly(ctrl14),
              (0, import_snabbdom20.h)("a.form-help.text", {
                attrs: {
                  href: "/developers#embed-study",
                  target: "_blank",
                  "data-icon": "\uE005"
                }
              }, ctrl14.trans.noarg("readMoreAboutEmbeddingAStudyChapter"))
            ] : []
          )
        ),
        (0, import_snabbdom20.h)("div.form-group", [
          (0, import_snabbdom20.h)("label.form-label", "FEN"),
          (0, import_snabbdom20.h)("input.form-control.autoselect", {
            attrs: {
              readonly: true,
              value: ctrl14.isAlgebraic() ? toggleCoordinates(ctrl14.currentNode().fen, true) : ctrl14.currentNode().fen
            }
          })
        ])
      ])
    ]);
  }
  var import_snabbdom20;
  var init_studyShare = __esm({
    "../lidraughts/ui/analyse/src/study/studyShare.ts"() {
      "use strict";
      import_snabbdom20 = __toESM(require_snabbdom());
      init_util2();
      init_common();
      init_moveView();
      init_fen();
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyTags.ts
  function editable(value, submit) {
    return (0, import_snabbdom21.h)("input", {
      key: value,
      // force to redraw on change, to visibly update the input value
      attrs: {
        spellcheck: false,
        value
      },
      hook: onInsert((el) => {
        el.onblur = function() {
          submit(el.value, el);
        };
        el.onkeypress = function(e) {
          if ((e.keyCode || e.which) == 13) el.blur();
        };
      })
    });
  }
  function fixed(text) {
    return (0, import_snabbdom21.h)("span", text);
  }
  function renderPdnTags(chapter2, submit, types, trans) {
    let rows = [];
    if (chapter2.setup.variant.key !== "standard")
      rows.push(["Variant", fixed(chapter2.setup.variant.name)]);
    rows = rows.concat(chapter2.tags.map((tag) => [
      tag[0],
      submit ? editable(tag[1], submit(tag[0])) : fixed(tag[1])
    ]));
    if (submit) {
      const existingTypes = chapter2.tags.map((t) => t[0]);
      rows.push([
        (0, import_snabbdom21.h)("select", {
          hook: {
            insert: (vnode) => {
              const el = vnode.elm;
              selectedType = el.value;
              el.addEventListener("change", (_) => {
                selectedType = el.value;
                $(el).parents("tr").find("input").focus();
              });
            },
            postpatch: (_, vnode) => {
              selectedType = vnode.elm.value;
            }
          }
        }, [
          (0, import_snabbdom21.h)("option", trans.noarg("newTag")),
          ...types.map((t) => {
            if (!existingTypes.includes(t)) return option(t, "", t);
          })
        ]),
        editable("", (value, el) => {
          if (selectedType) {
            submit(selectedType)(value);
            el.value = "";
          }
        })
      ]);
    }
    return (0, import_snabbdom21.h)("table.study__tags.slist", (0, import_snabbdom21.h)("tbody", rows.map(function(r) {
      return (0, import_snabbdom21.h)("tr", {
        key: "" + r[0]
      }, [
        (0, import_snabbdom21.h)("th", [r[0]]),
        (0, import_snabbdom21.h)("td", [r[1]])
      ]);
    })));
  }
  function ctrl11(root2, getChapter, types) {
    const submit = throttle(500, function(name, value) {
      root2.study.makeChange("setTag", {
        chapterId: getChapter().id,
        name,
        value: value.substr(0, 140)
      });
    });
    return {
      submit(name) {
        return (value) => submit(name, value);
      },
      getChapter,
      types
    };
  }
  function doRender(root2) {
    return (0, import_snabbdom21.h)("div", renderPdnTags(
      root2.tags.getChapter(),
      root2.vm.mode.write && root2.tags.submit,
      root2.tags.types,
      root2.trans
    ));
  }
  function view14(root2) {
    const chapter2 = root2.tags.getChapter(), tagKey = chapter2.tags.map((t) => t[1]).join(","), key = chapter2.id + root2.data.name + chapter2.name + root2.data.likes + tagKey + root2.vm.mode.write;
    return (0, import_snabbdom21.thunk)("div." + chapter2.id, doRender, [root2, key]);
  }
  var import_snabbdom21, selectedType;
  var init_studyTags = __esm({
    "../lidraughts/ui/analyse/src/study/studyTags.ts"() {
      "use strict";
      import_snabbdom21 = __toESM(require_snabbdom());
      init_throttle();
      init_util2();
    }
  });

  // ../lidraughts/ui/analyse/src/study/serverEval.ts
  function ctrl12(root2, chapterId) {
    const requested2 = prop(false), lastPly = prop(false), chartEl = prop(null);
    function unselect2(chart) {
      chart.getSelectedPoints().forEach((p) => p.select(false));
    }
    li2.pubsub.on("analysis.change", (_fen, _path, mainlinePly) => {
      if (!li2.advantageChart || lastPly() === mainlinePly) return;
      const lp = lastPly(typeof mainlinePly === "undefined" ? lastPly() : mainlinePly), el = chartEl();
      if (el && window.Highcharts) {
        const $chart = $(el);
        if ($chart.length) {
          const chart = $chart.highcharts();
          if (chart) {
            if (lp === false) unselect2(chart);
            else {
              const point = chart.series[0].data[lp - 1 - (root2.tree.root.displayPly ? root2.tree.root.displayPly : root2.tree.root.ply)];
              if (defined(point)) point.select();
              else unselect2(chart);
            }
          } else lastPly(false);
        }
      } else lastPly(false);
    });
    return {
      root: root2,
      reset() {
        requested2(false);
        lastPly(false);
      },
      chapterId,
      onMergeAnalysisData() {
        if (li2.advantageChart) li2.advantageChart.update(root2.getChartData());
      },
      request() {
        root2.socket.send("requestAnalysis", chapterId());
        requested2(true);
      },
      requested: requested2,
      lastPly,
      chartEl
    };
  }
  function view15(ctrl14) {
    const analysis = ctrl14.root.data.analysis;
    if (!ctrl14.root.showComputer()) return disabled();
    if (!analysis) return ctrl14.requested() ? requested() : requestButton(ctrl14);
    return (0, import_snabbdom22.h)("div.study__server-eval.ready." + analysis.id, {
      hook: onInsert((el) => {
        ctrl14.lastPly(false);
        li2.requestIdleCallback(() => {
          li2.loadScript("javascripts/chart/acpl.js").then(() => {
            li2.advantageChart(ctrl14.root.getChartData(), ctrl14.root.trans, el);
            ctrl14.chartEl(el);
          });
        });
      })
    }, [(0, import_snabbdom22.h)("div.study__message", spinner())]);
  }
  function disabled() {
    return (0, import_snabbdom22.h)("div.study__server-eval.disabled.padded", "You disabled computer analysis.");
  }
  function requested() {
    return (0, import_snabbdom22.h)("div.study__server-eval.requested.padded", spinner());
  }
  function requestButton(ctrl14) {
    const root2 = ctrl14.root;
    return (0, import_snabbdom22.h)(
      "div.study__message",
      root2.mainline.length < 5 ? (0, import_snabbdom22.h)("p", root2.trans.noarg("theChapterIsTooShortToBeAnalysed")) : !root2.study.members.canContribute() ? [root2.trans.noarg("onlyContributorsCanRequestAnalysis")] : [
        (0, import_snabbdom22.h)("p", [
          root2.trans.noarg("getAFullComputerAnalysis"),
          (0, import_snabbdom22.h)("br"),
          root2.trans.noarg("makeSureTheChapterIsComplete")
        ]),
        (0, import_snabbdom22.h)("a.button.text", {
          attrs: {
            "data-icon": "\uE004",
            disabled: root2.mainline.length < 5
          },
          hook: bind("click", ctrl14.request, root2.redraw)
        }, root2.trans.noarg("requestAComputerAnalysis"))
      ]
    );
  }
  var import_snabbdom22, li2;
  var init_serverEval = __esm({
    "../lidraughts/ui/analyse/src/study/serverEval.ts"() {
      "use strict";
      import_snabbdom22 = __toESM(require_snabbdom());
      init_util2();
      init_common();
      li2 = window.lidraughts;
    }
  });

  // ../lidraughts/ui/analyse/src/study/description.ts
  function descTitle(trans, chapter2) {
    return trans.noarg(chapter2 ? "pinnedChapterComment" : "pinnedStudyComment");
  }
  function view16(study2, chapter2) {
    const desc = chapter2 ? study2.chapterDesc : study2.studyDesc, contrib = study2.members.canContribute() && !study2.gamebookPlay();
    if (desc.edit) return edit(desc, chapter2 ? study2.data.chapter.id : study2.data.id, chapter2, study2.trans);
    const isEmpty = desc.text === "-";
    if (!desc.text || isEmpty && !contrib) return;
    return (0, import_snabbdom23.h)(`div.study-desc${chapter2 ? ".chapter-desc" : ""}${isEmpty ? ".empty" : ""}`, [
      contrib && !isEmpty ? (0, import_snabbdom23.h)("div.contrib", [
        (0, import_snabbdom23.h)("span", descTitle(study2.trans, chapter2)),
        isEmpty ? null : (0, import_snabbdom23.h)("a", {
          attrs: {
            "data-icon": "m",
            title: study2.trans.noarg("edit")
          },
          hook: bind("click", (_) => {
            desc.edit = true;
          }, desc.redraw)
        }),
        (0, import_snabbdom23.h)("a", {
          attrs: {
            "data-icon": "q",
            title: study2.trans.noarg("delete")
          },
          hook: bind("click", () => {
            if (confirm("Delete permanent description?")) desc.save("-");
          })
        })
      ]) : null,
      isEmpty ? (0, import_snabbdom23.h)("a.text.button", {
        hook: bind("click", (_) => {
          desc.edit = true;
        }, desc.redraw)
      }, descTitle(study2.trans, chapter2)) : (0, import_snabbdom23.h)("div.text", { hook: richHTML(desc.text) })
    ]);
  }
  function edit(ctrl14, id, chapter2, trans) {
    return (0, import_snabbdom23.h)("div.study-desc-form", [
      (0, import_snabbdom23.h)("div.title", [
        descTitle(trans, chapter2),
        (0, import_snabbdom23.h)("button.button.button-empty.button-red", {
          attrs: {
            "data-icon": "L",
            title: "Close"
          },
          hook: bind("click", () => ctrl14.edit = false, ctrl14.redraw)
        })
      ]),
      (0, import_snabbdom23.h)("form.form3", [
        (0, import_snabbdom23.h)("div.form-group", [
          (0, import_snabbdom23.h)("textarea#form-control.desc-text." + id, {
            hook: onInsert((el) => {
              el.value = ctrl14.text === "-" ? "" : ctrl14.text || "";
              el.onkeyup = el.onpaste = () => {
                ctrl14.save(el.value.trim());
              };
              el.focus();
            })
          })
        ])
      ])
    ]);
  }
  var import_snabbdom23, DescriptionCtrl;
  var init_description = __esm({
    "../lidraughts/ui/analyse/src/study/description.ts"() {
      "use strict";
      import_snabbdom23 = __toESM(require_snabbdom());
      init_util2();
      DescriptionCtrl = class {
        constructor(text, doSave, redraw) {
          this.text = text;
          this.doSave = doSave;
          this.redraw = redraw;
          this.edit = false;
        }
        save(t) {
          this.text = t;
          this.doSave(t);
          this.redraw();
        }
        set(t) {
          this.text = t ? t : void 0;
        }
      };
    }
  });

  // ../lidraughts/ui/analyse/src/study/multiBoard.ts
  function view17(ctrl14, study2) {
    return (0, import_snabbdom24.h)("div.study__multiboard", {
      class: { loading: ctrl14.loading, nopager: !ctrl14.pager },
      hook: {
        insert() {
          ctrl14.reload(true);
        }
      }
    }, ctrl14.pager ? renderPager(ctrl14.pager, study2) : [spinner()]);
  }
  function renderPager(pager, study2) {
    const ctrl14 = study2.multiBoard;
    return [
      (0, import_snabbdom24.h)("div.top", [
        renderPagerNav(pager, ctrl14),
        study2.relay ? renderPlayingToggle(ctrl14) : null
      ]),
      (0, import_snabbdom24.h)("div.now-playing", pager.currentPageResults.map(makePreview(study2)))
    ];
  }
  function renderPlayingToggle(ctrl14) {
    return (0, import_snabbdom24.h)("label.playing", {
      attrs: { title: ctrl14.trans.noarg("onlyOngoingGames") }
    }, [
      (0, import_snabbdom24.h)("input", {
        attrs: {
          type: "checkbox",
          checked: ctrl14.playing
        },
        hook: bind("change", (e) => {
          ctrl14.setPlaying(e.target.checked);
        })
      }),
      ctrl14.trans.noarg("playing")
    ]);
  }
  function renderPagerNav(pager, ctrl14) {
    const page = ctrl14.page, from = Math.min(pager.nbResults, (page - 1) * pager.maxPerPage + 1), to = Math.min(pager.nbResults, page * pager.maxPerPage);
    return (0, import_snabbdom24.h)("div.pager", [
      pagerButton(ctrl14.trans.noarg("first"), "W", () => ctrl14.setPage(1), page > 1, ctrl14),
      pagerButton(ctrl14.trans.noarg("previous"), "Y", ctrl14.prevPage, page > 1, ctrl14),
      (0, import_snabbdom24.h)("span.page", `${from}-${to} / ${pager.nbResults}`),
      pagerButton(ctrl14.trans.noarg("next"), "X", ctrl14.nextPage, page < pager.nbPages, ctrl14),
      pagerButton(ctrl14.trans.noarg("last"), "V", ctrl14.lastPage, page < pager.nbPages, ctrl14)
    ]);
  }
  function pagerButton(text, icon, click, enable, ctrl14) {
    return (0, import_snabbdom24.h)("button.fbt", {
      attrs: {
        "data-icon": icon,
        disabled: !enable,
        title: text
      },
      hook: bind("mousedown", click, ctrl14.redraw)
    });
  }
  function makePreview(study2) {
    return (preview) => {
      const contents = preview.players ? [
        preview.result ? (0, import_snabbdom24.h)("span.player-result", [resultOf([["result", preview.result]], opposite(preview.orientation) == "white", true)]) : void 0,
        makePlayer(preview.players[opposite(preview.orientation)]),
        makeCg(preview),
        preview.result ? (0, import_snabbdom24.h)("span.player-result", [resultOf([["result", preview.result]], preview.orientation == "white", true)]) : void 0,
        makePlayer(preview.players[preview.orientation])
      ] : [
        (0, import_snabbdom24.h)("div.name", preview.name),
        makeCg(preview)
      ];
      return (0, import_snabbdom24.h)("a." + preview.id, {
        attrs: { title: preview.name },
        class: { active: !study2.multiBoard.loading && study2.vm.chapterId == preview.id && (!study2.relay || !study2.relay.intro.active) },
        hook: bind("mousedown", (_) => study2.setChapter(preview.id))
      }, contents);
    };
  }
  function makePlayer(player) {
    return (0, import_snabbdom24.h)("span.player", [
      player.title ? `${player.title.endsWith("-64") ? player.title.slice(0, player.title.length - 3) : player.title} ${player.name}` : player.name,
      player.rating && (0, import_snabbdom24.h)("span", "" + player.rating)
    ]);
  }
  function uciToLastMove(lm) {
    return lm ? decomposeUci2(lm) : void 0;
  }
  function makeCg(preview) {
    const board = preview.board;
    return (0, import_snabbdom24.h)("span.mini-board.cg-wrap.is2d.is" + board.key, {
      attrs: {
        "data-state": `${preview.fen}|${board.size[0]}x${board.size[1]}|${preview.orientation}|${preview.lastMove || ""}`
      },
      hook: {
        insert(vnode) {
          window.lidraughts.miniBoard.init(vnode.elm);
          vnode.data.fen = preview.fen;
        },
        postpatch(old, vnode) {
          if (old.data.fen !== preview.fen) {
            const lm = preview.lastMove ? String(preview.lastMove) : void 0;
            $(vnode.elm).data("draughtsground").set({
              fen: preview.fen,
              lastMove: uciToLastMove(lm)
            });
          }
          vnode.data.fen = preview.fen;
        }
      }
    });
  }
  var import_snabbdom24, MultiBoardCtrl, MultiBoardMenuCtrl;
  var init_multiBoard = __esm({
    "../lidraughts/ui/analyse/src/study/multiBoard.ts"() {
      "use strict";
      import_snabbdom24 = __toESM(require_snabbdom());
      init_util();
      init_studyChapters();
      init_main();
      init_studyXhr();
      init_util2();
      MultiBoardCtrl = class {
        constructor(studyId, redraw, trans) {
          this.studyId = studyId;
          this.redraw = redraw;
          this.trans = trans;
          this.loading = false;
          this.page = 1;
          this.playing = false;
          this.setPage = (page) => {
            if (this.page != page) {
              this.page = page;
              this.reload();
            }
          };
          this.nextPage = () => this.setPage(this.page + 1);
          this.prevPage = () => this.setPage(this.page - 1);
          this.lastPage = () => {
            if (this.pager) this.setPage(this.pager.nbPages);
          };
          this.setPlaying = (v) => {
            this.playing = v;
            this.reload();
          };
        }
        addNode(pos, node2) {
          const cp = this.pager && this.pager.currentPageResults.find((cp2) => cp2.id == pos.chapterId);
          if (cp && (!cp.result || cp.result === "*")) {
            cp.fen = node2.fen;
            cp.lastMove = node2.uci;
            this.redraw();
          }
        }
        setResult(chapterId, result) {
          if (!result) return;
          const cp = this.pager && this.pager.currentPageResults.find((cp2) => cp2.id == chapterId);
          if (cp && cp.result !== result) {
            cp.result = result;
            this.redraw();
          }
        }
        reload(onInsert2) {
          if (this.pager && !onInsert2) {
            this.loading = true;
            this.redraw();
          }
          multiBoard(this.studyId, this.page, this.playing).then((p) => {
            this.pager = p;
            if (p.nbPages < this.page) {
              if (!p.nbPages) this.page = 1;
              else this.setPage(p.nbPages);
            }
            this.loading = false;
            this.redraw();
          });
        }
      };
      MultiBoardMenuCtrl = class {
        constructor() {
          this.open = false;
          this.toggle = () => this.open = !this.open;
          this.view = (study2) => study2 && (0, import_snabbdom24.h)("div.action-menu.multiboard-menu", [view17(study2.multiBoard, study2)]);
        }
      };
    }
  });

  // ../lidraughts/ui/analyse/src/study/practice/studyPracticeView.ts
  function selector(data, trans) {
    return (0, import_snabbdom26.h)("select.selector", {
      hook: bind("change", (e) => {
        location.href = "/practice/" + e.target.value;
      })
    }, [
      (0, import_snabbdom26.h)("option", {
        attrs: { disabled: true, selected: true }
      }, trans.noarg("practiceList")),
      ...data.structure.map(function(section) {
        return (0, import_snabbdom26.h)("optgroup", {
          attrs: { label: section.name }
        }, section.studies.map(function(study2) {
          return option(
            section.id + "/" + study2.slug + "/" + study2.id,
            "",
            study2.name
          );
        }));
      })
    ]);
  }
  function renderGoal(practice, trans, inMoves) {
    const goal = practice.goal();
    switch (goal.result) {
      case "win":
        return trans.noarg("winTheGame");
      case "promote":
        return trans.noarg("promoteAKing");
      case "capture":
        return trans.noarg("playALegalCapture");
      case "captureAll":
        return trans.plural("playAllLegalCapturesXRemaining", inMoves);
      case "winIn":
        return trans.plural("winTheGameInX", inMoves);
      case "promoteIn":
        return trans.plural("promoteAKingInX", inMoves);
      case "drawIn":
      case "autoDrawIn":
        return trans.plural("holdTheDrawForX", inMoves);
      case "equalIn":
        return trans.plural("equalizeInX", inMoves);
      case "evalIn":
        if (practice.isWhite() === goal.cp >= 0)
          return trans.plural("getAWinningPositionInX", inMoves);
        ;
        return trans.plural("defendForX", inMoves);
        ;
    }
  }
  function underboard(ctrl14) {
    if (ctrl14.vm.loading) return [(0, import_snabbdom26.h)("div.feedback", spinner())];
    const p = ctrl14.practice, gb = ctrl14.gamebookPlay(), next2 = ctrl14.nextChapter(), pinned = ctrl14.data.chapter.description, noarg = ctrl14.trans.noarg;
    const feedbackSuccess = () => [
      (0, import_snabbdom26.h)("a.feedback.win", next2 ? {
        hook: bind("click", p.goToNext)
      } : {
        attrs: { href: "/practice" }
      }, [
        (0, import_snabbdom26.h)("span", noarg("success")),
        next2 ? noarg("goToNextExercise") : noarg("backToPracticeMenu")
      ])
    ];
    if (gb) {
      if (gb.state.feedback === "end") return feedbackSuccess();
      else return pinned ? [(0, import_snabbdom26.h)("div.feedback.ongoing", [
        (0, import_snabbdom26.h)("div.comment", { hook: richHTML(pinned) })
      ])] : [];
    } else if (!ctrl14.data.chapter.practice) return [view16(ctrl14, true)];
    switch (p.success()) {
      case true:
        return feedbackSuccess();
      case false:
        return [
          (0, import_snabbdom26.h)("a.feedback.fail", {
            hook: bind("click", p.reset, ctrl14.redraw)
          }, [
            (0, import_snabbdom26.h)("span", [renderGoal(p, ctrl14.trans, p.goal().moves)]),
            (0, import_snabbdom26.h)("strong", noarg("clickToRetry"))
          ])
        ];
      default:
        return [
          (0, import_snabbdom26.h)("div.feedback.ongoing", [
            (0, import_snabbdom26.h)("div.goal", [renderGoal(p, ctrl14.trans, p.goal().moves - p.nbMoves())]),
            pinned ? (0, import_snabbdom26.h)("div.comment", { hook: richHTML(pinned) }) : null
          ]),
          boolSetting({
            name: "loadNextExerciseImmediately",
            id: "autoNext",
            checked: p.autoNext(),
            change: p.autoNext
          }, ctrl14.trans, ctrl14.redraw)
        ];
    }
  }
  function side(ctrl14) {
    const current = ctrl14.currentChapter(), data = ctrl14.practice.data;
    return (0, import_snabbdom26.h)("div.practice__side", [
      (0, import_snabbdom26.h)("div.practice__side__title", [
        (0, import_snabbdom26.h)("i." + data.study.id),
        (0, import_snabbdom26.h)("div.text", [
          (0, import_snabbdom26.h)("h1", data.study.name),
          (0, import_snabbdom26.h)("em", data.study.desc)
        ])
      ]),
      (0, import_snabbdom26.h)("div.practice__side__chapters", {
        hook: bind("click", (e) => {
          e.preventDefault();
          const target = e.target, id = target.parentNode.getAttribute("data-id") || target.getAttribute("data-id");
          if (id) ctrl14.setChapter(id, true);
          return false;
        })
      }, ctrl14.chapters.list().map(function(chapter2) {
        const loading = ctrl14.vm.loading && chapter2.id === ctrl14.vm.nextChapterId, active = !ctrl14.vm.loading && current && current.id === chapter2.id, completion = data.completion[chapter2.id] >= 0 ? "done" : "ongoing";
        return [
          (0, import_snabbdom26.h)("a.ps__chapter", {
            key: chapter2.id,
            attrs: {
              href: data.url + "/" + chapter2.id,
              "data-id": chapter2.id
            },
            class: { active, loading }
          }, [
            (0, import_snabbdom26.h)("span.status." + completion, {
              attrs: {
                "data-icon": (loading || active) && completion === "ongoing" ? "G" : "E"
              }
            }),
            (0, import_snabbdom26.h)("h3", chapter2.name)
          ])
        ];
      }).reduce((a, b) => a.concat(b), [])),
      (0, import_snabbdom26.h)("div.finally", [
        (0, import_snabbdom26.h)("a.back", {
          attrs: {
            "data-icon": "I",
            href: "/practice",
            title: ctrl14.trans.noarg("backToPracticeMenu")
          }
        }),
        (0, import_snabbdom26.thunk)("select.selector", selector, [data, ctrl14.trans])
      ])
    ]);
  }
  var import_snabbdom26;
  var init_studyPracticeView = __esm({
    "../lidraughts/ui/analyse/src/study/practice/studyPracticeView.ts"() {
      "use strict";
      import_snabbdom26 = __toESM(require_snabbdom());
      init_util2();
      init_boolSetting();
      init_description();
    }
  });

  // ../lidraughts/ui/analyse/src/study/gamebook/gamebookButtons.ts
  function playButtons(root2) {
    const study2 = root2.study, ctrl14 = study2.gamebookPlay();
    if (!ctrl14) return;
    const state = ctrl14.state, fb = state.feedback, myTurn = fb === "play";
    return (0, import_snabbdom27.h)("div.gamebook-buttons", [
      root2.path ? (0, import_snabbdom27.h)("a.fbt.text.back", {
        attrs: dataIcon("I"),
        hook: bind("click", () => root2.userJump(""), ctrl14.redraw)
      }, root2.trans.noarg("back")) : null,
      myTurn ? (0, import_snabbdom27.h)("a.fbt.text.solution", {
        attrs: dataIcon("G"),
        hook: bind("click", ctrl14.solution, ctrl14.redraw)
      }, root2.trans.noarg("viewTheSolution")) : void 0,
      overrideButton(study2)
    ]);
  }
  function overrideButton(study2) {
    if (study2.data.chapter.gamebook) {
      const o = study2.vm.gamebookOverride;
      if (study2.members.canContribute()) return (0, import_snabbdom27.h)("a.fbt.text.preview", {
        class: { active: o === "play" },
        attrs: dataIcon("v"),
        hook: bind("click", () => {
          study2.setGamebookOverride(o === "play" ? void 0 : "play");
        }, study2.redraw)
      }, study2.trans.noarg("preview"));
      else {
        const isAnalyse = o === "analyse", ctrl14 = study2.gamebookPlay();
        if (isAnalyse || ctrl14 && ctrl14.state.feedback === "end") return (0, import_snabbdom27.h)("a.fbt.text.preview", {
          class: { active: isAnalyse },
          attrs: dataIcon("A"),
          hook: bind("click", () => {
            study2.setGamebookOverride(isAnalyse ? void 0 : "analyse");
          }, study2.redraw)
        }, study2.trans.noarg("analyse"));
      }
    }
  }
  var import_snabbdom27;
  var init_gamebookButtons = __esm({
    "../lidraughts/ui/analyse/src/study/gamebook/gamebookButtons.ts"() {
      "use strict";
      import_snabbdom27 = __toESM(require_snabbdom());
      init_util2();
    }
  });

  // ../lidraughts/ui/analyse/src/study/studyView.ts
  var studyView_exports = {};
  __export(studyView_exports, {
    contextMenu: () => contextMenu,
    overboard: () => overboard,
    side: () => side2,
    underboard: () => underboard2
  });
  function toolButton(opts) {
    return (0, import_snabbdom28.h)("span." + opts.tab, {
      attrs: { title: opts.hint },
      class: { active: opts.tab === opts.ctrl.vm.toolTab() },
      hook: bind("mousedown", () => {
        if (opts.onClick) opts.onClick();
        opts.ctrl.vm.toolTab(opts.tab);
      }, opts.ctrl.redraw)
    }, [
      opts.count ? (0, import_snabbdom28.h)("count.data-count", { attrs: { "data-count": opts.count } }) : null,
      opts.icon
    ]);
  }
  function buttons(root2) {
    const ctrl14 = root2.study, canContribute = ctrl14.members.canContribute(), internalRelay = ctrl14.isInternalRelay(), showSticky = ctrl14.data.features.sticky && (canContribute || ctrl14.vm.behind && ctrl14.isUpdatedRecently()), noarg = root2.trans.noarg;
    return (0, import_snabbdom28.h)("div.study__buttons", [
      (0, import_snabbdom28.h)("div.left-buttons.tabs-horiz", [
        // distinct classes (sync, write) allow snabbdom to differentiate buttons
        showSticky ? (0, import_snabbdom28.h)("a.mode.sync", {
          attrs: { title: noarg("allSyncMembersRemainOnTheSamePosition") },
          class: { on: ctrl14.vm.mode.sticky },
          hook: bind("click", ctrl14.toggleSticky)
        }, [
          ctrl14.vm.behind ? (0, import_snabbdom28.h)("span.behind", "" + ctrl14.vm.behind) : (0, import_snabbdom28.h)("i.is"),
          "SYNC"
        ]) : null,
        canContribute ? (0, import_snabbdom28.h)("a.mode.write", {
          attrs: { title: noarg("shareChanges") },
          class: { on: ctrl14.vm.mode.write },
          hook: bind("click", ctrl14.toggleWrite)
        }, [(0, import_snabbdom28.h)("i.is"), "REC"]) : null,
        toolButton({
          ctrl: ctrl14,
          tab: "tags",
          hint: noarg("pdnTags"),
          icon: iconTag("o")
        }),
        toolButton({
          ctrl: ctrl14,
          tab: "comments",
          hint: noarg("commentThisPosition"),
          icon: iconTag("c"),
          onClick() {
            ctrl14.commentForm.start(ctrl14.vm.chapterId, root2.path, root2.node);
          },
          count: (root2.node.comments || []).length
        }),
        canContribute ? toolButton({
          ctrl: ctrl14,
          tab: "glyphs",
          hint: noarg("annotateWithGlyphs"),
          icon: (0, import_snabbdom28.h)("i.glyph-icon"),
          count: (root2.node.glyphs || []).length
        }) : null,
        root2.data.game.variant.key !== "russian" && root2.data.game.variant.key !== "brazilian" ? toolButton({
          ctrl: ctrl14,
          tab: "serverEval",
          hint: noarg("computerAnalysis"),
          icon: iconTag("\uE004"),
          count: root2.data.analysis && "\u2713"
        }) : null,
        toolButton({
          ctrl: ctrl14,
          tab: "multiBoard",
          hint: "Multiboard",
          icon: iconTag("\uE008")
        }),
        !internalRelay ? toolButton({
          ctrl: ctrl14,
          tab: "share",
          hint: noarg("shareAndExport"),
          icon: iconTag("$")
        }) : null,
        !ctrl14.relay ? (0, import_snabbdom28.h)("span.help", {
          attrs: { title: "Need help? Get the tour!", "data-icon": "\uE005" },
          hook: bind("click", ctrl14.startTour)
        }) : null
      ]),
      (0, import_snabbdom28.h)("div.right", [
        overrideButton(ctrl14)
      ])
    ]);
  }
  function metadata(ctrl14) {
    const d = ctrl14.data, credit = ctrl14.relay && ctrl14.relay.data.credit;
    return (0, import_snabbdom28.h)("div.study__metadata", [
      (0, import_snabbdom28.h)("h2", [
        (0, import_snabbdom28.h)("span.name", [
          d.name,
          ": " + ctrl14.currentChapter().name,
          credit ? (0, import_snabbdom28.h)("span.credit", { hook: richHTML(credit, false) }) : void 0
        ]),
        (0, import_snabbdom28.h)("span.liking.text", {
          class: { liked: d.liked },
          attrs: {
            "data-icon": d.liked ? "\uE00D" : "\uE009",
            title: ctrl14.trans.noarg("like")
          },
          hook: bind("click", ctrl14.toggleLike)
        }, "" + d.likes)
      ]),
      view14(ctrl14)
    ]);
  }
  function side2(ctrl14) {
    const activeTab = ctrl14.vm.tab(), intro = ctrl14.relay && ctrl14.relay.intro;
    const makeTab = function(key, name) {
      return (0, import_snabbdom28.h)("span." + key, {
        class: { active: (!intro || !intro.active) && activeTab === key },
        hook: bind("mousedown", () => {
          if (intro) intro.disable();
          ctrl14.vm.tab(key);
        }, ctrl14.redraw)
      }, name);
    };
    const introTab = intro && intro.exists ? (0, import_snabbdom28.h)("span.intro", {
      class: { active: intro.active },
      hook: bind("mousedown", () => {
        intro.active = true;
      }, ctrl14.redraw)
    }, [iconTag("\uE00E")]) : null;
    const tabs = (0, import_snabbdom28.h)("div.tabs-horiz", [
      introTab,
      makeTab("chapters", ctrl14.trans.plural(ctrl14.relay ? "nbGames" : "nbChapters", ctrl14.chapters.size())),
      makeTab("members", ctrl14.trans.plural("nbMembers", ctrl14.members.size())),
      ctrl14.members.isOwner() ? (0, import_snabbdom28.h)("span.more", {
        hook: bind("click", () => ctrl14.form.open(!ctrl14.form.open()), ctrl14.redraw)
      }, [iconTag("[")]) : null
    ]);
    return (0, import_snabbdom28.h)("div.study__side", [
      tabs,
      (activeTab === "members" ? view5 : view8)(ctrl14)
    ]);
  }
  function contextMenu(ctrl14, path, node2) {
    return ctrl14.vm.mode.write ? [
      (0, import_snabbdom28.h)("a", {
        attrs: dataIcon("c"),
        hook: bind("click", () => {
          ctrl14.vm.toolTab("comments");
          ctrl14.commentForm.start(ctrl14.currentChapter().id, path, node2);
        })
      }, ctrl14.trans.noarg("commentThisMove")),
      (0, import_snabbdom28.h)("a.glyph-icon", {
        hook: bind("click", () => {
          ctrl14.vm.toolTab("glyphs");
          ctrl14.userJump(path);
        })
      }, ctrl14.trans.noarg("annotateWithGlyphs"))
    ] : [];
  }
  function overboard(ctrl14) {
    if (ctrl14.chapters.newForm.vm.open) return view6(ctrl14.chapters.newForm);
    if (ctrl14.chapters.editForm.current()) return view7(ctrl14.chapters.editForm);
    if (ctrl14.members.inviteForm.open()) return view4(ctrl14.members.inviteForm);
    if (ctrl14.form.open()) return view11(ctrl14.form);
  }
  function underboard2(ctrl14) {
    if (ctrl14.embed) return [];
    if (ctrl14.studyPractice) return underboard(ctrl14.study);
    const study2 = ctrl14.study, toolTab = study2.vm.toolTab();
    if (study2.gamebookPlay()) return [
      playButtons(ctrl14),
      view16(study2, true),
      view16(study2, false),
      metadata(study2)
    ];
    let panel2;
    switch (toolTab) {
      case "tags":
        panel2 = metadata(study2);
        break;
      case "comments":
        panel2 = study2.vm.mode.write ? view9(ctrl14) : viewDisabled(ctrl14, study2.members.canContribute() ? "Press REC to comment moves" : "Only the study members can comment on moves");
        break;
      case "glyphs":
        panel2 = ctrl14.path ? study2.vm.mode.write ? view10(study2.glyphForm) : viewDisabled2("Press REC to annotate moves") : viewDisabled2("Select a move to annotate");
        break;
      case "serverEval":
        panel2 = view15(study2.serverEval);
        break;
      case "share":
        panel2 = view13(study2.share);
        break;
      case "multiBoard":
        panel2 = view17(study2.multiBoard, study2);
        break;
    }
    return [
      view12(study2.notif),
      view16(study2, true),
      view16(study2, false),
      buttons(ctrl14),
      panel2
    ];
  }
  var import_snabbdom28;
  var init_studyView = __esm({
    "../lidraughts/ui/analyse/src/study/studyView.ts"() {
      "use strict";
      import_snabbdom28 = __toESM(require_snabbdom());
      init_util2();
      init_studyMembers();
      init_studyChapters();
      init_chapterNewForm();
      init_chapterEditForm();
      init_commentForm();
      init_studyGlyph();
      init_inviteForm();
      init_studyForm();
      init_studyShare();
      init_multiBoard();
      init_notif();
      init_studyTags();
      init_serverEval();
      init_studyPracticeView();
      init_gamebookButtons();
      init_description();
    }
  });

  // node_modules/snabbdom/modules/class.js
  var require_class = __commonJS({
    "node_modules/snabbdom/modules/class.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      function updateClass(oldVnode, vnode) {
        var cur, name, elm = vnode.elm, oldClass = oldVnode.data.class, klass3 = vnode.data.class;
        if (!oldClass && !klass3)
          return;
        if (oldClass === klass3)
          return;
        oldClass = oldClass || {};
        klass3 = klass3 || {};
        for (name in oldClass) {
          if (!klass3[name]) {
            elm.classList.remove(name);
          }
        }
        for (name in klass3) {
          cur = klass3[name];
          if (cur !== oldClass[name]) {
            elm.classList[cur ? "add" : "remove"](name);
          }
        }
      }
      exports.classModule = { create: updateClass, update: updateClass };
      exports.default = exports.classModule;
    }
  });

  // node_modules/snabbdom/modules/attributes.js
  var require_attributes = __commonJS({
    "node_modules/snabbdom/modules/attributes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var xlinkNS = "http://www.w3.org/1999/xlink";
      var xmlNS = "http://www.w3.org/XML/1998/namespace";
      var colonChar = 58;
      var xChar = 120;
      function updateAttrs(oldVnode, vnode) {
        var key, elm = vnode.elm, oldAttrs = oldVnode.data.attrs, attrs = vnode.data.attrs;
        if (!oldAttrs && !attrs)
          return;
        if (oldAttrs === attrs)
          return;
        oldAttrs = oldAttrs || {};
        attrs = attrs || {};
        for (key in attrs) {
          var cur = attrs[key];
          var old = oldAttrs[key];
          if (old !== cur) {
            if (cur === true) {
              elm.setAttribute(key, "");
            } else if (cur === false) {
              elm.removeAttribute(key);
            } else {
              if (key.charCodeAt(0) !== xChar) {
                elm.setAttribute(key, cur);
              } else if (key.charCodeAt(3) === colonChar) {
                elm.setAttributeNS(xmlNS, key, cur);
              } else if (key.charCodeAt(5) === colonChar) {
                elm.setAttributeNS(xlinkNS, key, cur);
              } else {
                elm.setAttribute(key, cur);
              }
            }
          }
        }
        for (key in oldAttrs) {
          if (!(key in attrs)) {
            elm.removeAttribute(key);
          }
        }
      }
      exports.attributesModule = { create: updateAttrs, update: updateAttrs };
      exports.default = exports.attributesModule;
    }
  });

  // entry.ts
  var import_jquery = __toESM(require_jquery());

  // ../lidraughts/ui/analyse/src/ctrl.ts
  init_util();
  init_fen();

  // ../lidraughts/ui/tree/src/path.ts
  var path_exports = {};
  __export(path_exports, {
    contains: () => contains,
    fromNodeList: () => fromNodeList,
    head: () => head,
    init: () => init,
    isChildOf: () => isChildOf,
    last: () => last,
    root: () => root,
    size: () => size,
    tail: () => tail
  });
  var root = "";
  function size(path) {
    return path.length / 2;
  }
  function head(path) {
    return path.slice(0, 2);
  }
  function tail(path) {
    return path.slice(2);
  }
  function init(path) {
    return path.slice(0, -2);
  }
  function last(path) {
    return path.slice(-2);
  }
  function contains(p1, p2) {
    return p1.startsWith(p2);
  }
  function fromNodeList(nodes) {
    var path = "";
    for (var i in nodes) path += nodes[i].id;
    return path;
  }
  function isChildOf(child, parent) {
    return !!child && child.slice(0, -2) === parent;
  }

  // ../lidraughts/ui/tree/src/ops.ts
  var ops_exports = {};
  __export(ops_exports, {
    allVariationsNodeList: () => allVariationsNodeList,
    childById: () => childById,
    collect: () => collect,
    copyNode: () => copyNode,
    countChildrenAndComments: () => countChildrenAndComments,
    expandMergedNodes: () => expandMergedNodes,
    findInMainline: () => findInMainline,
    hasBranching: () => hasBranching,
    last: () => last2,
    mainlineNodeList: () => mainlineNodeList,
    merge: () => merge,
    mergeExpandedNodes: () => mergeExpandedNodes,
    mergeNodes: () => mergeNodes,
    nodeAtPly: () => nodeAtPly,
    reconstruct: () => reconstruct,
    removeChild: () => removeChild,
    takePathWhile: () => takePathWhile,
    updateAll: () => updateAll,
    withMainlineChild: () => withMainlineChild
  });
  init_fen();
  init_main();
  function withMainlineChild(node2, f) {
    const next2 = node2.children[0];
    return next2 ? f(next2) : void 0;
  }
  function findInMainline(fromNode, predicate) {
    const findFrom = function(node2) {
      if (predicate(node2)) return node2;
      return withMainlineChild(node2, findFrom);
    };
    return findFrom(fromNode);
  }
  function collect(from, pickChild) {
    let nodes = [from], n = from, c;
    while (c = pickChild(n)) {
      nodes.push(c);
      n = c;
    }
    return nodes;
  }
  function pickFirstChild(node2) {
    return node2.children[0];
  }
  function mainlineNodeList(from) {
    return collect(from, pickFirstChild);
  }
  function collectVariations(variation, from, pickChild) {
    const children = pickChild(from);
    if (!children || children.length == 0) return [variation];
    const variations = Array();
    children.forEach(
      (node2) => collectVariations(variation.concat([node2]), node2, pickChild).forEach(
        (variation2) => {
          variations.push(variation2);
        }
      )
    );
    return variations;
  }
  function pickAllChildren(node2) {
    return node2.children;
  }
  function allVariationsNodeList(from) {
    return collectVariations([], from, pickAllChildren);
  }
  function childById(node2, id) {
    return node2.children.find((child) => child.id === id);
  }
  function last2(nodeList) {
    return nodeList[nodeList.length - 1];
  }
  function nodeAtPly(nodeList, ply) {
    return nodeList.find((node2) => node2.ply === ply);
  }
  function takePathWhile(nodeList, predicate) {
    let path = "";
    for (let i in nodeList) {
      if (predicate(nodeList[i])) path += nodeList[i].id;
      else break;
    }
    return path;
  }
  function removeChild(parent, id) {
    parent.children = parent.children.filter(function(n) {
      return n.id !== id;
    });
  }
  function countChildrenAndComments(node2) {
    const count = {
      nodes: 1,
      comments: (node2.comments || []).length
    };
    node2.children.forEach(function(child) {
      const c = countChildrenAndComments(child);
      count.nodes += c.nodes;
      count.comments += c.comments;
    });
    return count;
  }
  function copyNode(node2, copyChildren = false, coordSystem) {
    return {
      id: node2.id,
      ply: node2.ply,
      displayPly: node2.displayPly,
      uci: node2.uci,
      fen: node2.fen,
      children: copyChildren ? node2.children : [],
      comments: node2.comments,
      gamebook: node2.gamebook,
      dests: node2.dests,
      destsUci: node2.destsUci,
      captLen: node2.captLen,
      alternatives: node2.alternatives,
      threat: node2.threat,
      ceval: node2.ceval,
      eval: node2.eval,
      opening: node2.opening,
      glyphs: node2.glyphs,
      clock: node2.clock,
      parentClock: node2.parentClock,
      shapes: node2.shapes,
      comp: node2.comp,
      san: node2.san,
      alg: coordSystem === 1 ? san2alg2(node2.san) : void 0,
      threefold: node2.threefold,
      draw: node2.draw,
      fail: node2.fail,
      puzzle: node2.puzzle
    };
  }
  function expandMergedNodes(nodeList) {
    const nodes = [];
    for (let node2 of nodeList) {
      if (node2.mergedNodes && node2.mergedNodes.length) {
        for (let m of node2.mergedNodes) {
          nodes.push(m);
        }
      } else {
        nodes.push(node2);
      }
    }
    return nodes;
  }
  function mergeExpandedNodes(parent) {
    var mergedParent = copyNode(parent);
    if (parent.children.length !== 0) {
      var newNode = parent.children[0];
      if (countGhosts(newNode.fen) > 0)
        newNode.displayPly = newNode.ply + 1;
      if (countGhosts(parent.fen) > 0) {
        mergeNodes(mergedParent, newNode);
        mergedParent.children = newNode.children;
        mergedParent = mergeExpandedNodes(mergedParent);
      } else mergedParent.children.push(mergeExpandedNodes(newNode));
      for (var i = 1; i < parent.children.length; i++)
        mergedParent.children.push(mergeExpandedNodes(parent.children[i]));
    }
    return mergedParent;
  }
  function mergeNodes(curNode, newNode, mergeChildren = false, coordSystem) {
    if (curNode.mergedNodes)
      curNode.mergedNodes.push(copyNode(newNode));
    else
      curNode.mergedNodes = [copyNode(curNode), copyNode(newNode)];
    curNode.id = curNode.id.slice(0, 1) + newNode.id.slice(1, 2);
    curNode.fen = newNode.fen;
    curNode.dests = newNode.dests;
    curNode.destsUci = newNode.destsUci;
    if (curNode.san && newNode.san) {
      const curX = curNode.san.indexOf("x"), newX = newNode.san.indexOf("x");
      if (curX != -1 && newX != -1)
        curNode.san = curNode.san.slice(0, curX) + newNode.san.slice(newX);
    }
    if (coordSystem) {
      curNode.alg = san2alg2(curNode.san);
    }
    if (curNode.uci && newNode.uci) {
      if (newNode.uci.length > curNode.uci.length && newNode.uci.indexOf(curNode.uci) === 0) {
        curNode.uci = newNode.uci;
      } else if (curNode.uci.slice(-2) === newNode.uci.slice(0, 2)) {
        curNode.uci = curNode.uci + newNode.uci.slice(2);
      } else {
        curNode.uci = curNode.uci + newNode.uci.slice(-2);
      }
    }
    if (curNode.displayPly && countGhosts(newNode.fen) == 0)
      curNode.ply = curNode.displayPly;
    curNode.captLen = newNode.captLen;
    curNode.alternatives = newNode.alternatives;
    curNode.clock = newNode.clock;
    curNode.parentClock = newNode.parentClock;
    curNode.puzzle = newNode.puzzle;
    curNode.eval = newNode.eval;
    if (newNode.glyphs) curNode.glyphs = newNode.glyphs;
    newNode.comments && newNode.comments.forEach(function(c) {
      if (!curNode.comments) curNode.comments = [c];
      else if (!curNode.comments.filter(function(d) {
        return d.text === c.text;
      }).length) curNode.comments.push(c);
    });
    if (mergeChildren && newNode.children) {
      newNode.children.forEach(function(child) {
        if (countGhosts(child.fen) !== 0)
          child.displayPly = child.ply + 1;
      });
      if (curNode.children)
        curNode.children.concat(newNode.children);
      else curNode.children = newNode.children;
    }
  }
  function updateChildren(node2, coordSystem) {
    node2.children.forEach(function(child) {
      if (countGhosts(child.fen) !== 0) {
        child.displayPly = child.ply + 1;
      }
      if (coordSystem) {
        child.alg = san2alg2(child.san);
      }
      if (child.children) {
        updateChildren(child, coordSystem);
      }
    });
  }
  function reconstruct(parts, coordSystem) {
    const root2 = copyNode(parts[0], true, coordSystem), nb = parts.length;
    let node2 = root2, i;
    root2.id = "";
    for (i = 1; i < nb; i++) {
      const n = copyNode(parts[i], true, coordSystem);
      const ghosts = countGhosts(node2.fen);
      if (ghosts !== 0) {
        mergeNodes(node2, n, true, coordSystem);
        node2.ply = n.ply;
      } else {
        if (countGhosts(n.fen) !== 0)
          n.displayPly = n.ply + 1;
        if (node2.children) {
          updateChildren(node2, coordSystem);
          node2.children.unshift(n);
        } else node2.children = [n];
        node2 = n;
      }
    }
    node2.children = node2.children || [];
    return root2;
  }
  function merge(n1, n2, n2Expanded) {
    n1.eval = n2.eval;
    if (n2.glyphs) n1.glyphs = n2.glyphs;
    n2.comments && n2.comments.forEach(function(c) {
      if (!n1.comments) n1.comments = [c];
      else if (!n1.comments.filter(function(d) {
        return d.text === c.text;
      }).length) n1.comments.push(c);
    });
    var mergedChildren = void 0;
    n2.children.forEach(function(c) {
      const existing = childById(n1, c.id);
      if (existing) mergedChildren = merge(existing, c, n2Expanded);
      else if (n2Expanded) {
        var ghostChild = false;
        for (var i = 0; !ghostChild && i < n1.children.length; i++) {
          if (countGhosts(n1.children[i].fen) > 0) {
            var expandedChild = n2Expanded.children.length != 0 ? n2Expanded.children[0] : void 0;
            while (expandedChild && !fenCompare(expandedChild.fen, n2.fen))
              expandedChild = expandedChild.children.length != 0 ? expandedChild.children[0] : void 0;
            if (expandedChild && fenCompare(expandedChild.fen, n2.fen) && expandedChild.children.length != 0 && countGhosts(expandedChild.children[0].fen) > 0) {
              var walkPly = expandedChild.children[0].ply;
              var childNode = expandedChild.children[0];
              var matchNode = copyNode(childNode);
              while (childNode && childNode.ply <= walkPly && !fenCompare(matchNode.fen, n1.children[i].fen)) {
                childNode = childNode.children.length != 0 ? childNode.children[0] : void 0;
                if (childNode) {
                  mergeNodes(matchNode, childNode);
                }
              }
              if (fenCompare(matchNode.fen, n1.children[i].fen)) {
                while (childNode && childNode.ply <= walkPly) {
                  childNode = childNode.children.length != 0 ? childNode.children[0] : void 0;
                  if (childNode) {
                    mergeNodes(n1.children[i], childNode);
                  }
                }
                const existing2 = childById(n1, c.id);
                if (existing2) {
                  merge(existing2, c, n2Expanded);
                  mergedChildren = n1.children[i];
                  ghostChild = true;
                }
              }
            }
          }
        }
        if (!ghostChild) n1.children.push(c);
      } else n1.children.push(c);
    });
    return mergedChildren;
  }
  function hasBranching(node2, maxDepth) {
    return maxDepth <= 0 || !!node2.children[1] || node2.children[0] && hasBranching(node2.children[0], maxDepth - 1);
  }
  function updateAll(root2, f) {
    function update(node2) {
      f(node2);
      node2.children.forEach(update);
    }
    ;
    update(root2);
  }

  // ../lidraughts/ui/tree/src/tree.ts
  init_common();
  init_fen();
  init_main();
  function build(root2) {
    function lastNode() {
      return findInMainline(root2, function(node2) {
        return !node2.children.length;
      });
    }
    function nodeAtPath(path) {
      return nodeAtPathFrom(root2, path);
    }
    function nodeAtPathFrom(node2, path) {
      if (path === "") return node2;
      const tail2 = tail(path);
      const child = childById(node2, head(path));
      return child ? nodeAtPathFrom(child, tail2) : node2;
    }
    function nodeAtPathOrNull(path) {
      return nodeAtPathOrNullFrom(root2, path);
    }
    function nodeAtPathOrNullFrom(node2, path) {
      if (path === "") return node2;
      const child = childById(node2, head(path));
      return child ? nodeAtPathOrNullFrom(child, tail(path)) : void 0;
    }
    function longestValidPathFrom(node2, path) {
      var id = head(path);
      const child = childById(node2, id);
      return child ? id + longestValidPathFrom(child, tail(path)) : "";
    }
    function getCurrentNodesAfterPly(nodeList, mainline, ply) {
      const nodes = [];
      for (const i in nodeList) {
        const node2 = nodeList[i];
        const nodePly = node2.displayPly || node2.ply;
        if (nodePly <= ply && mainline[i].id !== node2.id) break;
        if (nodePly > ply) nodes.push(node2);
      }
      return nodes;
    }
    function pathIsMainline(path) {
      return pathIsMainlineFrom(root2, path);
    }
    function pathExists(path) {
      return !!nodeAtPathOrNull(path);
    }
    function pathIsMainlineFrom(node2, path) {
      if (path === "") return true;
      const pathId = head(path), child = node2.children[0];
      if (!child || child.id !== pathId) return false;
      return pathIsMainlineFrom(child, tail(path));
    }
    function lastMainlineNodeFrom(node2, path) {
      if (path === "") return node2;
      const pathId = head(path);
      const child = node2.children[0];
      if (!child || child.id !== pathId) return node2;
      return lastMainlineNodeFrom(child, tail(path));
    }
    function getNodeList(path) {
      return collect(root2, function(node2) {
        const id = head(path);
        if (id === "") return;
        path = tail(path);
        return childById(node2, id);
      });
    }
    function getOpening(nodeList) {
      var opening2;
      nodeList.forEach(function(node2) {
        opening2 = node2.opening || opening2;
      });
      return opening2;
    }
    function updateAt(path, update) {
      const node2 = nodeAtPathOrNull(path);
      if (node2) {
        update(node2);
        return node2;
      }
      return;
    }
    function getChildIndex(parent, findChild) {
      for (let i = 0; i < parent.children.length; i++) {
        const child = parent.children[i];
        if (child.id === findChild.id && child.uci === findChild.uci && child.fen === findChild.fen && child.san === findChild.san)
          return i;
      }
      return -1;
    }
    function setAmbs(node2, parent) {
      var ambs = 1;
      do {
        node2.id = node2.id.substr(0, 1) + String.fromCharCode(35 + 72 + ambs);
        ambs++;
      } while (parent.children.some((child) => child !== node2 && child.id === node2.id));
    }
    function addNode(newNode, path, puzzleEditor = false, coordSystem) {
      var newPath = path + newNode.id;
      var existing = nodeAtPathOrNull(newPath);
      const newGhosts = countGhosts(newNode.fen);
      if (existing && newGhosts > 0) {
        const parent = nodeAtPathOrNull(path);
        if (parent && parent.children.some((child) => child.san === newNode.san && child.fen !== newNode.fen)) {
          setAmbs(newNode, parent);
          newPath = path + newNode.id;
          existing = nodeAtPathOrNull(newPath);
        }
      }
      if (existing) {
        if (defined(newNode.dests) && !defined(existing.dests)) existing.dests = newNode.dests;
        if (defined(newNode.destsUci) && !defined(existing.destsUci)) existing.destsUci = newNode.destsUci;
        if (defined(newNode.clock) && !defined(existing.clock)) existing.clock = newNode.clock;
        return newPath;
      }
      if (newGhosts > 0)
        newNode.displayPly = newNode.ply + 1;
      const curNode = nodeAtPathOrNull(path);
      if (curNode && curNode.uci && countGhosts(curNode.fen) > 0) {
        const parent = path.length >= 2 ? nodeAtPathOrNull(path.substr(0, path.length - 2)) : void 0;
        const nodeIndex = parent ? getChildIndex(parent, curNode) : -1;
        mergeNodes(curNode, newNode, false, coordSystem);
        newNode.uci = curNode.uci;
        if (parent && nodeIndex != -1) {
          var duplicateIndex = -1;
          for (let i = 0; i < parent.children.length; i++) {
            if (i !== nodeIndex) {
              const child = parent.children[i];
              if (child.san === curNode.san && child.fen === curNode.fen && (!puzzleEditor || child.uci === curNode.uci)) {
                duplicateIndex = i;
                break;
              }
            }
          }
          if (duplicateIndex !== -1) {
            parent.children[duplicateIndex].uci = curNode.uci;
            curNode.id = parent.children[duplicateIndex].id;
            parent.children.splice(nodeIndex, 1);
          } else if (parent.children.some((child) => child.san === curNode.san && (child.fen !== curNode.fen || puzzleEditor && child.uci !== curNode.uci)))
            setAmbs(curNode, parent);
        }
        if (path.length < 2)
          return curNode.id;
        else
          return path.substr(0, path.length - 2) + curNode.id;
      } else if (!curNode && path.length >= 2) {
        const parent = nodeAtPathOrNull(path.substr(0, path.length - 2));
        if (parent && parent.captLen && parent.captLen > 1 && parent.children.length != 0) {
          existing = parent.children.find(function(c) {
            return c.fen === newNode.fen && c.san === newNode.san;
          });
          if (existing) {
            if (defined(newNode.dests) && !defined(existing.dests)) existing.dests = newNode.dests;
            if (defined(newNode.destsUci) && !defined(existing.destsUci)) existing.destsUci = newNode.destsUci;
            if (defined(newNode.clock) && !defined(existing.clock)) existing.clock = newNode.clock;
            return path.substr(0, path.length - 2) + existing.id;
          }
        }
      }
      if (coordSystem) {
        newNode.alg = san2alg2(newNode.san);
      }
      return updateAt(path, function(parent) {
        parent.children.push(newNode);
      }) ? newPath : void 0;
    }
    function addNodes(nodes, path, puzzleEditor = false, coordSystem) {
      var node2 = nodes[0];
      if (!node2) return path;
      const newPath = addNode(node2, path, puzzleEditor, coordSystem);
      return newPath ? addNodes(nodes.slice(1), newPath, puzzleEditor, coordSystem) : void 0;
    }
    function deleteNodeAt(path) {
      removeChild(parentNode(path), last(path));
    }
    function promoteAt(path, toMainline) {
      var nodes = getNodeList(path);
      for (var i = nodes.length - 2; i >= 0; i--) {
        var node2 = nodes[i + 1];
        var parent = nodes[i];
        if (parent.children[0].id !== node2.id) {
          removeChild(parent, node2.id);
          parent.children.unshift(node2);
          if (!toMainline) break;
        }
      }
    }
    function setCommentAt(comment, path) {
      return !comment.text ? deleteCommentAt(comment.id, path) : updateAt(path, function(node2) {
        node2.comments = node2.comments || [];
        const existing = node2.comments.find(function(c) {
          return c.id === comment.id;
        });
        if (existing) existing.text = comment.text;
        else node2.comments.push(comment);
      });
    }
    function deleteCommentAt(id, path) {
      return updateAt(path, function(node2) {
        var comments = (node2.comments || []).filter(function(c) {
          return c.id !== id;
        });
        node2.comments = comments.length ? comments : void 0;
      });
    }
    function setGlyphsAt(glyphs2, path) {
      return updateAt(path, function(node2) {
        node2.glyphs = glyphs2;
      });
    }
    function setClockAt(clock, path) {
      return updateAt(path, function(node2) {
        node2.clock = clock;
      });
    }
    function parentNode(path) {
      return nodeAtPath(init(path));
    }
    function getParentClock(node2, path) {
      if (!("parentClock" in node2) || !node2.parentClock) {
        const par = path && parentNode(path);
        if (!par) node2.parentClock = node2.clock;
        else if (!("clock" in par)) node2.parentClock = void 0;
        else node2.parentClock = par.clock;
      }
      return node2.parentClock;
    }
    return {
      root: root2,
      lastPly(displayPly) {
        const n = lastNode();
        return displayPly && n.displayPly ? n.displayPly : n.ply;
      },
      nodeAtPath,
      getNodeList,
      longestValidPath: (path) => longestValidPathFrom(root2, path),
      getOpening,
      updateAt,
      setAmbs,
      addNode,
      addNodes,
      addDests(dests, path, opening2, alternatives, destsUci) {
        return updateAt(path, function(node2) {
          if (dests.length > 1 && dests[0] === "#")
            node2.captLen = readCaptureLength(dests);
          node2.dests = dests;
          if (opening2) node2.opening = opening2;
          if (alternatives) node2.alternatives = alternatives;
          if (destsUci) node2.destsUci = destsUci;
        });
      },
      setShapes(shapes, path) {
        return updateAt(path, function(node2) {
          node2.shapes = shapes;
        });
      },
      setCommentAt,
      deleteCommentAt,
      setGlyphsAt,
      setClockAt,
      pathIsMainline,
      lastMainlineNode(path) {
        return lastMainlineNodeFrom(root2, path);
      },
      pathExists,
      deleteNodeAt,
      promoteAt,
      getCurrentNodesAfterPly,
      merge(tree) {
        merge(root2, tree);
      },
      removeCeval() {
        updateAll(root2, function(n) {
          delete n.ceval;
          delete n.threat;
        });
      },
      removeComputerVariations() {
        mainlineNodeList(root2).forEach(function(n) {
          n.children = n.children.filter(function(c) {
            return !c.comp;
          });
        });
      },
      parentNode,
      getParentClock
    };
  }

  // ../lidraughts/ui/analyse/src/control.ts
  var control_exports = {};
  __export(control_exports, {
    canGoForward: () => canGoForward,
    enterVariation: () => enterVariation,
    exitVariation: () => exitVariation,
    first: () => first,
    last: () => last3,
    next: () => next,
    prev: () => prev
  });
  function canGoForward(ctrl14) {
    return ctrl14.node.children.length > 0;
  }
  function next(ctrl14) {
    const child = ctrl14.node.children[0];
    if (child) ctrl14.userJumpIfCan(ctrl14.path + child.id);
  }
  function prev(ctrl14) {
    ctrl14.userJumpIfCan(path_exports.init(ctrl14.path));
  }
  function last3(ctrl14) {
    ctrl14.userJumpIfCan(path_exports.fromNodeList(ctrl14.mainline));
  }
  function first(ctrl14) {
    ctrl14.userJump(path_exports.root);
  }
  function enterVariation(ctrl14) {
    let child = ctrl14.node.children[1];
    if (child) ctrl14.userJump(ctrl14.path + child.id);
  }
  function exitVariation(ctrl14) {
    if (ctrl14.onMainline) return;
    let found, path = path_exports.root;
    ctrl14.nodeList.slice(1, -1).forEach(function(n) {
      path += n.id;
      if (n.children[1]) found = path;
    });
    if (found) ctrl14.userJump(found);
  }

  // ../lidraughts/ui/analyse/src/keyboard.ts
  init_util2();
  init_modal();
  var import_snabbdom3 = __toESM(require_snabbdom());
  var preventing = (f) => (e) => {
    e.preventDefault();
    f();
  };
  function bind2(ctrl14) {
    if (!window.Mousetrap) return;
    const kbd = window.Mousetrap;
    kbd.bind(["left", "j"], preventing(function() {
      prev(ctrl14);
      ctrl14.redraw();
    }));
    kbd.bind(["shift+left", "shift+j", "h"], preventing(function() {
      exitVariation(ctrl14);
      ctrl14.redraw();
    }));
    kbd.bind(["right", "k"], preventing(function() {
      if (!ctrl14.fork.proceed()) next(ctrl14);
      ctrl14.redraw();
    }));
    kbd.bind(["shift+right", "shift+k"], preventing(function() {
      enterVariation(ctrl14);
      ctrl14.redraw();
    }));
    kbd.bind(["up", "0"], preventing(function() {
      if (!ctrl14.fork.prev()) first(ctrl14);
      ctrl14.redraw();
    }));
    kbd.bind(["down", "$"], preventing(function() {
      if (!ctrl14.fork.next()) last3(ctrl14);
      ctrl14.redraw();
    }));
    kbd.bind("shift+c", preventing(function() {
      ctrl14.showComments = !ctrl14.showComments;
      ctrl14.autoScroll();
      ctrl14.redraw();
    }));
    kbd.bind("shift+i", preventing(function() {
      ctrl14.treeView.toggle();
      ctrl14.redraw();
    }));
    kbd.bind("z", preventing(function() {
      ctrl14.toggleComputer();
      ctrl14.redraw();
    }));
    if (ctrl14.embed) return;
    for (let i = 1; i < 10; i++) {
      kbd.bind("ctrl+" + i, preventing(function() {
        ctrl14.setBookmark(i);
      }));
      kbd.bind("" + i, preventing(function() {
        ctrl14.restoreBookmark(i);
      }));
    }
    kbd.bind("q", preventing(function() {
      ctrl14.setBookmark(1);
    }));
    kbd.bind("o", preventing(function() {
      ctrl14.jumpToCurrentPath();
    }));
    kbd.bind("space", preventing(function() {
      const gb = ctrl14.gamebookPlay();
      if (gb) gb.onSpace();
      else if (ctrl14.studyPractice) return;
      else if (ctrl14.ceval.enabled()) ctrl14.playBestMove();
      else ctrl14.toggleCeval();
    }));
    if (ctrl14.studyPractice) return;
    kbd.bind("f", preventing(ctrl14.flip));
    kbd.bind("?", preventing(function() {
      ctrl14.keyboardHelp = !ctrl14.keyboardHelp;
      ctrl14.redraw();
    }));
    kbd.bind("l", preventing(ctrl14.toggleCeval));
    kbd.bind("a", preventing(function() {
      ctrl14.toggleAutoShapes(!ctrl14.showAutoShapes());
      ctrl14.redraw();
    }));
    kbd.bind("x", preventing(ctrl14.toggleThreatMode));
    if (ctrl14.study) {
      const keyToMousedown = (key, selector2) => {
        kbd.bind(key, preventing(function() {
          $(selector2).each(function() {
            window.lidraughts.dispatchEvent(this, "mousedown");
          });
        }));
      };
      keyToMousedown("d", ".study__buttons .comments");
      keyToMousedown("g", ".study__buttons .glyphs");
    }
  }
  function view(ctrl14) {
    return modal({
      class: "keyboard-help",
      onInsert(el) {
        window.lidraughts.loadCssPath("analyse.keyboard");
        $(el).find(".scrollable").load("/analysis/help?study=" + (ctrl14.study ? 1 : 0));
      },
      onClose() {
        ctrl14.keyboardHelp = false;
        ctrl14.redraw();
      },
      content: [
        (0, import_snabbdom3.h)("div.scrollable", spinner())
      ]
    });
  }

  // ../lidraughts/ui/analyse/src/actionMenu.ts
  init_common();
  var import_snabbdom6 = __toESM(require_snabbdom());
  init_boolSetting();

  // ../lidraughts/ui/game/src/router.ts
  function game(data, color, embed) {
    const id = data.game ? data.game.id : data;
    return (embed ? "/embed/" : "/") + id + (color ? "/" + color : "");
  }
  function cont(data, mode) {
    return game(data) + "/continue/" + mode;
  }

  // ../lidraughts/ui/analyse/src/actionMenu.ts
  init_util2();

  // ../lidraughts/ui/analyse/src/pdnExport.ts
  var import_snabbdom5 = __toESM(require_snabbdom());
  init_main();
  init_fen();
  init_main();
  function renderNodesTxt(nodes, algebraic) {
    if (!nodes[0]) return "";
    if (!nodes[0].san) nodes = nodes.slice(1);
    if (!nodes[0]) return "";
    var s = nodes[0].ply % 2 === 1 ? "" : Math.floor((nodes[0].ply + 1) / 2) + "... ";
    nodes.forEach(function(node2, i) {
      if (node2.ply === 0) return;
      if (node2.ply % 2 === 1) s += (node2.ply + 1) / 2 + ". ";
      s += (algebraic ? san2alg2(node2.san) : node2.san) + ((i + 9) % 8 === 0 ? "\n" : " ");
    });
    return s.trim();
  }
  function renderFullTxt(ctrl14, fromNode) {
    var g = ctrl14.data.game;
    var txt = renderNodesTxt(fromNode ? ops_exports.mainlineNodeList(ctrl14.node) : ctrl14.tree.getNodeList(ctrl14.path), ctrl14.isAlgebraic());
    var tags = [];
    if (g.variant.key !== "standard" && g.variant.key !== "fromPosition") {
      tags.push(g.variant.gameType ? ["GameType", g.variant.gameType] : ["Variant", g.variant.name]);
    }
    if (fromNode) {
      const fen = ctrl14.tree.nodeAtPath(ctrl14.path.slice(0, -2)).fen;
      tags.push(["FEN", toggleCoordinates(fen, ctrl14.isAlgebraic())]);
    } else if (g.initialFen && (g.initialFen !== initialFen || g.variant.key === "frisian"))
      tags.push(["FEN", toggleCoordinates(g.initialFen, ctrl14.isAlgebraic())]);
    if (tags.length)
      txt = tags.map(function(t) {
        return "[" + t[0] + ' "' + t[1] + '"]';
      }).join("\n") + "\n\n" + txt;
    return txt;
  }
  function groupMoves(nodes) {
    const moves = [];
    const startPly = nodes[0].displayPly || nodes[0].ply;
    let lastIndex = -1;
    if (startPly % 2 === 0) {
      lastIndex = Math.floor((startPly + 1) / 2);
      moves.push({
        index: lastIndex,
        black: nodes[0].san,
        white: null
      });
      nodes = nodes.slice(1);
    }
    nodes.forEach((node2) => {
      const dply = node2.displayPly || node2.ply;
      if (dply === 0 || !node2.san) return;
      const cindex = (dply + 1) / 2;
      if (cindex !== lastIndex && dply % 2 === 1) {
        moves.push({
          index: cindex,
          white: node2.san,
          black: null
        });
        lastIndex = cindex;
      } else {
        const curMove = moves[moves.length - 1];
        if (dply % 2 === 1) {
          if (node2.san.includes("x")) {
            curMove.white += node2.san.slice(node2.san.indexOf("x"));
          } else {
            curMove.white += ` ${node2.san}`;
          }
        } else {
          if (!curMove.black) {
            curMove.black = node2.san;
          } else if (node2.san.includes("x")) {
            curMove.black += node2.san.slice(node2.san.indexOf("x"));
          } else {
            curMove.black += ` ${node2.san}`;
          }
        }
      }
    });
    return moves;
  }
  function renderNodesHtml(nodes, algebraic) {
    if (!nodes[0]) return [];
    if (!nodes[0].san) nodes = nodes.slice(1);
    if (!nodes[0]) return [];
    const tags = [];
    groupMoves(nodes).forEach(({ black, white, index }) => {
      tags.push((0, import_snabbdom5.h)("index", index + (white ? "." : "...")));
      if (white) tags.push((0, import_snabbdom5.h)("san", algebraic ? san2alg2(white) : white));
      if (black) tags.push((0, import_snabbdom5.h)("san", algebraic ? san2alg2(black) : black));
    });
    return tags;
  }

  // ../lidraughts/ui/analyse/src/actionMenu.ts
  var baseSpeeds = [{
    name: "fast",
    delay: 1e3
  }, {
    name: "slow",
    delay: 5e3
  }];
  var realtimeSpeed = {
    name: "realtimeReplay",
    delay: "realtime"
  };
  var cplSpeed = {
    name: "byCPL",
    delay: "cpl"
  };
  function deleteButton(ctrl14, userId) {
    const g = ctrl14.data.game;
    if (g.source === "import" && g.importedBy && g.importedBy === userId)
      return (0, import_snabbdom6.h)("form.delete", {
        attrs: {
          method: "post",
          action: "/" + g.id + "/delete"
        },
        hook: bind("submit", (_) => confirm(ctrl14.trans.noarg("deleteThisImportedGame")))
      }, [
        (0, import_snabbdom6.h)("button.button.text.thin", {
          attrs: {
            type: "submit",
            "data-icon": "q"
          }
        }, ctrl14.trans.noarg("delete"))
      ]);
    return;
  }
  function autoplayButtons(ctrl14) {
    const d = ctrl14.data;
    const speeds = [
      ...baseSpeeds,
      ...d.game.speed !== "correspondence" && !empty(d.game.moveCentis) ? [realtimeSpeed] : [],
      ...d.analysis ? [cplSpeed] : []
    ];
    return (0, import_snabbdom6.h)("div.autoplay", speeds.map((speed) => {
      return (0, import_snabbdom6.h)("a.button.button-empty", {
        hook: bind("click", () => ctrl14.togglePlay(speed.delay), ctrl14.redraw)
      }, ctrl14.trans.noarg(speed.name));
    }));
  }
  function rangeConfig(read2, write2) {
    return {
      insert: (vnode) => {
        const el = vnode.elm;
        el.value = "" + read2();
        el.addEventListener("input", (_) => write2(parseInt(el.value)));
        el.addEventListener("mouseout", (_) => el.blur());
      }
    };
  }
  function formatHashSize(v) {
    if (v < 1e3) return v + "MB";
    else return Math.round(v / 1024) + "GB";
  }
  function hiddenInput(name, value) {
    return (0, import_snabbdom6.h)("input", {
      attrs: { "type": "hidden", name, value }
    });
  }
  function studyButton(ctrl14) {
    if (ctrl14.study && ctrl14.embed && !ctrl14.ongoing) return (0, import_snabbdom6.h)("a.button.button-empty", {
      attrs: {
        href: "/study/" + ctrl14.study.data.id + "#" + ctrl14.study.currentChapter().id,
        target: "_blank",
        "data-icon": "4"
      }
    }, ctrl14.trans.noarg("openStudy"));
    if (ctrl14.study || ctrl14.ongoing || ctrl14.embed) return;
    return (0, import_snabbdom6.h)("form", {
      attrs: {
        method: "post",
        action: "/study/as"
      },
      hook: bind("submit", (e) => {
        const pdnInput = e.target.querySelector("input[name=pdn]");
        if (pdnInput) pdnInput.value = renderFullTxt(ctrl14);
      })
    }, [
      !ctrl14.synthetic ? hiddenInput("gameId", ctrl14.data.game.id) : hiddenInput("pdn", ""),
      hiddenInput("orientation", ctrl14.draughtsground.state.orientation),
      hiddenInput("variant", ctrl14.data.game.variant.key),
      hiddenInput("fen", ctrl14.tree.root.fen),
      (0, import_snabbdom6.h)("button.button.button-empty", {
        attrs: {
          type: "submit",
          "data-icon": "4"
        }
      }, ctrl14.trans.noarg("toStudy"))
    ]);
  }
  function puzzleIcon(ctrl14) {
    return ctrl14.data.game.variant.key === "frisian" ? "\uE011" : ctrl14.data.game.variant.key === "russian" ? "\uE021" : "-";
  }
  function puzzleEditorButton(ctrl14) {
    if (ctrl14.ongoing) return;
    return (0, import_snabbdom6.h)("form", {
      attrs: {
        method: "post",
        action: "/analysis/puzzle/pdn"
      },
      hook: bind("submit", (e) => {
        const pdnInput = e.target.querySelector("input[name=pdn]");
        if (pdnInput) pdnInput.value = renderFullTxt(ctrl14, true);
      })
    }, [
      hiddenInput("pdn", ""),
      (0, import_snabbdom6.h)("button.button.button-empty", {
        attrs: {
          type: "submit",
          "data-icon": puzzleIcon(ctrl14)
        }
      }, "Puzzle editor")
    ]);
  }
  var Ctrl = class {
    constructor() {
      this.open = false;
      this.toggle = () => this.open = !this.open;
    }
  };
  function view2(ctrl14) {
    const d = ctrl14.data, noarg = ctrl14.trans.noarg, isOngoing = ctrl14.ongoing || ctrl14.study && ctrl14.study.isInternalRelay(), canContinue = !isOngoing && !ctrl14.embed && !d.puzzleEditor && (d.game.variant.key === "standard" || d.game.variant.key === "russian" || d.game.variant.key === "brazilian"), canPuzzleEditor = !d.puzzleEditor && d.toPuzzleEditor && (d.game.variant.key === "standard" || d.game.variant.key === "frisian" || d.game.variant.key === "russian"), ceval = ctrl14.getCeval(), mandatoryCeval = ctrl14.mandatoryCeval();
    const tools = [
      (0, import_snabbdom6.h)("div.action-menu__tools", [
        (0, import_snabbdom6.h)("a.button.button-empty", {
          hook: bind("click", ctrl14.flip),
          attrs: dataIcon("B")
        }, noarg("flipBoard")),
        isOngoing ? null : (0, import_snabbdom6.h)("a.button.button-empty", {
          attrs: {
            href: (d.userAnalysis ? "/editor?fen=" + ctrl14.node.fen : "/" + d.game.id + "/edit?fen=" + ctrl14.node.fen) + (d.game.variant.key !== "standard" ? "&variant=" + d.game.variant.key : ""),
            rel: "nofollow",
            target: ctrl14.embed ? "_blank" : "",
            "data-icon": "m"
          }
        }, noarg("boardEditor")),
        canContinue ? (0, import_snabbdom6.h)("a.button.button-empty", {
          hook: bind("click", (_) => $.modal($(".continue-with.g_" + d.game.id))),
          attrs: dataIcon("U")
        }, noarg("continueFromHere")) : null,
        !d.puzzleEditor ? studyButton(ctrl14) : null,
        canPuzzleEditor ? puzzleEditorButton(ctrl14) : null
      ])
    ];
    function missingAlts(node2) {
      if (node2.missingAlts && node2.missingAlts.length > 0)
        return true;
      for (const child of node2.children) {
        if (missingAlts(child))
          return true;
      }
      return false;
    }
    const puzzleTools = [
      (0, import_snabbdom6.h)("h2", "Puzzle editor"),
      (0, import_snabbdom6.h)("div.action-menu__tools", [
        (0, import_snabbdom6.h)("a.button.button-empty", {
          hook: bind("click", () => {
            if (missingAlts(ctrl14.tree.root))
              alert("There are missing alternative solutions! Click 'Expand alternatives' for all moves marked in red and try submitting again.");
            else $.ajax({
              url: "/training/api/puzzle?variant=" + (d.game.variant.key === "fromPosition" ? "standard" : d.game.variant.key),
              method: "POST",
              data: ctrl14.generatePuzzleJson(),
              dataType: "text",
              contentType: "application/json; charset=utf-8",
              success: function(response) {
                alert("success: " + response.toString().replace("https:", "http:"));
              },
              error: function(response) {
                alert("error: " + JSON.stringify(response));
              }
            });
          }),
          attrs: dataIcon(puzzleIcon(ctrl14))
        }, "Submit puzzle")
      ])
    ];
    const cevalConfig = ceval && ceval.possible && ceval.allowed() ? [
      (0, import_snabbdom6.h)("h2", noarg("computerAnalysis"))
    ].concat([
      ctrlBoolSetting({
        name: "enable",
        title: (mandatoryCeval ? "Required by practice mode" : window.lidraughts.engineName) + " (Hotkey: z)",
        id: "all",
        checked: ctrl14.showComputer(),
        disabled: mandatoryCeval,
        change: ctrl14.toggleComputer
      }, ctrl14)
    ]).concat(
      ctrl14.showComputer() ? [
        ctrlBoolSetting({
          name: "bestMoveArrow",
          title: "Hotkey: a",
          id: "shapes",
          checked: ctrl14.showAutoShapes(),
          change: ctrl14.toggleAutoShapes
        }, ctrl14),
        ctrlBoolSetting({
          name: "evaluationGauge",
          id: "gauge",
          checked: ctrl14.showGauge(),
          change: ctrl14.toggleGauge
        }, ctrl14),
        ctrlBoolSetting({
          name: "infiniteAnalysis",
          title: "removesTheDepthLimit",
          id: "infinite",
          checked: ceval.infinite(),
          change: ctrl14.cevalSetInfinite
        }, ctrl14),
        /*(id => {
          const max = 5;
          return h('div.setting', [
            h('label', { attrs: { 'for': id } }, noarg('multipleLines')),
            h('input#' + id, {
              attrs: {
                type: 'range',
                min: 1,
                max,
                step: 1
              },
              hook: rangeConfig(
                () => parseInt(ceval!.multiPv()),
                ctrl.cevalSetMultiPv)
            }),
            h('div.range_value', ceval.multiPv() + ' / ' + max)
          ]);
        })('analyse-multipv'),*/
        ceval.pnaclSupported ? ((id) => {
          let max = navigator.hardwareConcurrency;
          if (!max) return;
          if (max > 2) max--;
          return (0, import_snabbdom6.h)("div.setting", [
            (0, import_snabbdom6.h)("label", { attrs: { "for": id } }, noarg("cpus")),
            (0, import_snabbdom6.h)("input#" + id, {
              attrs: {
                type: "range",
                min: 1,
                max,
                step: 1
              },
              hook: rangeConfig(
                () => parseInt(ceval.threads()),
                ctrl14.cevalSetThreads
              )
            }),
            (0, import_snabbdom6.h)("div.range_value", ceval.threads() + " / " + max)
          ]);
        })("analyse-threads") : null,
        ceval.pnaclSupported ? ((id) => (0, import_snabbdom6.h)("div.setting", [
          (0, import_snabbdom6.h)("label", { attrs: { "for": id } }, noarg("memory")),
          (0, import_snabbdom6.h)("input#" + id, {
            attrs: {
              type: "range",
              min: 4,
              max: 10,
              step: 1
            },
            hook: rangeConfig(
              () => Math.floor(Math.log2(parseInt(ceval.hashSize()))),
              (v) => ctrl14.cevalSetHashSize(Math.pow(2, v))
            )
          }),
          (0, import_snabbdom6.h)("div.range_value", formatHashSize(parseInt(ceval.hashSize())))
        ]))("analyse-memory") : null
      ] : []
    ) : [];
    const notationConfig = [
      ctrlBoolSetting({
        name: noarg("inlineNotation"),
        title: "Shift+I",
        id: "inline",
        checked: ctrl14.treeView.inline(),
        change(v) {
          ctrl14.treeView.set(v);
          ctrl14.actionMenu.toggle();
        }
      }, ctrl14)
    ];
    const playWithMachineAttrs = function() {
      let attrs = {
        rel: "nofollow"
      };
      if (d.game.variant.key === "standard") {
        attrs.href = d.userAnalysis ? "/?fen=" + ctrl14.encodeNodeFen() + "#ai" : cont(d, "ai") + "?fen=" + ctrl14.node.fen;
      }
      return attrs;
    };
    const standardTools = tools.concat(notationConfig);
    return (0, import_snabbdom6.h)(
      "div.action-menu",
      (d.puzzleEditor ? standardTools.concat(puzzleTools) : standardTools).concat(cevalConfig).concat(ctrl14.mainline.length > 4 ? [(0, import_snabbdom6.h)("h2", noarg("replayMode")), autoplayButtons(ctrl14)] : []).concat([
        deleteButton(ctrl14, ctrl14.opts.userId),
        canContinue ? (0, import_snabbdom6.h)("div.continue-with.none.g_" + d.game.id, [
          (0, import_snabbdom6.h)("a.button" + (d.game.variant.key === "standard" ? "" : ".disabled"), {
            attrs: playWithMachineAttrs()
          }, noarg("playWithTheMachine")),
          (0, import_snabbdom6.h)("a.button", {
            attrs: {
              href: d.userAnalysis ? "/?fen=" + ctrl14.encodeNodeFen() + "&variant=" + d.game.variant.key + "#friend" : cont(d, "friend") + "?fen=" + ctrl14.node.fen,
              rel: "nofollow"
            }
          }, noarg("playWithAFriend"))
        ]) : null
      ])
    );
  }
  function ctrlBoolSetting(o, ctrl14) {
    return boolSetting(o, ctrl14.trans, ctrl14.redraw);
  }

  // ../lidraughts/ui/analyse/src/autoplay.ts
  var Autoplay = class {
    constructor(ctrl14) {
      this.ctrl = ctrl14;
      this.mergedCentis = [];
      const data = ctrl14.getChartData();
      const centis = data.game.moveCentis;
      const treeParts = data.treeParts;
      if (centis && treeParts.length) {
        let c = 0;
        for (const node2 of treeParts.slice(1)) {
          if ((node2 == null ? void 0 : node2.mergedNodes) && node2.mergedNodes.length > 1) {
            let merged = 0;
            for (let r = 0; r < node2.mergedNodes.length && c < centis.length; r++) {
              merged += centis[c];
              c++;
            }
            this.mergedCentis.push(merged);
          } else {
            this.mergedCentis.push(centis[c]);
            c++;
          }
          if (c >= centis.length) break;
        }
      }
    }
    move() {
      if (canGoForward(this.ctrl)) {
        next(this.ctrl);
        this.ctrl.redraw();
        return true;
      }
      this.stop();
      this.ctrl.redraw();
      return false;
    }
    evalToCp(node2) {
      if (!node2.eval) return (node2.displayPly || node2.ply) % 2 ? 990 : -990;
      if (node2.eval.win) return node2.eval.win > 0 ? 990 : -990;
      return node2.eval.cp;
    }
    nextDelay() {
      if (typeof this.delay === "string" && !this.ctrl.onMainline) return 1500;
      else if (this.delay === "realtime") {
        if (this.ctrl.node.ply < 2) return 1e3;
        if (!this.mergedCentis.length) return 1500;
        const time = this.mergedCentis[this.ctrl.node.ply - this.ctrl.tree.root.ply];
        return time * 10 + 50 || 2e3;
      } else if (this.delay === "cpl") {
        const slowDown = 30;
        if (this.ctrl.node.ply >= this.ctrl.mainline.length - 1) return 0;
        const currPlyCp = this.evalToCp(this.ctrl.node);
        const nextPlyCp = this.evalToCp(this.ctrl.node.children[0]);
        return Math.max(
          500,
          Math.min(
            1e4,
            Math.abs(currPlyCp - nextPlyCp) * slowDown
          )
        );
      } else return this.delay;
    }
    schedule() {
      this.timeout = setTimeout(() => {
        if (this.move()) this.schedule();
      }, this.nextDelay());
    }
    start(delay) {
      this.delay = delay;
      this.stop();
      this.schedule();
    }
    stop() {
      if (this.timeout) {
        clearTimeout(this.timeout);
        this.timeout = void 0;
      }
    }
    toggle(delay) {
      if (this.active(delay)) this.stop();
      else {
        if (!this.active() && !this.move()) this.ctrl.jump("");
        this.start(delay);
      }
    }
    active(delay) {
      return (!delay || delay === this.delay) && !!this.timeout;
    }
  };

  // ../lidraughts/ui/analyse/src/ctrl.ts
  init_util2();
  init_main();
  init_common();
  init_throttle();
  init_storage();

  // ../lidraughts/ui/analyse/src/socket.ts
  init_fen();
  init_main();
  function make(send, ctrl14) {
    let anaMoveTimeout;
    let anaDestsTimeout;
    let anaDestsCache = {};
    function clearCache() {
      const fenSplit = ctrl14.tree.root.fen.split(":");
      anaDestsCache = ctrl14.data.game.variant.key === "standard" && fenSplit.slice(0, 3).join(":") === "W:" + initial ? {
        "": {
          path: "",
          dests: "HCD GBC ID FAB EzA"
        }
      } : {};
    }
    clearCache();
    if (!ctrl14.synthetic) setTimeout(function() {
      send("startWatching", ctrl14.data.game.id);
    }, 1e3);
    function currentChapterId() {
      if (ctrl14.study) return ctrl14.study.vm.chapterId;
    }
    ;
    function addStudyData(req, isWrite = false) {
      var c = currentChapterId();
      if (c) {
        req.ch = c;
        if (isWrite) {
          if (ctrl14.study.isWriting()) {
            if (!ctrl14.study.vm.mode.sticky) req.sticky = false;
          } else req.write = false;
        }
      }
    }
    ;
    const handlers = {
      node(data) {
        clearTimeout(anaMoveTimeout);
        if (data.ch == currentChapterId()) {
          const treeNode = data.node;
          if (treeNode.dests !== void 0 && treeNode.dests.length > 1 && treeNode.dests[0] === "#")
            treeNode.captLen = readCaptureLength(treeNode.dests);
          ctrl14.addNode(data.node, data.path);
        } else
          console.log("socket handler node got wrong chapter id", data);
      },
      stepFailure() {
        clearTimeout(anaMoveTimeout);
        ctrl14.reset();
      },
      dests(data) {
        clearTimeout(anaDestsTimeout);
        if (!data.ch || data.ch === currentChapterId()) {
          anaDestsCache[data.path] = data;
          ctrl14.addDests(data.dests, data.path, data.opening, data.alternatives, data.destsUci);
        } else
          console.log("socket handler node got wrong chapter id", data);
      },
      destsFailure(data) {
        console.log(data);
        clearTimeout(anaDestsTimeout);
      },
      fen(e) {
        if (ctrl14.forecast && e.id === ctrl14.data.game.id && ops_exports.last(ctrl14.mainline).fen.indexOf(e.fen) !== 0) {
          ctrl14.forecast.reloadToLastPly();
        }
      },
      analysisProgress(data) {
        ctrl14.mergeAnalysisData(data);
      },
      evalHit(e) {
        ctrl14.evalCache.onCloudEval(e);
      },
      crowd(d) {
        ctrl14.evalCache.upgradable(d.nb > 2);
      }
    };
    function withoutStandardVariant(obj) {
      if (obj.variant === "standard") delete obj.variant;
    }
    function sendAnaDests(req, puzzle) {
      clearTimeout(anaDestsTimeout);
      if (anaDestsCache[req.path]) setTimeout(function() {
        handlers.dests(anaDestsCache[req.path]);
      }, 300);
      else {
        withoutStandardVariant(req);
        addStudyData(req);
        if (puzzle) req.puzzle = true;
        send("anaDests", req);
        anaDestsTimeout = setTimeout(function() {
          console.log(req, "resendAnaDests");
          sendAnaDests(req);
        }, 3500);
      }
    }
    function sendAnaMove(req, puzzle) {
      clearTimeout(anaMoveTimeout);
      withoutStandardVariant(req);
      addStudyData(req, true);
      if (puzzle) req.puzzle = true;
      send("anaMove", req);
      anaMoveTimeout = setTimeout(() => sendAnaMove(req, puzzle), 3500);
    }
    function sendAnaDrop(req) {
      clearTimeout(anaMoveTimeout);
      withoutStandardVariant(req);
      addStudyData(req, true);
      send("anaDrop", req);
      anaMoveTimeout = setTimeout(() => sendAnaDrop(req), 3500);
    }
    return {
      receive(type, data) {
        const handler = handlers[type];
        if (handler) handler(data);
        return !!ctrl14.study && ctrl14.study.socketHandler(type, data);
      },
      sendAnaMove,
      sendAnaDrop,
      sendAnaDests,
      sendForecasts(req) {
        send("forecasts", req);
      },
      clearCache,
      send
    };
  }

  // ../lidraughts/ui/analyse/src/forecast/forecastCtrl.ts
  init_common();
  init_fen();
  function setDisplayPlies(forecasts) {
    for (const fc of forecasts) {
      for (const node2 of fc) {
        if (countGhosts(node2.fen)) {
          node2.displayPly = node2.ply + 1;
        }
      }
    }
    return forecasts;
  }
  function unmergedLength(fc) {
    if (fc.length <= 1) return fc.length;
    let len = 1;
    for (let i = 1; i < fc.length; i++) {
      const fc1 = fc[i].displayPly || fc[i].ply;
      const fc2 = fc[i - 1].displayPly || fc[i - 1].ply;
      if (fc1 && fc2 && fc1 > fc2)
        len++;
    }
    return len;
  }
  function make2(cfg, data, redraw) {
    const saveUrl = `/${data.game.id}${data.player.id}/forecasts`;
    let forecasts = setDisplayPlies(cfg.steps || []);
    let skipSteps = 0;
    const loading = prop(false);
    function keyOf2(fc) {
      return fc.map((node2) => node2.ply + ":" + node2.uci).join(",");
    }
    function isPrefix(fc1, fc2) {
      return fc1.length >= fc2.length && keyOf2(fc1).startsWith(keyOf2(fc2));
    }
    function findStartingWithNode(node2) {
      return forecasts.filter(function(fc) {
        return isPrefix(fc, [node2]);
      });
    }
    function collides(fc1, fc2) {
      let n = 0;
      for (let i = 0, max = Math.min(fc1.length, fc2.length); i < max; i++) {
        if (fc1[i].uci !== fc2[i].uci) {
          if (cfg.onMyTurn) return n !== 0 && n % 2 === 0;
          return n % 2 === 1;
        }
        if (!fc1[i].displayPly || fc1[i].displayPly === fc1[i].ply) {
          n++;
        }
      }
      return true;
    }
    function truncate(fc) {
      let fc2 = fc;
      const requiredPlyMod = cfg.onMyTurn ? 1 : 0;
      while (fc2.length && unmergedLength(fc2) % 2 !== requiredPlyMod) {
        fc2 = fc2.slice(0, -1);
      }
      return fc2.slice(0, 30);
    }
    function truncateNodes(fc) {
      const requiredPlyMod = cfg.onMyTurn ? 1 : 0;
      return (fc.length % 2 !== requiredPlyMod ? fc.slice(0, -1) : fc).slice(0, 30);
    }
    function isLongEnough(fc) {
      return fc.length >= (cfg.onMyTurn ? 1 : 2);
    }
    function fixAll() {
      forecasts = forecasts.filter(function(fc, i) {
        return forecasts.filter(function(f, j) {
          return i !== j && isPrefix(f, fc);
        }).length === 0;
      });
      forecasts = forecasts.filter(function(fc, i) {
        return forecasts.filter(function(f, j) {
          return i < j && collides(f, fc);
        }).length === 0;
      });
    }
    fixAll();
    function reloadToLastPly() {
      loading(true);
      redraw();
      history.replaceState(null, "", "#last");
      window.lidraughts.reload();
    }
    ;
    function isCandidate(fc) {
      fc = truncate(fc);
      if (!isLongEnough(fc)) return false;
      var collisions = forecasts.filter(function(f) {
        return isPrefix(f, fc);
      });
      if (collisions.length) return false;
      return true;
    }
    ;
    function save() {
      if (cfg.onMyTurn) return;
      loading(true);
      redraw();
      $.ajax({
        method: "POST",
        url: saveUrl,
        data: JSON.stringify(forecasts),
        contentType: "application/json"
      }).then(function(data2) {
        if (data2.reload) reloadToLastPly();
        else {
          loading(false);
          forecasts = setDisplayPlies(data2.steps || []);
        }
        redraw();
      });
    }
    ;
    function playAndSave(node2) {
      if (!cfg.onMyTurn) return;
      loading(true);
      redraw();
      $.ajax({
        method: "POST",
        url: saveUrl + "/" + node2.uci,
        data: JSON.stringify(findStartingWithNode(node2).filter(function(fc) {
          return fc.length > 1;
        }).map(function(fc) {
          return fc.slice(1);
        })),
        contentType: "application/json"
      }).then(function(data2) {
        if (data2.reload) reloadToLastPly();
        else {
          loading(false);
          forecasts = setDisplayPlies(data2.steps || []);
        }
        redraw();
      });
    }
    return {
      addNodes(fc) {
        fc = truncate(fc);
        if (!isCandidate(fc)) return;
        forecasts.push(fc);
        fixAll();
        save();
      },
      isCandidate,
      removeIndex(index) {
        forecasts = forecasts.filter((_, i) => i !== index);
        save();
      },
      list: () => forecasts,
      truncate,
      truncateNodes,
      loading,
      onMyTurn: !!cfg.onMyTurn,
      findStartingWithNode,
      playAndSave,
      reloadToLastPly,
      skipSteps
    };
  }

  // ../lidraughts/ui/analyse/src/ctrl.ts
  init_main2();

  // ../lidraughts/ui/analyse/src/explorer/explorerCtrl.ts
  init_common();
  init_util();

  // ../lidraughts/ui/analyse/src/explorer/explorerConfig.ts
  var import_snabbdom8 = __toESM(require_snabbdom());
  init_common();
  init_storage();
  init_util2();
  var allSpeeds = ["bullet", "blitz", "rapid", "classical", "corr"];
  var allRatings = [0, 1400, 1600, 1800, 2e3, 2200];
  var allYears = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  var ratingLabel = (r, i) => i === 0 ? "<" + allRatings[1] : i === allRatings.length - 1 ? r + "+" : r + "-" + (allRatings[i + 1] - 1);
  function controller(game2, onClose, trans, redraw) {
    const variant = game2.variant.key === "fromPosition" ? "standard" : game2.variant.key;
    const available = ["lidraughts"];
    if (variant === "standard") available.unshift("masters");
    const data = {
      open: prop(false),
      db: {
        available,
        selected: available.length > 1 ? storedProp("explorer.db." + variant, available[0]) : function() {
          return available[0];
        }
      },
      rating: {
        available: allRatings,
        selected: storedJsonProp("explorer.rating.book", allRatings)
      },
      speed: {
        available: allSpeeds,
        selected: storedJsonProp("explorer.speed.book", allSpeeds)
      },
      year: {
        available: allYears,
        selected: storedJsonProp("explorer.year.book", allYears)
      },
      player: {
        available: window.lidraughts.explorerPlayers || [],
        selected: storedProp("explorer.player.book", "")
      },
      noTimeouts: storedProp("explorer.noTimeouts", false),
      noProvisional: storedProp("explorer.noProvisional", false)
    };
    const toggleMany = function(c, value) {
      if (!c().includes(value)) c(c().concat([value]));
      else if (c().length > 1) c(c().filter((v) => v !== value));
    };
    return {
      trans,
      redraw,
      data,
      toggleOpen() {
        data.open(!data.open());
        if (!data.open()) onClose();
      },
      toggleDb(db) {
        data.db.selected(db);
      },
      toggleRating(v) {
        toggleMany(data.rating.selected, v);
      },
      toggleSpeed(v) {
        toggleMany(data.speed.selected, v);
      },
      toggleYear(v) {
        toggleMany(data.year.selected, v);
      },
      togglePlayer(name) {
        data.player.selected(name);
      },
      toggleFlag(which) {
        if (which === "timeouts") data.noTimeouts(!data.noTimeouts());
        else data.noProvisional(!data.noProvisional());
      },
      fullHouse() {
        return data.db.selected() === "masters" || data.rating.selected().length === data.rating.available.length && data.speed.selected().length === data.speed.available.length && data.year.selected().length === data.year.available.length && !data.player.selected() && !data.noTimeouts() && !data.noProvisional();
      }
    };
  }
  function view3(ctrl14) {
    const d = ctrl14.data;
    return [
      (0, import_snabbdom8.h)("section.db", [
        (0, import_snabbdom8.h)("label", "Players"),
        (0, import_snabbdom8.h)("div.choices", [""].concat(d.player.available).map(function(name) {
          return (0, import_snabbdom8.h)("span", {
            class: { selected: d.player.selected() === name },
            hook: bind("click", (_) => ctrl14.togglePlayer(name), ctrl14.redraw)
          }, name || "All");
        }))
      ]),
      d.db.selected() === "masters" ? (0, import_snabbdom8.h)("div.masters.message", [
        (0, import_snabbdom8.h)("i", { attrs: dataIcon("C") }),
        (0, import_snabbdom8.h)("p", ctrl14.trans("masterDbExplanation", 2200, "1952", "2019"))
      ]) : (0, import_snabbdom8.h)("div", [
        (0, import_snabbdom8.h)("section.rating", [
          (0, import_snabbdom8.h)("label", "Rating of the lower-rated player"),
          (0, import_snabbdom8.h)(
            "div.choices",
            d.rating.available.map(function(r, i) {
              return (0, import_snabbdom8.h)("span", {
                class: { selected: d.rating.selected().includes(r) },
                hook: bind("click", (_) => ctrl14.toggleRating(r), ctrl14.redraw)
              }, ratingLabel(r, i));
            })
          )
        ]),
        (0, import_snabbdom8.h)("section.speed", [
          (0, import_snabbdom8.h)("label", ctrl14.trans.noarg("timeControl")),
          (0, import_snabbdom8.h)(
            "div.choices",
            d.speed.available.map(function(s) {
              return (0, import_snabbdom8.h)("span", {
                class: { selected: d.speed.selected().includes(s) },
                hook: bind("click", (_) => ctrl14.toggleSpeed(s), ctrl14.redraw)
              }, s);
            })
          )
        ]),
        (0, import_snabbdom8.h)("section.speed", [
          (0, import_snabbdom8.h)("label", "Year"),
          (0, import_snabbdom8.h)("div.choices", d.year.available.map(function(y) {
            return (0, import_snabbdom8.h)("span", {
              class: { selected: d.year.selected().includes(y) },
              hook: bind("click", (_) => ctrl14.toggleYear(y), ctrl14.redraw)
            }, "" + y);
          }))
        ]),
        (0, import_snabbdom8.h)("section.speed", [
          (0, import_snabbdom8.h)("label", "Games"),
          (0, import_snabbdom8.h)("div.choices", [
            (0, import_snabbdom8.h)("span", { class: { selected: d.noTimeouts() }, hook: bind("click", (_) => ctrl14.toggleFlag("timeouts"), ctrl14.redraw) }, "Exclude timeouts"),
            (0, import_snabbdom8.h)("span", { class: { selected: d.noProvisional() }, hook: bind("click", (_) => ctrl14.toggleFlag("provisional"), ctrl14.redraw) }, "Exclude provisional ratings")
          ])
        ])
      ]),
      (0, import_snabbdom8.h)(
        "section.save",
        (0, import_snabbdom8.h)("button.button.button-green.text", {
          attrs: dataIcon("E"),
          hook: bind("click", ctrl14.toggleOpen)
        }, ctrl14.trans.noarg("allSet"))
      )
    ];
  }

  // ../lidraughts/ui/analyse/src/explorer/explorerUtil.ts
  function colorOf(fen) {
    return fen.split(" ")[1] === "w" ? "white" : "black";
  }
  function winnerOf(fen, move3) {
    const stm = fen.split(" ")[1];
    if (stm[0] == "w" && move3.wdl < 0 || stm[0] == "b" && move3.wdl > 0)
      return "white";
    if (stm[0] == "b" && move3.wdl < 0 || stm[0] == "w" && move3.wdl > 0)
      return "black";
  }

  // ../lidraughts/ui/game/src/status.ts
  var ids = {
    created: 10,
    started: 20,
    aborted: 25,
    mate: 30,
    resign: 31,
    stalemate: 32,
    timeout: 33,
    draw: 34,
    outoftime: 35,
    cheat: 36,
    noStart: 37,
    variantEnd: 60
  };
  function finished(data) {
    return data.game.status.id >= ids.mate;
  }
  function aborted(data) {
    return data.game.status.id === ids.aborted;
  }

  // ../lidraughts/ui/game/src/game.ts
  function playable(data) {
    return data.game.status.id < ids.aborted && !imported(data);
  }
  function playedTurns(data) {
    return data.game.turns - (data.game.startedAtTurn || 0);
  }
  function bothPlayersHavePlayed(data) {
    return playedTurns(data) > 1;
  }
  function imported(data) {
    return data.game.source === "import";
  }
  function replayable(data) {
    return imported(data) || finished(data) || aborted(data) && bothPlayersHavePlayed(data);
  }
  function getPlayer(data, color) {
    if (data.player.color === color) return data.player;
    if (data.opponent.color === color) return data.opponent;
    return null;
  }

  // ../lidraughts/ui/analyse/src/explorer/explorerCtrl.ts
  init_util2();
  var xhr = (init_explorerXhr(), __toCommonJS(explorerXhr_exports));
  function tablebaseGuaranteed(variant, fen) {
    switch (variant) {
      case "standard":
      case "fromPosition":
        return pieceCount(fen) <= 0;
      default:
        return false;
    }
  }
  function tablebaseRelevant(variant, fen) {
    switch (variant) {
      case "standard":
      case "fromPosition":
        return pieceCount(fen) <= 0;
      default:
        return false;
    }
  }
  function explorerCtrl_default(root2, opts, allow) {
    const allowed = prop(allow), enabled = prop(false), loading = prop(true), failing = prop(false), hovering = prop(null), movesAway = prop(0), gameMenu = prop(null);
    if ((location.hash === "#explorer" || location.hash === "#opening") && !root2.embed) enabled(true);
    let cache = {};
    function onConfigClose() {
      root2.redraw();
      cache = {};
      setNode();
    }
    const data = root2.data, withGames = root2.synthetic || replayable(data) || !!data.opponent.ai, effectiveVariant = data.game.variant.key === "fromPosition" ? "standard" : data.game.variant.key, config = controller(data.game, onConfigClose, root2.trans, root2.redraw);
    const fetch2 = window.lidraughts.debounce(function() {
      const fen = root2.node.fen;
      const request = withGames && tablebaseRelevant(effectiveVariant, fen) ? xhr.tablebase(opts.tablebaseEndpoint, effectiveVariant, fen) : xhr.opening(opts.endpoint, effectiveVariant, fen, config.data, withGames);
      request.then((res) => {
        cache[fen] = res;
        movesAway(res.moves.length ? 0 : movesAway() + 1);
        loading(false);
        failing(false);
        root2.redraw();
      }, () => {
        loading(false);
        failing(true);
        root2.redraw();
      });
    }, 250, true);
    const empty2 = {
      opening: true,
      moves: {}
    };
    function setNode() {
      if (!enabled()) return;
      gameMenu(null);
      const node2 = root2.node;
      if (node2.ply > 50 && !tablebaseRelevant(effectiveVariant, node2.fen)) {
        cache[node2.fen] = empty2;
      }
      const cached = cache[root2.node.fen];
      if (cached) {
        movesAway(cached.moves.length ? 0 : movesAway() + 1);
        loading(false);
        failing(false);
      } else {
        loading(true);
        fetch2();
      }
    }
    ;
    return {
      allowed,
      enabled,
      setNode,
      loading,
      failing,
      hovering,
      movesAway,
      config,
      withGames,
      gameMenu,
      current: () => cache[root2.node.fen],
      toggle() {
        movesAway(0);
        enabled(!enabled());
        setNode();
        root2.autoScroll();
      },
      disable() {
        if (enabled()) {
          enabled(false);
          gameMenu(null);
          root2.autoScroll();
        }
      },
      setHovering(fen, uci) {
        hovering(uci ? {
          fen,
          uci
        } : null);
        root2.setAutoShapes();
      },
      fetchMasterOpening: /* @__PURE__ */ (function() {
        const masterCache = {};
        return (fen) => {
          if (masterCache[fen]) return $.Deferred().resolve(masterCache[fen]).promise();
          return xhr.opening(opts.endpoint, "standard", fen, {
            db: {
              selected: prop("masters")
            }
          }, false).then((res) => {
            masterCache[fen] = res;
            return res;
          });
        };
      })(),
      fetchTablebaseHit(fen) {
        return xhr.tablebase(opts.tablebaseEndpoint, effectiveVariant, fen).then((res) => {
          const move3 = res.moves[0];
          if (move3 && move3.dtz == null) throw "unknown tablebase position";
          return {
            fen,
            best: move3 && move3.uci,
            winner: res.checkmate ? opposite(colorOf(fen)) : res.stalemate ? void 0 : winnerOf(fen, move3)
          };
        });
      }
    };
  }

  // ../lidraughts/ui/analyse/src/study/studyCtrl.ts
  init_common();
  init_throttle();
  init_studyMembers();
  init_studyChapters();

  // ../lidraughts/ui/analyse/src/study/practice/studyPracticeCtrl.ts
  init_studyXhr();
  init_common();
  init_storage();

  // ../lidraughts/ui/draughtsground/src/anim.ts
  init_util();

  // ../lidraughts/ui/draughtsground/src/board.ts
  init_util();

  // ../lidraughts/ui/draughtsground/src/premove.ts
  init_util();
  function premove(pieces, boardSize, key, variant) {
    const piece = pieces[key], field = Number(key);
    if (piece === void 0 || isNaN(field)) return new Array();
    const frisianVariant = variant && (variant === "frisian" || variant === "frysk"), is100 = boardSize[0] === 10, movesUp = is100 ? movesUp100 : movesUp64, movesDown = is100 ? movesDown100 : movesDown64, movesHorizontal = is100 ? movesHorizontal100 : movesHorizontal64;
    const dests = new Array();
    switch (piece.role) {
      case "man":
        for (let i = 0; i < (frisianVariant ? 3 : 2); i++) {
          let f = movesUp[field][i];
          if (f != -1) {
            const key2 = field2key(f);
            if (piece.color === "white" && i < 2)
              dests.push(key2);
            const pc = pieces[key2];
            if (pc === void 0 || pc.color !== piece.color) {
              f = movesUp[f][i];
              if (f !== -1)
                dests.push(field2key(f));
            }
          }
        }
        for (let i = 0; i < (frisianVariant ? 3 : 2); i++) {
          let f = movesDown[field][i];
          if (f != -1) {
            const key2 = field2key(f);
            if (piece.color === "black" && i < 2)
              dests.push(key2);
            const pc = pieces[key2];
            if (pc === void 0 || pc.color !== piece.color) {
              f = movesDown[f][i];
              if (f !== -1)
                dests.push(field2key(f));
            }
          }
        }
        if (frisianVariant) {
          for (let i = 0; i < 2; i++) {
            let f = movesHorizontal[field][i];
            if (f != -1) {
              const pc = pieces[field2key(f)];
              if (pc === void 0 || pc.color !== piece.color) {
                f = movesHorizontal[f][i];
                if (f !== -1)
                  dests.push(field2key(f));
              }
            }
          }
        }
        break;
      case "king":
        for (let i = 0; i < (frisianVariant ? 3 : 2); i++) {
          let f = movesUp[field][i], k = 0;
          while (f != -1) {
            if (i < 2 || k > 0)
              dests.push(field2key(f));
            f = movesUp[f][i];
            k++;
          }
        }
        for (let i = 0; i < (frisianVariant ? 3 : 2); i++) {
          let f = movesDown[field][i], k = 0;
          while (f != -1) {
            if (i < 2 || k > 0)
              dests.push(field2key(f));
            f = movesDown[f][i];
            k++;
          }
        }
        if (frisianVariant) {
          for (let i = 0; i < 2; i++) {
            let f = movesHorizontal[field][i], k = 0;
            while (f != -1) {
              if (k > 0)
                dests.push(field2key(f));
              f = movesHorizontal[f][i];
              k++;
            }
          }
        }
        break;
    }
    return dests;
  }

  // ../lidraughts/ui/draughtsground/src/board.ts
  function callUserFunction(f, ...args) {
    if (f) setTimeout(() => f(...args), 1);
  }
  function toggleOrientation(state) {
    state.orientation = opposite(state.orientation);
    state.animation.current = state.draggable.current = state.selected = void 0;
  }
  function setPieces(state, pieces) {
    for (let key in pieces) {
      const piece = pieces[key];
      if (piece) state.pieces[key] = piece;
      else delete state.pieces[key];
    }
  }
  function setPremove(state, orig, dest, meta) {
    unsetPredrop(state);
    state.premovable.current = [orig, dest];
    callUserFunction(state.premovable.events.set, orig, dest, meta);
  }
  function unsetPremove(state) {
    if (state.premovable.current) {
      state.premovable.current = void 0;
      callUserFunction(state.premovable.events.unset);
    }
  }
  function setPredrop(state, role, key) {
    unsetPremove(state);
    state.predroppable.current = { role, key };
    callUserFunction(state.predroppable.events.set, role, key);
  }
  function unsetPredrop(state) {
    const pd = state.predroppable;
    if (pd.current) {
      pd.current = void 0;
      callUserFunction(pd.events.unset);
    }
  }
  function calcCaptKey(pieces, boardSize, startX, startY, destX, destY) {
    const xDiff = destX - startX, yDiff = destY - startY;
    const yStep = yDiff === 0 ? 0 : yDiff > 0 ? xDiff === 0 && Math.abs(yDiff) >= 2 ? 2 : 1 : xDiff === 0 && Math.abs(yDiff) >= 2 ? -2 : -1;
    const xStep = xDiff === 0 ? 0 : yDiff === 0 ? xDiff > 0 ? 1 : -1 : startY % 2 == 0 ? xDiff < 0 ? -1 : 0 : xDiff > 0 ? 1 : 0;
    if (xStep === 0 && yStep === 0) return void 0;
    const captPos = [startX + xStep, startY + yStep];
    if (captPos === void 0) return void 0;
    const captKey = pos2key(captPos, boardSize);
    const piece = pieces[captKey];
    if (piece !== void 0 && piece.role !== "ghostman" && piece.role !== "ghostking")
      return captKey;
    else
      return calcCaptKey(pieces, boardSize, startX + xStep, startY + yStep, destX, destY);
  }
  function inArray(arr, predicate) {
    for (let s of arr) {
      if (predicate(s)) return s;
    }
    return void 0;
  }
  function baseMove(state, orig, dest, finishCapture) {
    if (orig === dest || !state.pieces[orig]) {
      if (finishCapture) {
        for (let i = 0; i < allKeys.length; i++) {
          const k = allKeys[i], pc = state.pieces[k];
          if (pc && (pc.role === "ghostking" || pc.role === "ghostman"))
            delete state.pieces[k];
        }
        if (dest == state.selected) unselect(state);
      }
      return false;
    }
    const isCapture = state.movable.captLen && state.movable.captLen > 0, bs = state.boardSize;
    const captureUci = isCapture && state.movable.captureUci && inArray(state.movable.captureUci, (uci) => uci.slice(0, 2) === orig && uci.slice(-2) === dest);
    const origPos = key2pos(orig, bs), destPos = captureUci ? key2pos(captureUci.slice(2, 4), bs) : key2pos(dest, bs);
    const captKey = isCapture ? calcCaptKey(state.pieces, bs, origPos[0], origPos[1], destPos[0], destPos[1]) : void 0;
    const captPiece = isCapture && captKey ? state.pieces[captKey] : void 0;
    const origPiece = state.pieces[orig];
    if (dest == state.selected) unselect(state);
    callUserFunction(state.events.move, orig, dest, captPiece);
    const captured = captureUci ? (captureUci.length - 2) / 2 : 1, finalDest = captureUci ? key2pos(captureUci.slice(captureUci.length - 2), bs) : destPos, variant = state.movable && state.movable.variant || state.premovable && state.premovable.variant, promotable = (variant === "russian" || !state.movable.captLen || state.movable.captLen <= captured) && origPiece.role === "man" && (origPiece.color === "white" && finalDest[1] === 1 || origPiece.color === "black" && finalDest[1] === state.boardSize[1]);
    const destPiece = !state.movable.free && promotable ? {
      role: "king",
      color: origPiece.color
    } : state.pieces[orig];
    delete state.pieces[orig];
    if (captureUci && captKey) {
      delete state.pieces[captKey];
      const maybePromote = destPiece.role === "man" && variant === "russian", promoteAt = origPiece.color === "white" ? 1 : state.boardSize[1];
      let doPromote = false;
      for (let s = 2; s + 4 <= captureUci.length; s += 2) {
        const nextOrig = key2pos(captureUci.slice(s, s + 2), bs), nextDest = key2pos(captureUci.slice(s + 2, s + 4), bs), nextCapt = calcCaptKey(state.pieces, bs, nextOrig[0], nextOrig[1], nextDest[0], nextDest[1]);
        if (nextCapt) {
          delete state.pieces[nextCapt];
        }
        if (maybePromote && nextOrig[1] === promoteAt) {
          doPromote = true;
        }
      }
      if (doPromote) {
        destPiece.role = "king";
      }
      state.pieces[dest] = destPiece;
    } else {
      state.pieces[dest] = destPiece;
      if (captKey) {
        const captColor = state.pieces[captKey].color;
        const captRole = state.pieces[captKey].role;
        delete state.pieces[captKey];
        if (!finishCapture && state.movable.captLen !== void 0 && state.movable.captLen > 1) {
          if (captRole === "man") {
            state.pieces[captKey] = {
              role: "ghostman",
              color: captColor
            };
          } else if (captRole === "king") {
            state.pieces[captKey] = {
              role: "ghostking",
              color: captColor
            };
          }
        } else {
          for (let i = 0; i < allKeys.length; i++) {
            const k = allKeys[i], pc = state.pieces[k];
            if (pc && (pc.role === "ghostking" || pc.role === "ghostman"))
              delete state.pieces[k];
          }
        }
      }
    }
    if (state.lastMove && state.lastMove.length && isCapture && state.lastMove[state.lastMove.length - 1] === orig) {
      state.animateFrom = state.lastMove.length - 1;
      if (captureUci) state.lastMove = state.lastMove.concat(decomposeUci(captureUci.slice(2)));
      else state.lastMove.push(dest);
    } else {
      state.animateFrom = 0;
      if (captureUci) state.lastMove = decomposeUci(captureUci);
      else state.lastMove = [orig, dest];
    }
    callUserFunction(state.events.change);
    return captPiece || true;
  }
  function baseNewPiece(state, piece, key, force) {
    if (state.pieces[key]) {
      if (force) delete state.pieces[key];
      else return false;
    }
    callUserFunction(state.events.dropNewPiece, piece, key);
    state.pieces[key] = piece;
    state.lastMove = [key];
    callUserFunction(state.events.change);
    state.movable.dests = void 0;
    state.turnColor = opposite(state.turnColor);
    return true;
  }
  function baseUserMove(state, orig, dest) {
    const result = baseMove(state, orig, dest);
    if (result) {
      state.movable.dests = void 0;
      if (!state.movable.captLen || state.movable.captLen <= 1)
        state.turnColor = opposite(state.turnColor);
      state.animation.current = void 0;
    }
    return result;
  }
  function userMove(state, orig, dest) {
    if (canMove(state, orig, dest)) {
      const result = baseUserMove(state, orig, dest);
      if (result) {
        const holdTime = state.hold.stop();
        unselect(state);
        const metadata2 = {
          premove: false,
          ctrlKey: state.stats.ctrlKey,
          holdTime
        };
        if (result !== true) metadata2.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, metadata2);
        return true;
      }
    } else if (canPremove(state, orig, dest)) {
      setPremove(state, orig, dest, {
        ctrlKey: state.stats.ctrlKey
      });
      unselect(state);
      return true;
    }
    unselect(state);
    return false;
  }
  function dropNewPiece(state, orig, dest, force) {
    if (canDrop(state, orig, dest) || force) {
      const piece = state.pieces[orig];
      delete state.pieces[orig];
      baseNewPiece(state, piece, dest, force);
      callUserFunction(state.movable.events.afterNewPiece, piece.role, dest, {
        predrop: false
      });
    } else if (canPredrop(state, orig, dest)) {
      setPredrop(state, state.pieces[orig].role, dest);
    } else {
      unsetPremove(state);
      unsetPredrop(state);
    }
    delete state.pieces[orig];
    unselect(state);
  }
  function selectSquare(state, key, force) {
    callUserFunction(state.events.select, key);
    if (state.selected) {
      if (state.selected === key && !state.draggable.enabled) {
        unselect(state);
        state.hold.cancel();
        return;
      } else if ((state.selectable.enabled || force) && state.selected !== key) {
        if (userMove(state, state.selected, key)) {
          state.stats.dragged = false;
          const skipLastMove = state.animateFrom ? state.animateFrom + 1 : 1;
          if (state.movable.captLen !== void 0 && state.movable.captLen > (state.lastMove ? state.lastMove.length - skipLastMove : 1)) {
            setSelected(state, key);
          }
          return;
        }
      }
    }
    if (isMovable(state, key) || isPremovable(state, key)) {
      setSelected(state, key);
      state.hold.start();
    }
  }
  function setSelected(state, key) {
    state.selected = key;
    if (isPremovable(state, key)) {
      state.premovable.dests = premove(state.pieces, state.boardSize, key, state.premovable.variant);
    } else state.premovable.dests = void 0;
  }
  function unselect(state) {
    state.selected = void 0;
    state.premovable.dests = void 0;
    state.hold.cancel();
  }
  function isMovable(state, orig) {
    const piece = state.pieces[orig];
    return piece && (state.movable.color === "both" || state.movable.color === piece.color && state.turnColor === piece.color);
  }
  function canMove(state, orig, dest) {
    return orig !== dest && isMovable(state, orig) && (state.movable.free || !!state.movable.dests && containsX(state.movable.dests[orig], dest));
  }
  function canDrop(state, orig, dest) {
    const piece = state.pieces[orig];
    return piece && dest && (orig === dest || !state.pieces[dest]) && (state.movable.color === "both" || state.movable.color === piece.color && state.turnColor === piece.color);
  }
  function isPremovable(state, orig) {
    const piece = state.pieces[orig];
    return piece && state.premovable.enabled && state.movable.color === piece.color && state.turnColor !== piece.color;
  }
  function canPremove(state, orig, dest) {
    return orig !== dest && isPremovable(state, orig) && containsX(premove(state.pieces, state.boardSize, orig, state.premovable.variant), dest);
  }
  function canPredrop(state, orig, dest) {
    const piece = state.pieces[orig];
    return piece && dest && (!state.pieces[dest] || state.pieces[dest].color !== state.movable.color) && state.predroppable.enabled && state.movable.color === piece.color && state.turnColor !== piece.color;
  }
  function isDraggable(state, orig) {
    const piece = state.pieces[orig];
    return piece && state.draggable.enabled && (state.movable.color === "both" || state.movable.color === piece.color && (state.turnColor === piece.color || state.premovable.enabled));
  }
  function playPremove(state) {
    const move3 = state.premovable.current;
    if (!move3) return false;
    const orig = move3[0], dest = move3[1];
    let success = false;
    if (canMove(state, orig, dest)) {
      const result = baseUserMove(state, orig, dest);
      if (result) {
        const metadata2 = { premove: true };
        if (result !== true) metadata2.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, metadata2);
        success = true;
      }
    }
    unsetPremove(state);
    return success;
  }
  function playPredrop(state, validate) {
    let drop2 = state.predroppable.current, success = false;
    if (!drop2) return false;
    if (validate(drop2)) {
      const piece = {
        role: drop2.role,
        color: state.movable.color
      };
      if (baseNewPiece(state, piece, drop2.key)) {
        callUserFunction(state.movable.events.afterNewPiece, drop2.role, drop2.key, {
          predrop: true
        });
        success = true;
      }
    }
    unsetPredrop(state);
    return success;
  }
  function cancelMove(state) {
    unsetPremove(state);
    unsetPredrop(state);
    unselect(state);
  }
  function stop(state) {
    state.movable.color = state.movable.dests = state.animation.current = void 0;
    cancelMove(state);
  }
  function getKeyAtDomPos(pos, boardSize, asWhite, bounds) {
    let row = Math.ceil(boardSize[1] * ((pos[1] - bounds.top) / bounds.height));
    if (!asWhite) row = boardSize[1] + 1 - row;
    let col = Math.ceil(boardSize[0] * ((pos[0] - bounds.left) / bounds.width));
    if (!asWhite) col = boardSize[0] + 1 - col;
    if (row % 2 !== 0) {
      if (col % 2 !== 0) return void 0;
      else col = col / 2;
    } else {
      if (col % 2 === 0) return void 0;
      else col = (col + 1) / 2;
    }
    return col > 0 && col <= boardSize[0] / 2 && row > 0 && row <= boardSize[1] ? pos2key([col, row], boardSize) : void 0;
  }
  function unusedFieldAtDomPos(pos, boardSize, asWhite, bounds) {
    let row = Math.ceil(boardSize[1] * ((pos[1] - bounds.top) / bounds.height));
    if (!asWhite) row = boardSize[1] + 1 - row;
    let col = Math.ceil(boardSize[0] * ((pos[0] - bounds.left) / bounds.width));
    if (!asWhite) col = boardSize[0] + 1 - col;
    if (row % 2 !== 0) {
      if (col % 2 !== 0) return true;
    } else {
      if (col % 2 === 0) return true;
    }
    return false;
  }
  function boardFields(s) {
    return s.boardSize[0] * s.boardSize[1] / 2;
  }
  function whitePov(s) {
    return s.orientation === "white";
  }

  // ../lidraughts/ui/draughtsground/src/anim.ts
  function anim(mutation, state, fadeOnly = false, noCaptSequences = false) {
    return state.animation.enabled ? animate(mutation, state, fadeOnly, noCaptSequences) : render(mutation, state);
  }
  function render(mutation, state) {
    const result = mutation(state);
    state.dom.redraw();
    return result;
  }
  function animationDuration(state) {
    const anim2 = state.animation.current;
    if (!anim2) return 0;
    let plan = anim2.plan, total;
    const factor = plan.nextPlan && !isObjectEmpty(plan.nextPlan.anims) ? 2.2 : 1, duration = state.animation.duration / factor;
    total = duration;
    while (plan.nextPlan && !isObjectEmpty(plan.nextPlan.anims)) {
      plan = plan.nextPlan;
      total += duration;
    }
    return total;
  }
  function makePiece(key, boardSize, piece) {
    return {
      key,
      pos: key2pos(key, boardSize),
      piece
    };
  }
  function closer(piece, pieces) {
    return pieces.sort((p1, p2) => {
      return distanceSq(piece.pos, p1.pos) - distanceSq(piece.pos, p2.pos);
    })[0];
  }
  function ghostPiece(piece) {
    if (piece.role === "man")
      return { role: "ghostman", color: piece.color, promoted: piece.promoted, kingMoves: piece.kingMoves };
    else if (piece.role === "king")
      return { role: "ghostking", color: piece.color, promoted: piece.promoted, kingMoves: piece.kingMoves };
    else
      return { role: piece.role, color: piece.color, promoted: piece.promoted, kingMoves: piece.kingMoves };
  }
  function isPromotablePos(color, pos, boardSize) {
    return color === "white" && pos[1] === 1 || color === "black" && pos[1] === boardSize[1];
  }
  function computePlan(prevPieces, current, fadeOnly = false, noCaptSequences = false) {
    let missingsW = [], missingsB = [], newsW = [], newsB = [];
    const prePieces = {}, samePieces = {}, bs = current.boardSize, variant = current.movable && current.movable.variant || current.premovable && current.premovable.variant;
    let curP, preP, i, prevGhosts = 0;
    for (i in prevPieces) {
      prePieces[i] = makePiece(i, bs, prevPieces[i]);
      if (prevPieces[i].role === "ghostman" || prevPieces[i].role === "ghostking")
        prevGhosts++;
    }
    for (const key of allKeys) {
      curP = current.pieces[key];
      preP = prePieces[key];
      if (curP) {
        if (preP) {
          if (!samePiece(curP, preP.piece)) {
            if (preP.piece.color === "white")
              missingsW.push(preP);
            else
              missingsB.push(preP);
            if (curP.color === "white")
              newsW.push(makePiece(key, bs, curP));
            else
              newsB.push(makePiece(key, bs, curP));
          }
        } else {
          if (curP.color === "white")
            newsW.push(makePiece(key, bs, curP));
          else
            newsB.push(makePiece(key, bs, curP));
        }
      } else if (preP) {
        if (preP.piece.color === "white")
          missingsW.push(preP);
        else
          missingsB.push(preP);
      }
    }
    const plan = { anims: {}, captures: {}, tempRole: {} };
    let nextPlan = { anims: {}, captures: {}, tempRole: {} };
    if (newsW.length > 1 && missingsW.length > 0) {
      newsW = newsW.sort((p1, p2) => {
        return distanceSq(missingsW[0].pos, p1.pos) - distanceSq(missingsW[0].pos, p2.pos);
      });
    }
    if (newsB.length > 1 && missingsB.length > 0) {
      newsB = newsB.sort((p1, p2) => {
        return distanceSq(missingsB[0].pos, p1.pos) - distanceSq(missingsB[0].pos, p2.pos);
      });
    }
    const captAnim = !noCaptSequences && (prevGhosts === 0 || current.animateFrom) && current.lastMove && current.lastMove.length > 2;
    const animateFrom = current.animateFrom || 0;
    if (!fadeOnly && captAnim && current.lastMove && current.lastMove[animateFrom] === current.lastMove[current.lastMove.length - 1]) {
      const doubleKey = current.lastMove[animateFrom];
      curP = current.pieces[doubleKey];
      preP = prePieces[doubleKey];
      if (curP.color === "white" && missingsB.length !== 0) {
        missingsW.push(preP);
        newsW.push(makePiece(doubleKey, bs, curP));
      } else if (curP.color === "black" && missingsW.length !== 0) {
        missingsB.push(preP);
        newsB.push(makePiece(doubleKey, bs, curP));
      }
    }
    let missings = missingsW.concat(missingsB), news = newsW.concat(newsB);
    if (news.length && missings.length && !fadeOnly) {
      news.forEach((newP) => {
        let maybePromote = false, filteredMissings = missings.filter(
          (p) => !samePieces[p.key] && newP.piece.color === p.piece.color && (newP.piece.role === p.piece.role || p.piece.role === "man" && newP.piece.role === "king" && isPromotablePos(newP.piece.color, newP.pos, bs) || p.piece.role === "king" && newP.piece.role === "man" && isPromotablePos(p.piece.color, p.pos, bs))
        );
        if (!filteredMissings.length && variant === "russian") {
          maybePromote = true;
          filteredMissings = missings.filter(
            (p) => !samePieces[p.key] && newP.piece.color === p.piece.color && (p.piece.role === "man" && newP.piece.role === "king" || p.piece.role === "king" && newP.piece.role === "man")
          );
        }
        preP = closer(newP, filteredMissings);
        if (preP) {
          samePieces[preP.key] = true;
          let tempRole = preP.piece.role === "man" && newP.piece.role === "king" && (maybePromote || isPromotablePos(newP.piece.color, newP.pos, bs)) ? "man" : void 0;
          if (captAnim && current.lastMove && current.lastMove[animateFrom] === preP.key && current.lastMove[current.lastMove.length - 1] === newP.key) {
            let lastPos = key2pos(current.lastMove[animateFrom + 1], bs), newPos;
            plan.anims[newP.key] = getVector(preP.pos, lastPos);
            plan.nextPlan = nextPlan;
            if (tempRole) plan.tempRole[newP.key] = tempRole;
            const captKeys = new Array();
            let captKey = calcCaptKey(prevPieces, bs, preP.pos[0], preP.pos[1], lastPos[0], lastPos[1]);
            if (captKey) {
              captKeys.push(captKey);
              prevPieces[captKey] = ghostPiece(prevPieces[captKey]);
            }
            plan.captures = {};
            missings.forEach((p) => {
              if (p.piece.color !== newP.piece.color) {
                if (captKeys.indexOf(p.key) !== -1)
                  plan.captures[p.key] = ghostPiece(p.piece);
                else
                  plan.captures[p.key] = p.piece;
              }
            });
            let newPlan = { anims: {}, captures: {}, tempRole: {} };
            for (i = animateFrom + 2; i < current.lastMove.length; i++) {
              newPos = key2pos(current.lastMove[i], bs);
              nextPlan.anims[newP.key] = getVector(lastPos, newPos);
              nextPlan.anims[newP.key][2] = lastPos[0] - newP.pos[0];
              nextPlan.anims[newP.key][3] = lastPos[1] - newP.pos[1];
              nextPlan.nextPlan = newPlan;
              if (tempRole) {
                if (variant === "russian" && isPromotablePos(newP.piece.color, lastPos, bs)) {
                  tempRole = void 0;
                } else {
                  nextPlan.tempRole[newP.key] = tempRole;
                }
              }
              captKey = calcCaptKey(prevPieces, bs, lastPos[0], lastPos[1], newPos[0], newPos[1]);
              if (captKey) {
                captKeys.push(captKey);
                prevPieces[captKey] = ghostPiece(prevPieces[captKey]);
              }
              nextPlan.captures = {};
              missings.forEach((p) => {
                if (p.piece.color !== newP.piece.color) {
                  if (captKeys.indexOf(p.key) !== -1)
                    nextPlan.captures[p.key] = ghostPiece(p.piece);
                  else
                    nextPlan.captures[p.key] = p.piece;
                }
              });
              lastPos = newPos;
              nextPlan = newPlan;
              newPlan = { anims: {}, captures: {}, tempRole: {} };
            }
          } else {
            plan.anims[newP.key] = getVector(preP.pos, newP.pos);
            if (tempRole) plan.tempRole[newP.key] = tempRole;
          }
        }
      });
    }
    return plan;
  }
  function getVector(preP, newP) {
    if (preP[1] % 2 === 0 && newP[1] % 2 === 0)
      return [preP[0] - newP[0], preP[1] - newP[1], 0, 0, -0.5];
    else if (preP[1] % 2 !== 0 && newP[1] % 2 === 0)
      return [preP[0] - newP[0] + 0.5, preP[1] - newP[1], 0, 0, -0.5];
    else if (preP[1] % 2 === 0 && newP[1] % 2 !== 0)
      return [preP[0] - newP[0] - 0.5, preP[1] - newP[1], 0, 0, 0];
    else
      return [preP[0] - newP[0], preP[1] - newP[1], 0, 0, 0];
  }
  function step(state, now) {
    let cur = state.animation.current;
    if (cur === void 0) {
      if (!state.dom.destroyed) state.dom.redrawNow();
      return;
    }
    let rest = 1 - (now - cur.start) * cur.frequency;
    if (rest <= 0) {
      if (cur.plan.nextPlan && !isObjectEmpty(cur.plan.nextPlan.anims)) {
        state.animation.current = {
          start: performance.now(),
          frequency: 2.2 / state.animation.duration,
          plan: cur.plan.nextPlan,
          lastMove: state.lastMove
        };
        cur = state.animation.current;
        rest = 1 - (performance.now() - cur.start) * cur.frequency;
      } else
        state.animation.current = void 0;
    }
    if (state.animation.current !== void 0) {
      if (rest > 0.999) rest = 0.999;
      const ease = easing(rest);
      for (let i in cur.plan.anims) {
        const cfg = cur.plan.anims[i];
        cfg[2] = cfg[0] * ease;
        cfg[3] = cfg[1] * ease;
      }
      state.dom.redrawNow(true);
      requestAnimationFrame((now2 = performance.now()) => step(state, now2));
    } else
      state.dom.redrawNow();
  }
  function animate(mutation, state, fadeOnly = false, noCaptSequences = false) {
    const prevPieces = __spreadValues({}, state.pieces);
    const result = mutation(state);
    const plan = computePlan(prevPieces, state, fadeOnly, noCaptSequences);
    if (!isObjectEmpty(plan.anims)) {
      const alreadyRunning = state.animation.current && state.animation.current.start;
      state.animation.current = {
        start: performance.now(),
        frequency: (plan.nextPlan && !isObjectEmpty(plan.nextPlan.anims) ? 2.2 : 1) / state.animation.duration,
        plan,
        lastMove: state.lastMove
      };
      if (!alreadyRunning) step(state, performance.now());
    } else {
      if (state.animation.current && !sameArray(state.animation.current.lastMove, state.lastMove)) {
        state.animation.current = void 0;
      }
      state.dom.redraw();
    }
    return result;
  }
  function sameArray(ar1, ar2) {
    if (!ar1 && !ar2) return true;
    if (!ar1 || !ar2 || ar1.length !== ar2.length)
      return false;
    for (let i = 0; i < ar1.length; i++) {
      if (ar1[i] !== ar2[i])
        return false;
    }
    return true;
  }
  function easing(t) {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
  }

  // ../lidraughts/ui/analyse/src/study/practice/studyPracticeSuccess.ts
  init_fen();
  function isDrawish(node2, v) {
    if (!hasSolidEval(node2, v)) return null;
    return !node2.ceval.win && Math.abs(node2.ceval.cp) < 85;
  }
  function isWinning(node2, goalCp, color, v) {
    if (!hasSolidEval(node2, v)) return null;
    const cp = node2.ceval.win > 0 ? 99999 : node2.ceval.win < 0 ? -99999 : node2.ceval.cp;
    return color === "white" ? cp >= goalCp : cp <= goalCp;
  }
  function myWinIn(node2, color, v) {
    if (!hasSolidEval(node2, v)) return null;
    if (!node2.ceval.win) return false;
    var winIn = node2.ceval.win * (color === "white" ? 1 : -1);
    return winIn > 0 ? winIn : false;
  }
  function theirWinIn(node2, color, v) {
    if (!hasSolidEval(node2, v)) return null;
    if (!node2.ceval.win) return false;
    var winIn = node2.ceval.win * (color === "white" ? -1 : 1);
    return winIn > 0 ? winIn : false;
  }
  function hasSolidEval(node2, v) {
    return node2.ceval && node2.ceval.depth >= (v === "antidraughts" ? 7 : 17);
  }
  function isDraw(root2, node2) {
    return node2.threefold || root2.gameOver() === "draw";
  }
  function isWin(root2) {
    return root2.gameOver() === "checkmate";
  }
  function isMyWin(root2) {
    return isWin(root2) && root2.turnColor() !== root2.bottomColor();
  }
  function isTheirWin(root2) {
    return isWin(root2) && root2.turnColor() === root2.bottomColor();
  }
  function isMyPromotion(root2, node2) {
    if (!node2.uci || root2.nodeList.length < 2) return false;
    const color = root2.bottomColor(), kings = countKings(node2.fen, color);
    if (!kings || root2.turnColor() === color) return false;
    const pieces = read(node2.fen), field = node2.uci.slice(-2), piece = field in pieces && pieces[field];
    if (piece && piece.role == "king" && piece.color === color) {
      const prevNode = root2.nodeList[root2.nodeList.length - 2], prevKings = countKings(prevNode.fen, color);
      return kings === prevKings + 1;
    }
    return false;
  }
  function hasBlundered(comment) {
    return comment && (comment.verdict === "mistake" || comment.verdict === "blunder");
  }
  function studyPracticeSuccess_default(root2, goal, nbMoves) {
    const node2 = root2.node;
    if (!node2.uci || countGhosts(node2.fen)) return null;
    if (!root2.isCapturePractice()) {
      if (isTheirWin(root2)) return false;
      if (isMyWin(root2)) return true;
      if (hasBlundered(root2.practice.comment())) return false;
    }
    const v = root2.data.game.variant.key;
    switch (goal.result) {
      case "autoDrawIn":
        if (isDraw(root2, node2)) return true;
        const loseIn = theirWinIn(node2, root2.bottomColor(), v);
        if (loseIn && loseIn + nbMoves <= goal.moves) return false;
        if (nbMoves >= goal.moves && root2.turnColor() === root2.bottomColor()) return isDrawish(node2, v);
        break;
      case "drawIn":
      case "equalIn":
        if (node2.threefold) return true;
        if (isDrawish(node2, v) === false) return false;
        if (nbMoves > goal.moves) return false;
        if (root2.gameOver() === "draw") return true;
        if (nbMoves >= goal.moves) return isDrawish(node2, v);
        break;
      case "evalIn":
        if (nbMoves >= goal.moves) return isWinning(node2, goal.cp, root2.bottomColor(), v);
        break;
      case "winIn":
        if (nbMoves > goal.moves) return false;
        const winIn = myWinIn(node2, root2.bottomColor(), v);
        if (winIn === null) return null;
        if (!winIn || winIn + nbMoves > goal.moves) return false;
        break;
      case "win":
        if (isDraw(root2, node2)) return false;
        break;
      case "promote":
        if (isMyPromotion(root2, node2)) return true;
        break;
      case "promoteIn":
        if (isMyPromotion(root2, node2)) return true;
        if (nbMoves >= goal.moves) return false;
        break;
      case "capture":
        if (root2.turnColor() !== root2.bottomColor() && node2.san) {
          return node2.san.includes("x");
        }
        break;
      case "captureAll":
        const rootNode = root2.tree.root, progress2 = rootNode.children.filter((c) => c.uci && c.ply === rootNode.ply + 1);
        if (progress2.length >= goal.moves) return true;
        break;
    }
    return null;
  }

  // ../lidraughts/ui/analyse/src/study/practice/sound.ts
  var baseUrl2;
  function make3(file) {
    baseUrl2 = baseUrl2 || $("body").data("asset-url") + "/assets/sound/";
    const sound = new window.Howl({
      src: [
        baseUrl2 + file + ".ogg",
        baseUrl2 + file + ".mp3"
      ]
    });
    return function() {
      if (window.lidraughts.sound.set() !== "silent") sound.play();
    };
  }
  function sound_default() {
    return {
      success: make3("other/energy3"),
      failure: make3("other/failure2"),
      progress: make3("other/ping")
    };
  }

  // ../lidraughts/ui/analyse/src/study/practice/studyPracticeCtrl.ts
  init_util2();
  function studyPracticeCtrl_default(root2, studyData, data) {
    const goal = prop(root2.data.practiceGoal), nbMoves = prop(0), success = prop(null), resetJump = prop(false), sound = sound_default(), analysisUrl = prop(""), autoNext = storedProp("practice-auto-next", true);
    let timeoutNext;
    function onLoad() {
      root2.showAutoShapes = readOnlyProp(true);
      root2.showGauge = readOnlyProp(true);
      root2.showComputer = readOnlyProp(true);
      goal(root2.data.practiceGoal);
      nbMoves(0);
      success(null);
      const chapter2 = studyData.chapter;
      history.replaceState(null, chapter2.name, data.url + "/" + chapter2.id);
      analysisUrl("/analysis/" + root2.data.game.variant.key + "/" + root2.node.fen.replace(/ /g, "_") + "?color=" + root2.bottomColor());
      if (!studyData.chapter.practice && !studyData.chapter.gamebook) {
        saveNbMoves(studyData.chapter.id);
      }
    }
    onLoad();
    function computeNbMoves() {
      if (root2.isCaptureAllPractice()) {
        const rootNode = root2.tree.root;
        return rootNode.children.filter((c) => c.uci && c.ply === rootNode.ply + 1).length;
      }
      let plies = root2.node.ply - root2.tree.root.ply;
      if (root2.bottomColor() !== root2.data.player.color) plies--;
      return Math.ceil(plies / 2);
    }
    function getStudy() {
      return root2.study;
    }
    function checkSuccess() {
      const gamebook = getStudy().gamebookPlay();
      if (gamebook) {
        if (gamebook.state.feedback === "end") onVictory();
        return;
      }
      if (!getStudy().data.chapter.practice) {
        return saveNbMoves();
      }
      if (success() !== null) return;
      nbMoves(computeNbMoves());
      const res = success(studyPracticeSuccess_default(root2, goal(), nbMoves()));
      if (res) onVictory();
      else if (res === false) onFailure();
    }
    function onVictory() {
      saveNbMoves();
      sound.success();
      if (autoNext() && !timeoutNext) {
        const gamebook = getStudy().gamebookPlay();
        if (!(gamebook == null ? void 0 : gamebook.state.comment)) {
          timeoutNext = setTimeout(goToNext, 1e3);
        }
      }
    }
    function saveNbMoves(id) {
      const chapterId = id || getStudy().currentChapter().id, former = data.completion[chapterId];
      if (typeof former === "undefined" || nbMoves() < former) {
        data.completion[chapterId] = nbMoves();
        practiceComplete(chapterId, nbMoves());
      }
    }
    function goToNext() {
      const next2 = getStudy().nextChapter();
      if (next2) getStudy().setChapter(next2.id);
      timeoutNext = void 0;
    }
    function onFailure() {
      root2.node.fail = true;
      sound.failure();
    }
    function captureProgress() {
      if (!root2.isCaptureAllPractice() || goal().moves <= 1) return [];
      const rootNode = root2.tree.root;
      if (root2.node.ply !== rootNode.ply && !resetJump() && !success()) return [];
      return rootNode.children.filter((c) => c.uci && c.ply === rootNode.ply + 1).map((c) => c.uci.slice(-2));
    }
    return {
      onLoad,
      onJump() {
        if (success() === false && !root2.nodeList.find((n) => !!n.fail)) success(null);
        checkSuccess();
        if (resetJump()) {
          if (success()) resetJump(false);
          else setTimeout(() => {
            resetJump(false);
            root2.jump("");
            root2.redraw();
          }, animationDuration(root2.draughtsground.state) + 300);
        }
      },
      onUserMove() {
        if (root2.isCaptureAllPractice() && root2.node.captLen === 1) {
          resetJump(true);
          sound.progress();
        }
      },
      onCeval: checkSuccess,
      data,
      goal,
      success,
      captureProgress,
      nbMoves,
      reset() {
        root2.tree.root.children = [];
        root2.userJump("");
        root2.practice.reset();
        onLoad();
        root2.practice.resume();
      },
      isWhite: root2.bottomIsWhite,
      analysisUrl,
      autoNext,
      goToNext
    };
  }

  // ../lidraughts/ui/analyse/src/study/studyCtrl.ts
  init_commentForm();
  init_studyGlyph();
  init_studyForm();
  init_notif();
  init_studyShare();
  init_studyTags();
  init_serverEval();
  init_studyTour();
  init_studyXhr();

  // ../lidraughts/ui/analyse/src/autoShape.ts
  init_main2();
  init_main();
  init_util();
  function makeShapesFromUci(uci, brush, modifiers, brushFirst) {
    const moves = decomposeUci2(scan2uci(uci));
    if (moves.length == 1) return [{
      orig: moves[0],
      brush,
      modifiers
    }];
    const shapes = new Array();
    for (let i = 0; i < moves.length - 1; i++)
      shapes.push({
        orig: moves[i],
        dest: moves[i + 1],
        brush: brushFirst && i === 0 ? brushFirst : brush,
        modifiers
      });
    return shapes;
  }
  function compute(ctrl14) {
    const color = ctrl14.draughtsground.state.movable.color;
    if (ctrl14.practice) {
      if (ctrl14.practice.hovering()) return makeShapesFromUci(ctrl14.practice.hovering().uci, "green");
      const hint = ctrl14.practice.hinting();
      if (hint) {
        if (hint.mode === "move") return makeShapesFromUci(hint.uci, "paleBlue");
        else return [{
          orig: decomposeUci2(hint.uci)[0],
          brush: "paleBlue4"
        }];
      }
      if (ctrl14.studyPractice) {
        const progress2 = ctrl14.studyPractice.captureProgress();
        if (progress2) {
          return progress2.map((v) => ({
            orig: v.slice(0, 2),
            brush: "green"
          }));
        }
      }
      return [];
    }
    const instance = ctrl14.getCeval();
    const hovering = ctrl14.explorer.hovering() || instance.hovering();
    const {
      eval: nEval = {},
      fen: nFen,
      ceval: nCeval,
      threat: nThreat
    } = ctrl14.node;
    let shapes = [];
    if (ctrl14.retro && ctrl14.retro.showBadNode()) {
      return makeShapesFromUci(ctrl14.retro.showBadNode().uci, "paleRed2");
    }
    const port = window.lidraughts.frisianBest;
    if (hovering && hovering.fen === nFen) shapes = shapes.concat(makeShapesFromUci(hovering.uci, "paleBlue"));
    if (ctrl14.showAutoShapes() && ctrl14.showComputer()) {
      if (nEval.best && !port) shapes = shapes.concat(makeShapesFromUci(nEval.best, "paleGreen"));
      if (!hovering) {
        let nextBest = ctrl14.nextNodeBest();
        const ghostNode = ctrl14.node.displayPly && ctrl14.node.displayPly !== ctrl14.node.ply && ctrl14.nodeList.length > 1;
        if (!nextBest && instance.enabled()) {
          const prevCeval = ghostNode ? ctrl14.nodeList[ctrl14.nodeList.length - 2].ceval : void 0;
          if (ghostNode && prevCeval && prevCeval.pvs[0].moves[0].indexOf("x") !== -1 && ctrl14.node.uci) {
            const ucis = ctrl14.node.uci.match(/.{1,2}/g);
            if (!!ucis) {
              const sans = ucis.slice(0, ucis.length - 1).map((uci) => parseInt(uci).toString()).join("x");
              nextBest = prevCeval.pvs[0].moves[0].slice(sans.length + 1);
            }
          } else if (nCeval)
            nextBest = nCeval.pvs[0].moves[0];
        }
        if (port) {
          const fr = port(ctrl14.path);
          if (fr) shapes = shapes.concat(makeShapesFromUci(fr, "paleGreen"));
        }
        if (nextBest) {
          const capts = nextBest.split("x").length;
          shapes = shapes.concat(makeShapesFromUci(nextBest, capts > 4 ? "paleBlue3" : "paleBlue", void 0, capts > 4 ? "paleBlue2" : ""));
        }
        if (!port && !ghostNode && instance.enabled() && nCeval && nCeval.pvs[1] && !(ctrl14.threatMode() && nThreat && nThreat.pvs.length > 2)) {
          nCeval.pvs.forEach(function(pv) {
            if (pv.moves[0] === nextBest) return;
            const shift = winningChances_exports.povDiff(color, nCeval.pvs[0], pv);
            if (shift >= 0 && shift < 0.2) {
              shapes = shapes.concat(makeShapesFromUci(pv.moves[0], "paleGrey", {
                lineWidth: Math.round(12 - shift * 50)
                // 12 to 2
              }));
            }
          });
        }
      }
    }
    if (instance.enabled() && ctrl14.threatMode() && nThreat) {
      const [pv0, ...pv1s] = nThreat.pvs;
      const capts = pv0.moves[0].split("x").length;
      shapes = shapes.concat(makeShapesFromUci(pv0.moves[0], capts > 1 ? "paleRed" : "paleRed3"));
      pv1s.forEach(function(pv) {
        const shift = winningChances_exports.povDiff(opposite(color), pv, pv0);
        if (shift >= 0 && shift < 0.2) {
          shapes = shapes.concat(makeShapesFromUci(pv.moves[0], "paleRed", {
            lineWidth: Math.round(11 - shift * 45)
            // 11 to 2
          }));
        }
      });
    }
    return shapes;
  }

  // ../lidraughts/ui/analyse/src/study/gamebook/gamebookPlayCtrl.ts
  init_main();
  var GamebookPlayCtrl = class {
    constructor(root2, chapterId, trans, redraw) {
      this.root = root2;
      this.chapterId = chapterId;
      this.trans = trans;
      this.redraw = redraw;
      this.makeState = () => {
        const node2 = this.root.node, nodeComment = (node2.comments || [])[0], state = {
          init: this.root.path === "",
          comment: nodeComment ? nodeComment.text : void 0,
          showHint: false
        }, parPath = path_exports.init(this.root.path), parNode = this.root.tree.nodeAtPath(parPath);
        if (!this.root.onMainline && !this.root.tree.pathIsMainline(parPath)) return;
        if (this.root.onMainline && !node2.children[0]) {
          state.feedback = "end";
        } else if (this.isMyMove()) {
          state.feedback = "play";
          state.hint = (node2.gamebook || {}).hint;
        } else if (this.root.onMainline) {
          state.feedback = "good";
        } else {
          state.feedback = "bad";
          if (!state.comment) {
            state.comment = parNode.children[0].gamebook.deviation;
          }
        }
        this.state = state;
        if (!state.comment) {
          const delay = 300 + (this.root.draughtsground ? animationDuration(this.root.draughtsground.state) : 0);
          if (state.feedback === "good") setTimeout(this.next, Math.max(delay, this.root.path ? 1e3 : 300));
          else if (state.feedback === "bad") setTimeout(this.retry, Math.max(delay, 800));
        }
      };
      this.isMyMove = () => this.root.turnColor() === this.root.data.orientation;
      this.retry = () => {
        let path = this.root.path;
        while (path && !this.root.tree.pathIsMainline(path)) path = path_exports.init(path);
        this.root.userJump(path);
        if (this.root.embed && this.root.study)
          this.root.study.onJump();
        this.redraw();
      };
      this.next = () => {
        if (!this.isMyMove()) {
          const child = this.root.node.children[0];
          if (child) this.root.userJump(this.root.path + child.id);
        }
        this.redraw();
      };
      this.nextUci = () => {
        const child = this.root.node.children[0];
        return child ? child.uci : "";
      };
      this.peekChild = () => {
        return this.root.node.children.length ? this.root.node.children[0] : void 0;
      };
      this.peekNextChild = () => {
        const child = this.root.node.children[0];
        return child && child.children.length ? child.children[0] : void 0;
      };
      this.onSpace = () => {
        switch (this.state.feedback) {
          case "bad":
            this.retry();
            break;
          case "end":
            const s = this.root.study, c = s.nextChapter();
            if (c) s.setChapter(c.id);
            break;
          default:
            this.next();
        }
      };
      this.onPremoveSet = () => {
        if (this.state.feedback === "bad") this.retry();
      };
      this.hint = () => {
        if (this.state.hint) this.state.showHint = !this.state.showHint;
      };
      this.solution = () => {
        this.root.draughtsground.setShapes(
          makeShapesFromUci(this.root.node.children[0].uci, "green")
        );
      };
      this.canJumpTo = (path) => path_exports.contains(this.root.path, path);
      this.onJump = () => {
        this.makeState();
        setTimeout(() => this.root.withCg((cg) => cg.playPremove()), 100);
      };
      this.tryJump = (uci, fen) => {
        const parPath = path_exports.init(this.root.path), parNode = this.root.tree.nodeAtPath(parPath);
        const node2 = uci.length > 4 ? parNode : this.root.node;
        for (const child of node2.children) {
          if (fenCompare(child.fen, fen))
            return child;
        }
        this.state = {
          init: this.root.path === "",
          comment: node2.children[0].gamebook.deviation,
          showHint: false,
          feedback: "bad"
        };
        if (!this.state.comment)
          setTimeout(this.retry, 800);
        return void 0;
      };
      this.onShapeChange = (shapes) => {
        const node2 = this.root.node;
        if (node2.gamebook && node2.gamebook.shapes && !shapes.length) {
          node2.shapes = node2.gamebook.shapes.slice(0);
          this.root.jump(this.root.path);
        }
      };
      ops_exports.updateAll(root2.tree.root, (n) => {
        n.gamebook = n.gamebook || {};
        if (n.shapes) n.gamebook.shapes = n.shapes.slice(0);
      });
      this.makeState();
    }
  };

  // ../lidraughts/ui/analyse/src/study/studyCtrl.ts
  init_description();

  // ../lidraughts/ui/analyse/src/study/relay/relayCtrl.ts
  init_studyChapters();
  var RelayCtrl = class {
    constructor(data, send, redraw, members, chapter2) {
      this.data = data;
      this.send = send;
      this.redraw = redraw;
      this.members = members;
      this.log = [];
      this.cooldown = false;
      this.setSync = (v) => {
        this.send("relaySync", v);
        this.redraw();
      };
      this.loading = () => !this.cooldown && this.data.sync.ongoing;
      this.applyChapterRelay = (c, r) => {
        if (this.clockInterval) clearInterval(this.clockInterval);
        if (r) {
          c.relay = this.convertDate(r);
          if (!isFinished(c)) this.clockInterval = setInterval(this.redraw, 1e3);
        }
      };
      this.convertDate = (r) => {
        if (typeof r.secondsSinceLastMove !== "undefined" && !r.lastMoveAt) {
          r.lastMoveAt = Date.now() - r.secondsSinceLastMove * 1e3;
        }
        return r;
      };
      this.socketHandlers = {
        relayData: (d) => {
          d.sync.log = this.data.sync.log;
          this.data = d;
          this.redraw();
        },
        relayLog: (event) => {
          if (event.id !== this.data.id) return;
          this.data.sync.log.push(event);
          this.data.sync.log = this.data.sync.log.slice(-20);
          this.cooldown = true;
          setTimeout(() => {
            this.cooldown = false;
            this.redraw();
          }, 4500);
          this.redraw();
          if (event.error) console.warn(`relay synchronisation error: ${event.error}`);
        }
      };
      this.socketHandler = (t, d) => {
        const handler = this.socketHandlers[t];
        if (handler && d.id === this.data.id) {
          handler(d);
          return true;
        }
        return false;
      };
      this.applyChapterRelay(chapter2, chapter2.relay);
      this.intro = {
        exists: !!this.data.markup,
        active: !!this.data.markup && (location.pathname.match(/\//g) || []).length < 4,
        disable: () => {
          this.intro.active = false;
        }
      };
      this.internal = this.data.sync.internal ? true : false;
    }
  };

  // ../lidraughts/ui/analyse/src/study/studyCtrl.ts
  init_multiBoard();
  var li3 = window.lidraughts;
  function studyCtrl_default(data, ctrl14, tagTypes, practiceData, relayData) {
    const send = ctrl14.socket.send;
    const redraw = ctrl14.redraw;
    const sri = li3.StrongSocket ? li3.StrongSocket.sri : "";
    const vm = (() => {
      const isManualChapter = data.chapter.id !== data.position.chapterId;
      const sticked = data.features.sticky && !ctrl14.initialPath && !isManualChapter && !practiceData;
      return {
        loading: false,
        tab: prop(relayData || data.chapters.length > 1 ? "chapters" : "members"),
        toolTab: prop("tags"),
        chapterId: sticked ? data.position.chapterId : data.chapter.id,
        // path is at ctrl.path
        mode: {
          sticky: sticked,
          write: true
        },
        // how many events missed because sync=off
        behind: 0,
        // how stale is the study
        updatedAt: Date.now() - data.secondsSinceUpdate * 1e3,
        gamebookOverride: void 0
      };
    })();
    const notif = ctrl9(redraw);
    function startTour() {
      study(ctrl14);
    }
    ;
    const members = ctrl2({
      initDict: data.members,
      myId: practiceData ? null : ctrl14.opts.userId,
      ownerId: data.ownerId,
      send,
      tab: vm.tab,
      startTour,
      notif,
      onBecomingContributor() {
        vm.mode.write = true;
      },
      redraw,
      trans: ctrl14.trans
    });
    const chapters = ctrl5(
      data.chapters,
      send,
      () => vm.tab("chapters"),
      (chapterId) => chapterConfig(data.id, chapterId),
      ctrl14
    );
    function currentChapter() {
      return chapters.get(vm.chapterId);
    }
    ;
    function isChapterOwner() {
      return ctrl14.opts.userId === data.chapter.ownerId;
    }
    ;
    const multiBoard2 = new MultiBoardCtrl(data.id, redraw, ctrl14.trans);
    const relay = relayData ? new RelayCtrl(relayData, send, redraw, members, data.chapter) : void 0;
    const multiBoardMenu = relay ? new MultiBoardMenuCtrl() : void 0;
    const form = ctrl8((d, isNew) => {
      send("editStudy", d);
      if (isNew && data.chapter.setup.variant.key === "standard" && ctrl14.mainline.length === 1 && !data.chapter.setup.fromFen && !relay)
        chapters.newForm.openInitial();
    }, () => data, ctrl14.trans, redraw, relay);
    function isWriting() {
      return vm.mode.write && !isGamebookPlay();
    }
    function makeChange(t, d) {
      if (isWriting()) {
        send(t, d);
        return true;
      }
      return vm.mode.sticky = false;
    }
    ;
    const commentForm = ctrl6(ctrl14);
    const glyphForm = ctrl7(ctrl14);
    const tags = ctrl11(ctrl14, () => data.chapter, tagTypes);
    const studyDesc = new DescriptionCtrl(data.description, (t) => {
      data.description = t;
      send("descStudy", t);
    }, redraw);
    const chapterDesc = new DescriptionCtrl(data.chapter.description, (t) => {
      data.chapter.description = t;
      send("descChapter", { id: vm.chapterId, desc: t });
    }, redraw);
    const serverEval = ctrl12(ctrl14, () => vm.chapterId);
    function addChapterId2(req) {
      req.ch = vm.chapterId;
      return req;
    }
    function isGamebookPlay() {
      return data.chapter.gamebook && vm.gamebookOverride !== "analyse" && (vm.gamebookOverride === "play" || !members.canContribute());
    }
    if (vm.mode.sticky && !isGamebookPlay()) ctrl14.userJump(data.position.path);
    else if (data.chapter.relay && !ctrl14.initialPath) ctrl14.userJump(data.chapter.relay.path);
    function configureAnalysis() {
      if (ctrl14.embed) return;
      const canContribute = members.canContribute();
      vm.mode.write = vm.mode.write && canContribute;
      li3.pubsub.emit("chat.writeable", data.features.chat);
      li3.pubsub.emit("chat.permissions", { local: canContribute });
      li3.pubsub.emit("palantir.toggle", data.features.chat && !!members.myMember());
      const computer = data.chapter.setup.variant.key !== "russian" && data.chapter.setup.variant.key !== "brazilian" && !isGamebookPlay() && !!(data.chapter.features.computer || data.chapter.practice);
      if (!computer) ctrl14.getCeval().enabled(false);
      ctrl14.getCeval().allowed(computer);
      if (!data.chapter.features.explorer) ctrl14.explorer.disable();
      ctrl14.explorer.allowed(data.chapter.features.explorer);
    }
    ;
    configureAnalysis();
    function configurePractice() {
      if (!data.chapter.practice && ctrl14.practice) ctrl14.togglePractice();
      if (data.chapter.practice) ctrl14.restartPractice();
      if (practice) practice.onLoad();
    }
    ;
    function onReload(d, path) {
      const s = d.study;
      const prevPath = ctrl14.path;
      const sameChapter = data.chapter.id === s.chapter.id;
      vm.mode.sticky = vm.mode.sticky && s.features.sticky || !data.features.sticky && s.features.sticky;
      if (vm.mode.sticky) vm.behind = 0;
      "position name visibility features settings chapter likes liked description".split(" ").forEach((key) => {
        data[key] = s[key];
      });
      chapterDesc.set(data.chapter.description);
      studyDesc.set(data.description);
      document.title = data.name;
      members.dict(s.members);
      chapters.list(s.chapters);
      ctrl14.flipped = false;
      const merge3 = !vm.mode.write && sameChapter;
      ctrl14.reloadData(d.analysis, merge3);
      vm.gamebookOverride = void 0;
      configureAnalysis();
      vm.loading = false;
      instanciateGamebookPlay();
      if (relay) relay.applyChapterRelay(data.chapter, s.chapter.relay);
      let nextPath;
      if (path && ctrl14.tree.longestValidPath(path) != path) {
        path = void 0;
      }
      if (vm.mode.sticky) {
        vm.chapterId = data.position.chapterId;
        nextPath = path || vm.justSetChapterId === vm.chapterId && chapters.localPaths[vm.chapterId] || data.position.path;
      } else {
        nextPath = path || (sameChapter ? prevPath : data.chapter.relay ? data.chapter.relay.path : chapters.localPaths[vm.chapterId] || path_exports.root);
      }
      ctrl14.userJump(ctrl14.tree.longestValidPath(nextPath));
      vm.justSetChapterId = void 0;
      configurePractice();
      serverEval.reset();
      commentForm.onSetPath(data.chapter.id, ctrl14.path, ctrl14.node, false);
      redraw();
      ctrl14.startCeval();
    }
    ;
    const xhrReload = throttle(700, (path) => {
      vm.loading = true;
      return reload(
        practice ? "practice/load" : ctrl14.embed ? "study/embed" : "study",
        data.id,
        vm.mode.sticky ? void 0 : vm.chapterId
      ).then((d) => onReload(d, path), li3.reload);
    });
    const onSetPath = throttle(300, (path) => {
      if (vm.mode.sticky && path !== data.position.path) makeChange("setPath", addChapterId2({
        path
      }));
    });
    if (members.canContribute()) form.openIfNew();
    function currentNode() {
      return ctrl14.node;
    }
    ;
    const share = ctrl10(data, currentChapter, currentNode, redraw, ctrl14.trans, () => ctrl14.isAlgebraic());
    const practice = practiceData && studyPracticeCtrl_default(ctrl14, data, practiceData);
    let gamebookPlay;
    function instanciateGamebookPlay() {
      if (!isGamebookPlay()) return gamebookPlay = void 0;
      if (gamebookPlay && gamebookPlay.chapterId === vm.chapterId) return;
      gamebookPlay = new GamebookPlayCtrl(ctrl14, vm.chapterId, ctrl14.trans, redraw);
      vm.mode.sticky = false;
    }
    instanciateGamebookPlay();
    function mutateCgConfig(config) {
      config.drawable.onChange = (shapes) => {
        if (vm.mode.write) {
          ctrl14.tree.setShapes(shapes, ctrl14.path);
          makeChange("shapes", addChapterId2({
            path: ctrl14.path,
            shapes
          }));
        }
        gamebookPlay && gamebookPlay.onShapeChange(shapes);
      };
    }
    function wrongChapter(serverData) {
      if (serverData.p.chapterId !== vm.chapterId) {
        if (vm.mode.sticky && serverData.sticky) xhrReload();
        return true;
      }
    }
    function setMemberActive(who) {
      who && members.setActive(who.u);
      vm.updatedAt = Date.now();
    }
    function withPosition(obj) {
      obj.ch = vm.chapterId;
      obj.path = ctrl14.path;
      return obj;
    }
    const likeToggler = li3.debounce(() => send("like", { liked: data.liked }), 1e3);
    const socketHandlers = {
      path(d) {
        const position = d.p, who = d.w;
        setMemberActive(who);
        if (!vm.mode.sticky) {
          vm.behind++;
          return redraw();
        }
        if (position.chapterId !== data.position.chapterId || !ctrl14.tree.pathExists(position.path)) {
          return xhrReload();
        }
        data.position.path = position.path;
        if (who && who.s === sri) return;
        ctrl14.userJump(position.path);
        redraw();
      },
      addNode(d) {
        const position = d.p, node2 = d.n, who = d.w, sticky = d.s;
        setMemberActive(who);
        if (vm.toolTab() == "multiBoard" || relay && relay.intro.active || multiBoardMenu && multiBoardMenu.open) multiBoard2.addNode(d.p, d.n);
        if (sticky && !vm.mode.sticky) vm.behind++;
        if (wrongChapter(d)) {
          if (sticky && !vm.mode.sticky) redraw();
          return;
        }
        if (sticky && who && who.s === sri) {
          data.position.path = position.path + node2.id;
          return;
        }
        if (relay) {
          const oldPath = data.chapter.relay ? data.chapter.relay.path : "";
          relay.applyChapterRelay(data.chapter, d.relay);
          const newPath2 = data.chapter.relay ? data.chapter.relay.path : "";
          if (oldPath !== newPath2 && !ctrl14.tree.pathIsMainline(newPath2)) {
            ctrl14.tree.promoteAt(newPath2, true);
          }
        }
        const newPath = ctrl14.tree.addNode(node2, position.path, false, ctrl14.coordSystem());
        if (!newPath) return xhrReload();
        const dests = ctrl14.fullCapture() && d.f ? d.f : d.d;
        ctrl14.tree.addDests(dests, newPath, d.o, void 0, d.u);
        if (sticky) data.position.path = newPath;
        if (sticky && vm.mode.sticky || position.path === ctrl14.path && position.path === path_exports.fromNodeList(ctrl14.mainline)) ctrl14.jump(newPath);
        redraw();
      },
      deleteNode(d) {
        const position = d.p, who = d.w;
        setMemberActive(who);
        if (wrongChapter(d)) return;
        if (who && who.s === sri) return;
        if (!ctrl14.tree.pathExists(d.p.path)) return xhrReload();
        ctrl14.tree.deleteNodeAt(position.path);
        if (vm.mode.sticky) ctrl14.jump(ctrl14.path);
        redraw();
      },
      promote(d) {
        const position = d.p, who = d.w;
        setMemberActive(who);
        if (wrongChapter(d)) return;
        if (who && who.s === sri) return;
        if (!ctrl14.tree.pathExists(d.p.path)) return xhrReload();
        ctrl14.tree.promoteAt(position.path, d.toMainline);
        if (vm.mode.sticky) ctrl14.jump(ctrl14.path);
        redraw();
      },
      reload: xhrReload,
      changeChapter(d) {
        setMemberActive(d.w);
        if (!vm.mode.sticky) vm.behind++;
        data.position = d.p;
        if (vm.mode.sticky) xhrReload();
        else redraw();
      },
      updateChapter(d) {
        setMemberActive(d.w);
        xhrReload();
      },
      descChapter(d) {
        setMemberActive(d.w);
        if (d.w && d.w.s === sri) return;
        if (data.chapter.id === d.chapterId) {
          data.chapter.description = d.desc;
          chapterDesc.set(d.desc);
        }
        redraw();
      },
      descStudy(d) {
        setMemberActive(d.w);
        if (d.w && d.w.s === sri) return;
        data.description = d.desc;
        studyDesc.set(d.desc);
        redraw();
      },
      addChapter(d) {
        setMemberActive(d.w);
        if (d.s && !vm.mode.sticky) vm.behind++;
        if (d.s) data.position = d.p;
        else if (d.w && d.w.s === sri) {
          vm.mode.write = true;
          vm.chapterId = d.p.chapterId;
        }
        xhrReload();
      },
      members(d) {
        members.update(d);
        configureAnalysis();
        redraw();
      },
      chapters(d) {
        chapters.list(d);
        if (!currentChapter()) {
          vm.chapterId = d[0].id;
          if (!vm.mode.sticky) xhrReload();
        }
        redraw();
      },
      shapes(d) {
        const position = d.p, who = d.w;
        setMemberActive(who);
        if (wrongChapter(d)) return;
        if (who && who.s === sri) return;
        ctrl14.tree.setShapes(d.s, ctrl14.path);
        if (ctrl14.path === position.path) ctrl14.withCg((cg) => cg.setShapes(d.s));
        redraw();
      },
      validationError(d) {
        alert(d.error);
      },
      setComment(d) {
        const position = d.p, who = d.w;
        setMemberActive(who);
        if (wrongChapter(d)) return;
        ctrl14.tree.setCommentAt(d.c, position.path);
        redraw();
      },
      setTags(d) {
        setMemberActive(d.w);
        if (multiBoard2) multiBoard2.setResult(d.chapterId, findTag(d.tags, "result"));
        if (d.chapterId !== vm.chapterId) return;
        data.chapter.tags = d.tags;
        redraw();
      },
      deleteComment(d) {
        const position = d.p, who = d.w;
        setMemberActive(who);
        if (wrongChapter(d)) return;
        ctrl14.tree.deleteCommentAt(d.id, position.path);
        redraw();
      },
      glyphs(d) {
        const position = d.p, who = d.w;
        setMemberActive(who);
        if (wrongChapter(d)) return;
        ctrl14.tree.setGlyphsAt(d.g, position.path);
        redraw();
      },
      clock(d) {
        const position = d.p, who = d.w;
        setMemberActive(who);
        if (wrongChapter(d)) return;
        ctrl14.tree.setClockAt(d.c, position.path);
        if (relay && d.relay) relay.applyChapterRelay(data.chapter, d.relay);
        redraw();
      },
      relay(d) {
        if (d.chapterId === vm.chapterId && relay) {
          relay.applyChapterRelay(data.chapter, d.relay);
          redraw();
        }
      },
      conceal(d) {
        if (wrongChapter(d)) return;
        data.chapter.conceal = d.displayPly ? d.displayPly : d.ply;
        redraw();
      },
      liking(d) {
        data.likes = d.l.likes;
        if (d.w && d.w.s === sri) data.liked = d.l.me;
        redraw();
      },
      following_onlines: members.inviteForm.setFollowings,
      following_leaves: members.inviteForm.delFollowing,
      following_enters: members.inviteForm.addFollowing,
      crowd(d) {
        members.setSpectators(d.users);
      },
      error(msg) {
        alert(msg);
      }
    };
    return {
      data,
      form,
      members,
      chapters,
      notif,
      commentForm,
      glyphForm,
      serverEval,
      share,
      tags,
      studyDesc,
      chapterDesc,
      vm,
      relay,
      multiBoard: multiBoard2,
      multiBoardMenu,
      isUpdatedRecently() {
        return Date.now() - vm.updatedAt < 300 * 1e3;
      },
      isInternalRelay() {
        return this.relay !== void 0 && this.relay.internal && this.relay.data.sync.ongoing && !this.members.canContribute();
      },
      toggleLike() {
        data.liked = !data.liked;
        redraw();
        likeToggler();
      },
      position() {
        return data.position;
      },
      currentChapter,
      isChapterOwner,
      canJumpTo(path) {
        if (gamebookPlay) return gamebookPlay.canJumpTo(path);
        const dp = ctrl14.tree.lastMainlineNode(path).displayPly;
        return data.chapter.conceal === void 0 || isChapterOwner() || path_exports.contains(ctrl14.path, path) || // can always go back
        (dp ? dp : ctrl14.tree.lastMainlineNode(path).ply) <= data.chapter.conceal;
      },
      onJump() {
        if (gamebookPlay) gamebookPlay.onJump();
        else chapters.localPaths[vm.chapterId] = ctrl14.path;
        if (practice) practice.onJump();
      },
      withPosition,
      setPath(path, node2, playedMyself) {
        onSetPath(path);
        commentForm.onSetPath(vm.chapterId, path, node2, playedMyself);
      },
      deleteNode(path) {
        makeChange("deleteNode", addChapterId2({
          path,
          jumpTo: ctrl14.path
        }));
      },
      promote(path, toMainline) {
        makeChange("promote", addChapterId2({
          toMainline,
          path
        }));
      },
      setChapter(id, force, path) {
        const alreadySet = id === vm.chapterId && !force;
        if (relay && relay.intro.active) {
          relay.intro.disable();
          if (alreadySet) redraw();
        }
        if (alreadySet) return;
        if (!vm.mode.sticky || !makeChange("setChapter", id)) {
          vm.mode.sticky = false;
          if (!vm.behind) vm.behind = 1;
          vm.chapterId = id;
          xhrReload(path);
        }
        vm.loading = true;
        vm.nextChapterId = id;
        vm.justSetChapterId = id;
        redraw();
      },
      toggleSticky() {
        vm.mode.sticky = !vm.mode.sticky && data.features.sticky;
        xhrReload();
      },
      toggleWrite() {
        vm.mode.write = !vm.mode.write && members.canContribute();
        xhrReload();
      },
      isWriting,
      makeChange,
      startTour,
      userJump: ctrl14.userJump,
      currentNode,
      practice,
      gamebookPlay: () => gamebookPlay,
      nextChapter() {
        const currentCh = currentChapter();
        if (!currentCh) return void 0;
        const chapters2 = data.chapters, currentId = currentCh.id;
        for (let i in chapters2)
          if (chapters2[i].id === currentId) return chapters2[parseInt(i) + 1];
      },
      setGamebookOverride(o) {
        vm.gamebookOverride = o;
        instanciateGamebookPlay();
        configureAnalysis();
        ctrl14.userJump(ctrl14.path);
        if (!o) xhrReload();
      },
      mutateCgConfig,
      explorerGame(gameId, insert) {
        makeChange("explorerGame", withPosition({ gameId, insert }));
      },
      onPremoveSet() {
        if (gamebookPlay) gamebookPlay.onPremoveSet();
      },
      redraw,
      trans: ctrl14.trans,
      socketHandler: (t, d) => {
        const handler = socketHandlers[t];
        if (handler) {
          handler(d);
          return true;
        }
        return !!relay && relay.socketHandler(t, d);
      },
      sri
    };
  }

  // ../lidraughts/ui/analyse/src/fork.ts
  var import_snabbdom25 = __toESM(require_snabbdom());
  init_moveView();
  init_common();
  init_util2();
  function make4(root2) {
    let prev2;
    let selected = 0;
    function displayed() {
      return root2.node.children.length > 1;
    }
    ;
    return {
      state() {
        const node2 = root2.node;
        if (!prev2 || prev2.id !== node2.id) {
          prev2 = node2;
          selected = 0;
        }
        return {
          node: node2,
          selected,
          displayed: displayed()
        };
      },
      next() {
        if (displayed()) {
          selected = Math.min(root2.node.children.length - 1, selected + 1);
          return true;
        }
      },
      prev() {
        if (displayed()) {
          selected = Math.max(0, selected - 1);
          return true;
        }
      },
      proceed(it) {
        if (displayed()) {
          it = defined(it) ? it : selected;
          root2.userJumpIfCan(root2.path + root2.node.children[it].id);
          return true;
        }
      }
    };
  }
  function view18(root2, concealOf) {
    if (root2.embed || root2.retro) return;
    const state = root2.fork.state();
    if (!state.displayed) return;
    const isMainline = concealOf && root2.onMainline;
    return (0, import_snabbdom25.h)(
      "div.analyse__fork",
      {
        hook: onInsert((el) => {
          el.addEventListener("click", (e) => {
            const target = e.target, it = parseInt(
              target.parentNode.getAttribute("data-it") || target.getAttribute("data-it") || ""
            );
            root2.fork.proceed(it);
            root2.redraw();
          });
        })
      },
      state.node.children.map((node2, it) => {
        const conceal = isMainline && concealOf(true)(root2.path + node2.id, node2);
        if (!conceal) return (0, import_snabbdom25.h)("move", {
          class: { selected: it === state.selected },
          attrs: { "data-it": it }
        }, renderIndexAndMove({
          withDots: true,
          showEval: root2.showComputer(),
          showGlyphs: root2.showComputer()
        }, node2));
      })
    );
  }

  // ../lidraughts/ui/analyse/src/nodeFinder.ts
  init_main2();
  init_common();
  function hasCompChild(node2) {
    return !!node2.children.find(function(c) {
      return !!c.comp;
    });
  }
  function getCompChild(node2) {
    return node2.children.find(function(c) {
      return !!c.comp;
    });
  }
  function nextGlyphSymbol(color, symbol, mainline, fromPly2) {
    const len = mainline.length;
    if (!len) return;
    const fromIndex = fromPly2 - mainline[0].ply;
    for (var i = 1; i < len; i++) {
      const node2 = mainline[(fromIndex + i) % len];
      const found = node2.ply % 2 === (color === "white" ? 1 : 0) && node2.glyphs && node2.glyphs.find(function(g) {
        return g.symbol === symbol;
      });
      if (found) return node2;
    }
    return;
  }
  function evalSwings(mainline, nodeFilter) {
    const found = [];
    const threshold = 0.075;
    for (var i = 1; i < mainline.length; i++) {
      var node2 = mainline[i];
      var prev2 = mainline[i - 1];
      if (nodeFilter(node2) && node2.eval && prev2.eval) {
        var diff = Math.abs(winningChances_exports.povDiff("white", prev2.eval, node2.eval));
        if (diff > threshold && hasCompChild(prev2)) found.push(node2);
      }
    }
    return found;
  }
  function threefoldFen(fen) {
    return fen.split(" ").slice(0, 4).join(" ");
  }
  function detectThreefold(nodeList, node2) {
    if (defined(node2.threefold)) return;
    const currentFen = threefoldFen(node2.fen);
    let nbSimilarPositions = 0, i;
    for (i in nodeList)
      if (threefoldFen(nodeList[i].fen) === currentFen)
        nbSimilarPositions++;
    node2.threefold = nbSimilarPositions > 2;
  }

  // ../lidraughts/ui/analyse/src/retrospect/retroCtrl.ts
  init_main2();
  init_common();
  init_util2();
  var useOpeningExplorer = false;
  function make5(root2) {
    const color = root2.bottomColor();
    let candidateNodes = [];
    const explorerCancelPlies = [];
    let solvedPlies = [];
    const current = prop(null);
    const feedback2 = prop("find");
    const redraw = root2.redraw;
    function isPlySolved(ply) {
      return solvedPlies.includes(ply);
    }
    ;
    function findNextNode() {
      const colorModulo = root2.bottomIsWhite() ? 1 : 0;
      candidateNodes = evalSwings(root2.mainline, (n) => n.ply % 2 === colorModulo && !explorerCancelPlies.includes(n.ply));
      return candidateNodes.find((n) => !isPlySolved(n.ply));
    }
    ;
    function jumpToNext2() {
      feedback2("find");
      const node2 = findNextNode();
      if (!node2) {
        current(null);
        return redraw();
      }
      const fault = {
        node: node2,
        path: root2.mainlinePathToPly(node2.ply)
      };
      const prevPath = path_exports.init(fault.path);
      const prev2 = {
        node: root2.tree.nodeAtPath(prevPath),
        path: prevPath
      };
      const solutionNode = prev2.node.children.find((n) => !!n.comp);
      current({
        fault,
        prev: prev2,
        solution: {
          node: solutionNode,
          path: prevPath + solutionNode.id
        },
        openingUcis: []
      });
      const game2 = root2.data.game;
      if (useOpeningExplorer && game2.variant.key === "standard" && game2.division && (!game2.division.middle || fault.node.ply < game2.division.middle)) {
        root2.explorer.fetchMasterOpening(prev2.node.fen).then((res) => {
          const cur = current();
          const ucis = [];
          res.moves.forEach((m) => {
            if (m.white + m.draws + m.black > 1) ucis.push(m.uci);
          });
          if (ucis.includes(fault.node.uci)) {
            explorerCancelPlies.push(fault.node.ply);
            setTimeout(jumpToNext2, 100);
          } else {
            cur.openingUcis = ucis;
            current(cur);
          }
        });
      }
      root2.userJump(prev2.path);
      redraw();
    }
    ;
    function onJump() {
      const node2 = root2.node, fb = feedback2(), cur = current();
      if (!cur) return;
      if (fb === "eval" && cur.fault.node.ply !== node2.ply) {
        feedback2("find");
        root2.setAutoShapes();
        return;
      }
      if (isSolving() && cur.fault.node.ply === node2.ply) {
        if (cur.openingUcis.includes(node2.uci)) onWin();
        else if (node2.comp) onWin();
        else if (node2.eval) onFail();
        else {
          feedback2("eval");
          if (!root2.ceval.enabled()) root2.toggleCeval();
          checkCeval();
        }
      }
      root2.setAutoShapes();
    }
    ;
    function isCevalReady(node2) {
      const v = root2.data.game.variant.key;
      const bonus = pieceCount(node2.fen) > 10 ? 0 : v === "antidraughts" ? 1 : 2;
      const maxDepth = bonus + (v === "antidraughts" ? 10 : 20);
      const minDepth2 = bonus + (v === "antidraughts" ? 6 : 15);
      return node2.ceval ? node2.ceval.depth >= Math.min(maxDepth, root2.ceval.effectiveMaxDepth()) || node2.ceval.depth >= minDepth2 && !!node2.ceval.millis && node2.ceval.millis > 7e3 : false;
    }
    function checkCeval() {
      const node2 = root2.node, cur = current();
      const isReady = isCevalReady(node2);
      if (isReady && !root2.ceval.isDeeper()) {
        root2.ceval.stop();
      }
      if (!cur || feedback2() !== "eval" || cur.fault.node.ply !== node2.ply) return;
      if (isReady) {
        var diff = winningChances_exports.povDiff(color, node2.ceval, cur.prev.node.eval);
        if (diff > -0.035) onWin();
        else onFail();
      }
    }
    function onWin() {
      solveCurrent();
      feedback2("win");
      redraw();
    }
    function onFail() {
      feedback2("fail");
      const bad = {
        node: root2.node,
        path: root2.path
      };
      root2.userJump(current().prev.path);
      if (!root2.tree.pathIsMainline(bad.path) && empty(bad.node.children))
        root2.tree.deleteNodeAt(bad.path);
      redraw();
    }
    function viewSolution() {
      feedback2("view");
      root2.userJump(current().solution.path);
      solveCurrent();
    }
    function skip2() {
      solveCurrent();
      jumpToNext2();
    }
    function solveCurrent() {
      solvedPlies.push(current().fault.node.ply);
    }
    function hideComputerLine(node2) {
      return node2.ply % 2 === 0 !== (color === "white") && !isPlySolved(node2.ply);
    }
    ;
    function showBadNode() {
      const cur = current();
      if (cur && isSolving() && cur.prev.path === root2.path) return cur.fault.node;
    }
    function isSolving() {
      const fb = feedback2();
      return fb === "find" || fb === "fail";
    }
    jumpToNext2();
    function onMergeAnalysisData() {
      if (isSolving() && !current()) jumpToNext2();
    }
    return {
      current,
      color,
      isPlySolved,
      onJump,
      jumpToNext: jumpToNext2,
      skip: skip2,
      viewSolution,
      hideComputerLine,
      showBadNode,
      onCeval: checkCeval,
      onMergeAnalysisData,
      feedback: feedback2,
      isSolving,
      completion: () => [solvedPlies.length, candidateNodes.length],
      reset() {
        solvedPlies = [];
        jumpToNext2();
      },
      close: root2.toggleRetro,
      trans: root2.trans,
      noarg: root2.trans.noarg,
      node: () => root2.node,
      variant: root2.data.game.variant.key,
      redraw
    };
  }

  // ../lidraughts/ui/analyse/src/practice/practiceCtrl.ts
  init_main2();
  init_common();
  function make6(root2, playableDepth) {
    const variant = root2.data.game.variant.key, running2 = prop(true), comment = prop(null), hovering = prop(null), hinting = prop(null), played = prop(false);
    function ensureCevalRunning() {
      if (!root2.showComputer()) root2.toggleComputer();
      if (!root2.ceval.enabled()) root2.toggleCeval();
      if (root2.threatMode()) root2.toggleThreatMode();
    }
    function commentable(node2, v, bonus = 0) {
      if (root2.gameOver(node2) || node2.tbhit) return true;
      const ceval = node2.ceval, depth = v === "antidraughts" ? 7 : 15, minDepth2 = v === "antidraughts" ? 6 : 13;
      if (root2.isCapturePractice() && ceval) return true;
      return ceval ? ceval.depth + bonus >= depth || ceval.depth >= minDepth2 && ceval.millis > 3e3 : false;
    }
    function playable2(node2, v) {
      const ceval = node2.ceval, depth = v === "antidraughts" ? 7 : 15;
      const doPlay = ceval ? ceval.depth >= Math.min(ceval.maxDepth || 99, playableDepth()) || ceval.depth >= depth && (ceval.cloud || Number(ceval.millis) > 5e3) : false;
      if (doPlay && ceval && ceval.depth < 50) {
        return !!(ceval.cloud || !ceval.millis || ceval.millis > 500);
      }
      return doPlay;
    }
    function tbhitToEval(hit) {
      return hit && (hit.winner ? {
        win: hit.winner === "white" ? 10 : -10
      } : { cp: 0 });
    }
    function nodeBestUci(node2) {
      return node2.tbhit && node2.tbhit.best || node2.ceval && scan2uci(node2.ceval.pvs[0].moves[0]);
    }
    function nodeBestSan(node2) {
      return node2.tbhit && node2.tbhit.best || node2.ceval && scan2san(node2.ceval.pvs[0].moves[0]);
    }
    function makeComment(prev2, node2, path) {
      let verdict, best;
      const over = root2.gameOver(node2);
      if (over === "checkmate") verdict = "goodMove";
      else {
        const nodeEval = tbhitToEval(node2.tbhit) || (node2.threefold || over === "draw" ? { cp: 0 } : node2.ceval);
        const prevEval = tbhitToEval(prev2.tbhit) || prev2.ceval;
        const shift = -winningChances_exports.povDiff(root2.bottomColor(), nodeEval, prevEval);
        if (root2.isCapturePractice()) {
          verdict = "goodMove";
        } else {
          best = nodeBestUci(prev2);
          if (best === node2.uci) best = null;
          if (!best) verdict = "goodMove";
          else if (shift < 0.025) verdict = "goodMove";
          else if (shift < 0.06) verdict = "inaccuracy";
          else if (shift < 0.14) verdict = "mistake";
          else verdict = "blunder";
        }
      }
      return {
        prev: prev2,
        node: node2,
        path,
        verdict,
        best: best ? {
          uci: best,
          san: nodeBestSan(prev2)
        } : void 0
      };
    }
    function isMyTurn() {
      return root2.turnColor() === root2.bottomColor();
    }
    ;
    function checkCeval() {
      const node2 = root2.node;
      if (!running2()) {
        comment(null);
        return root2.redraw();
      }
      if (tablebaseGuaranteed(variant, node2.fen) && !defined(node2.tbhit)) return;
      ensureCevalRunning();
      if (isMyTurn()) {
        const h52 = hinting();
        if (h52) {
          h52.uci = nodeBestUci(node2) || h52.uci;
          root2.setAutoShapes();
        }
      } else {
        comment(null);
        if (node2.san && commentable(node2, variant)) {
          const parentNode = root2.tree.parentNode(root2.path);
          if (commentable(parentNode, variant, 1)) comment(makeComment(parentNode, node2, root2.path));
          else {
            const olderNode = root2.tree.parentNode(path_exports.init(root2.path));
            if (commentable(olderNode, variant, 1)) comment(makeComment(olderNode, node2, root2.path));
          }
        }
        if (!played() && playable2(node2, variant)) {
          if (!root2.isCaptureAllPractice()) {
            root2.playUci(nodeBestUci(node2));
          }
          played(true);
        } else root2.redraw();
      }
    }
    ;
    function checkCevalOrTablebase() {
      if (tablebaseGuaranteed(variant, root2.node.fen)) root2.explorer.fetchTablebaseHit(root2.node.fen).then((hit) => {
        if (hit && root2.node.fen === hit.fen) root2.node.tbhit = hit;
        checkCeval();
      }, () => {
        if (!defined(root2.node.tbhit)) root2.node.tbhit = null;
        checkCeval();
      });
      else checkCeval();
    }
    function resume(reset) {
      running2(true);
      if (reset) {
        comment(null);
        root2.jump("");
      } else {
        checkCevalOrTablebase();
      }
    }
    window.lidraughts.requestIdleCallback(checkCevalOrTablebase);
    return {
      onCeval: checkCeval,
      onJump() {
        played(false);
        hinting(null);
        detectThreefold(root2.nodeList, root2.node);
        checkCevalOrTablebase();
      },
      isMyTurn,
      comment,
      running: running2,
      hovering,
      hinting,
      resume,
      playableDepth,
      reset() {
        comment(null);
        hinting(null);
      },
      preUserJump(from, to) {
        if (from !== to) {
          running2(false);
          comment(null);
        }
      },
      postUserJump(from, to) {
        if (from !== to && isMyTurn()) resume();
      },
      onUserMove() {
        running2(true);
      },
      playCommentBest() {
        const c = comment();
        if (!c) return;
        root2.jump(path_exports.init(c.path));
        if (c.best) root2.playUci(c.best.uci);
      },
      commentShape(enable) {
        const c = comment();
        if (!enable || !c || !c.best) hovering(null);
        else hovering({
          uci: c.best.uci
        });
        root2.setAutoShapes();
      },
      hint() {
        const best = root2.node.ceval ? scan2uci(root2.node.ceval.pvs[0].moves[0]) : null, prev2 = hinting();
        if (!best || prev2 && prev2.mode === "move") hinting(null);
        else hinting({
          mode: prev2 ? "move" : "piece",
          uci: best
        });
        root2.setAutoShapes();
      },
      currentNode: () => root2.node,
      bottomColor: root2.bottomColor,
      redraw: root2.redraw
    };
  }

  // ../lidraughts/ui/analyse/src/evalCache.ts
  init_common();
  init_throttle();
  var evalPutMinDepth = 20;
  var evalPutMinNodes = 3e6;
  var evalPutMaxMoves = 10;
  function qualityCheck(ev) {
    return ev.nodes > 5e5 && (ev.depth >= evalPutMinDepth || ev.nodes > evalPutMinNodes);
  }
  function toPutData(variant, ev) {
    const data = {
      fen: ev.fen,
      knodes: Math.round(ev.nodes / 1e3),
      depth: ev.depth,
      pvs: ev.pvs.map((pv) => {
        return {
          cp: pv.cp,
          win: pv.win,
          moves: pv.moves.slice(0, evalPutMaxMoves).join(" ")
        };
      })
    };
    if (variant !== "standard") data.variant = variant;
    return data;
  }
  function toCeval(e) {
    const res = {
      fen: e.fen,
      nodes: e.knodes * 1e3,
      depth: e.depth,
      pvs: e.pvs.map(function(from) {
        const to = {
          moves: from.moves.split(" ")
        };
        if (defined(from.cp)) to.cp = from.cp;
        else to.win = from.win;
        return to;
      }),
      cloud: true
    };
    if (defined(res.pvs[0].cp)) res.cp = res.pvs[0].cp;
    else res.win = res.pvs[0].win;
    res.cloud = true;
    return res;
  }
  function make7(opts) {
    const fetchedByFen = {};
    const upgradable = prop(false);
    return {
      onCeval: throttle(500, function() {
        const node2 = opts.getNode(), ev = node2.ceval;
        if (ev && !ev.cloud && node2.fen in fetchedByFen && qualityCheck(ev) && opts.canPut(node2)) {
          opts.send("evalPut", toPutData(opts.variant, ev));
        }
      }),
      fetch(path, multiPv) {
        const node2 = opts.getNode();
        if (node2.ceval && node2.ceval.cloud || !opts.canGet(node2)) return;
        const serverEval = fetchedByFen[node2.fen];
        if (serverEval) return opts.receive(toCeval(serverEval), path);
        else if (node2.fen in fetchedByFen) return;
        else fetchedByFen[node2.fen] = void 0;
        const obj = {
          fen: node2.fen,
          path
        };
        if (opts.variant !== "standard") obj.variant = opts.variant;
        if (multiPv > 1) obj.mpv = multiPv;
        if (upgradable()) obj.up = true;
        opts.send("evalGet", obj);
      },
      onCloudEval(serverEval) {
        fetchedByFen[serverEval.fen] = serverEval;
        opts.receive(toCeval(serverEval), serverEval.path);
      },
      upgradable
    };
  }

  // ../lidraughts/ui/analyse/src/speech.ts
  function setup() {
    window.lidraughts.pubsub.on("speech.enabled", onSpeechChange);
    onSpeechChange(window.lidraughts.sound.speech());
  }
  function onSpeechChange(enabled) {
    if (!window.LidraughtsSpeech && enabled)
      window.lidraughts.loadScript(window.lidraughts.compiledScript("speech"));
    else if (window.LidraughtsSpeech && !enabled) window.LidraughtsSpeech = void 0;
  }
  function node(n, k, algebraic) {
    withSpeech((s) => s.step(n, true, k, algebraic));
  }
  function withSpeech(f) {
    if (window.LidraughtsSpeech) f(window.LidraughtsSpeech);
  }

  // ../lidraughts/ui/analyse/src/study/gamebook/gamebookEmbed.ts
  init_main();
  init_fen();
  init_util();
  function key2piotr(key) {
    for (let p in piotr_default) {
      if (piotr_default[p] == key)
        return p;
    }
    return "";
  }
  function key2id(key) {
    return String.fromCharCode(35 + parseInt(key) - 1);
  }
  function calcDests(fen, variant) {
    const pieces = read(fen), turnColor = fen.substr(0, 1).toUpperCase() === "W" ? "white" : "black", whitePlays = turnColor === "white", piecesKeys = Object.keys(pieces);
    const frisianVariant = variant.key === "frisian" || variant.key === "frysk", is100 = variant.board.size[0] === 10, movesUp = is100 ? movesUp100 : movesUp64, movesDown = is100 ? movesDown100 : movesDown64, movesHorizontal = is100 ? movesHorizontal100 : movesHorizontal64;
    let allDests = "", captures = false;
    for (const key of piecesKeys) {
      const piece = pieces[key];
      if (piece && piece.color === turnColor) {
        let dests = "";
        const field = Number(key);
        if (piece.role === "man") {
          for (let d = 0; d < (frisianVariant ? 3 : 2); d++) {
            const direction = d == 0 ? movesUp : d == 2 ? movesHorizontal : movesDown;
            for (let i = 0; i < (d != 2 && frisianVariant ? 3 : 2); i++) {
              const f = direction[field][i];
              if (f !== -1) {
                let fkey = field2key(f), fpiece = pieces[fkey];
                if (!captures && !fpiece && i < 2 && d < 2 && d == 0 == whitePlays)
                  dests += key2piotr(fkey);
                else if (fpiece && (fpiece.role === "man" || fpiece.role === "king") && fpiece.color === opposite(turnColor)) {
                  const f2 = direction[f][i];
                  if (f2 !== -1) {
                    fkey = field2key(f2);
                    fpiece = pieces[fkey];
                    if (!fpiece) {
                      if (!captures) {
                        dests = "";
                        allDests = "";
                      }
                      dests += key2piotr(fkey);
                      captures = true;
                    }
                  }
                }
              }
            }
          }
        } else if (piece.role === "king") {
          for (let d = 0; d < (frisianVariant ? 3 : 2); d++) {
            const direction = d == 0 ? movesUp : d == 2 ? movesHorizontal : movesDown;
            for (let i = 0; i < (d != 2 && frisianVariant ? 3 : 2); i++) {
              let f = direction[field][i];
              while (f !== -1) {
                let fkey = field2key(f), fpiece = pieces[fkey];
                if (!captures && !fpiece && i < 2 && d < 2)
                  dests += key2piotr(fkey);
                else if (fpiece && (fpiece.role === "man" || fpiece.role === "king") && fpiece.color === opposite(turnColor)) {
                  let f2 = direction[f][i];
                  while (f2 !== -1) {
                    fkey = field2key(f2);
                    fpiece = pieces[fkey];
                    if (!fpiece) {
                      if (!captures) {
                        dests = "";
                        allDests = "";
                      }
                      dests += key2piotr(fkey);
                      captures = true;
                    } else
                      break;
                    f2 = direction[f2][i];
                  }
                  break;
                }
                f = direction[f][i];
              }
            }
          }
        }
        if (dests.length != 0) {
          if (allDests.length != 0) allDests += " ";
          allDests += key2piotr(key) + dests;
        }
      }
    }
    return captures ? "#1 " + allDests : allDests;
  }

  // ../lidraughts/ui/analyse/src/treeView/treeView.ts
  var import_snabbdom32 = __toESM(require_snabbdom());

  // ../lidraughts/ui/analyse/src/treeView/contextMenu.ts
  var import_snabbdom29 = __toESM(require_snabbdom());
  init_util2();
  var studyView = (init_studyView(), __toCommonJS(studyView_exports));
  var elementId = "analyse-cm";
  function getPosition(e) {
    let posx = 0;
    let posy = 0;
    if (e.pageX || e.pageY) {
      posx = e.pageX;
      posy = e.pageY;
    } else if (e.clientX || e.clientY) {
      posx = e.clientX + document.body.scrollLeft + document.documentElement.scrollLeft;
      posy = e.clientY + document.body.scrollTop + document.documentElement.scrollTop;
    }
    return {
      x: posx,
      y: posy
    };
  }
  function positionMenu(menu, coords) {
    const menuWidth = menu.offsetWidth + 4, menuHeight = menu.offsetHeight + 4, windowWidth = window.innerWidth, windowHeight = window.innerHeight;
    menu.style.left = windowWidth - coords.x < menuWidth ? windowWidth - menuWidth + "px" : menu.style.left = coords.x + "px";
    menu.style.top = windowHeight - coords.y < menuHeight ? windowHeight - menuHeight + "px" : menu.style.top = coords.y + "px";
  }
  function action(icon, text, handler) {
    return (0, import_snabbdom29.h)("a", {
      attrs: { "data-icon": icon },
      hook: bind("click", handler)
    }, text);
  }
  function view19(opts, coords) {
    const ctrl14 = opts.root, node2 = ctrl14.tree.nodeAtPath(opts.path), onMainline = ctrl14.tree.pathIsMainline(opts.path);
    return (0, import_snabbdom29.h)("div#" + elementId + ".visible", {
      hook: {
        insert: (vnode) => positionMenu(vnode.elm, coords),
        postpatch: (_, vnode) => positionMenu(vnode.elm, coords)
      }
    }, [
      (0, import_snabbdom29.h)("p.title", nodeFullName(node2)),
      onMainline ? null : action("S", ctrl14.trans.noarg("promoteVariation"), () => ctrl14.promote(opts.path, false)),
      onMainline ? null : action("E", ctrl14.trans.noarg("makeMainLine"), () => ctrl14.promote(opts.path, true)),
      ctrl14.data.puzzleEditor && node2.missingAlts && node2.missingAlts.length > 0 ? action(".", "Expand alternatives", () => ctrl14.expandVariations(opts.path)) : null,
      window.lidraughts.fixedDepth ? action("A", "Fixed depth analysis from here", () => window.lidraughts.fixedDepth(opts.path)) : null,
      action("q", ctrl14.trans.noarg("deleteFromHere"), () => ctrl14.deleteNode(opts.path))
    ].concat(
      ctrl14.study ? studyView.contextMenu(ctrl14.study, opts.path, node2) : []
    ));
  }
  function contextMenu_default(e, opts) {
    const el = $("#" + elementId)[0] || $('<div id="' + elementId + '">').appendTo($("body"))[0];
    opts.root.contextMenuPath = opts.path;
    function close(e2) {
      if (e2.button === 2) return;
      opts.root.contextMenuPath = void 0;
      document.removeEventListener("click", close, false);
      $("#" + elementId).removeClass("visible");
      opts.root.redraw();
    }
    ;
    document.addEventListener("click", close, false);
    el.innerHTML = "";
    patch(el, view19(opts, getPosition(e)));
  }

  // ../lidraughts/ui/analyse/src/treeView/treeView.ts
  init_studyComments();
  init_util2();

  // ../lidraughts/ui/analyse/src/treeView/columnView.ts
  var import_snabbdom30 = __toESM(require_snabbdom());
  init_common();
  init_moveView();
  init_studyComments();
  init_util2();
  function emptyMove(conceal) {
    const c = {};
    if (conceal) c[conceal] = true;
    return (0, import_snabbdom30.h)("move.empty", {
      class: c
    }, "...");
  }
  function renderChildrenOf(ctx, node2, opts) {
    if (!node2.children || node2.children.length == 0) return;
    const cs = node2.children;
    const main = cs[0];
    const conceal = opts.noConceal ? null : opts.conceal || ctx.concealOf(true)(opts.parentPath + main.id, main);
    if (conceal === "hide") return;
    if (opts.isMainline) {
      const renderPly = main.displayPly ? main.displayPly : main.ply;
      const isWhite = renderPly % 2 === 1, commentTags = renderMainlineCommentsOf(ctx, main, conceal, true).filter(nonEmpty);
      if (!cs[1] && empty(commentTags)) return (isWhite ? [renderIndex(renderPly, false)] : []).concat(
        renderMoveAndChildrenOf(ctx, main, {
          parentPath: opts.parentPath,
          isMainline: true,
          conceal
        }) || []
      );
      const mainChildren = renderChildrenOf(ctx, main, {
        parentPath: opts.parentPath + main.id,
        isMainline: true,
        conceal
      });
      const passOpts = {
        parentPath: opts.parentPath,
        isMainline: true,
        conceal
      };
      return (isWhite ? [renderIndex(renderPly, false)] : []).concat([
        renderMoveOf(ctx, main, passOpts),
        isWhite ? emptyMove(passOpts.conceal) : null,
        (0, import_snabbdom30.h)("interrupt", commentTags.concat(
          renderLines(ctx, cs.slice(1), {
            parentPath: opts.parentPath,
            isMainline: true,
            conceal,
            noConceal: !conceal
          })
        ))
      ]).concat(
        isWhite && mainChildren ? [
          renderIndex(renderPly, false),
          emptyMove(passOpts.conceal)
        ] : []
      ).concat(mainChildren || []);
    }
    if (!cs[1]) return renderMoveAndChildrenOf(ctx, main, opts);
    return renderInlined(ctx, cs, opts) || [renderLines(ctx, cs, opts)];
  }
  function renderInlined(ctx, nodes, opts) {
    if (!nodes[1] || nodes[2]) return;
    if (ops_exports.hasBranching(nodes[1], 6)) return;
    return renderMoveAndChildrenOf(ctx, nodes[0], {
      parentPath: opts.parentPath,
      isMainline: false,
      noConceal: opts.noConceal,
      inline: nodes[1]
    });
  }
  function renderLines(ctx, nodes, opts) {
    return (0, import_snabbdom30.h)("lines", {
      class: { single: !nodes[1] }
    }, nodes.map((n) => {
      return retroLine(ctx, n, opts) || (0, import_snabbdom30.h)("line", renderMoveAndChildrenOf(ctx, n, {
        parentPath: opts.parentPath,
        isMainline: false,
        withIndex: true,
        noConceal: opts.noConceal,
        truncate: n.comp && !path_exports.contains(ctx.ctrl.path, opts.parentPath + n.id) ? 3 : void 0
      }));
    }));
  }
  function renderMoveOf(ctx, node2, opts) {
    return opts.isMainline ? renderMainlineMoveOf(ctx, node2, opts) : renderVariationMoveOf(ctx, node2, opts);
  }
  function renderMainlineMoveOf(ctx, node2, opts) {
    const path = opts.parentPath + node2.id, classes = nodeClasses(ctx, path);
    if (opts.conceal) classes[opts.conceal] = true;
    return (0, import_snabbdom30.h)("move", {
      attrs: { p: path },
      class: classes
    }, renderMove(ctx, node2));
  }
  function renderVariationMoveOf(ctx, node2, opts) {
    const renderPly = node2.displayPly ? node2.displayPly : node2.ply;
    const withIndex = opts.withIndex || renderPly % 2 === 1, path = opts.parentPath + node2.id, content = [
      withIndex ? renderIndex(renderPly, true) : null,
      node2.alg || node2.san
    ], classes = nodeClasses(ctx, path);
    if (opts.conceal) classes[opts.conceal] = true;
    if (node2.glyphs) renderGlyphs(node2.glyphs).forEach((g) => content.push(g));
    return (0, import_snabbdom30.h)("move", {
      attrs: { p: path },
      class: classes
    }, content);
  }
  function renderMoveAndChildrenOf(ctx, node2, opts) {
    const path = opts.parentPath + node2.id;
    if (opts.truncate === 0) return [
      (0, import_snabbdom30.h)("move", {
        attrs: { p: path }
      }, [(0, import_snabbdom30.h)("index", "[...]")])
    ];
    return [renderMoveOf(ctx, node2, opts)].concat(renderInlineCommentsOf(ctx, node2)).concat(opts.inline ? renderInline(ctx, opts.inline, opts) : null).concat(renderChildrenOf(ctx, node2, {
      parentPath: path,
      isMainline: opts.isMainline,
      noConceal: opts.noConceal,
      truncate: opts.truncate ? opts.truncate - 1 : void 0
    }) || []);
  }
  function renderInline(ctx, node2, opts) {
    return (0, import_snabbdom30.h)("inline", renderMoveAndChildrenOf(ctx, node2, {
      withIndex: true,
      parentPath: opts.parentPath,
      isMainline: false,
      noConceal: opts.noConceal,
      truncate: opts.truncate
    }));
  }
  function renderMainlineCommentsOf(ctx, node2, conceal, withColor) {
    if (!ctx.ctrl.showComments || empty(node2.comments)) return [];
    const colorClass = withColor ? node2.ply % 2 === 0 ? ".black " : ".white " : "";
    return node2.comments.map((comment) => {
      if (comment.by === "lidraughts" && !ctx.showComputer) return;
      let sel = "comment" + colorClass;
      if (comment.text.startsWith("Inaccuracy.")) sel += ".inaccuracy";
      else if (comment.text.startsWith("Mistake.")) sel += ".mistake";
      else if (comment.text.startsWith("Blunder.")) sel += ".blunder";
      if (conceal) sel += "." + conceal;
      const commentAuthor = authorText(comment.by);
      const by = node2.comments[1] || ctx.ctrl.study && comment.by != "lidraughts" && commentAuthor.toLowerCase() != ctx.ctrl.study.data.ownerId.toLowerCase() ? `<span class="by">${commentAuthor}</span>` : "", truncated = truncateComment(comment.text, 650, ctx);
      return (0, import_snabbdom30.h)(sel, {
        hook: innerHTML(truncated, (text) => by + enrichText(text))
      });
    });
  }
  var emptyConcealOf = function() {
    return function() {
      return null;
    };
  };
  function columnView_default(ctrl14, concealOf) {
    const root2 = ctrl14.tree.root;
    const ctx = {
      ctrl: ctrl14,
      truncateComments: !ctrl14.embed,
      concealOf: concealOf || emptyConcealOf,
      showComputer: ctrl14.showComputer() && !ctrl14.retro,
      showGlyphs: !!ctrl14.study || ctrl14.showComputer(),
      showEval: ctrl14.showComputer(),
      currentPath: findCurrentPath(ctrl14)
    };
    const commentTags = renderMainlineCommentsOf(ctx, root2, false, false);
    return (0, import_snabbdom30.h)("div.tview2.tview2-column", {
      hook: mainHook(ctrl14)
    }, [
      empty(commentTags) ? null : (0, import_snabbdom30.h)("interrupt", commentTags),
      (root2.displayPly ? root2.displayPly : root2.ply) & 1 ? renderIndex(root2.displayPly ? root2.displayPly : root2.ply, false) : null,
      (root2.displayPly ? root2.displayPly : root2.ply) & 1 ? emptyMove() : null
    ].concat(renderChildrenOf(ctx, root2, {
      parentPath: "",
      isMainline: true
    }) || []));
  }

  // ../lidraughts/ui/analyse/src/treeView/inlineView.ts
  var import_snabbdom31 = __toESM(require_snabbdom());
  init_moveView();
  function renderChildrenOf2(ctx, node2, opts) {
    const cs = node2.children, main = cs[0];
    if (!main) return;
    if (opts.isMainline) {
      if (!cs[1]) return renderMoveAndChildrenOf2(ctx, main, {
        parentPath: opts.parentPath,
        isMainline: true,
        withIndex: opts.withIndex
      });
      return renderInlined2(ctx, cs, opts) || [
        renderMoveOf2(ctx, main, {
          parentPath: opts.parentPath,
          isMainline: true,
          withIndex: opts.withIndex
        }),
        ...renderInlineCommentsOf(ctx, main),
        (0, import_snabbdom31.h)("interrupt", renderLines2(ctx, cs.slice(1), {
          parentPath: opts.parentPath,
          isMainline: true
        })),
        ...renderChildrenOf2(ctx, main, {
          parentPath: opts.parentPath + main.id,
          isMainline: true,
          withIndex: true
        }) || []
      ];
    }
    if (!cs[1]) return renderMoveAndChildrenOf2(ctx, main, opts);
    return renderInlined2(ctx, cs, opts) || [renderLines2(ctx, cs, opts)];
  }
  function renderInlined2(ctx, nodes, opts) {
    if (!nodes[1] || nodes[2]) return;
    if (ops_exports.hasBranching(nodes[1], 6)) return;
    return renderMoveAndChildrenOf2(ctx, nodes[0], {
      parentPath: opts.parentPath,
      isMainline: opts.isMainline,
      inline: nodes[1]
    });
  }
  function renderLines2(ctx, nodes, opts) {
    return (0, import_snabbdom31.h)("lines", nodes.map((n) => {
      return retroLine(ctx, n, opts) || (0, import_snabbdom31.h)("line", renderMoveAndChildrenOf2(ctx, n, {
        parentPath: opts.parentPath,
        isMainline: false,
        withIndex: true,
        truncate: n.comp && !path_exports.contains(ctx.ctrl.path, opts.parentPath + n.id) ? 3 : void 0
      }));
    }));
  }
  function renderMoveAndChildrenOf2(ctx, node2, opts) {
    const path = opts.parentPath + node2.id, comments = renderInlineCommentsOf(ctx, node2);
    if (opts.truncate === 0) return [
      (0, import_snabbdom31.h)("move", { attrs: { p: path } }, "[...]")
    ];
    return [renderMoveOf2(ctx, node2, opts)].concat(comments).concat(opts.inline ? renderInline2(ctx, opts.inline, opts) : null).concat(renderChildrenOf2(ctx, node2, {
      parentPath: path,
      isMainline: opts.isMainline,
      truncate: opts.truncate ? opts.truncate - 1 : void 0,
      withIndex: !!comments[0]
    }) || []);
  }
  function renderInline2(ctx, node2, opts) {
    return (0, import_snabbdom31.h)("inline", renderMoveAndChildrenOf2(ctx, node2, {
      withIndex: true,
      parentPath: opts.parentPath,
      isMainline: false
    }));
  }
  function renderMoveOf2(ctx, node2, opts) {
    const path = opts.parentPath + node2.id, content = [
      opts.withIndex || (node2.displayPly ? node2.displayPly : node2.ply) & 1 ? renderIndex(node2.displayPly ? node2.displayPly : node2.ply, true) : null,
      node2.alg || node2.san
    ];
    if (node2.glyphs) renderGlyphs(node2.glyphs).forEach((g) => content.push(g));
    return (0, import_snabbdom31.h)("move", {
      attrs: { p: path },
      class: nodeClasses(ctx, path)
    }, content);
  }
  function inlineView_default(ctrl14) {
    const root2 = ctrl14.tree.root;
    const ctx = {
      ctrl: ctrl14,
      truncateComments: false,
      showComputer: ctrl14.showComputer() && !ctrl14.retro,
      showGlyphs: !!ctrl14.study || ctrl14.showComputer(),
      showEval: !!ctrl14.study || ctrl14.showComputer(),
      currentPath: findCurrentPath(ctrl14)
    };
    const commentTags = renderInlineCommentsOf(ctx, root2);
    return (0, import_snabbdom31.h)("div.tview2.tview2-inline", {
      hook: mainHook(ctrl14)
    }, [
      ...commentTags,
      ...renderChildrenOf2(ctx, root2, {
        parentPath: "",
        isMainline: true
      }) || []
    ]);
  }

  // ../lidraughts/ui/analyse/src/treeView/treeView.ts
  init_common();
  init_throttle();
  init_storage();
  function ctrl13(initialValue = "column") {
    const value = storedProp("treeView", initialValue);
    function inline() {
      return value() === "inline";
    }
    function set(i) {
      value(i ? "inline" : "column");
    }
    return {
      get: value,
      set,
      toggle() {
        set(!inline());
      },
      inline
    };
  }
  function render2(ctrl14, concealOf) {
    return ctrl14.treeView.inline() || window.lidraughts.isCol1() ? inlineView_default(ctrl14) : columnView_default(ctrl14, concealOf);
  }
  function nodeClasses(ctx, path) {
    var alternatives = false;
    if (ctx.ctrl.data.puzzleEditor) {
      const pathNode = ctx.ctrl.tree.nodeAtPath(path);
      if (pathNode && pathNode.missingAlts && pathNode.missingAlts.length > 0)
        alternatives = true;
    }
    return {
      active: path === ctx.ctrl.path,
      first: ctx.ctrl.data.puzzleEditor && path.length == 2,
      alts: alternatives,
      notbest: ctx.ctrl.markNotBestMove(path),
      "context-menu": path === ctx.ctrl.contextMenuPath,
      current: path === ctx.currentPath,
      nongame: !ctx.currentPath && !!ctx.ctrl.gamePath && path_exports.contains(path, ctx.ctrl.gamePath) && path !== ctx.ctrl.gamePath
    };
  }
  function findCurrentPath(c) {
    return !c.synthetic && playable(c.data) && c.initialPath || c.retro && c.retro.current() && c.retro.current().prev.path || c.study && c.study.data.chapter.relay && c.study.data.chapter.relay.path;
  }
  function renderInlineCommentsOf(ctx, node2) {
    if (!ctx.ctrl.showComments || empty(node2.comments)) return [];
    return node2.comments.map((comment) => {
      if (comment.by === "lidraughts" && !ctx.showComputer) return;
      const commentAuthor = authorText(comment.by);
      const by = node2.comments[1] || ctx.ctrl.study && comment.by != "lidraughts" && commentAuthor.toLowerCase() != ctx.ctrl.study.data.ownerId.toLowerCase() ? `<span class="by">${commentAuthor}</span>` : "", truncated = truncateComment(comment.text, 300, ctx);
      return (0, import_snabbdom32.h)("comment", {
        hook: innerHTML(truncated, (text) => by + enrichText(text))
      });
    }).filter(nonEmpty);
  }
  function truncateComment(text, len, ctx) {
    return ctx.truncateComments && text.length > len ? text.slice(0, len - 10) + " [...]" : text;
  }
  function mainHook(ctrl14) {
    return {
      insert: (vnode) => {
        const el = vnode.elm;
        if (ctrl14.path !== "") autoScroll(ctrl14, el);
        el.oncontextmenu = (e) => {
          const path = eventPath(e);
          if (path !== null) contextMenu_default(e, {
            path,
            root: ctrl14
          });
          ctrl14.redraw();
          return false;
        };
        el.addEventListener("mousedown", (e) => {
          if (defined(e.button) && e.button !== 0) return;
          const path = eventPath(e);
          if (path) ctrl14.userJump(path);
          ctrl14.redraw();
        });
      },
      postpatch: (_, vnode) => {
        if (ctrl14.autoScrollRequested) {
          autoScroll(ctrl14, vnode.elm);
          ctrl14.autoScrollRequested = false;
        }
      }
    };
  }
  function retroLine(ctx, node2, opts) {
    return node2.comp && ctx.ctrl.retro && ctx.ctrl.retro.hideComputerLine(node2, opts.parentPath) ? (0, import_snabbdom32.h)("line", ctx.ctrl.trans.noarg("learnFromThisMistake")) : void 0;
  }
  function eventPath(e) {
    return e.target.getAttribute("p") || e.target.parentNode.getAttribute("p");
  }
  var autoScroll = throttle(200, (ctrl14, el) => {
    const cont2 = el.parentNode;
    if (!cont2) return;
    const target = el.querySelector(".active");
    if (!target) {
      cont2.scrollTop = ctrl14.path ? 99999 : 0;
      return;
    }
    cont2.scrollTop = target.offsetTop - cont2.offsetHeight / 2 + target.offsetHeight;
  });
  function nonEmpty(x) {
    return !!x;
  }

  // ../lidraughts/ui/analyse/src/ctrl.ts
  var li4 = window.lidraughts;
  var AnalyseCtrl = class {
    constructor(opts, redraw) {
      this.opts = opts;
      this.redraw = redraw;
      this.autoScrollRequested = false;
      this.redirecting = false;
      this.onMainline = true;
      this.showComments = true;
      // whether to display comments in the move tree
      this.showAutoShapes = storedProp("show-auto-shapes", true);
      this.showGauge = storedProp("show-gauge", true);
      this.showComputer = storedProp("show-computer", true);
      this.keyboardHelp = location.hash === "#keyboard";
      this.threatMode = prop(false);
      this.cgVersion = {
        js: 1,
        // increment to recreate draughtsground
        dom: 1
      };
      this.setPath = (path) => {
        this.path = path;
        this.nodeList = this.tree.getNodeList(path);
        this.node = ops_exports.last(this.nodeList);
        this.mainline = ops_exports.mainlineNodeList(this.tree.root);
        this.onMainline = this.tree.pathIsMainline(path);
      };
      this.setBookmark = (index) => {
        const bookmarkData = this.study ? [this.study.data.id, this.study.currentChapter().id] : [];
        li4.storage.set("analysis.bookmark." + index, [this.path].concat(bookmarkData).join(" "));
      };
      this.restoreBookmark = (index) => {
        var bookmarkStorage = li4.storage.make("analysis.bookmark." + index), storedBookmark = bookmarkStorage.get();
        if (!storedBookmark) return;
        const pieces = storedBookmark.split(" ");
        if (this.study && pieces.length > 2 && this.study.data.id === pieces[1] && this.study.currentChapter().id !== pieces[2] && this.study.chapters.get(pieces[2])) {
          this.study.setChapter(pieces[2], false, pieces[0]);
        } else if (this.tree.longestValidPath(pieces[0]) === pieces[0]) {
          if (this.canJumpTo(pieces[0])) {
            this.userJump(pieces[0]);
            this.redraw();
          }
        }
      };
      this.flip = () => {
        this.flipped = !this.flipped;
        this.draughtsground.set({
          orientation: this.bottomColor()
        });
        if (this.retro) {
          this.retro = void 0;
          this.toggleRetro();
        }
        if (this.practice) this.restartPractice();
        this.redraw();
      };
      this.bottomIsWhite = () => this.bottomColor() === "white";
      this.getDests = throttle(800, () => {
        const gamebook = this.gamebookPlay();
        if (this.embed && gamebook && !defined(this.node.dests)) {
          let dests = calcDests(this.node.fen, this.data.game.variant);
          if (dests.length > 1 && dests[0] === "#") {
            const nextUci = gamebook.nextUci();
            if (nextUci && nextUci.length >= 4) {
              this.node.captLen = nextUci.length / 2 - 1;
              dests = "#" + this.node.captLen.toString() + dests.substr(2);
            }
          }
          setTimeout(() => this.addDests(dests, this.path), 1);
        } else if (!this.embed && this.missingDests() && (this.node.destreq || 0) < 3) {
          if (defined(this.node.dests) && this.missingFullCaptureDests()) {
            this.node.dests = void 0;
          }
          const dests = {
            variant: this.data.game.variant.key,
            fen: this.node.fen,
            path: this.path
          };
          if (this.data.pref.fullCapture) dests.fullCapture = this.fullCapture();
          this.socket.sendAnaDests(dests, this.data.puzzleEditor);
          this.node.destreq = (this.node.destreq || 0) + 1;
          this.initDests = true;
        }
      });
      this.sound = li4.sound ? {
        move: throttle(50, li4.sound.move),
        capture: throttle(50, li4.sound.capture),
        check: throttle(50, li4.sound.check)
      } : {
        move: $.noop,
        capture: $.noop,
        check: $.noop
      };
      this.onChange = throttle(300, () => {
        li4.pubsub.emit("analysis.change", this.node.fen, this.path, this.onMainline ? this.node.displayPly ? this.node.displayPly : this.node.ply : false);
      });
      this.updateHref = li4.debounce(() => {
        if (!this.opts.study) window.history.replaceState(null, "", "#" + this.node.ply);
      }, 750);
      this.playedLastMoveMyself = () => !!this.justPlayed && !!this.node.uci && this.node.uci.substr(this.node.uci.length - 4, 2) === this.justPlayed;
      this.userJump = (path) => {
        this.autoplay.stop();
        this.withCg((cg) => cg.selectSquare(null));
        if (this.practice) {
          const prev2 = this.path;
          this.practice.preUserJump(prev2, path);
          this.jump(path);
          this.practice.postUserJump(prev2, this.path);
        } else this.jump(path);
      };
      this.jumpToCurrentPath = () => {
        var currentPath = findCurrentPath(this);
        if (currentPath && this.canJumpTo(currentPath)) {
          this.userJump(currentPath);
          this.redraw();
        }
      };
      this.jumpToMain = (ply) => {
        this.userJump(this.mainlinePathToPly(ply));
      };
      this.jumpToIndex = (index) => {
        this.jumpToMain(index + 1 + this.tree.root.ply);
      };
      this.userMove = (orig, dest, capture) => {
        this.justDropped = void 0;
        this.sound[capture ? "capture" : "move"]();
        if (!this.embed && this.fullCapture() && this.node.destsUci) {
          const uci = this.node.destsUci.find((u) => u.slice(0, 2) === orig && u.slice(-2) === dest);
          if (uci) {
            this.justPlayed = uci.substr(uci.length - 4, 2);
            this.sendMove(orig, dest, capture, uci);
            return;
          }
        }
        this.justPlayed = orig;
        this.sendMove(orig, dest, capture);
      };
      this.sendMove = (orig, dest, capture, uci) => {
        const move3 = {
          orig,
          dest,
          variant: this.data.game.variant.key,
          fen: this.node.fen,
          path: this.path
        };
        if (capture) this.justCaptured = capture;
        if (uci) move3.uci = uci;
        if (this.practice) this.practice.onUserMove();
        if (this.studyPractice) this.studyPractice.onUserMove();
        if (this.embed && this.gamebookPlay()) {
          this.gamebookMove(orig, dest, capture);
        } else {
          if (this.data.pref.fullCapture) move3.fullCapture = this.fullCapture();
          this.socket.sendAnaMove(move3, this.data.puzzleEditor);
          this.preparePremoving();
        }
        this.redraw();
      };
      this.onPremoveSet = () => {
        if (this.study) this.study.onPremoveSet();
      };
      this.setAutoShapes = () => {
        this.withCg((cg) => cg.setAutoShapes(compute(this)));
      };
      this.onNewCeval = (ev, path, isThreat) => {
        this.tree.updateAt(path, (node2) => {
          if (node2.fen !== ev.fen && !isThreat) return;
          if (isThreat) {
            if (!node2.threat || isEvalBetter(ev, node2.threat) || node2.threat.maxDepth < ev.maxDepth)
              node2.threat = ev;
          } else if (isEvalBetter(ev, node2.ceval)) node2.ceval = ev;
          else if (node2.ceval && ev.maxDepth > node2.ceval.maxDepth) node2.ceval.maxDepth = ev.maxDepth;
          if (path === this.path) {
            this.setAutoShapes();
            if (!isThreat) {
              if (this.retro) this.retro.onCeval();
              if (this.practice) this.practice.onCeval();
              if (this.studyPractice) this.studyPractice.onCeval();
              this.evalCache.onCeval();
              if (ev.cloud && ev.depth >= this.ceval.effectiveMaxDepth()) this.ceval.stop();
            }
            this.redraw();
          }
        });
      };
      this.startCeval = throttle(800, () => {
        if (this.ceval.enabled()) {
          if (this.canUseCeval()) {
            const ghostEnd = this.nodeList.length && this.node.displayPly && this.node.displayPly !== this.node.ply;
            const path = ghostEnd ? this.path.slice(2) : this.path;
            const nodeList = ghostEnd ? this.nodeList.slice(1) : this.nodeList;
            const forceMaxDepth = !!(this.retro || this.practice || this.studyPractice);
            this.ceval.start(path, nodeList, this.threatMode(), forceMaxDepth, false);
            this.evalCache.fetch(path, forceMaxDepth ? 1 : parseInt(this.ceval.multiPv()));
            if (window.lidraughts.frisianAnalyse) window.lidraughts.frisianAnalyse(nodeList.slice(1).map((n) => ({ uci: n.uci || "", san: n.san || "" })));
          } else this.ceval.stop();
        }
      });
      this.toggleCeval = () => {
        if (!this.showComputer()) return;
        this.ceval.toggle();
        this.setAutoShapes();
        this.startCeval();
        if (!this.ceval.enabled()) {
          this.threatMode(false);
          if (this.practice) this.togglePractice();
        }
        this.redraw();
      };
      this.toggleThreatMode = () => {
        if (this.node.displayPly && this.node.displayPly !== this.node.ply) return;
        if (!this.ceval.enabled()) this.ceval.toggle();
        if (!this.ceval.enabled()) return;
        this.threatMode(!this.threatMode());
        if (this.threatMode() && this.practice) this.togglePractice();
        this.setAutoShapes();
        this.startCeval();
        this.redraw();
      };
      this.disableThreatMode = () => {
        return !!this.practice;
      };
      this.mandatoryCeval = () => {
        return !!this.studyPractice;
      };
      this.cevalSetMultiPv = (v) => {
        this.ceval.multiPv(v);
        this.tree.removeCeval();
        this.cevalReset();
      };
      this.cevalSetThreads = (v) => {
        this.ceval.threads(v);
        this.cevalReset();
      };
      this.cevalSetHashSize = (v) => {
        this.ceval.hashSize(v);
        this.cevalReset();
      };
      this.cevalSetInfinite = (v) => {
        this.ceval.infinite(v);
        this.cevalReset();
      };
      this.hasFullComputerAnalysis = () => {
        return this.isFullAnalysis(this.mainline);
      };
      this.toggleAutoShapes = (v) => {
        this.showAutoShapes(v);
        this.resetAutoShapes();
      };
      this.toggleGauge = () => {
        this.showGauge(!this.showGauge());
      };
      this.toggleComputer = () => {
        if (this.ceval.enabled()) this.toggleCeval();
        const value = !this.showComputer();
        this.showComputer(value);
        if (!value && this.practice) this.togglePractice();
        this.onToggleComputer();
        li4.pubsub.emit("analysis.comp.toggle", value);
      };
      this.canEvalGet = (node2) => this.opts.study || node2.ply < 15;
      this.toggleRetro = () => {
        if (this.retro) this.retro = void 0;
        else {
          this.retro = make5(this);
          if (this.practice) this.togglePractice();
          if (this.explorer.enabled()) this.toggleExplorer();
        }
        this.setAutoShapes();
      };
      this.toggleExplorer = () => {
        if (this.practice) this.togglePractice();
        this.explorer.toggle();
      };
      this.practiceDepth = () => {
        const v = this.data.game.variant.key;
        const baseDepth = v === "antidraughts" ? 8 : 20;
        const pieceCount2 = pieceCount(this.node.fen);
        if (pieceCount2 <= 5) {
          if (v === "antidraughts") return baseDepth + 2;
          else if (v === "frisian" || v === "frysk") return baseDepth + 8;
          return baseDepth + 5;
        } else if (pieceCount2 <= 10) {
          if (v === "antidraughts") return baseDepth + 1;
          else if (v === "frisian" || v === "frysk") return baseDepth + 5;
          return baseDepth + 3;
        }
        return baseDepth;
      };
      this.togglePractice = () => {
        if (this.practice || !this.ceval.possible) this.practice = void 0;
        else {
          if (this.retro) this.toggleRetro();
          if (this.explorer.enabled()) this.toggleExplorer();
          this.practice = make6(this, this.practiceDepth);
        }
        this.setAutoShapes();
      };
      this.gamebookPlay = () => {
        return this.study && this.study.gamebookPlay();
      };
      this.isGamebook = () => !!(this.study && this.study.data.chapter.gamebook);
      this.data = opts.data;
      this.element = opts.element;
      this.embed = opts.embed;
      this.trans = opts.trans;
      this.treeView = ctrl13(opts.embed ? "inline" : "column");
      this.flipped = this.data.puzzleEditor;
      if (this.data.forecast) this.forecast = make2(this.data.forecast, this.data, redraw);
      if (li4.AnalyseNVUI) this.nvui = li4.AnalyseNVUI(redraw);
      this.instanciateEvalCache();
      this.initialize(this.data, false);
      this.instanciateCeval();
      this.initialPath = path_exports.root;
      if (opts.initialPly) {
        const loc = window.location, intHash = loc.hash === "#last" ? this.tree.lastPly(true) : parseInt(loc.hash.substr(1)), plyStr = opts.initialPly === "url" ? intHash || "" : opts.initialPly;
        if (intHash) window.history.pushState("", document.title, loc.pathname + loc.search);
        const mainline = ops_exports.mainlineNodeList(this.tree.root);
        if (plyStr === "last") this.initialPath = path_exports.fromNodeList(mainline);
        else {
          const ply = parseInt(plyStr);
          if (ply) this.initialPath = ops_exports.takePathWhile(mainline, (n) => (n.displayPly ? n.displayPly : n.ply) <= ply);
        }
      }
      this.setPath(this.initialPath);
      if (this.forecast && this.data.game.turns) {
        if (!this.initialPath) {
          this.initialPath = ops_exports.takePathWhile(this.mainline, (n) => n.ply <= this.data.game.turns);
        }
        const gameNodeList = this.tree.getNodeList(this.initialPath);
        const skipNodes = this.tree.getCurrentNodesAfterPly(gameNodeList, this.mainline, this.data.game.turns);
        let skipSteps = 0;
        for (const skipNode of skipNodes) {
          skipSteps += skipNode.uci ? (skipNode.uci.length - 2) / 2 : 1;
        }
        this.forecast.skipSteps = skipSteps;
      }
      this.study = opts.study ? studyCtrl_default(opts.study, this, (opts.tagTypes || "").split(","), opts.practice, opts.relay) : void 0;
      this.studyPractice = this.study ? this.study.practice : void 0;
      this.showGround(void 0, this.initDests);
      this.onToggleComputer();
      this.startCeval();
      this.explorer.setNode();
      if (location.hash === "#practice" || this.study && this.study.data.chapter.practice) this.togglePractice();
      else if (location.hash === "#menu") li4.requestIdleCallback(this.actionMenu.toggle);
      bind2(this);
      li4.pubsub.on("jump", (ply) => {
        this.jumpToMain(parseInt(ply));
        this.redraw();
      });
      li4.pubsub.on("sound_set", (set) => {
        if (!this.music && set === "music")
          li4.loadScript("javascripts/music/replay.js").then(() => {
            this.music = window.lidraughtsReplayMusic();
          });
        if (this.music && set !== "music") this.music = null;
      });
      li4.pubsub.on("analysis.change.trigger", this.onChange);
      li4.pubsub.on("analysis.chart.click", (index) => {
        this.jumpToIndex(index);
        this.redraw();
      });
      li4.sound && setup();
    }
    initialize(data, merge3) {
      this.data = data;
      this.synthetic = data.game.id === "synthetic";
      this.ongoing = !this.synthetic && playable(data);
      const prevTree = merge3 && this.tree.root;
      this.tree = build(ops_exports.reconstruct(this.data.treeParts, this.coordSystem()));
      if (prevTree) this.tree.merge(prevTree);
      this.actionMenu = new Ctrl();
      this.autoplay = new Autoplay(this);
      if (this.socket) this.socket.clearCache();
      else this.socket = make(this.opts.socketSend, this);
      this.explorer = explorerCtrl_default(this, this.opts.explorer, this.explorer ? this.explorer.allowed() : !this.embed);
      this.gamePath = this.synthetic || this.ongoing ? void 0 : path_exports.fromNodeList(ops_exports.mainlineNodeList(this.tree.root));
      this.fork = make4(this);
    }
    topColor() {
      return opposite(this.bottomColor());
    }
    bottomColor() {
      return this.flipped ? opposite(this.data.orientation) : this.data.orientation;
    }
    getOrientation() {
      return this.bottomColor();
    }
    getNode() {
      return this.node;
    }
    getCevalNode() {
      return this.nodeList.length > 1 && this.node.displayPly && this.node.displayPly !== this.node.ply ? this.nodeList[this.nodeList.length - 2] : this.node;
    }
    turnColor() {
      return plyColor(this.node.ply);
    }
    markNotBestMove(path) {
      if (!this.showBestMoves || !this.data.analysis || !this.tree.pathIsMainline(path)) return false;
      const nbm = this.data.analysis[this.showBestMoves].nbm || [];
      const node2 = this.tree.nodeAtPath(path);
      return nbm.includes((node2.displayPly || node2.ply) - 1);
    }
    toggleBestMoves(c) {
      if (this.showBestMoves === c) this.showBestMoves = "";
      else this.showBestMoves = c;
      this.redraw();
    }
    togglePlay(delay) {
      this.autoplay.toggle(delay);
      this.actionMenu.open = false;
    }
    uciToLastMove(uci) {
      if (!uci) return;
      else return decomposeUci2(uci);
    }
    missingFullCaptureDests() {
      const isCapture = defined(this.node.captLen) && this.node.captLen > 1;
      return isCapture && !defined(this.node.destsUci) && this.fullCapture();
    }
    missingDests() {
      return !defined(this.node.dests) || this.missingFullCaptureDests();
    }
    isCapturePractice() {
      const goal = this.data.practiceGoal;
      return !!this.opts.practice && defined(goal) && (goal.result === "capture" || goal.result === "captureAll");
    }
    isCaptureAllPractice() {
      var _a;
      return !!this.opts.practice && ((_a = this.data.practiceGoal) == null ? void 0 : _a.result) === "captureAll";
    }
    fullCapture() {
      return this.data.pref.fullCapture && !(this.opts.practice && this.data.practiceGoal);
    }
    showGround(noCaptSequences = false, ignoreDests = false) {
      this.onChange();
      if (!ignoreDests && this.missingDests()) this.getDests();
      this.withCg((cg) => {
        const cgOps = this.makeCgOpts();
        cg.set(cgOps, noCaptSequences);
        this.setAutoShapes();
        if (this.node.shapes) cg.setShapes(this.node.shapes);
      });
    }
    makeCgOpts() {
      const node2 = this.node, dests = readDests(this.node.dests), captLen = readCaptureLength(this.node.dests) || this.node.captLen, color = this.turnColor(), movableColor = this.practice || this.gamebookPlay() ? this.bottomColor() : !this.embed && (dests && Object.keys(dests).length > 0) ? color : void 0, config = {
        fen: node2.fen,
        turnColor: color,
        captureLength: captLen,
        movable: this.embed && !this.gamebookPlay() ? {
          color: void 0,
          dests: {}
        } : {
          color: movableColor,
          dests: movableColor === color ? dests || {} : {},
          captureUci: this.fullCapture() && this.node.destsUci && this.node.destsUci.length ? this.node.destsUci : void 0
        },
        lastMove: this.uciToLastMove(node2.uci)
      };
      if (!dests) {
        config.turnColor = opposite(color);
        config.movable.color = color;
      }
      config.premovable = {
        enabled: config.movable.color && config.turnColor !== config.movable.color
      };
      this.cgConfig = config;
      return config;
    }
    autoScroll() {
      this.autoScrollRequested = true;
    }
    jump(path) {
      const pathChanged = path !== this.path;
      const oldPly = this.node.displayPly ? this.node.displayPly : this.node.ply;
      this.setPath(path);
      this.showGround(Math.abs(oldPly - (this.node.displayPly ? this.node.displayPly : this.node.ply)) > 1);
      if (pathChanged) {
        const playedMyself = this.playedLastMoveMyself();
        if (this.study) this.study.setPath(path, this.node, playedMyself);
        if (!this.node.uci) this.sound.move();
        else if (!playedMyself) {
          if (this.node.san.includes("x")) this.sound.capture();
          else this.sound.move();
        }
        this.threatMode(false);
        this.ceval.stop();
        this.startCeval();
        const mergedNodes = this.node.mergedNodes, prevSan = playedMyself && mergedNodes && mergedNodes.length > 1 && mergedNodes[mergedNodes.length - 2].san, captSan = prevSan ? prevSan.indexOf("x") : -1, captKey = prevSan && captSan !== -1 ? prevSan.slice(captSan + 1) : void 0;
        node(this.node, captKey, this.isAlgebraic());
      }
      this.justPlayed = this.justDropped = this.justCaptured = void 0;
      this.explorer.setNode();
      this.updateHref();
      this.autoScroll();
      if (pathChanged) {
        if (this.retro) this.retro.onJump();
        if (this.practice) this.practice.onJump();
        if (this.study) this.study.onJump();
      }
      if (this.music) this.music.jump(this.node);
      li4.pubsub.emit("ply", this.node.ply);
    }
    canJumpTo(path) {
      return !this.study || this.study.canJumpTo(path);
    }
    userJumpIfCan(path) {
      if (this.canJumpTo(path)) this.userJump(path);
    }
    mainlinePathToPly(ply) {
      return ops_exports.takePathWhile(this.mainline, (n) => (n.displayPly ? n.displayPly : n.ply) <= ply);
    }
    jumpToGlyphSymbol(color, symbol) {
      const node2 = nextGlyphSymbol(color, symbol, this.mainline, this.node.ply);
      if (node2) this.jumpToMain(node2.ply);
      this.redraw();
    }
    reloadData(data, merge3) {
      if (data.puzzleEditor === void 0)
        data.puzzleEditor = this.data.puzzleEditor;
      this.initialize(data, merge3);
      this.redirecting = false;
      this.setPath(path_exports.root);
      this.instanciateCeval();
      this.instanciateEvalCache();
      this.cgVersion.js++;
    }
    changePdn(pdn) {
      this.redirecting = true;
      $.ajax({
        url: "/analysis/pdn",
        method: "post",
        data: { pdn },
        success: (data) => {
          this.reloadData(data, false);
          this.userJump(this.mainlinePathToPly(this.tree.lastPly()));
          this.redraw();
        },
        error: (error) => {
          console.log(error);
          this.redirecting = false;
          this.redraw();
        }
      });
    }
    isAlgebraic() {
      return this.data.pref.coordSystem === 1 && this.data.game.variant.board.key === "64";
    }
    coordSystem() {
      return this.isAlgebraic() ? 1 : 0;
    }
    changeFen(fen) {
      this.redirecting = true;
      if (window.lidraughts.importFen) {
        window.lidraughts.importFen(fen);
        return;
      }
      const cleanFen = fenFromTag(fen);
      window.location.href = "/analysis/" + (this.data.puzzleEditor ? "puzzle/" : "") + this.data.game.variant.key + "/" + encodeURIComponent(cleanFen).replace(/%20/g, "_").replace(/%2F/g, "/");
    }
    moreCaptures(boardFen) {
      const fenParts = this.node.fen.split(":");
      var fen = this.node.fen[0] + ":" + boardFen;
      if (fenParts.length > 3) fen += ":" + fenParts.slice(3).join(":");
      const dests = calcDests(fen, this.data.game.variant);
      return dests.length > 1 && dests[0] === "#";
    }
    gamebookMove(orig, dest, capture) {
      const gamebook = this.gamebookPlay();
      if (!gamebook) return;
      const ghosts = countGhosts(this.node.fen), uci = ghosts == 0 || !this.node.uci ? orig + dest : this.node.uci + dest, boardFen = this.draughtsground.getFen(), continueCapture = capture && this.moreCaptures(boardFen), nextColor = continueCapture ? this.node.fen[0] : this.node.fen[0] == "W" ? "B" : "W", nextFen = nextColor + ":" + boardFen;
      let treeNode = continueCapture ? ghosts === 0 ? gamebook.peekChild() : this.node : gamebook.tryJump(uci, nextFen);
      if (treeNode) {
        if (this.node.captLen && (ghosts != 0 || this.node.captLen > 1)) {
          treeNode = ops_exports.copyNode(treeNode);
          treeNode.uci = uci.substr(uci.length - 4);
          if (treeNode.san) {
            const capt = treeNode.san.indexOf("x");
            if (capt !== -1) {
              if (!ghosts)
                treeNode.san = treeNode.san.substr(0, capt + 1) + parseInt(uci.substr(uci.length - 2, 2)).toString();
              else
                treeNode.san = treeNode.san.substr(capt + 1) + "x" + parseInt(uci.substr(uci.length - 2, 2)).toString();
            }
          }
          if (!ghosts) {
            treeNode.id = treeNode.id.substr(0, 1) + key2id(dest);
            treeNode.comments = void 0;
          } else
            treeNode.id = treeNode.id.substr(1, 1) + key2id(dest);
          treeNode.captLen = this.node.captLen - 1;
          if (!treeNode.captLen) {
            treeNode.ply = this.node.ply + 1;
            treeNode.displayPly = treeNode.ply;
          } else {
            treeNode.ply = this.node.ply;
            treeNode.displayPly = treeNode.ply + 1;
            treeNode.shapes = void 0;
          }
          const sideToMove = treeNode.captLen ? this.node.fen[0] : this.node.fen[0] == "W" ? "B" : "W";
          const fenParts = treeNode.fen.split(":");
          treeNode.fen = sideToMove + ":" + boardFen;
          if (fenParts.length > 3)
            treeNode.fen += ":" + fenParts.slice(3).join(":");
          if (treeNode.captLen > 0) {
            treeNode.dests = calcDests(treeNode.fen, this.data.game.variant);
            treeNode.dests = "#" + treeNode.captLen.toString() + treeNode.dests.substr(2);
          } else
            treeNode.dests = void 0;
        }
        if (!treeNode.dests) {
          treeNode.dests = calcDests(treeNode.fen, this.data.game.variant);
          if (treeNode.dests.length > 1 && treeNode.dests[0] === "#") {
            const nextChild = gamebook.peekNextChild();
            if (nextChild && nextChild.uci && nextChild.uci.length > 4) {
              treeNode.captLen = nextChild.uci.length / 2 - 1;
              treeNode.dests = "#" + treeNode.captLen.toString() + treeNode.dests.substr(2);
            }
          }
        }
        this.addNode(treeNode, this.path);
      }
    }
    preparePremoving() {
      this.draughtsground.set({
        //turnColor: this.draughtsground.state.movable.color as cg.Color,
        turnColor: opposite(this.draughtsground.state.turnColor),
        movable: {
          //color: opposite(this.draughtsground.state.movable.color as cg.Color)
          color: this.draughtsground.state.turnColor
        },
        premovable: {
          enabled: true
        }
      });
    }
    setAlternatives(node2, parent) {
      if (node2.uci && node2.uci.length >= 6 && countGhosts(node2.fen) === 0) {
        if (parent.alternatives && parent.alternatives.length > 1) {
          const alts = new Array();
          for (const alt of parent.alternatives) {
            if (fenCompare(node2.fen.slice(0, 2) + alt.fen, node2.fen) && !parent.children.find((c) => fenCompare(node2.fen, c.fen) && alt.uci === c.uci)) {
              alts.push(alt);
            }
          }
          for (const c of parent.children)
            if (fenCompare(node2.fen, c.fen))
              c.missingAlts = alts;
        }
      }
    }
    addNode(node2, path) {
      const newPath = this.tree.addNode(node2, path, this.data.puzzleEditor, this.coordSystem());
      if (!newPath) {
        console.log("Can't addNode", node2, path);
        return this.redraw();
      }
      this.jump(newPath);
      if (this.data.puzzleEditor && this.nodeList.length > 1)
        this.setAlternatives(this.node, this.nodeList[this.nodeList.length - 2]);
      this.redraw();
      this.draughtsground.playPremove();
    }
    addDests(dests, path, opening2, alternatives, destsUci) {
      const node2 = this.tree.addDests(dests, path, opening2, alternatives, destsUci);
      if (path === this.path) {
        this.showGround();
        if (this.gameOver()) {
          this.ceval.stop();
          if (this.retro) this.retro.onCeval();
          if (this.practice || this.studyPractice) {
            if (this.practice) this.practice.onCeval();
            if (this.studyPractice) this.studyPractice.onCeval();
          }
          this.redraw();
        }
      }
      if (this.data.puzzleEditor && node2 && node2.alternatives && node2.alternatives.length > 1 && node2.children.length > 0) {
        node2.children.forEach((child) => this.setAlternatives(child, node2));
        this.redraw();
      }
      this.withCg((cg) => cg.playPremove());
    }
    deleteNode(path) {
      const node2 = this.tree.nodeAtPath(path);
      if (!node2) return;
      const count = ops_exports.countChildrenAndComments(node2);
      if ((count.nodes >= 10 || count.comments > 0) && !confirm(
        "Delete " + plural("move", count.nodes) + (count.comments ? " and " + plural("comment", count.comments) : "") + "?"
      )) return;
      this.tree.deleteNodeAt(path);
      if (this.data.puzzleEditor && this.nodeList.length > 1) {
        const parent = this.tree.nodeAtPath(path_exports.init(path));
        if (parent)
          this.setAlternatives(node2, parent);
      }
      if (path_exports.contains(this.path, path)) this.userJump(path_exports.init(path));
      else this.jump(this.path);
      if (this.study) this.study.deleteNode(path);
      if (this.studyPractice) this.studyPractice.onCeval();
    }
    generatePuzzleJson() {
      const nodesUci = new Array();
      ops_exports.allVariationsNodeList(this.tree.root).map((variation) => ops_exports.expandMergedNodes(variation)).forEach(
        (moves) => {
          const movesUci = new Array();
          for (const move3 of moves) {
            const uci = move3.uci;
            if (uci && uci.length > 0) {
              if (uci.length > 4 && movesUci.length) {
                for (let i = 0; i + 4 <= uci.length; i += 2) {
                  movesUci.push(uci.slice(i, i + 4));
                }
              } else {
                movesUci.push(uci);
              }
            }
          }
          nodesUci.push(movesUci);
        }
      );
      return JSON.stringify({
        category: "Puzzles",
        last_pos: this.tree.root.fen,
        last_move: nodesUci[0][0],
        move_list: nodesUci.map((variation) => variation.slice(1)),
        game_id: "custom"
      });
    }
    expandVariations(path) {
      const node2 = this.tree.nodeAtPath(path);
      if (!this.data.puzzleEditor || !node2 || !node2.missingAlts || node2.missingAlts.length == 0) return;
      const parentPath = path_exports.init(path), parent = this.tree.nodeAtPath(parentPath);
      if (!parent) return;
      for (const alt of node2.missingAlts) {
        var copy = ops_exports.copyNode(node2, false, this.coordSystem());
        copy.uci = alt.uci;
        copy.children = node2.children;
        this.tree.setAmbs(copy, parent);
        this.tree.addNode(copy, parentPath, this.data.puzzleEditor, this.coordSystem());
      }
      for (const c of parent.children) {
        if (fenCompare(node2.fen, c.fen))
          c.missingAlts = [];
      }
    }
    promote(path, toMainline) {
      this.tree.promoteAt(path, toMainline);
      this.jump(path);
      if (this.study) this.study.promote(path, toMainline);
    }
    reset() {
      this.showGround();
      this.redraw();
    }
    encodeNodeFen() {
      return toggleCoordinates(this.node.fen.replace(/\s/g, "_"), this.isAlgebraic());
    }
    currentEvals() {
      const evalNode = this.getCevalNode();
      return {
        server: evalNode.eval,
        client: evalNode.ceval
      };
    }
    pickUci(compChild, nextBest) {
      if (!nextBest)
        return void 0;
      else if (!!compChild && compChild.uci && compChild.uci.length > nextBest.length && compChild.uci.slice(0, 2) === nextBest.slice(0, 2) && compChild.uci.slice(compChild.uci.length - 2) === nextBest.slice(nextBest.length - 2))
        return compChild.uci;
      else
        return nextBest;
    }
    nextNodeBest() {
      return ops_exports.withMainlineChild(this.node, (n) => n.eval ? this.pickUci(getCompChild(this.node), n.eval.best) : void 0);
    }
    instanciateCeval(failsafe = false) {
      if (this.ceval) this.ceval.destroy();
      const cfg = {
        variant: this.data.game.variant,
        possible: !this.embed && (this.synthetic || !playable(this.data)),
        emit: (ev, work) => {
          this.onNewCeval(ev, work.path, work.threatMode);
        },
        setAutoShapes: this.setAutoShapes,
        failsafe,
        onCrash: (lastError) => {
          const ceval = this.node.ceval;
          console.log("Local eval failed after depth " + (ceval && ceval.depth), lastError);
          if (this.ceval.pnaclSupported) {
            if (ceval && ceval.depth >= 20 && !ceval.retried) {
              console.log("Remain on native WASM/ASMJS for now");
              ceval.retried = true;
            } else {
              console.log("Fallback to ASMJS now");
              this.instanciateCeval(true);
              this.startCeval();
            }
          }
        },
        redraw: this.redraw
      };
      if (this.opts.study && this.opts.practice) {
        cfg.storageKeyPrefix = "practice";
        cfg.multiPvDefault = 1;
      }
      this.ceval = ctrl_default(cfg);
    }
    getCeval() {
      return this.ceval;
    }
    gameOver(node2) {
      const n = node2 || this.node;
      if (n.dests !== "") return false;
      return n.draw ? "draw" : "checkmate";
    }
    canUseCeval() {
      return !this.gameOver() && !this.node.threefold;
    }
    cevalReset() {
      this.ceval.stop();
      if (!this.ceval.enabled()) this.ceval.toggle();
      this.startCeval();
      this.redraw();
    }
    showEvalGauge() {
      return this.hasAnyComputerAnalysis() && this.showGauge() && !this.gameOver() && this.showComputer();
    }
    hasAnyComputerAnalysis() {
      return this.data.analysis ? true : this.ceval.enabled();
    }
    isFullAnalysis(nodes) {
      let count = 0;
      for (let i = 0; i < nodes.length - 2; i++) {
        const skip2 = i > 0 && nodes[i].ply === nodes[i - 1].ply;
        if (!skip2) {
          count++;
          if (count > 200) return true;
          const e = nodes[i].eval;
          if (!e || !Object.keys(e).length)
            return false;
        }
      }
      return true;
    }
    resetAutoShapes() {
      if (this.showAutoShapes()) this.setAutoShapes();
      else this.draughtsground && this.draughtsground.setAutoShapes([]);
    }
    onToggleComputer() {
      if (!this.showComputer()) {
        this.tree.removeComputerVariations();
        if (this.ceval.enabled()) this.toggleCeval();
        this.draughtsground && this.draughtsground.setAutoShapes([]);
      } else this.resetAutoShapes();
    }
    mergeAnalysisData(data) {
      if (this.study && this.study.data.chapter.id !== data.ch) return;
      this.tree.merge(data.tree);
      if (!this.showComputer()) this.tree.removeComputerVariations();
      this.data.analysis = data.analysis;
      const dataNodeList = ops_exports.mainlineNodeList(data.tree);
      if (data.analysis) data.analysis.partial = !this.isFullAnalysis(dataNodeList);
      if (data.division) this.data.game.division = data.division;
      if (this.retro) this.retro.onMergeAnalysisData();
      if (this.study) this.study.serverEval.onMergeAnalysisData();
      li4.pubsub.emit("analysis.server.progress", { game: this.data.game, analysis: data.analysis, treeParts: dataNodeList });
      this.redraw();
    }
    getChartData() {
      const d = this.data;
      return {
        analysis: d.analysis,
        game: d.game,
        player: d.player,
        opponent: d.opponent,
        treeParts: ops_exports.mainlineNodeList(this.tree.root)
      };
    }
    playUci(uci) {
      const move3 = decomposeUci2(uci);
      this.sendMove(move3[0], move3[move3.length - 1], void 0, move3.length > 2 ? uci : void 0);
    }
    explorerMove(uci) {
      this.playUci(uci);
      this.explorer.loading(true);
    }
    playBestMove() {
      const uci = this.nextNodeBest() || this.node.ceval && scan2uci(this.node.ceval.pvs[0].moves[0]);
      if (uci) this.playUci(uci);
    }
    instanciateEvalCache() {
      this.evalCache = make7({
        variant: this.data.game.variant.key,
        canGet: this.canEvalGet,
        canPut: (node2) => {
          return this.data.evalPut && this.canEvalGet(node2) && // if not in study, only put decent opening moves
          (this.opts.study || !node2.ceval.win && Math.abs(node2.ceval.cp) < 99);
        },
        getNode: () => this.node,
        send: this.opts.socketSend,
        receive: this.onNewCeval
      });
    }
    restartPractice() {
      this.practice = void 0;
      this.togglePractice();
    }
    withCg(f) {
      if (this.draughtsground && this.cgVersion.js === this.cgVersion.dom)
        return f(this.draughtsground);
    }
  };

  // ../lidraughts/ui/analyse/src/view.ts
  var import_snabbdom45 = __toESM(require_snabbdom());

  // ../lidraughts/ui/analyse/src/ground.ts
  var import_snabbdom33 = __toESM(require_snabbdom());

  // ../lidraughts/ui/draughtsground/src/api.ts
  init_fen();

  // ../lidraughts/ui/draughtsground/src/config.ts
  init_fen();
  function configure(state, config) {
    if (config.movable && config.movable.dests) state.movable.dests = void 0;
    if (config.movable && config.movable.captureUci) state.movable.captureUci = void 0;
    merge2(state, config);
    if (config.fen) {
      state.pieces = read(config.fen, boardFields(state));
      state.drawable.shapes = [];
      if (state.highlight && state.highlight.kingMoves) {
        const kingMoves = readKingMoves(config.fen);
        if (kingMoves) doSetKingMoves(state, kingMoves);
      }
    }
    if (config.hasOwnProperty("lastMove") && !config.lastMove) {
      state.lastMove = void 0;
      state.animateFrom = void 0;
    } else if (config.lastMove) {
      state.lastMove = config.lastMove;
      state.animateFrom = void 0;
    }
    if (config.captureLength !== void 0)
      state.movable.captLen = config.captureLength;
    if (state.selected)
      setSelected(state, state.selected);
    if (!state.animation.duration || state.animation.duration < 100) state.animation.enabled = false;
  }
  function setKingMoves(state, kingMoves) {
    const fields = boardFields(state);
    for (let f = 1; f <= fields; f++) {
      const key = f < 10 ? "0" + f.toString() : f.toString(), piece = state.pieces[key];
      if (piece && piece.kingMoves)
        piece.kingMoves = void 0;
    }
    doSetKingMoves(state, kingMoves);
  }
  function doSetKingMoves(state, kingMoves) {
    if (kingMoves.white.count > 0 && kingMoves.white.key) {
      const piece = state.pieces[kingMoves.white.key];
      if (piece && piece.role === "king" && piece.color === "white")
        piece.kingMoves = kingMoves.white.count;
    }
    if (kingMoves.black.count > 0 && kingMoves.black.key) {
      const piece = state.pieces[kingMoves.black.key];
      if (piece && piece.role === "king" && piece.color === "black")
        piece.kingMoves = kingMoves.black.count;
    }
  }
  function merge2(base, extend) {
    for (let key in extend) {
      if (isObject(base[key]) && isObject(extend[key])) merge2(base[key], extend[key]);
      else base[key] = extend[key];
    }
  }
  function isObject(o) {
    return typeof o === "object";
  }

  // ../lidraughts/ui/draughtsground/src/drag.ts
  init_util();

  // ../lidraughts/ui/draughtsground/src/draw.ts
  init_util();
  var brushes = ["green", "red", "blue", "yellow"];
  function start(state, e) {
    if (e.touches && e.touches.length > 1) return;
    e.stopPropagation();
    e.preventDefault();
    e.ctrlKey ? unselect(state) : cancelMove(state);
    const pos = eventPosition(e), orig = getKeyAtDomPos(pos, state.boardSize, whitePov(state), state.dom.bounds());
    if (!orig) return;
    state.drawable.current = {
      orig,
      pos,
      brush: eventBrush(e)
    };
    processDraw(state);
  }
  function processDraw(state) {
    requestAnimationFrame(() => {
      const cur = state.drawable.current;
      if (cur) {
        const mouseSq = getKeyAtDomPos(cur.pos, state.boardSize, whitePov(state), state.dom.bounds());
        if (mouseSq !== cur.mouseSq) {
          if (!mouseSq) {
            cur.prev = cur.mouseSq;
            cur.mouseSq = void 0;
          } else {
            cur.mouseSq = mouseSq;
            cur.prev = void 0;
            cur.dest = mouseSq !== cur.orig ? mouseSq : void 0;
          }
          state.dom.redrawNow();
        }
        processDraw(state);
      }
    });
  }
  function move(state, e) {
    if (state.drawable.current) state.drawable.current.pos = eventPosition(e);
  }
  function end(state) {
    const cur = state.drawable.current;
    if (cur) {
      if (cur.mouseSq) addShape(state.drawable, cur);
      cancel(state);
    }
  }
  function cancel(state) {
    if (state.drawable.current) {
      state.drawable.current = void 0;
      state.dom.redraw();
    }
  }
  function clear(state) {
    if (state.drawable.shapes.length) {
      state.drawable.shapes = [];
      state.dom.redraw();
      onChange(state.drawable);
    }
  }
  function eventBrush(e) {
    return brushes[((e.shiftKey || e.ctrlKey) && isRightButton(e) ? 1 : 0) + (e.altKey ? 2 : 0)];
  }
  function addShape(drawable, cur) {
    const sameShape = (s) => s.orig === cur.orig && s.dest === cur.dest;
    const similar = drawable.shapes.filter(sameShape)[0];
    if (similar) drawable.shapes = drawable.shapes.filter((s) => !sameShape(s));
    if (!similar || similar.brush !== cur.brush) drawable.shapes.push(cur);
    onChange(drawable);
  }
  function onChange(drawable) {
    if (drawable.onChange) drawable.onChange(drawable.shapes);
  }

  // ../lidraughts/ui/draughtsground/src/render.ts
  init_util();
  init_util();
  function render3(s) {
    const asWhite = whitePov(s), bs = s.boardSize, posToTranslate = s.dom.relative ? posToTranslateRel(bs) : posToTranslateAbs(s.dom.bounds(), bs), translate = s.dom.relative ? translateRel : translateAbs, boardEl = s.dom.elements.board, pieces = s.pieces, curAnim = s.animation.current, anims = curAnim ? curAnim.plan.anims : {}, temporaryPieces = curAnim ? curAnim.plan.captures : {}, temporaryRoles = curAnim ? curAnim.plan.tempRole : {}, curDrag = s.draggable.current, squares = computeSquareClasses(s), samePieces = {}, sameSquares = {}, movedPieces = {}, movedSquares = {}, piecesKeys = Object.keys(pieces);
    let animDoubleKey = curAnim && curAnim.lastMove && curAnim.lastMove.length > 2 && curAnim.lastMove[0] === curAnim.lastMove[curAnim.lastMove.length - 1] ? curAnim.lastMove[0] : void 0;
    let k, p, el, pieceAtKey, elPieceName, anim2, tempPiece, tempRole, pMvdset, pMvd, sMvdset, sMvd;
    el = boardEl.firstChild;
    while (el) {
      k = el.cgKey;
      if (isPieceNode(el)) {
        pieceAtKey = pieces[k];
        anim2 = anims[k];
        tempPiece = temporaryPieces[k];
        tempRole = temporaryRoles[k];
        elPieceName = el.cgPiece;
        if (el.cgDragging && (!curDrag || curDrag.orig !== k)) {
          el.classList.remove("dragging");
          translate(el, posToTranslate(key2pos(k, bs), asWhite, 0));
          el.cgDragging = false;
        }
        if (el.classList.contains("temporary") && tempPiece) {
          const fullPieceName = pieceNameOf(tempPiece) + " temporary";
          if (elPieceName !== fullPieceName)
            el.className = fullPieceName;
          samePieces[k] = true;
        } else if (pieceAtKey) {
          if (anim2 && el.cgAnimating && elPieceName === pieceNameOf(pieceAtKey)) {
            animDoubleKey = void 0;
            const pos = key2pos(k, bs);
            pos[0] += anim2[2];
            pos[1] += anim2[3];
            if (curAnim && curAnim.plan.nextPlan && curAnim.plan.nextPlan.anims[k] && !isObjectEmpty(curAnim.plan.nextPlan.anims[k])) {
              pos[0] += curAnim.plan.nextPlan.anims[k][2];
              pos[1] += curAnim.plan.nextPlan.anims[k][3];
            }
            el.classList.add("anim");
            if (tempRole) {
              el.className = el.className.replace(pieceAtKey.role, tempRole);
              el.classList.add("temprole");
            } else if (el.classList.contains("temprole")) {
              el.classList.remove("temprole");
              if (pieceAtKey.role === "king")
                el.className = el.className.replace("man", "king");
              else if (pieceAtKey.role === "man")
                el.className = el.className.replace("king", "man");
            }
            translate(el, posToTranslate(pos, asWhite, anim2[4]));
          } else if (el.cgAnimating) {
            el.cgAnimating = false;
            el.classList.remove("anim");
            if (el.classList.contains("temprole")) {
              el.classList.remove("temprole");
              if (pieceAtKey.role === "king")
                el.className = el.className.replace("man", "king");
              else if (pieceAtKey.role === "man")
                el.className = el.className.replace("king", "man");
            }
            translate(el, posToTranslate(key2pos(k, bs), asWhite, 0));
            if (s.addPieceZIndex) el.style.zIndex = posZIndex(key2pos(k, bs), asWhite);
          }
          if (elPieceName === pieceNameOf(pieceAtKey) && k !== animDoubleKey) {
            samePieces[k] = true;
          } else {
            if (movedPieces[elPieceName]) movedPieces[elPieceName].push(el);
            else movedPieces[elPieceName] = [el];
          }
        } else {
          if (movedPieces[elPieceName]) movedPieces[elPieceName].push(el);
          else movedPieces[elPieceName] = [el];
        }
      } else if (isSquareNode(el)) {
        const cn = el.className;
        if (squares[k] === cn) sameSquares[k] = true;
        else if (movedSquares[cn]) movedSquares[cn].push(el);
        else movedSquares[cn] = [el];
      }
      el = el.nextSibling;
    }
    for (const sk in squares) {
      if (!sameSquares[sk]) {
        sMvdset = movedSquares[squares[sk]];
        sMvd = sMvdset && sMvdset.pop();
        const translation = posToTranslate(key2pos(sk, bs), asWhite, 0);
        if (sMvd) {
          sMvd.cgKey = sk;
          translate(sMvd, translation);
        } else {
          const squareNode = createEl("square", squares[sk]);
          squareNode.cgKey = sk;
          translate(squareNode, translation);
          boardEl.insertBefore(squareNode, boardEl.firstChild);
        }
      }
    }
    for (const j in piecesKeys) {
      k = piecesKeys[j];
      p = pieces[k];
      anim2 = anims[k];
      tempPiece = temporaryPieces[k];
      tempRole = temporaryRoles && temporaryRoles[k];
      if (!samePieces[k] && !tempPiece) {
        pMvdset = movedPieces[pieceNameOf(p)];
        pMvd = pMvdset && pMvdset.pop();
        if (pMvd) {
          pMvd.cgKey = k;
          const pos = key2pos(k, bs);
          if (s.addPieceZIndex) pMvd.style.zIndex = posZIndex(pos, asWhite);
          let shift;
          if (anim2) {
            pMvd.cgAnimating = true;
            pMvd.classList.add("anim");
            pos[0] += anim2[2];
            pos[1] += anim2[3];
            shift = anim2[4];
            if (curAnim && curAnim.plan.nextPlan && curAnim.plan.nextPlan.anims[k] && !isObjectEmpty(curAnim.plan.nextPlan.anims[k])) {
              pos[0] += curAnim.plan.nextPlan.anims[k][2];
              pos[1] += curAnim.plan.nextPlan.anims[k][3];
            }
          } else shift = 0;
          translate(pMvd, posToTranslate(pos, asWhite, shift));
        } else {
          const pieceName = pieceNameOf(p), pieceNode = createEl("piece", pieceName), pos = key2pos(k, bs);
          pieceNode.cgPiece = pieceName;
          pieceNode.cgKey = k;
          let shift;
          if (anim2) {
            pieceNode.cgAnimating = true;
            pos[0] += anim2[2];
            pos[1] += anim2[3];
            shift = anim2[4];
            if (tempRole) {
              pieceNode.className = pieceNode.className.replace(p.role, tempRole);
              pieceNode.classList.add("temprole");
            }
          } else shift = 0;
          translate(pieceNode, posToTranslate(pos, asWhite, shift));
          if (s.addPieceZIndex) pieceNode.style.zIndex = posZIndex(pos, asWhite);
          boardEl.appendChild(pieceNode);
        }
      }
    }
    for (const i in temporaryPieces) {
      tempPiece = temporaryPieces[i];
      k = i;
      if (tempPiece && !samePieces[k]) {
        const pieceName = pieceNameOf(tempPiece) + " temporary", pieceNode = createEl("piece", pieceName), pos = key2pos(k, bs);
        pieceNode.cgPiece = pieceName;
        pieceNode.cgKey = k;
        translate(pieceNode, posToTranslate(pos, asWhite, 0));
        if (s.addPieceZIndex) pieceNode.style.zIndex = posZIndex(pos, asWhite);
        boardEl.appendChild(pieceNode);
      }
    }
    for (const i in movedPieces) removeNodes(s, movedPieces[i]);
    for (const i in movedSquares) removeNodes(s, movedSquares[i]);
  }
  function updateBounds(s) {
    if (s.dom.relative) return;
    const asWhite = whitePov(s), posToTranslate = posToTranslateAbs(s.dom.bounds(), s.boardSize);
    let el = s.dom.elements.board.firstChild;
    while (el) {
      if (isPieceNode(el) && !el.cgAnimating || isSquareNode(el) || isFieldNumber(el)) {
        translateAbs(el, posToTranslate(key2pos(el.cgKey, s.boardSize), asWhite, 0));
      }
      el = el.nextSibling;
    }
  }
  function isPieceNode(el) {
    return el.tagName === "PIECE";
  }
  function isSquareNode(el) {
    return el.tagName === "SQUARE";
  }
  function isFieldNumber(el) {
    return el.tagName === "FIELDNUMBER";
  }
  function removeNodes(s, nodes) {
    for (const i in nodes) s.dom.elements.board.removeChild(nodes[i]);
  }
  function posZIndex(pos, asWhite) {
    let z = 2 + (pos[1] - 1) * 8 + (8 - pos[0]);
    if (asWhite) z = 67 - z;
    return z + "";
  }
  function pieceNameOf(piece) {
    if (piece.role === "ghostman")
      return `${piece.color} man ghost`;
    else if (piece.role === "ghostking") {
      if (piece.kingMoves && piece.kingMoves > 0)
        return `${piece.color} king ghost king${piece.kingMoves}`;
      else
        return `${piece.color} king ghost`;
    } else if (piece.role === "king" && piece.kingMoves && piece.kingMoves > 0)
      return `${piece.color} king king${piece.kingMoves}`;
    else
      return `${piece.color} ${piece.role}`;
  }
  function computeSquareClasses(s) {
    const squares = {};
    let i, k;
    if (s.lastMove && s.highlight.lastMove) for (i in s.lastMove) {
      if (s.lastMove[i] !== s.selected)
        addSquare(squares, s.lastMove[i], "last-move");
    }
    if (s.selected) {
      addSquare(squares, s.selected, "selected");
      if (s.movable.showDests) {
        const dests = s.movable.dests && s.movable.dests[s.selected];
        if (dests) for (i in dests) {
          k = dests[i];
          addSquare(squares, k, "move-dest" + (s.pieces[k] ? " oc" : ""));
        }
        const pDests = s.premovable.dests;
        if (pDests) for (i in pDests) {
          k = pDests[i];
          addSquare(squares, k, "premove-dest" + (s.pieces[k] ? " oc" : ""));
        }
      }
    }
    const premove2 = s.premovable.current;
    if (premove2) for (i in premove2) addSquare(squares, premove2[i], "current-premove");
    else if (s.predroppable.current) addSquare(squares, s.predroppable.current.key, "current-premove");
    const o = s.exploding;
    if (o) for (i in o.keys) addSquare(squares, o.keys[i], "exploding" + o.stage);
    return squares;
  }
  function addSquare(squares, key, klass3) {
    if (squares[key]) squares[key] += " " + klass3;
    else squares[key] = klass3;
  }

  // ../lidraughts/ui/draughtsground/src/drag.ts
  function start2(s, e) {
    if (!e.isTrusted || e.button !== void 0 && e.button !== 0) return;
    if (e.touches && e.touches.length > 1) return;
    const bounds = s.dom.bounds(), bs = s.boardSize, position = eventPosition(e), orig = getKeyAtDomPos(position, bs, whitePov(s), bounds), unusedField = !orig && unusedFieldAtDomPos(position, bs, whitePov(s), bounds);
    if (!orig && !unusedField) return;
    const piece = orig && s.pieces[orig];
    const previouslySelected = s.selected;
    if (!previouslySelected && s.drawable.enabled && (s.drawable.eraseOnClick || (!piece || piece.color !== s.turnColor))) clear(s);
    if (e.cancelable !== false && (!e.touches || !s.movable.color || piece || previouslySelected || pieceCloseTo(s, position)))
      e.preventDefault();
    if (!orig) return;
    const hadPremove = !!s.premovable.current;
    const hadPredrop = !!s.predroppable.current;
    s.stats.ctrlKey = e.ctrlKey;
    if (s.selected && canMove(s, s.selected, orig)) {
      anim((state) => selectSquare(state, orig), s);
    } else {
      selectSquare(s, orig);
    }
    const stillSelected = s.selected === orig;
    const element = pieceElementByKey(s, orig);
    if (piece && element && stillSelected && isDraggable(s, orig)) {
      const squareBounds = computeSquareBounds(orig, bs, whitePov(s), bounds);
      s.draggable.current = {
        orig,
        origPos: key2pos(orig, bs),
        piece,
        rel: position,
        epos: position,
        pos: [0, 0],
        dec: s.draggable.centerPiece ? [
          position[0] - (squareBounds.left + squareBounds.width / 2),
          position[1] - (squareBounds.top + squareBounds.height / 2)
        ] : [0, 0],
        started: s.draggable.autoDistance && s.stats.dragged,
        element,
        previouslySelected,
        originTarget: e.target
      };
      element.cgDragging = true;
      element.classList.add("dragging");
      const ghost = s.dom.elements.ghost;
      if (ghost) {
        ghost.className = "ghost " + pieceNameOf(piece);
        translateAbs(ghost, posToTranslateAbs(bounds, bs)(key2pos(orig, bs), whitePov(s), 0));
      }
      processDrag(s);
    } else {
      if (hadPremove) unsetPremove(s);
      if (hadPredrop) unsetPredrop(s);
    }
    s.dom.redraw();
  }
  function pieceCloseTo(s, pos) {
    const asWhite = whitePov(s), bounds = s.dom.bounds(), radiusSq = Math.pow(bounds.width / 10, 2);
    for (let key in s.pieces) {
      const squareBounds = computeSquareBounds(key, s.boardSize, asWhite, bounds), center = [
        squareBounds.left + squareBounds.width / 2,
        squareBounds.top + squareBounds.height / 2
      ];
      if (distanceSq(center, pos) <= radiusSq) return true;
    }
    return false;
  }
  function dragNewPiece(s, piece, e, force) {
    const key = "00";
    s.pieces[key] = piece;
    s.dom.redraw();
    const position = eventPosition(e), asWhite = whitePov(s), bounds = s.dom.bounds(), squareBounds = computeSquareBounds(key, s.boardSize, asWhite, bounds);
    const rel = [
      (asWhite ? -1 : s.boardSize[0]) * squareBounds.width + bounds.left,
      (!asWhite ? s.boardSize[1] - 1 : 0) * squareBounds.height + bounds.top
    ];
    s.draggable.current = {
      orig: key,
      origPos: key2pos(key, s.boardSize),
      piece,
      rel,
      epos: position,
      pos: [position[0] - rel[0], position[1] - rel[1]],
      dec: [-squareBounds.width / 2, -squareBounds.height / 2],
      started: true,
      element: () => pieceElementByKey(s, key),
      originTarget: e.target,
      newPiece: true,
      force: !!force
    };
    processDrag(s);
  }
  function processDrag(s) {
    requestAnimationFrame(() => {
      const cur = s.draggable.current;
      if (!cur) return;
      if (s.animation.current && s.animation.current.plan.anims[cur.orig]) s.animation.current = void 0;
      const origPiece = s.pieces[cur.orig];
      if (!origPiece || !samePiece(origPiece, cur.piece)) cancel2(s);
      else {
        if (!cur.started && distanceSq(cur.epos, cur.rel) >= Math.pow(s.draggable.distance, 2)) cur.started = true;
        if (cur.started) {
          if (typeof cur.element === "function") {
            const found = cur.element();
            if (!found) return;
            found.cgDragging = true;
            found.classList.add("dragging");
            cur.element = found;
          }
          cur.pos = [
            cur.epos[0] - cur.rel[0],
            cur.epos[1] - cur.rel[1]
          ];
          const translation = posToTranslateAbs(s.dom.bounds(), s.boardSize)(cur.origPos, whitePov(s), 0);
          translation[0] += cur.pos[0] + cur.dec[0];
          translation[1] += cur.pos[1] + cur.dec[1];
          translateAbs(cur.element, translation);
        }
      }
      processDrag(s);
    });
  }
  function move2(s, e) {
    if (s.draggable.current && (!e.touches || e.touches.length < 2)) {
      s.draggable.current.epos = eventPosition(e);
    }
  }
  function end2(s, e) {
    const cur = s.draggable.current;
    if (!cur) return;
    if (e.type === "touchend" && e.cancelable !== false) e.preventDefault();
    if (e.type === "touchend" && cur && cur.originTarget !== e.target && !cur.newPiece) {
      s.draggable.current = void 0;
      return;
    }
    unsetPremove(s);
    unsetPredrop(s);
    const eventPos = eventPosition(e) || cur.epos;
    const dest = getKeyAtDomPos(eventPos, s.boardSize, whitePov(s), s.dom.bounds()), unusedField = !dest && unusedFieldAtDomPos(eventPos, s.boardSize, whitePov(s), s.dom.bounds()), isDragging = cur.started && cur.orig !== dest;
    if (dest && isDragging) {
      if (cur.newPiece) dropNewPiece(s, cur.orig, dest, cur.force);
      else {
        s.stats.ctrlKey = e.ctrlKey;
        if (anim((state) => userMove(state, cur.orig, dest), s, true)) {
          s.stats.dragged = true;
          const skipLastMove = s.animateFrom ? s.animateFrom + 1 : 1;
          if (s.movable.captLen && s.movable.captLen > (s.lastMove ? s.lastMove.length - skipLastMove : 1))
            setSelected(s, dest);
        }
      }
    } else if (cur.newPiece) {
      delete s.pieces[cur.orig];
    } else if (unusedField && isDragging) {
      unselect(s);
    } else if (s.draggable.deleteOnDropOff && !dest) {
      delete s.pieces[cur.orig];
      callUserFunction(s.events.change);
    }
    if (cur && cur.orig === cur.previouslySelected && (cur.orig === dest || !dest))
      unselect(s);
    else if (!s.selectable.enabled) unselect(s);
    removeDragElements(s);
    s.draggable.current = void 0;
    s.dom.redraw();
  }
  function cancel2(s) {
    const cur = s.draggable.current;
    if (cur) {
      if (cur.newPiece) delete s.pieces[cur.orig];
      s.draggable.current = void 0;
      unselect(s);
      removeDragElements(s);
      s.dom.redraw();
    }
  }
  function removeDragElements(s) {
    const e = s.dom.elements;
    if (e.ghost) translateAway(e.ghost);
  }
  function computeSquareBounds(key, boardSize, asWhite, bounds) {
    const pos = key2pos(key, boardSize), w = boardSize[0], h52 = boardSize[1];
    if (!asWhite) {
      pos[0] = w / 2 + 1 - pos[0];
      pos[1] = h52 + 1 - pos[1];
    }
    return {
      left: bounds.left + bounds.width * ((pos[0] - 1) * 2 + (pos[1] % 2 !== 0 ? 1 : 0)) / w,
      top: bounds.top + bounds.height * (pos[1] - 1) / h52,
      width: bounds.width / w,
      height: bounds.height / h52
    };
  }
  function pieceElementByKey(s, key) {
    let el = s.dom.elements.board.firstChild;
    while (el) {
      if (el.cgKey === key && el.tagName === "PIECE") return el;
      el = el.nextSibling;
    }
    return void 0;
  }

  // ../lidraughts/ui/draughtsground/src/explosion.ts
  function explosion(state, keys) {
    state.exploding = { stage: 1, keys };
    state.dom.redraw();
    setTimeout(() => {
      setStage(state, 2);
      setTimeout(() => setStage(state, void 0), 120);
    }, 120);
  }
  function setStage(state, stage) {
    if (state.exploding) {
      if (stage) state.exploding.stage = stage;
      else state.exploding = void 0;
      state.dom.redraw();
    }
  }

  // ../lidraughts/ui/draughtsground/src/api.ts
  function start3(state, redrawAll) {
    function toggleOrientation2() {
      toggleOrientation(state);
      redrawAll();
    }
    ;
    return {
      set(config, noCaptSequences = false) {
        if (config.orientation && config.orientation !== state.orientation) toggleOrientation2();
        if (config.fen) {
          anim((state2) => configure(state2, config), state, false, noCaptSequences);
          if (state.selected && !state.pieces[state.selected])
            state.selected = void 0;
        } else render((state2) => configure(state2, config), state);
      },
      state,
      getFen: (algebraic) => write(state.pieces, boardFields(state), algebraic),
      toggleOrientation: toggleOrientation2,
      setPieces(pieces) {
        anim((state2) => setPieces(state2, pieces), state);
      },
      selectSquare(key, force) {
        if (key) anim((state2) => selectSquare(state2, key, force), state);
        else if (state.selected) {
          unselect(state);
          state.dom.redraw();
        }
      },
      move(orig, dest, finishCapture) {
        anim((state2) => baseMove(state2, orig, dest, finishCapture), state);
      },
      newPiece(piece, key) {
        anim((state2) => baseNewPiece(state2, piece, key), state);
      },
      setKingMoves(kingMoves) {
        setKingMoves(state, kingMoves);
      },
      playPremove() {
        if (state.premovable.current) {
          const dest = state.premovable.current ? state.premovable.current[1] : "00";
          if (anim(playPremove, state)) {
            if (state.movable.captLen && state.movable.captLen > 1)
              setSelected(state, dest);
            return true;
          }
          state.dom.redraw();
        }
        return false;
      },
      playPredrop(validate) {
        if (state.predroppable.current) {
          const result = playPredrop(state, validate);
          state.dom.redraw();
          return result;
        }
        return false;
      },
      cancelPremove() {
        render(unsetPremove, state);
      },
      cancelPredrop() {
        render(unsetPredrop, state);
      },
      cancelMove() {
        render((state2) => {
          cancelMove(state2);
          cancel2(state2);
        }, state);
      },
      stop() {
        render((state2) => {
          stop(state2);
          cancel2(state2);
        }, state);
      },
      explode(keys) {
        explosion(state, keys);
      },
      setAutoShapes(shapes) {
        render((state2) => state2.drawable.autoShapes = shapes, state);
      },
      setShapes(shapes) {
        render((state2) => state2.drawable.shapes = shapes, state);
      },
      getKeyAtDomPos(pos) {
        return getKeyAtDomPos(pos, state.boardSize, whitePov(state), state.dom.bounds());
      },
      redrawAll,
      dragNewPiece(piece, event, force) {
        dragNewPiece(state, piece, event, force);
      },
      destroy() {
        stop(state);
        state.dom.unbind && state.dom.unbind();
        state.dom.destroyed = true;
      }
    };
  }

  // ../lidraughts/ui/draughtsground/src/state.ts
  init_fen();
  init_util();
  function defaults() {
    return {
      pieces: read(initial),
      boardSize: [10, 10],
      orientation: "white",
      turnColor: "white",
      coordinates: 2,
      viewOnly: false,
      disableContextMenu: false,
      resizable: true,
      addPieceZIndex: false,
      pieceKey: false,
      highlight: {
        lastMove: true,
        kingMoves: true
      },
      animation: {
        enabled: true,
        duration: 200
      },
      movable: {
        free: true,
        color: "both",
        showDests: true,
        events: {}
      },
      premovable: {
        enabled: true,
        showDests: true,
        events: {}
      },
      predroppable: {
        enabled: false,
        events: {}
      },
      draggable: {
        enabled: true,
        distance: 3,
        autoDistance: true,
        centerPiece: true,
        showGhost: true,
        deleteOnDropOff: false
      },
      dropmode: {
        active: false
      },
      selectable: {
        enabled: true
      },
      stats: {
        // on touchscreen, default to "tap-tap" moves
        // instead of drag
        dragged: !("ontouchstart" in window)
      },
      events: {},
      drawable: {
        enabled: true,
        // can draw
        visible: true,
        // can view
        eraseOnClick: true,
        shapes: [],
        autoShapes: [],
        brushes: {
          green: { key: "g", color: "#15781B", opacity: 1, lineWidth: 10 },
          red: { key: "r", color: "#882020", opacity: 1, lineWidth: 10 },
          blue: { key: "b", color: "#003088", opacity: 1, lineWidth: 10 },
          yellow: { key: "y", color: "#e68f00", opacity: 1, lineWidth: 10 },
          paleBlue: { key: "pb", color: "#003088", opacity: 0.4, lineWidth: 15 },
          paleBlue2: { key: "pb2", color: "#003088", opacity: 0.6, lineWidth: 15 },
          paleBlue3: { key: "pb3", color: "#003088", opacity: 0.3, lineWidth: 15 },
          paleBlue4: { key: "pb4", color: "#003088", opacity: 0.8, lineWidth: 15 },
          paleGreen: { key: "pg", color: "#15781B", opacity: 0.4, lineWidth: 15 },
          paleRed: { key: "pr", color: "#882020", opacity: 0.65, lineWidth: 15 },
          paleRed2: { key: "pr2", color: "#882020", opacity: 0.4, lineWidth: 8 },
          paleRed3: { key: "pr3", color: "#882020", opacity: 0.8, lineWidth: 15 },
          paleGrey: { key: "pgr", color: "#4a4a4a", opacity: 0.35, lineWidth: 15 }
        },
        pieces: {
          baseUrl: "https://lidraughts.org/assets/piece/wide/"
        },
        prevSvgHash: ""
      },
      hold: timer()
    };
  }

  // ../lidraughts/ui/draughtsground/src/wrap.ts
  init_util();
  init_util();

  // ../lidraughts/ui/draughtsground/src/svg.ts
  init_util();
  function createElement(tagName) {
    return document.createElementNS("http://www.w3.org/2000/svg", tagName);
  }
  function renderSvg(state, root2) {
    const d = state.drawable, curD = d.current, cur = curD && (curD.mouseSq || curD.prev) ? curD : void 0, arrowDests = {}, bounds = state.dom.bounds();
    d.shapes.concat(d.autoShapes).concat(cur ? [cur] : []).forEach((s) => {
      if (s.dest) arrowDests[s.dest] = (arrowDests[s.dest] || 0) + 1;
    });
    const shapes = d.shapes.concat(d.autoShapes).map((s) => {
      return {
        shape: s,
        current: false,
        hash: shapeHash(s, arrowDests, false, bounds)
      };
    });
    if (cur) {
      shapes.push({
        shape: cur,
        current: true,
        hash: shapeHash(cur, arrowDests, true, bounds)
      });
    }
    const fullHash = shapes.map((sc) => sc.hash).join("");
    if (fullHash === state.drawable.prevSvgHash) return;
    state.drawable.prevSvgHash = fullHash;
    const defsEl = root2.firstChild;
    syncDefs(d, shapes, defsEl);
    syncShapes(state, shapes, d.brushes, arrowDests, root2, defsEl);
  }
  function syncDefs(d, shapes, defsEl) {
    const brushes2 = {};
    let brush;
    shapes.forEach((s) => {
      if (s.shape.dest) {
        brush = d.brushes[s.shape.brush];
        if (s.shape.modifiers) brush = makeCustomBrush(brush, s.shape.modifiers);
        brushes2[brush.key] = brush;
      }
    });
    const keysInDom = {};
    let el = defsEl.firstChild;
    while (el) {
      keysInDom[el.getAttribute("cgKey")] = true;
      el = el.nextSibling;
    }
    for (let key in brushes2) {
      if (!keysInDom[key]) defsEl.appendChild(renderMarker(brushes2[key]));
    }
  }
  function syncShapes(state, shapes, brushes2, arrowDests, root2, defsEl) {
    const bounds = state.dom.bounds(), hashesInDom = {}, toRemove = [];
    shapes.forEach((sc) => {
      hashesInDom[sc.hash] = false;
    });
    let el = defsEl.nextSibling, elHash;
    while (el) {
      elHash = el.getAttribute("cgHash");
      if (hashesInDom.hasOwnProperty(elHash)) hashesInDom[elHash] = true;
      else toRemove.push(el);
      el = el.nextSibling;
    }
    toRemove.forEach((el2) => root2.removeChild(el2));
    shapes.forEach((sc) => {
      if (!hashesInDom[sc.hash]) root2.appendChild(renderShape(state, sc, brushes2, arrowDests, bounds, state.boardSize));
    });
  }
  function shapeHash({ orig, dest, brush, piece, modifiers }, arrowDests, current, bounds) {
    return [
      bounds.width,
      bounds.height,
      current,
      orig,
      dest,
      brush,
      dest && arrowDests[dest] > 1,
      piece && pieceHash(piece),
      modifiers && modifiersHash(modifiers)
    ].filter((x) => x).join(",");
  }
  function pieceHash(piece) {
    return [piece.color, piece.role, piece.scale].filter((x) => x).join(",");
  }
  function modifiersHash(m) {
    return "" + (m.lineWidth || "");
  }
  function renderShape(state, { shape, current, hash }, brushes2, arrowDests, bounds, boardSize) {
    let el;
    if (shape.piece) el = renderPiece(
      state.drawable.pieces.baseUrl,
      orient(key2pos(shape.orig, state.boardSize), state.orientation, boardSize),
      shape.piece,
      bounds,
      boardSize
    );
    else {
      const orig = orient(key2pos(shape.orig, state.boardSize), state.orientation, boardSize);
      if (shape.orig && shape.dest) {
        let brush = brushes2[shape.brush];
        if (shape.modifiers) brush = makeCustomBrush(brush, shape.modifiers);
        el = renderArrow(
          brush,
          orig,
          orient(key2pos(shape.dest, state.boardSize), state.orientation, boardSize),
          current,
          arrowDests[shape.dest] > 1,
          bounds,
          boardSize
        );
      } else el = renderCircle(brushes2[shape.brush], orig, current, bounds, boardSize);
    }
    el.setAttribute("cgHash", hash);
    return el;
  }
  function renderCircle(brush, pos, current, bounds, boardSize) {
    const o = pos2px(pos, bounds, boardSize), widths = circleWidth(bounds, boardSize), radius = (bounds.width + bounds.height) / (2 * (boardSize[0] + boardSize[1]));
    return setAttributes(createElement("circle"), {
      stroke: brush.color,
      "stroke-width": widths[current ? 0 : 1],
      fill: "none",
      opacity: opacity(brush, current),
      cx: o[0],
      cy: o[1],
      r: radius - widths[1] / 2
    });
  }
  function renderArrow(brush, orig, dest, current, shorten, bounds, boardSize) {
    const m = arrowMargin(bounds, shorten && !current, boardSize), a = pos2px(orig, bounds, boardSize), b = pos2px(dest, bounds, boardSize), dx = b[0] - a[0], dy = b[1] - a[1], angle = Math.atan2(dy, dx), xo = Math.cos(angle) * m, yo = Math.sin(angle) * m;
    return setAttributes(createElement("line"), {
      stroke: brush.color,
      "stroke-width": lineWidth(brush, current, bounds, boardSize),
      "stroke-linecap": "round",
      "marker-end": "url(#arrowhead-" + brush.key + ")",
      opacity: opacity(brush, current),
      x1: a[0],
      y1: a[1],
      x2: b[0] - xo,
      y2: b[1] - yo
    });
  }
  function renderPiece(baseUrl3, pos, piece, bounds, boardSize) {
    const o = pos2px(pos, bounds, boardSize), size2 = bounds.width / boardSize[0] * (piece.scale || 1), name = piece.color[0] + piece.role[0].toUpperCase();
    return setAttributes(createElement("image"), {
      className: `${piece.role} ${piece.color}`,
      x: o[0] - size2 / 2,
      y: o[1] - size2 / 2,
      width: size2,
      height: size2,
      href: baseUrl3 + name + ".svg"
    });
  }
  function renderMarker(brush) {
    const marker = setAttributes(createElement("marker"), {
      id: "arrowhead-" + brush.key,
      orient: "auto",
      markerWidth: 4,
      markerHeight: 8,
      refX: 2.05,
      refY: 2.01
    });
    marker.appendChild(setAttributes(createElement("path"), {
      d: "M0,0 V4 L3,2 Z",
      fill: brush.color
    }));
    marker.setAttribute("cgKey", brush.key);
    return marker;
  }
  function setAttributes(el, attrs) {
    for (let key in attrs) el.setAttribute(key, attrs[key]);
    return el;
  }
  function orient(pos, color, boardSize) {
    return color === "white" ? pos : [boardSize[0] / 2 + 1 - pos[0], boardSize[1] + 1 - pos[1]];
  }
  function makeCustomBrush(base, modifiers) {
    const brush = {
      color: base.color,
      opacity: Math.round(base.opacity * 10) / 10,
      lineWidth: Math.round(modifiers.lineWidth || base.lineWidth)
    };
    brush.key = [base.key, modifiers.lineWidth].filter((x) => x).join("");
    return brush;
  }
  function circleWidth(bounds, boardSize) {
    const factor = 512 * boardSize[0] / 10, base = bounds.width / factor;
    return [3 * base, 4 * base];
  }
  function lineWidth(brush, current, bounds, boardSize) {
    const factor = 512 * boardSize[0] / 10;
    return (brush.lineWidth || 10) * (current ? 0.85 : 1) / factor * bounds.width;
  }
  function opacity(brush, current) {
    return (brush.opacity || 1) * (current ? 0.9 : 1);
  }
  function arrowMargin(bounds, shorten, boardSize) {
    return boardSize[0] * (shorten ? 2 : 1) / 512 * bounds.width;
  }
  function pos2px(pos, bounds, boardSize) {
    return [(2 * pos[0] - (pos[1] % 2 !== 0 ? 0.5 : 1.5)) * bounds.width / boardSize[0], (pos[1] - 0.5) * bounds.height / boardSize[1]];
  }

  // ../lidraughts/ui/draughtsground/src/wrap.ts
  function wrap(element, s, relative) {
    element.innerHTML = "";
    element.classList.add("cg-wrap");
    colors.forEach((c) => element.classList.toggle("orientation-" + c, s.orientation === c));
    element.classList.toggle("manipulable", !s.viewOnly);
    const helper = createEl("cg-helper");
    element.appendChild(helper);
    const container = createEl("cg-container");
    helper.appendChild(container);
    const board = createEl("cg-board");
    container.appendChild(board);
    let svg;
    if (s.drawable.visible && !relative) {
      svg = createElement("svg");
      svg.appendChild(createElement("defs"));
      container.appendChild(svg);
    }
    if (s.coordinates) {
      if (s.coordinates === 2) {
        if (s.coordSystem === 1) {
          container.appendChild(renderCoords(ranksRev, "ranks is64" + (s.orientation === "black" ? " black" : "")));
          container.appendChild(renderCoords(files, "files is64" + (s.orientation === "black" ? " black" : "")));
        } else if (s.orientation === "black") {
          const filesBlack = [], ranksBlack = [], rankBase = s.boardSize[0] / 2, fileSteps = s.boardSize[1] / 2;
          for (let i = 1; i <= rankBase; i++) filesBlack.push(i);
          for (let i = 0; i < fileSteps; i++) ranksBlack.push(rankBase + s.boardSize[0] * i + 1);
          container.appendChild(renderCoords(ranksBlack, "ranks is100 black"));
          container.appendChild(renderCoords(filesBlack, "files is100 black"));
        } else {
          const files2 = [], ranks = [], rankBase = s.boardSize[0] / 2, fields = s.boardSize[0] * s.boardSize[1] / 2, fileSteps = s.boardSize[1] / 2;
          for (let i = fields - rankBase + 1; i <= fields; i++) files2.push(i);
          for (let i = 0; i < fileSteps; i++) ranks.push(rankBase + s.boardSize[0] * i);
          container.appendChild(renderCoords(ranks, "ranks is100"));
          container.appendChild(renderCoords(files2, "files is100"));
        }
      } else if (!relative && s.coordinates === 1) {
        renderFieldnumbers(board, s, board.getBoundingClientRect());
      }
    }
    let ghost;
    if (s.draggable.showGhost && !relative) {
      ghost = createEl("piece", "ghost");
      translateAway(ghost);
      container.appendChild(ghost);
    }
    return {
      board,
      container,
      ghost,
      svg
    };
  }
  function renderFieldnumbers(element, s, bounds) {
    const asWhite = s.orientation !== "black", count = boardFields(s);
    for (let f = 1; f <= count; f++) {
      const field = createEl("fieldnumber", "black"), san = f.toString(), k = allKeys[f - 1];
      field.textContent = s.coordSystem === 1 ? san2alg[san] : san;
      field.cgKey = k;
      const coords = posToTranslateAbs(bounds, s.boardSize)(key2pos(k, s.boardSize), asWhite, 0);
      translateAbs(field, [coords["0"], coords["1"]]);
      element.appendChild(field);
    }
  }
  function renderCoords(elems, className) {
    const el = createEl("coords", className);
    let f;
    for (let i in elems) {
      f = createEl("coord");
      f.textContent = elems[i];
      el.appendChild(f);
    }
    return el;
  }

  // ../lidraughts/ui/draughtsground/src/drop.ts
  init_util();
  function drop(s, e) {
    if (!s.dropmode.active) return;
    unsetPremove(s);
    unsetPredrop(s);
    const piece = s.dropmode.piece;
    if (piece) {
      s.pieces.a0 = piece;
      const position = eventPosition(e);
      const dest = position && getKeyAtDomPos(
        position,
        s.boardSize,
        whitePov(s),
        s.dom.bounds()
      );
      if (dest) dropNewPiece(s, "00", dest);
    }
    s.dom.redraw();
  }

  // ../lidraughts/ui/draughtsground/src/events.ts
  init_util();
  function bindBoard(s, boundsUpdated) {
    const boardEl = s.dom.elements.board;
    if (!s.dom.relative && s.resizable && "ResizeObserver" in window) {
      const observer = new window["ResizeObserver"](boundsUpdated);
      observer.observe(boardEl);
    }
    if (s.viewOnly) return;
    const onStart = startDragOrDraw(s);
    boardEl.addEventListener("touchstart", onStart, { passive: false });
    boardEl.addEventListener("mousedown", onStart, { passive: false });
    if (s.disableContextMenu || s.drawable.enabled) {
      boardEl.addEventListener("contextmenu", (e) => e.preventDefault());
    }
  }
  function bindDocument(s, boundsUpdated) {
    const unbinds = [];
    if (!s.dom.relative && s.resizable && !("ResizeObserver" in window)) {
      unbinds.push(unbindable(document.body, "draughtsground.resize", boundsUpdated));
    }
    if (!s.viewOnly) {
      const onmove = dragOrDraw(s, move2, move);
      const onend = dragOrDraw(s, end2, end);
      ["touchmove", "mousemove"].forEach((ev) => unbinds.push(unbindable(document, ev, onmove)));
      ["touchend", "mouseup"].forEach((ev) => unbinds.push(unbindable(document, ev, onend)));
      const onScroll = () => s.dom.bounds.clear();
      unbinds.push(unbindable(window, "scroll", onScroll, { passive: true }));
      unbinds.push(unbindable(window, "resize", onScroll, { passive: true }));
    }
    return () => unbinds.forEach((f) => f());
  }
  function unbindable(el, eventName, callback, options) {
    el.addEventListener(eventName, callback, options);
    return () => el.removeEventListener(eventName, callback);
  }
  function startDragOrDraw(s) {
    return (e) => {
      if (s.draggable.current) cancel2(s);
      else if (s.drawable.current) cancel(s);
      else if (e.shiftKey || isRightButton(e)) {
        if (s.drawable.enabled) start(s, e);
      } else if (!s.viewOnly) {
        if (s.dropmode.active) drop(s, e);
        else start2(s, e);
      }
    };
  }
  function dragOrDraw(s, withDrag, withDraw) {
    return (e) => {
      if (e.shiftKey || isRightButton(e)) {
        if (s.drawable.enabled) withDraw(s, e);
      } else if (!s.viewOnly) withDrag(s, e);
    };
  }

  // ../lidraughts/ui/draughtsground/src/draughtsground.ts
  init_util();
  function Draughtsground(element, config) {
    const state = defaults();
    configure(state, config || {});
    function redrawAll() {
      let prevUnbind = state.dom && state.dom.unbind;
      const relative = state.viewOnly && !state.drawable.visible, elements = wrap(element, state, relative), bounds = memo(() => elements.board.getBoundingClientRect()), redrawNow = (skipSvg) => {
        render3(state);
        if (!skipSvg && elements.svg) renderSvg(state, elements.svg);
      }, boundsUpdated = () => {
        bounds.clear();
        updateBounds(state);
        if (elements.svg) renderSvg(state, elements.svg);
      };
      state.dom = {
        elements,
        bounds,
        redraw: debounceRedraw(redrawNow),
        redrawNow,
        unbind: prevUnbind,
        relative
      };
      state.drawable.prevSvgHash = "";
      redrawNow(false);
      bindBoard(state, boundsUpdated);
      if (!prevUnbind) state.dom.unbind = bindDocument(state, boundsUpdated);
      state.events.insert && state.events.insert(elements);
    }
    redrawAll();
    return start3(state, redrawAll);
  }
  function debounceRedraw(redrawNow) {
    let redrawing = false;
    return () => {
      if (redrawing) return;
      redrawing = true;
      requestAnimationFrame(() => {
        redrawNow();
        redrawing = false;
      });
    };
  }

  // ../lidraughts/ui/common/src/resize.ts
  function resizeHandle(els, pref, ply, visible) {
    if (!pref) return;
    const el = document.createElement("cg-resize");
    els.container.appendChild(el);
    const mousemoveEvent = window.lidraughts.hasTouchEvents ? "touchmove" : "mousemove";
    const mouseupEvent = window.lidraughts.hasTouchEvents ? "touchend" : "mouseup";
    el.addEventListener(window.lidraughts.mousedownEvent, (start6) => {
      start6.preventDefault();
      const startPos = eventPosition2(start6);
      const initialZoom = parseInt(getComputedStyle(document.body).getPropertyValue("--zoom"));
      let zoom = initialZoom;
      const saveZoom = window.lidraughts.debounce(() => {
        $.ajax({ method: "post", url: "/pref/zoom?v=" + (100 + zoom) });
      }, 700);
      const resize = (move3) => {
        const pos = eventPosition2(move3);
        const delta = pos[0] - startPos[0] + pos[1] - startPos[1];
        zoom = Math.round(Math.min(100, Math.max(0, initialZoom + delta / 10)));
        document.body.setAttribute("style", "--zoom:" + zoom);
        window.lidraughts.dispatchEvent(window, "resize");
        saveZoom();
      };
      document.body.classList.add("resizing");
      document.addEventListener(mousemoveEvent, resize);
      document.addEventListener(mouseupEvent, () => {
        document.removeEventListener(mousemoveEvent, resize);
        document.body.classList.remove("resizing");
      }, { once: true });
    });
    if (pref == 1) {
      const toggle = (ply2) => el.classList.toggle("none", visible ? !visible(ply2) : ply2 >= 2);
      toggle(ply);
      window.lidraughts.pubsub.on("ply", toggle);
    }
    addNag(el);
  }
  function eventPosition2(e) {
    if (e.clientX || e.clientX === 0) return [e.clientX, e.clientY];
    if (e.touches && e.targetTouches[0]) return [e.targetTouches[0].clientX, e.targetTouches[0].clientY];
    return void 0;
  }
  function addNag(el) {
    const storage2 = window.lidraughts.storage.makeBoolean("resize-nag");
    if (storage2.get()) return;
    window.lidraughts.loadCssPath("nag-circle");
    el.title = "Drag to resize";
    el.innerHTML = '<div class="nag-circle"></div>';
    el.addEventListener(window.lidraughts.mousedownEvent, () => {
      storage2.set(true);
      el.innerHTML = "";
    }, { once: true });
    setTimeout(() => storage2.set(true), 15e3);
  }

  // ../lidraughts/ui/analyse/src/ground.ts
  function render4(ctrl14) {
    return (0, import_snabbdom33.h)("div.cg-wrap.cgv" + ctrl14.cgVersion.js, {
      hook: {
        insert: (vnode) => {
          ctrl14.draughtsground = Draughtsground(vnode.elm, makeConfig(ctrl14));
          ctrl14.setAutoShapes();
          if (ctrl14.node.shapes) ctrl14.draughtsground.setShapes(ctrl14.node.shapes);
          ctrl14.cgVersion.dom = ctrl14.cgVersion.js;
          if (ctrl14.embed && window.lidraughts) {
            const embeddedResize = window.lidraughts.embeddedResize;
            if (embeddedResize) {
              embeddedResize();
            }
          }
        },
        destroy: (_) => ctrl14.draughtsground.destroy()
      }
    });
  }
  function makeConfig(ctrl14) {
    const d = ctrl14.data, pref = d.pref, opts = ctrl14.makeCgOpts(), couldDraw = !window.lidraughts.hasTouchEvents;
    const config = {
      turnColor: opts.turnColor,
      boardSize: d.game.variant.board.size,
      fen: opts.fen,
      lastMove: opts.lastMove,
      captureLength: opts.captureLength,
      orientation: ctrl14.bottomColor(),
      coordinates: ctrl14.embed ? 0 : pref.coords,
      coordSystem: ctrl14.coordSystem(),
      addPieceZIndex: pref.is3d,
      viewOnly: !!ctrl14.embed && !ctrl14.gamebookPlay(),
      movable: {
        free: false,
        color: opts.movable.color,
        dests: opts.movable.dests,
        showDests: pref.destination && !ctrl14.isCapturePractice(),
        variant: d.game.variant.key
      },
      events: {
        move: ctrl14.userMove,
        insert(elements) {
          if (!ctrl14.embed) resizeHandle(elements, ctrl14.data.pref.resizeHandle, ctrl14.node.ply);
        }
      },
      premovable: {
        enabled: opts.premovable.enabled,
        showDests: pref.destination && !ctrl14.isCapturePractice(),
        variant: d.game.variant.key,
        events: {
          set: ctrl14.onPremoveSet
        }
      },
      drawable: {
        enabled: !ctrl14.embed && couldDraw,
        eraseOnClick: (!ctrl14.opts.study || !!ctrl14.opts.practice) && couldDraw
      },
      highlight: {
        lastMove: pref.highlight,
        kingMoves: pref.showKingMoves && (d.game.variant.key === "frisian" || d.game.variant.key === "frysk")
      },
      animation: {
        duration: pref.animationDuration
      },
      disableContextMenu: true
    };
    ctrl14.study && ctrl14.study.mutateCgConfig(config);
    return config;
  }

  // ../lidraughts/ui/analyse/src/view.ts
  init_util2();

  // ../lidraughts/ui/game/src/view/status.ts
  function status(ctrl14) {
    const noarg = ctrl14.trans.noarg, d = ctrl14.data;
    switch (d.game.status.name) {
      case "started":
        return noarg("playingRightNow");
      case "aborted":
        return noarg("gameAborted");
      case "mate":
        return "";
      //noarg('checkmate');
      case "resign":
        return noarg(d.game.winner == "white" ? "blackResigned" : "whiteResigned");
      case "stalemate":
        return noarg("stalemate");
      case "timeout":
        switch (d.game.winner) {
          case "white":
            return noarg("blackLeftTheGame");
          case "black":
            return noarg("whiteLeftTheGame");
        }
        return noarg("draw");
      case "draw":
        return noarg("draw");
      case "outoftime":
        return noarg("timeOut");
      case "noStart":
        return (d.game.winner == "white" ? "Black" : "White") + " didn't move";
      case "cheat":
        return "Cheat detected";
      case "variantEnd":
        switch (d.game.variant.key) {
          case "breakthrough":
            return noarg("promotion");
        }
        return noarg("variantEnding");
      default:
        return d.game.status.name;
    }
  }

  // ../lidraughts/ui/analyse/src/clocks.ts
  var import_snabbdom34 = __toESM(require_snabbdom());
  init_studyChapters();
  function renderClocks(ctrl14) {
    if (ctrl14.embed) return;
    const node2 = ctrl14.node, clock = node2.clock;
    if (!clock && clock !== 0) return;
    const whitePov2 = ctrl14.bottomIsWhite(), study2 = ctrl14.study, relay = study2 && study2.data.chapter.relay, runningRelay = relay && relay.lastMoveAt && relay.path === ctrl14.path && ctrl14.path !== "" && !isFinished(study2.data.chapter), parentClock = runningRelay && relay && relay.runningClock ? relay.runningClock : ctrl14.tree.getParentClock(node2, ctrl14.path), isWhiteTurn = node2.ply % 2 === 0, centis = [parentClock, clock];
    if (!isWhiteTurn) centis.reverse();
    if (relay && relay.lastMoveAt && runningRelay) {
      const spent = (Date.now() - relay.lastMoveAt) / 10;
      const i = isWhiteTurn ? 0 : 1;
      if (centis[i]) centis[i] = Math.max(0, centis[i] - spent);
    }
    const showTenths = !ctrl14.study || !ctrl14.study.relay;
    return [
      renderClock(centis[0], isWhiteTurn, whitePov2 ? "bottom" : "top", showTenths),
      renderClock(centis[1], !isWhiteTurn, whitePov2 ? "top" : "bottom", showTenths)
    ];
  }
  function renderClock(centis, active, cls, showTenths) {
    return (0, import_snabbdom34.h)("div.analyse__clock." + cls, {
      class: { active }
    }, clockContent(centis, showTenths));
  }
  function clockContent(centis, showTenths) {
    if (!centis && centis !== 0) return ["-"];
    const date = new Date(centis * 10), millis = date.getUTCMilliseconds(), sep = ":", baseStr = pad2(date.getUTCMinutes()) + sep + pad2(date.getUTCSeconds());
    if (!showTenths || centis >= 36e4) return [Math.floor(centis / 36e4) + sep + baseStr];
    return centis >= 6e3 ? [baseStr] : [
      baseStr,
      (0, import_snabbdom34.h)("tenths", "." + Math.floor(millis / 100).toString())
    ];
  }
  function pad2(num) {
    return (num < 10 ? "0" : "") + num;
  }

  // ../lidraughts/ui/analyse/src/forecast/forecastView.ts
  var import_snabbdom35 = __toESM(require_snabbdom());
  init_util2();
  init_fen();
  init_util();
  function renderOnMyTurnView(ctrl14, fctrl, cNodes) {
    var firstNode = cNodes[0];
    if (!firstNode) return;
    var fcs = fctrl.findStartingWithNode(firstNode);
    if (!fcs.length) return;
    var lines = fcs.filter(function(fc) {
      return fc.length > 1;
    });
    return (0, import_snabbdom35.h)("button.on-my-turn.button.text", {
      attrs: dataIcon("E"),
      hook: bind("click", (_) => fctrl.playAndSave(firstNode))
    }, [
      (0, import_snabbdom35.h)("span", [
        (0, import_snabbdom35.h)("strong", ctrl14.trans("playX", cNodes[0].san)),
        lines.length ? (0, import_snabbdom35.h)("span", ctrl14.trans.plural("andSaveNbPremoveLines", lines.length)) : (0, import_snabbdom35.h)("span", ctrl14.trans.noarg("noConditionalPremoves"))
      ])
    ]);
  }
  function shortKey(key) {
    return key.slice(0, 1) === "0" ? key.slice(1) : key;
  }
  function makeCandidateNodes(ctrl14, fctrl) {
    const withCurrent = ctrl14.tree.getCurrentNodesAfterPly(
      ctrl14.nodeList,
      ctrl14.mainline,
      Math.max(0, ctrl14.data.game.turns - 1)
    );
    const expandedNodes = [];
    let afterCurrent = [], skippedSteps = 0, currentFen;
    for (let n = 0; n < withCurrent.length; n++) {
      const node2 = withCurrent[n], nodePly = node2.displayPly || node2.ply;
      if (nodePly > ctrl14.data.game.turns) {
        afterCurrent = withCurrent.slice(n);
        break;
      }
      currentFen = node2.fen;
    }
    if (!afterCurrent) return expandedNodes;
    for (const node2 of fctrl.truncateNodes(afterCurrent)) {
      if (node2.uci && node2.uci.length >= 6 && currentFen) {
        let uci = node2.uci, orig = uci.slice(0, 2);
        const pieces = read(currentFen), origPiece = pieces[orig];
        const boardSize = ctrl14.data.game.variant.board.size;
        while (uci.length >= 4) {
          delete pieces[orig];
          const origPos = key2pos(orig, boardSize), dest = uci.slice(2, 4), destPos = key2pos(dest, boardSize), captKey = calcCaptKey(pieces, boardSize, origPos[0], origPos[1], destPos[0], destPos[1]);
          if (!captKey) break;
          const captPiece = pieces[captKey];
          pieces[captKey] = {
            role: captPiece.role === "king" ? "ghostking" : "ghostman",
            color: captPiece.color
          };
          pieces[dest] = origPiece;
          skippedSteps++;
          if (skippedSteps > fctrl.skipSteps) {
            const done = uci.length === 4 && !countGhosts(node2.fen);
            const ply = node2.displayPly || node2.ply;
            expandedNodes.push({
              ply: done ? ply : ply - 1,
              displayPly: ply,
              fen: uci.length === 4 ? node2.fen : currentFen.slice(0, 2) + write(pieces),
              uci: uci.slice(0, 4),
              san: shortKey(orig) + "x" + shortKey(dest)
            });
          }
          uci = uci.slice(2);
          orig = dest;
        }
      } else {
        skippedSteps++;
        if (skippedSteps > fctrl.skipSteps)
          expandedNodes.push({
            ply: node2.ply,
            displayPly: countGhosts(node2.fen) ? node2.ply + 1 : void 0,
            fen: node2.fen,
            uci: node2.uci,
            san: node2.san
          });
      }
      if (expandedNodes.length) {
        currentFen = expandedNodes[expandedNodes.length - 1].fen;
      }
    }
    return expandedNodes;
  }
  function forecastView_default(ctrl14, fctrl) {
    const cNodes = makeCandidateNodes(ctrl14, fctrl);
    const isCandidate = fctrl.isCandidate(cNodes);
    return (0, import_snabbdom35.h)("div.forecast", {
      class: { loading: fctrl.loading() }
    }, [
      fctrl.loading() ? (0, import_snabbdom35.h)("div.overlay", spinner()) : null,
      (0, import_snabbdom35.h)("div.box", [
        (0, import_snabbdom35.h)("div.top", ctrl14.trans.noarg("conditionalPremoves")),
        (0, import_snabbdom35.h)("div.list", fctrl.list().map(function(nodes, i) {
          return (0, import_snabbdom35.h)("div.entry.text", {
            attrs: dataIcon("G")
          }, [
            (0, import_snabbdom35.h)("a.del", {
              hook: bind("click", (e) => {
                fctrl.removeIndex(i);
                e.stopPropagation();
              }, ctrl14.redraw)
            }, "x"),
            (0, import_snabbdom35.h)("sans", renderNodesHtml(nodes, ctrl14.isAlgebraic()))
          ]);
        })),
        (0, import_snabbdom35.h)("button.add.text", {
          class: { enabled: isCandidate },
          attrs: dataIcon(isCandidate ? "O" : "\uE005"),
          hook: bind("click", (_) => fctrl.addNodes(makeCandidateNodes(ctrl14, fctrl)), ctrl14.redraw)
        }, [
          isCandidate ? (0, import_snabbdom35.h)("span", [
            (0, import_snabbdom35.h)("span", ctrl14.trans.noarg("addCurrentVariation")),
            (0, import_snabbdom35.h)("sans", renderNodesHtml(cNodes, ctrl14.isAlgebraic()))
          ]) : (0, import_snabbdom35.h)("span", ctrl14.trans.noarg("playVariationToCreateConditionalPremoves"))
        ])
      ]),
      fctrl.onMyTurn ? renderOnMyTurnView(ctrl14, fctrl, cNodes) : null
    ]);
  }

  // ../lidraughts/ui/analyse/src/view.ts
  init_main2();

  // ../lidraughts/ui/analyse/src/explorer/explorerView.ts
  var import_snabbdom36 = __toESM(require_snabbdom());
  init_util2();

  // ../lidraughts/ui/analyse/src/explorer/interfaces.ts
  function isOpening(m) {
    return !!m.opening;
  }
  function isTablebase(m) {
    return !!m.tablebase;
  }

  // ../lidraughts/ui/analyse/src/explorer/explorerView.ts
  function resultBar(move3) {
    const sum = move3.white + move3.draws + move3.black;
    function section(key) {
      const percent = move3[key] * 100 / sum;
      return percent === 0 ? null : (0, import_snabbdom36.h)("span." + key, {
        attrs: { style: "width: " + Math.round(move3[key] * 1e3 / sum) / 10 + "%" }
      }, percent > 12 ? Math.round(percent) + (percent > 20 ? "%" : "") : "");
    }
    return (0, import_snabbdom36.h)("div.bar", ["white", "draws", "black"].map(section));
  }
  var lastShow;
  function moveTableAttributes(ctrl14, fen) {
    return {
      attrs: { "data-fen": fen },
      hook: {
        insert: (vnode) => {
          const el = vnode.elm;
          el.addEventListener("mouseover", (e) => {
            ctrl14.explorer.setHovering($(el).attr("data-fen"), $(e.target).parents("tr").attr("data-uci"));
          });
          el.addEventListener("mouseout", (_) => {
            ctrl14.explorer.setHovering($(el).attr("data-fen"), null);
          });
          el.addEventListener("mousedown", (e) => {
            const uci = $(e.target).parents("tr").attr("data-uci");
            if (uci) ctrl14.explorerMove(uci);
          });
        },
        postpatch: (_, vnode) => {
          setTimeout(() => {
            const el = vnode.elm;
            ctrl14.explorer.setHovering($(el).attr("data-fen"), $(el).find("tr:hover").attr("data-uci"));
          }, 100);
        }
      }
    };
  }
  function showMoveTable(ctrl14, moves, fen) {
    if (!moves.length) return null;
    const trans = ctrl14.trans.noarg;
    return (0, import_snabbdom36.h)("table.moves", [
      (0, import_snabbdom36.h)("thead", [
        (0, import_snabbdom36.h)("tr", [
          (0, import_snabbdom36.h)("th.title", trans("move")),
          (0, import_snabbdom36.h)("th.title", trans("games")),
          (0, import_snabbdom36.h)("th.title", trans("whiteDrawBlack"))
        ])
      ]),
      (0, import_snabbdom36.h)("tbody", moveTableAttributes(ctrl14, fen), moves.map((move3) => {
        return (0, import_snabbdom36.h)("tr", {
          key: move3.uci,
          attrs: {
            "data-uci": move3.uci,
            title: ctrl14.trans("averageRatingX", move3.averageRating)
          }
        }, [
          (0, import_snabbdom36.h)("td", move3.san[0] === "P" ? move3.san.slice(1) : move3.san),
          (0, import_snabbdom36.h)("td", window.lidraughts.numberFormat(move3.white + move3.draws + move3.black)),
          (0, import_snabbdom36.h)("td", resultBar(move3))
        ]);
      }))
    ]);
  }
  function showResult(winner, draughtsResult) {
    if (winner === "white") return (0, import_snabbdom36.h)("result.white", draughtsResult ? "2-0" : "1-0");
    if (winner === "black") return (0, import_snabbdom36.h)("result.black", draughtsResult ? "0-2" : "0-1");
    return (0, import_snabbdom36.h)("result.draws", draughtsResult ? "1-1" : "\xBD-\xBD");
  }
  function showGameTable(ctrl14, title, games) {
    if (!ctrl14.explorer.withGames || !games.length) return null;
    const openedId = ctrl14.explorer.gameMenu();
    return (0, import_snabbdom36.h)("table.games", [
      (0, import_snabbdom36.h)("thead", [
        (0, import_snabbdom36.h)("tr", [
          (0, import_snabbdom36.h)("th.title", { attrs: { colspan: 4 } }, title)
        ])
      ]),
      (0, import_snabbdom36.h)("tbody", {
        hook: bind("click", (e) => {
          const $tr = $(e.target).parents("tr");
          if (!$tr.length) return;
          const id = $tr.data("id");
          if (ctrl14.study && ctrl14.study.members.canContribute()) {
            ctrl14.explorer.gameMenu(id);
            ctrl14.redraw();
          } else openGame(ctrl14, id);
        })
      }, games.map((game2) => {
        return openedId === game2.id ? gameActions(ctrl14, game2) : (0, import_snabbdom36.h)("tr", {
          key: game2.id,
          attrs: { "data-id": game2.id }
        }, [
          (0, import_snabbdom36.h)("td", [game2.white, game2.black].map((p) => (0, import_snabbdom36.h)("span", "" + p.rating))),
          (0, import_snabbdom36.h)("td", [game2.white, game2.black].map((p) => (0, import_snabbdom36.h)("span", p.name))),
          (0, import_snabbdom36.h)("td", showResult(game2.winner, ctrl14.data.pref.draughtsResult)),
          (0, import_snabbdom36.h)("td", [game2.year])
        ]);
      }))
    ]);
  }
  function openGame(ctrl14, gameId) {
    if (window.lidraughts.explorerOpenGame) return window.lidraughts.explorerOpenGame(gameId);
    const orientation = ctrl14.draughtsground.state.orientation, fenParam = ctrl14.node.ply > 0 ? "?fen=" + ctrl14.node.fen : "";
    let url = "/" + gameId + "/" + orientation + fenParam;
    if (ctrl14.explorer.config.data.db.selected() === "masters") url = "/import/master" + url;
    window.open(url, "_blank");
  }
  function gameActions(ctrl14, game2) {
    function send(insert) {
      ctrl14.study.explorerGame(game2.id, insert);
      ctrl14.explorer.gameMenu(null);
      ctrl14.redraw();
    }
    return (0, import_snabbdom36.h)("tr", {
      key: game2.id + "-m"
    }, [
      (0, import_snabbdom36.h)("td.game_menu", {
        attrs: { colspan: 4 }
      }, [
        (0, import_snabbdom36.h)("div.game_title", `${game2.white.name} - ${game2.black.name}, ${showResult(game2.winner, ctrl14.data.pref.draughtsResult).text}, ${game2.year}`),
        (0, import_snabbdom36.h)("div.menu", [
          (0, import_snabbdom36.h)("a.text", {
            attrs: dataIcon("v"),
            hook: bind("click", (_) => openGame(ctrl14, game2.id))
          }, "View"),
          ...ctrl14.study ? [
            (0, import_snabbdom36.h)("a.text", {
              attrs: dataIcon("c"),
              hook: bind("click", (_) => send(false), ctrl14.redraw)
            }, "Cite"),
            (0, import_snabbdom36.h)("a.text", {
              attrs: dataIcon("O"),
              hook: bind("click", (_) => send(true), ctrl14.redraw)
            }, "Insert")
          ] : [],
          (0, import_snabbdom36.h)("a.text", {
            attrs: dataIcon("L"),
            hook: bind("click", (_) => ctrl14.explorer.gameMenu(null), ctrl14.redraw)
          }, "Close")
        ])
      ])
    ]);
  }
  function showTablebase(ctrl14, title, moves, fen) {
    if (!moves.length) return [];
    return [
      (0, import_snabbdom36.h)("div.title", title),
      (0, import_snabbdom36.h)("table.tablebase", [
        (0, import_snabbdom36.h)("tbody", moveTableAttributes(ctrl14, fen), moves.map((move3) => {
          return (0, import_snabbdom36.h)("tr", {
            key: move3.uci,
            attrs: { "data-uci": move3.uci }
          }, [
            (0, import_snabbdom36.h)("td", move3.san),
            (0, import_snabbdom36.h)("td", [showDtz(ctrl14, fen, move3), showDtm(ctrl14, fen, move3)])
          ]);
        }))
      ])
    ];
  }
  function showDtm(ctrl14, fen, move3) {
    if (move3.dtm) return (0, import_snabbdom36.h)("result." + winnerOf(fen, move3), {
      attrs: {
        title: ctrl14.trans.plural("winInXHalfMoves", Math.abs(move3.dtm)) + " (Depth To Win)"
      }
    }, "DTM " + Math.abs(move3.dtm));
  }
  function showDtz(ctrl14, fen, move3) {
    const trans = ctrl14.trans.noarg;
    if (move3.checkmate) return (0, import_snabbdom36.h)("result." + winnerOf(fen, move3), "");
    else if (move3.stalemate) return (0, import_snabbdom36.h)("result.draws", trans("stalemate"));
    else if (move3.variant_win) return (0, import_snabbdom36.h)("result." + winnerOf(fen, move3), trans("variantLoss"));
    else if (move3.variant_loss) return (0, import_snabbdom36.h)("result." + winnerOf(fen, move3), trans("variantWin"));
    else if (move3.insufficient_material) return (0, import_snabbdom36.h)("result.draws", trans("insufficientMaterial"));
    else if (move3.dtz === null) return null;
    else if (move3.dtz === 0) return (0, import_snabbdom36.h)("result.draws", trans("draw"));
    else if (move3.zeroing) return move3.san.includes("x") ? (0, import_snabbdom36.h)("result." + winnerOf(fen, move3), trans("capture")) : (0, import_snabbdom36.h)("result." + winnerOf(fen, move3), trans("pawnMove"));
    return (0, import_snabbdom36.h)("result." + winnerOf(fen, move3), {
      attrs: {
        title: ctrl14.trans.plural("nextCaptureOrPawnMoveInXHalfMoves", Math.abs(move3.dtz))
      }
    }, "DTZ " + Math.abs(move3.dtz));
  }
  function closeButton(ctrl14) {
    return (0, import_snabbdom36.h)("button.button.button-empty.text", {
      attrs: dataIcon("L"),
      hook: bind("click", ctrl14.toggleExplorer, ctrl14.redraw)
    }, ctrl14.trans.noarg("close"));
  }
  function showEmpty(ctrl14) {
    return (0, import_snabbdom36.h)("div.data.empty", [
      (0, import_snabbdom36.h)("div.title", showTitle(ctrl14, ctrl14.data.game.variant)),
      (0, import_snabbdom36.h)("div.message", [
        (0, import_snabbdom36.h)("strong", ctrl14.trans.noarg("noGameFound")),
        ctrl14.explorer.config.fullHouse() ? null : (0, import_snabbdom36.h)("p.explanation", ctrl14.trans.noarg("maybeIncludeMoreGamesFromThePreferencesMenu")),
        closeButton(ctrl14)
      ])
    ]);
  }
  function showGameEnd(ctrl14, title) {
    return (0, import_snabbdom36.h)("div.data.empty", [
      (0, import_snabbdom36.h)("div.title", ctrl14.trans.noarg("gameOver")),
      (0, import_snabbdom36.h)("div.message", [
        (0, import_snabbdom36.h)("i", { attrs: dataIcon("\uE005") }),
        (0, import_snabbdom36.h)("h3", title),
        closeButton(ctrl14)
      ])
    ]);
  }
  function show(ctrl14) {
    const trans = ctrl14.trans.noarg, data = ctrl14.explorer.current();
    if (data && isOpening(data)) {
      const moveTable = showMoveTable(ctrl14, data.moves, data.fen), recentTable = showGameTable(ctrl14, trans("recentGames"), data.recentGames || []), topTable = showGameTable(ctrl14, trans("topGames"), data.topGames || []);
      if (moveTable || recentTable || topTable) lastShow = (0, import_snabbdom36.h)("div.data", [moveTable, topTable, recentTable]);
      else lastShow = showEmpty(ctrl14);
    } else if (data && isTablebase(data)) {
      const moves = data.moves;
      if (moves.length) lastShow = (0, import_snabbdom36.h)("div.data", [
        [trans("winning"), (m) => m.wdl === -2],
        [trans("unknown"), (m) => m.wdl === null],
        [trans("winPreventedBy50MoveRule"), (m) => m.wdl === -1],
        [trans("drawn"), (m) => m.wdl === 0],
        [trans("lossSavedBy50MoveRule"), (m) => m.wdl === 1],
        [trans("losing"), (m) => m.wdl === 2]
      ].map((a) => showTablebase(ctrl14, a[0], moves.filter(a[1]), data.fen)).reduce(function(a, b) {
        return a.concat(b);
      }, []));
      else if (data.checkmate) lastShow = showGameEnd(ctrl14, "");
      else if (data.stalemate) lastShow = showGameEnd(ctrl14, trans("stalemate"));
      else if (data.variant_win || data.variant_loss) lastShow = showGameEnd(ctrl14, trans("variantEnding"));
      else lastShow = showEmpty(ctrl14);
    }
    return lastShow;
  }
  function showTitle(ctrl14, variant) {
    if (variant.key === "standard" || variant.key === "fromPosition") return ctrl14.trans.noarg("openingExplorer");
    return ctrl14.trans("xOpeningExplorer", variant.name);
  }
  function showConfig(ctrl14) {
    return (0, import_snabbdom36.h)("div.config", [
      (0, import_snabbdom36.h)("div.title", showTitle(ctrl14, ctrl14.data.game.variant))
    ].concat(view3(ctrl14.explorer.config)));
  }
  function showFailing(ctrl14) {
    return (0, import_snabbdom36.h)("div.data.empty", [
      (0, import_snabbdom36.h)("div.title", showTitle(ctrl14, ctrl14.data.game.variant)),
      (0, import_snabbdom36.h)("div.failing.message", [
        (0, import_snabbdom36.h)("h3", "Oops, sorry!"),
        (0, import_snabbdom36.h)("p.explanation", "The explorer is temporarily out of service. Try again soon!"),
        closeButton(ctrl14)
      ])
    ]);
  }
  var lastFen = "";
  function explorerView_default(ctrl14) {
    const explorer = ctrl14.explorer;
    if (!explorer.enabled()) return;
    const data = explorer.current(), config = explorer.config, configOpened = config.data.open(), loading = !configOpened && (explorer.loading() || !data && !explorer.failing()), content = configOpened ? showConfig(ctrl14) : explorer.failing() ? showFailing(ctrl14) : show(ctrl14);
    return (0, import_snabbdom36.h)("section.explorer-box.sub-box", {
      class: {
        loading,
        config: configOpened,
        reduced: !configOpened && (explorer.failing() || explorer.movesAway() > 2)
      },
      hook: {
        insert: (vnode) => vnode.elm.scrollTop = 0,
        postpatch(_, vnode) {
          if (!data || lastFen === data.fen) return;
          vnode.elm.scrollTop = 0;
          lastFen = data.fen;
        }
      }
    }, [
      (0, import_snabbdom36.h)("div.overlay"),
      content,
      !content || explorer.failing() ? null : (0, import_snabbdom36.h)("span.toconf", {
        attrs: dataIcon(configOpened ? "L" : "%"),
        hook: bind("click", () => ctrl14.explorer.config.toggleOpen(), ctrl14.redraw)
      })
    ]);
  }

  // ../lidraughts/ui/analyse/src/retrospect/retroView.ts
  init_moveView();
  init_util2();
  var import_snabbdom37 = __toESM(require_snabbdom());
  function skipOrViewSolution(ctrl14) {
    return (0, import_snabbdom37.h)("div.choices", [
      (0, import_snabbdom37.h)("a", {
        hook: bind("click", ctrl14.viewSolution, ctrl14.redraw)
      }, ctrl14.noarg("viewTheSolution")),
      (0, import_snabbdom37.h)("a", {
        hook: bind("click", ctrl14.skip)
      }, ctrl14.noarg("skipThisMove"))
    ]);
  }
  function jumpToNext(ctrl14) {
    return (0, import_snabbdom37.h)("a.half.continue", {
      hook: bind("click", ctrl14.jumpToNext)
    }, [
      (0, import_snabbdom37.h)("i", { attrs: dataIcon("G") }),
      ctrl14.noarg("next")
    ]);
  }
  function renderEvalProgress(ctrl14) {
    const node2 = ctrl14.node();
    const minDepth2 = ctrl14.variant === "antidraughts" ? 3 : 8;
    const maxDepth = ctrl14.variant === "antidraughts" ? 10 : 18;
    return (0, import_snabbdom37.h)("div.progress", (0, import_snabbdom37.h)("div", {
      attrs: {
        style: `width: ${node2.ceval ? 100 * Math.max(0, node2.ceval.depth - minDepth2) / (maxDepth - minDepth2) + "%" : 0}`
      }
    }));
  }
  var feedback = {
    find(ctrl14) {
      return [
        (0, import_snabbdom37.h)("div.player", [
          (0, import_snabbdom37.h)("div.no-square", (0, import_snabbdom37.h)("piece.king." + ctrl14.color)),
          (0, import_snabbdom37.h)("div.instruction", [
            (0, import_snabbdom37.h)("strong", ctrl14.trans.vdom("xWasPlayed", (0, import_snabbdom37.h)("move", renderIndexAndMove({
              withDots: true,
              showGlyphs: true,
              showEval: false
            }, ctrl14.current().fault.node)))),
            (0, import_snabbdom37.h)("em", ctrl14.noarg(ctrl14.color === "white" ? "findBetterMoveForWhite" : "findBetterMoveForBlack")),
            skipOrViewSolution(ctrl14)
          ])
        ])
      ];
    },
    // user has browsed away from the move to solve
    offTrack(ctrl14) {
      return [
        (0, import_snabbdom37.h)("div.player", [
          (0, import_snabbdom37.h)("div.icon.off", "!"),
          (0, import_snabbdom37.h)("div.instruction", [
            (0, import_snabbdom37.h)("strong", ctrl14.noarg("youBrowsedAway")),
            (0, import_snabbdom37.h)("div.choices.off", [
              (0, import_snabbdom37.h)("a", {
                hook: bind("click", ctrl14.jumpToNext)
              }, ctrl14.noarg("resumeLearning"))
            ])
          ])
        ])
      ];
    },
    fail(ctrl14) {
      return [
        (0, import_snabbdom37.h)("div.player", [
          (0, import_snabbdom37.h)("div.icon", "\u2717"),
          (0, import_snabbdom37.h)("div.instruction", [
            (0, import_snabbdom37.h)("strong", ctrl14.noarg("youCanDoBetter")),
            (0, import_snabbdom37.h)("em", ctrl14.noarg(ctrl14.color === "white" ? "tryAnotherMoveForWhite" : "tryAnotherMoveForBlack")),
            skipOrViewSolution(ctrl14)
          ])
        ])
      ];
    },
    win(ctrl14) {
      return [
        (0, import_snabbdom37.h)(
          "div.half.top",
          (0, import_snabbdom37.h)("div.player", [
            (0, import_snabbdom37.h)("div.icon", "\u2713"),
            (0, import_snabbdom37.h)("div.instruction", (0, import_snabbdom37.h)("strong", ctrl14.noarg("goodMove")))
          ])
        ),
        jumpToNext(ctrl14)
      ];
    },
    view(ctrl14) {
      return [
        (0, import_snabbdom37.h)(
          "div.half.top",
          (0, import_snabbdom37.h)("div.player", [
            (0, import_snabbdom37.h)("div.icon", "\u2713"),
            (0, import_snabbdom37.h)("div.instruction", [
              (0, import_snabbdom37.h)("strong", ctrl14.noarg("solution")),
              (0, import_snabbdom37.h)("em", ctrl14.trans.vdom("bestWasX", (0, import_snabbdom37.h)("strong", renderIndexAndMove({
                withDots: true,
                showEval: false
              }, ctrl14.current().solution.node))))
            ])
          ])
        ),
        jumpToNext(ctrl14)
      ];
    },
    eval(ctrl14) {
      return [
        (0, import_snabbdom37.h)(
          "div.half.top",
          (0, import_snabbdom37.h)("div.player.center", [
            (0, import_snabbdom37.h)("div.instruction", [
              (0, import_snabbdom37.h)("strong", ctrl14.noarg("evaluatingYourMove")),
              renderEvalProgress(ctrl14)
            ])
          ])
        )
      ];
    },
    end(ctrl14, flip, hasFullComputerAnalysis) {
      if (!hasFullComputerAnalysis()) return [
        (0, import_snabbdom37.h)(
          "div.half.top",
          (0, import_snabbdom37.h)("div.player", [
            (0, import_snabbdom37.h)("div.icon", spinner()),
            (0, import_snabbdom37.h)("div.instruction", ctrl14.noarg("waitingForAnalysis"))
          ])
        )
      ];
      const nothing = !ctrl14.completion()[1];
      return [
        (0, import_snabbdom37.h)("div.player", [
          (0, import_snabbdom37.h)("div.no-square", (0, import_snabbdom37.h)("piece.king." + ctrl14.color)),
          (0, import_snabbdom37.h)("div.instruction", [
            (0, import_snabbdom37.h)("em", nothing ? ctrl14.noarg(ctrl14.color === "white" ? "noMistakesFoundForWhite" : "noMistakesFoundForBlack") : ctrl14.noarg(ctrl14.color === "white" ? "doneReviewingWhiteMistakes" : "doneReviewingBlackMistakes")),
            (0, import_snabbdom37.h)("div.choices.end", [
              nothing ? null : (0, import_snabbdom37.h)("a", {
                hook: bind("click", ctrl14.reset)
              }, ctrl14.noarg("doItAgain")),
              (0, import_snabbdom37.h)("a", {
                hook: bind("click", flip)
              }, ctrl14.noarg(ctrl14.color === "white" ? "reviewBlackMistakes" : "reviewWhiteMistakes"))
            ])
          ])
        ])
      ];
    }
  };
  function renderFeedback(root2, fb) {
    const ctrl14 = root2.retro;
    const current = ctrl14.current();
    const rootNode = root2.getNode();
    if (ctrl14.isSolving() && current && (root2.path !== current.prev.path && !(rootNode.displayPly && rootNode.displayPly !== rootNode.ply && root2.path.length > 1 && root2.path.slice(0, root2.path.length - 2) === current.prev.path)))
      return feedback.offTrack(ctrl14);
    if (fb === "find") return current ? feedback.find(ctrl14) : feedback.end(ctrl14, root2.flip, root2.hasFullComputerAnalysis);
    return feedback[fb](ctrl14);
  }
  function retroView_default(root2) {
    const ctrl14 = root2.retro;
    if (!ctrl14) return;
    const fb = ctrl14.feedback(), completion = ctrl14.completion();
    return (0, import_snabbdom37.h)("div.retro-box.training-box.sub-box", [
      (0, import_snabbdom37.h)("div.title", [
        (0, import_snabbdom37.h)("span", ctrl14.noarg("learnFromYourMistakes")),
        (0, import_snabbdom37.h)("span", Math.min(completion[0] + 1, completion[1]) + " / " + completion[1])
      ]),
      (0, import_snabbdom37.h)("div.feedback." + fb, renderFeedback(root2, fb))
    ]);
  }

  // ../lidraughts/ui/analyse/src/practice/practiceView.ts
  init_util();
  init_util2();
  var import_snabbdom38 = __toESM(require_snabbdom());
  function commentBest(c, root2, ctrl14) {
    return c.best ? root2.trans.vdom(
      c.verdict === "goodMove" ? "anotherWasX" : "bestWasX",
      (0, import_snabbdom38.h)(
        "move",
        {
          hook: {
            insert: (vnode) => {
              const el = vnode.elm;
              el.addEventListener("click", ctrl14.playCommentBest);
              el.addEventListener("mouseover", () => ctrl14.commentShape(true));
              el.addEventListener("mouseout", () => ctrl14.commentShape(false));
            },
            destroy: () => ctrl14.commentShape(false)
          }
        },
        c.best.san
      )
    ) : [];
  }
  function renderOffTrack(root2, ctrl14) {
    return (0, import_snabbdom38.h)("div.player.off", [
      (0, import_snabbdom38.h)("div.icon.off", "!"),
      (0, import_snabbdom38.h)("div.instruction", [
        (0, import_snabbdom38.h)("strong", root2.trans.noarg("youBrowsedAway")),
        (0, import_snabbdom38.h)("div.choices", [
          (0, import_snabbdom38.h)("a", { hook: bind("click", () => ctrl14.resume(root2.isCaptureAllPractice()), ctrl14.redraw) }, root2.trans.noarg("resumePractice"))
        ])
      ])
    ]);
  }
  function renderEnd(root2, end3) {
    const isWin2 = end3 === "checkmate";
    const color = isWin2 && root2.data.game.variant.key !== "antidraughts" ? opposite(root2.turnColor()) : root2.turnColor();
    return (0, import_snabbdom38.h)("div.player", [
      color ? (0, import_snabbdom38.h)("div.no-square", (0, import_snabbdom38.h)("piece.king." + color)) : (0, import_snabbdom38.h)("div.icon.off", "!"),
      (0, import_snabbdom38.h)("div.instruction", [
        isWin2 ? null : (0, import_snabbdom38.h)("strong", root2.trans.noarg(end3)),
        isWin2 ? (0, import_snabbdom38.h)("em", (0, import_snabbdom38.h)("color", root2.trans.noarg(color === "white" ? "whiteWinsGame" : "blackWinsGame"))) : (0, import_snabbdom38.h)("em", root2.trans.noarg("theGameIsADraw"))
      ])
    ]);
  }
  var minDepth = 8;
  function renderEvalProgress2(node2, maxDepth) {
    return (0, import_snabbdom38.h)("div.progress", (0, import_snabbdom38.h)("div", {
      attrs: {
        style: `width: ${node2.ceval ? 100 * Math.max(0, node2.ceval.depth - minDepth) / (maxDepth - minDepth) + "%" : 0}`
      }
    }));
  }
  function renderRunning(root2, ctrl14) {
    const hint = ctrl14.hinting();
    return (0, import_snabbdom38.h)("div.player.running", [
      (0, import_snabbdom38.h)("div.no-square", (0, import_snabbdom38.h)("piece.king." + root2.turnColor())),
      (0, import_snabbdom38.h)(
        "div.instruction",
        (ctrl14.isMyTurn() ? [(0, import_snabbdom38.h)("strong", root2.trans.noarg("yourTurn"))] : root2.isCaptureAllPractice() ? [
          (0, import_snabbdom38.h)("strong", root2.trans.noarg("goodMove"))
        ] : [
          (0, import_snabbdom38.h)("strong", root2.trans.noarg("computerThinking")),
          renderEvalProgress2(ctrl14.currentNode(), ctrl14.playableDepth())
        ]).concat((0, import_snabbdom38.h)("div.choices", [
          ctrl14.isMyTurn() ? (0, import_snabbdom38.h)("a", {
            hook: bind("click", () => root2.practice.hint(), ctrl14.redraw)
          }, root2.trans.noarg(hint ? hint.mode === "piece" ? "seeBestMove" : "hideBestMove" : "getAHint")) : ""
        ]))
      )
    ]);
  }
  function practiceView_default(root2) {
    const ctrl14 = root2.practice;
    if (!ctrl14) return;
    const comment = ctrl14.comment();
    const running2 = ctrl14.running();
    const end3 = ctrl14.currentNode().threefold ? "threefoldRepetition" : root2.gameOver();
    return (0, import_snabbdom38.h)("div.practice-box.training-box.sub-box." + (comment ? comment.verdict : "no-verdict"), [
      (0, import_snabbdom38.h)("div.title", root2.trans.noarg("practiceWithComputer")),
      (0, import_snabbdom38.h)("div.feedback", !running2 ? renderOffTrack(root2, ctrl14) : end3 ? renderEnd(root2, end3) : renderRunning(root2, ctrl14)),
      running2 ? (0, import_snabbdom38.h)("div.comment", root2.isCaptureAllPractice() ? [null] : comment ? [
        (0, import_snabbdom38.h)("span.verdict", root2.trans.noarg(comment.verdict)),
        " "
      ].concat(commentBest(comment, root2, ctrl14)) : [ctrl14.isMyTurn() || end3 ? "" : (0, import_snabbdom38.h)("span.wait", root2.trans.noarg("evaluatingYourMove"))]) : running2 ? (0, import_snabbdom38.h)("div.comment") : null
    ]);
  }

  // ../lidraughts/ui/analyse/src/study/gamebook/gamebookEdit.ts
  var import_snabbdom39 = __toESM(require_snabbdom());
  init_util2();
  init_throttle();
  function running(ctrl14) {
    return !!ctrl14.study && ctrl14.study.data.chapter.gamebook && !ctrl14.gamebookPlay() && ctrl14.study.vm.gamebookOverride !== "analyse";
  }
  function render5(ctrl14) {
    const study2 = ctrl14.study, isMyMove = ctrl14.turnColor() === ctrl14.data.orientation, isCommented = !!(ctrl14.node.comments || []).find((c) => c.text.length > 2), hasVariation = ctrl14.tree.parentNode(ctrl14.path).children.length > 1;
    let content;
    const commentHook = bind("click", () => {
      study2.commentForm.start(study2.vm.chapterId, ctrl14.path, ctrl14.node);
      study2.vm.toolTab("comments");
      window.lidraughts.requestIdleCallback(() => $("#comment-text").focus());
    }, ctrl14.redraw);
    if (!ctrl14.path) {
      if (isMyMove) content = [
        (0, import_snabbdom39.h)("div.legend.todo.clickable", {
          hook: commentHook,
          class: { done: isCommented }
        }, [
          iconTag("c"),
          (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("helpPlayerInitialMove"))
        ]),
        renderHint(ctrl14)
      ];
      else content = [
        (0, import_snabbdom39.h)("div.legend.clickable", {
          hook: commentHook
        }, [
          iconTag("c"),
          (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("introduceLesson"))
        ]),
        (0, import_snabbdom39.h)("div.legend.todo", { class: { done: !!ctrl14.node.children[0] } }, [
          iconTag("G"),
          (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("putOpponentsFirstMove"))
        ])
      ];
    } else if (ctrl14.onMainline) {
      if (isMyMove) content = [
        (0, import_snabbdom39.h)("div.legend.todo.clickable", {
          hook: commentHook,
          class: { done: isCommented }
        }, [
          iconTag("c"),
          (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("explainOpponentMove"))
        ]),
        renderHint(ctrl14)
      ];
      else content = [
        (0, import_snabbdom39.h)("div.legend.clickable", {
          hook: commentHook
        }, [
          iconTag("c"),
          (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("reflectOnCorrectMove"))
        ]),
        hasVariation ? null : (0, import_snabbdom39.h)("div.legend.clickable", {
          hook: bind("click", () => prev(ctrl14), ctrl14.redraw)
        }, [
          iconTag("G"),
          (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("addVariationsWrongMoves"))
        ]),
        renderDeviation(ctrl14)
      ];
    } else content = [
      (0, import_snabbdom39.h)("div.legend.todo.clickable", {
        hook: commentHook,
        class: { done: isCommented }
      }, [
        iconTag("c"),
        (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("explainWhyThisMoveIsWrong"))
      ]),
      (0, import_snabbdom39.h)("div.legend", [
        (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("orPromoteItToMainline"))
      ])
    ];
    return (0, import_snabbdom39.h)("div.gamebook-edit", {
      hook: { insert: (_) => window.lidraughts.loadCssPath("analyse.gamebook.edit") }
    }, content);
  }
  function renderDeviation(ctrl14) {
    const field = "deviation";
    return (0, import_snabbdom39.h)("div.deviation", [
      (0, import_snabbdom39.h)("div.legend.todo", { class: { done: nodeGamebookValue(ctrl14.node, field).length > 2 } }, [
        iconTag("c"),
        (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("anyOtherWrongMove"))
      ]),
      (0, import_snabbdom39.h)("textarea", {
        attrs: { placeholder: ctrl14.trans.noarg("explainWhyOtherMovesWrong") },
        hook: textareaHook(ctrl14, field)
      })
    ]);
  }
  function renderHint(ctrl14) {
    const field = "hint";
    return (0, import_snabbdom39.h)("div.hint", [
      (0, import_snabbdom39.h)("div.legend", [
        iconTag("\uE005"),
        (0, import_snabbdom39.h)("p", ctrl14.trans.noarg("optionalHint"))
      ]),
      (0, import_snabbdom39.h)("textarea", {
        attrs: { placeholder: ctrl14.trans.noarg("giveThePlayerAHint") },
        hook: textareaHook(ctrl14, field)
      })
    ]);
  }
  var saveNode = throttle(500, (ctrl14, gamebook) => {
    ctrl14.socket.send("setGamebook", {
      path: ctrl14.path,
      ch: ctrl14.study.vm.chapterId,
      gamebook
    });
    ctrl14.redraw();
  });
  function nodeGamebookValue(node2, field) {
    return node2.gamebook && node2.gamebook[field] || "";
  }
  function textareaHook(ctrl14, field) {
    const value = nodeGamebookValue(ctrl14.node, field);
    return {
      insert(vnode) {
        const el = vnode.elm;
        el.value = value;
        el.onkeyup = el.onpaste = () => {
          const node2 = ctrl14.node;
          node2.gamebook = node2.gamebook || {};
          node2.gamebook[field] = el.value.trim();
          saveNode(ctrl14, node2.gamebook, 50);
        };
        vnode.data.path = ctrl14.path;
      },
      postpatch(old, vnode) {
        if (old.data.path !== ctrl14.path) vnode.elm.value = value;
        vnode.data.path = ctrl14.path;
      }
    };
  }

  // ../lidraughts/ui/analyse/src/study/gamebook/gamebookPlayView.ts
  var import_snabbdom40 = __toESM(require_snabbdom());
  init_util2();
  var defaultComments = {
    play: "whatWouldYouPlay",
    end: "lessonCompleted"
  };
  function render6(ctrl14) {
    const state = ctrl14.state, comment = state.comment || ctrl14.trans.noarg(defaultComments[state.feedback]);
    return (0, import_snabbdom40.h)("div.gamebook", {
      hook: { insert: (_) => window.lidraughts.loadCssPath("analyse.gamebook.play") }
    }, [
      comment ? (0, import_snabbdom40.h)("div.comment", {
        class: { hinted: state.showHint }
      }, [
        (0, import_snabbdom40.h)("div.content", { hook: richHTML(comment) }),
        hintZone(ctrl14)
      ]) : void 0,
      (0, import_snabbdom40.h)("div.floor", [
        renderFeedback2(ctrl14, state),
        !ctrl14.root.embed ? (0, import_snabbdom40.h)("img.mascot", {
          attrs: {
            width: 120,
            height: 120,
            src: window.lidraughts.assetUrl("images/mascot/octopus.svg")
          }
        }) : null
      ])
    ]);
  }
  function hintZone(ctrl14) {
    const state = ctrl14.state, clickHook = () => ({
      hook: bind("click", ctrl14.hint, ctrl14.redraw)
    });
    if (state.showHint) return (0, import_snabbdom40.h)("div", clickHook(), [
      (0, import_snabbdom40.h)("div.hint", { hook: richHTML(state.hint) })
    ]);
    if (state.hint) return (0, import_snabbdom40.h)("a.hint", clickHook(), ctrl14.trans.noarg("getAHint"));
  }
  function renderFeedback2(ctrl14, state) {
    const fb = state.feedback, color = ctrl14.root.turnColor();
    if (fb === "bad") return (0, import_snabbdom40.h)("div.feedback.act.bad" + (state.comment ? ".com" : ""), {
      hook: bind("click", ctrl14.retry)
    }, [
      iconTag("P"),
      (0, import_snabbdom40.h)("span", ctrl14.trans.noarg("retry"))
    ]);
    if (fb === "good" && state.comment) return (0, import_snabbdom40.h)("div.feedback.act.good.com", {
      hook: bind("click", ctrl14.next)
    }, [
      (0, import_snabbdom40.h)("span.text", { attrs: dataIcon("G") }, ctrl14.trans.noarg("next")),
      (0, import_snabbdom40.h)("kbd", "<space>")
    ]);
    if (fb === "end") return renderEnd2(ctrl14);
    return (0, import_snabbdom40.h)(
      "div.feedback.info." + fb + (state.init ? ".init" : ""),
      (0, import_snabbdom40.h)("div", fb === "play" ? [
        (0, import_snabbdom40.h)("div.no-square", (0, import_snabbdom40.h)("piece.king." + color)),
        (0, import_snabbdom40.h)("div.instruction", [
          (0, import_snabbdom40.h)("strong", ctrl14.trans.noarg("yourTurn")),
          (0, import_snabbdom40.h)("em", ctrl14.trans.noarg(color === "white" ? "findTheBestMoveForWhite" : "findTheBestMoveForBlack"))
        ])
      ] : [ctrl14.trans.noarg("goodMove")])
    );
  }
  function renderEnd2(ctrl14) {
    const study2 = ctrl14.root.study, nextChapter = study2.nextChapter();
    return (0, import_snabbdom40.h)("div.feedback.end", [
      nextChapter ? (0, import_snabbdom40.h)("a.next.text", {
        attrs: dataIcon("G"),
        hook: bind("click", () => study2.setChapter(nextChapter.id))
      }, ctrl14.trans.noarg("nextChapter")) : void 0,
      (0, import_snabbdom40.h)("a.retry", {
        attrs: dataIcon("P"),
        hook: bind("click", () => ctrl14.root.userJump(""), ctrl14.redraw)
      }, ctrl14.trans.noarg("playAgain")),
      !ctrl14.root.embed ? (0, import_snabbdom40.h)("a.analyse", {
        attrs: dataIcon("A"),
        hook: bind("click", () => study2.setGamebookOverride("analyse"), ctrl14.redraw)
      }, ctrl14.trans.noarg("analyse")) : null
    ]);
  }

  // ../lidraughts/ui/analyse/src/view.ts
  init_studyView();
  init_studyPracticeView();

  // ../lidraughts/ui/analyse/src/acpl.ts
  var import_snabbdom41 = __toESM(require_snabbdom());
  init_studyChapters();
  init_common();
  init_util2();
  function renderRatingDiff(rd) {
    if (rd === 0) return (0, import_snabbdom41.h)("span", "\xB10");
    if (rd && rd > 0) return (0, import_snabbdom41.h)("good", "+" + rd);
    if (rd && rd < 0) return (0, import_snabbdom41.h)("bad", "\u2212" + -rd);
    return;
  }
  function renderPlayer(ctrl14, color) {
    const p = getPlayer(ctrl14.data, color);
    if (p.user) return (0, import_snabbdom41.h)("a.user-link.ulpt", {
      attrs: { href: "/@/" + p.user.username }
    }, [
      p.user.username,
      " ",
      renderRatingDiff(p.ratingDiff)
    ]);
    return (0, import_snabbdom41.h)(
      "span",
      p.name || p.ai && "Scan level " + p.ai || ctrl14.study && findTag(ctrl14.study.data.chapter.tags, color) || "Anonymous"
    );
  }
  function renderBestMovesPct(ctrl14, color) {
    const d = ctrl14.data;
    if (d.analysis && d.treeParts.length) {
      const nbm = d.analysis[color].nbm;
      if (nbm) {
        const first2 = d.treeParts[0], last4 = d.treeParts[d.treeParts.length - 1], totalPlies = Math.floor(((last4.displayPly || last4.ply) - first2.ply) / 2), pct = 100 - Math.floor(nbm.length * 100 / totalPlies);
        return [(0, import_snabbdom41.h)(
          "span.bestmoves",
          { hook: bind("mousedown", () => ctrl14.toggleBestMoves(color)) },
          pct + "%"
        ), (0, import_snabbdom41.h)("span", " (" + (totalPlies - nbm.length) + "/" + totalPlies + ")")];
      }
    }
    return [];
  }
  var advices = [
    ["inaccuracy", "inaccuracies", "?!"],
    ["mistake", "mistakes", "?"],
    ["blunder", "blunders", "??"]
  ];
  function playerTable(ctrl14, color) {
    const d = ctrl14.data, trans = ctrl14.trans.noarg;
    const acpl = d.analysis[color].acpl;
    const mt = d.analysis[color].mt;
    return (0, import_snabbdom41.h)("table", {
      hook: {
        insert(vnode) {
          window.lidraughts.powertip.manualUserIn(vnode.elm);
        }
      }
    }, [
      (0, import_snabbdom41.h)("thead", (0, import_snabbdom41.h)("tr", [
        (0, import_snabbdom41.h)("td", (0, import_snabbdom41.h)("i.is.color-icon." + color)),
        (0, import_snabbdom41.h)("th", [renderPlayer(ctrl14, color)].concat(renderBestMovesPct(ctrl14, color)))
      ])),
      (0, import_snabbdom41.h)(
        "tbody",
        advices.map((a) => {
          const nb = d.analysis[color][a[0]];
          const attrs = nb ? {
            "data-color": color,
            "data-symbol": a[2]
          } : {};
          return (0, import_snabbdom41.h)("tr" + (nb ? ".symbol" : ""), { attrs }, [
            (0, import_snabbdom41.h)("td", "" + nb),
            (0, import_snabbdom41.h)("th", trans(a[1]))
          ]);
        }).concat(
          (0, import_snabbdom41.h)("tr", [
            (0, import_snabbdom41.h)("td", "" + (defined(acpl) ? acpl : "?")),
            (0, import_snabbdom41.h)("th", trans("averageCentipieceLoss"))
          ])
        ).concat(
          (mt ? [mt] : []).map(
            (mt2) => (0, import_snabbdom41.h)("tr", [
              (0, import_snabbdom41.h)("td", Math.round(mt2.avg / 10) + "\xB1" + Math.round(mt2.sd / 10)),
              (0, import_snabbdom41.h)("th", "Move times" + (mt2.cmt ? " (" + mt2.cmt + ")" : ""))
            ])
          )
        )
      )
    ]);
  }
  function doRender2(ctrl14) {
    return (0, import_snabbdom41.h)("div.advice-summary", {
      hook: {
        insert: (vnode) => {
          $(vnode.elm).on("click", "tr.symbol", function() {
            ctrl14.jumpToGlyphSymbol($(this).data("color"), $(this).data("symbol"));
          });
        }
      }
    }, [
      playerTable(ctrl14, "white"),
      ctrl14.study ? null : (0, import_snabbdom41.h)("a.button.text", {
        class: { active: !!ctrl14.retro },
        attrs: dataIcon("G"),
        hook: bind("click", ctrl14.toggleRetro, ctrl14.redraw)
      }, ctrl14.trans.noarg("learnFromYourMistakes")),
      playerTable(ctrl14, "black")
    ]);
  }
  function render7(ctrl14) {
    if (ctrl14.studyPractice || ctrl14.embed) return;
    if (!ctrl14.data.analysis || !ctrl14.showComputer() || ctrl14.study && ctrl14.study.vm.toolTab() !== "serverEval")
      return (0, import_snabbdom41.h)("div.analyse__acpl");
    const buster = ctrl14.data.analysis.partial ? Math.random() : "";
    let cacheKey = "" + buster + !!ctrl14.retro;
    if (ctrl14.study) cacheKey += ctrl14.study.data.chapter.id;
    return (0, import_snabbdom41.h)("div.analyse__acpl", (0, import_snabbdom41.thunk)("div.advice-summary", doRender2, [ctrl14, cacheKey]));
  }

  // ../lidraughts/ui/analyse/src/study/relay/relayManagerView.ts
  var import_snabbdom42 = __toESM(require_snabbdom());
  init_util2();
  function relayManagerView_default(ctrl14) {
    if (ctrl14.members.isOwner()) return (0, import_snabbdom42.h)("div.relay-admin", {
      hook: onInsert((_) => window.lidraughts.loadCssPath("analyse.relay-admin"))
    }, [
      (0, import_snabbdom42.h)("h2", [
        (0, import_snabbdom42.h)("span.text", { attrs: dataIcon("\uE00E") }, "Broadcast manager"),
        (0, import_snabbdom42.h)("a", {
          attrs: {
            href: `/broadcast/${ctrl14.data.slug}/${ctrl14.data.id}/edit`,
            "data-icon": "%"
          }
        })
      ]),
      (ctrl14.data.sync.ongoing ? stateOn : stateOff)(ctrl14),
      renderLog(ctrl14)
    ]);
  }
  function logSuccess(e) {
    return [
      e.moves ? (0, import_snabbdom42.h)("strong", "" + e.moves) : e.moves,
      ` new move${e.moves > 1 ? "s" : ""}`
    ];
  }
  function renderLog(ctrl14) {
    const dateFormatter = getDateFormatter();
    const logLines = ctrl14.data.sync.log.slice(0).reverse().map((e) => {
      const err = e.error && (0, import_snabbdom42.h)("a", {
        attrs: {
          href: ctrl14.data.sync.url,
          target: "_blank"
        }
      }, e.error);
      return (0, import_snabbdom42.h)("div" + (err ? ".err" : ""), {
        key: e.at,
        attrs: dataIcon(err ? "j" : "E")
      }, [
        (0, import_snabbdom42.h)("div", [
          ...err ? [err] : logSuccess(e),
          (0, import_snabbdom42.h)("time", dateFormatter(new Date(e.at)))
        ])
      ]);
    });
    if (ctrl14.loading()) logLines.unshift((0, import_snabbdom42.h)("div.load", [
      (0, import_snabbdom42.h)("i.ddloader"),
      "Polling source..."
    ]));
    return (0, import_snabbdom42.h)("div.log", logLines);
  }
  function stateOn(ctrl14) {
    return (0, import_snabbdom42.h)("div.state.on.clickable", {
      hook: bind("click", (_) => ctrl14.setSync(false)),
      attrs: dataIcon("B")
    }, [
      (0, import_snabbdom42.h)("div", [
        "Connected to source",
        (0, import_snabbdom42.h)("br"),
        ctrl14.data.sync.url.replace(/https?:\/\//, "")
      ])
    ]);
  }
  function stateOff(ctrl14) {
    return (0, import_snabbdom42.h)("div.state.off.clickable", {
      hook: bind("click", (_) => ctrl14.setSync(true)),
      attrs: dataIcon("G")
    }, [
      (0, import_snabbdom42.h)("div.fat", "Click to connect")
    ]);
  }
  var cachedDateFormatter;
  function getDateFormatter() {
    if (!cachedDateFormatter) cachedDateFormatter = window.Intl && Intl.DateTimeFormat ? new Intl.DateTimeFormat(document.documentElement.lang, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    }).format : function(d) {
      return d.toLocaleString();
    };
    return cachedDateFormatter;
  }

  // ../lidraughts/ui/analyse/src/study/relay/relayIntroView.ts
  var import_snabbdom43 = __toESM(require_snabbdom());
  init_util2();
  init_multiBoard();
  init_studyView();
  function relayIntroView_default(ctrl14) {
    const study2 = ctrl14.study;
    const relay = study2 && study2.relay;
    if (study2 && relay && relay.intro.active) return (0, import_snabbdom43.h)("div.intro", [
      (0, import_snabbdom43.h)("div.intro__text", [
        (0, import_snabbdom43.h)("h1", study2.data.name),
        (0, import_snabbdom43.h)("div", {
          hook: innerHTML(relay.data.markup, () => relay.data.markup)
        })
      ]),
      ctrl14.keyboardHelp ? view(ctrl14) : null,
      ctrl14.study ? overboard(ctrl14.study) : null,
      view17(study2.multiBoard, study2)
    ]);
  }

  // ../lidraughts/ui/analyse/src/study/playerBars.ts
  var import_snabbdom44 = __toESM(require_snabbdom());
  init_studyChapters();
  function playerBars_default(ctrl14) {
    const study2 = ctrl14.study, draughtsResult = ctrl14.data.pref.draughtsResult;
    if (!study2 || ctrl14.embed) return;
    const tags = study2.data.chapter.tags, playerNames = {
      white: findTag(tags, "white"),
      black: findTag(tags, "black")
    };
    if (!playerNames.white && !playerNames.black && !ops_exports.findInMainline(ctrl14.tree.root, (n) => !!n.clock)) return;
    const clocks = renderClocks(ctrl14), ticking = !isFinished(study2.data.chapter) && ctrl14.turnColor();
    return ["white", "black"].map((color) => renderPlayer2(tags, clocks, playerNames, color, ticking === color, ctrl14.bottomColor() !== color, draughtsResult));
  }
  function renderPlayer2(tags, clocks, playerNames, color, ticking, top, draughtsResult) {
    const title = findTag(tags, `${color}title`), elo = findTag(tags, `${color}elo`), result = resultOf(tags, color === "white", draughtsResult);
    return (0, import_snabbdom44.h)(`div.study__player.study__player-${top ? "top" : "bot"}`, {
      class: { ticking }
    }, [
      (0, import_snabbdom44.h)("div.left", [
        result && (0, import_snabbdom44.h)("span.result", result),
        (0, import_snabbdom44.h)("span.info", [
          title && (0, import_snabbdom44.h)("span.title", title + " "),
          (0, import_snabbdom44.h)("span.name", playerNames[color]),
          elo && (0, import_snabbdom44.h)("span.elo", elo)
        ])
      ]),
      clocks && clocks[color === "white" ? 0 : 1]
    ]);
  }

  // ../lidraughts/ui/analyse/src/serverSideUnderboard.ts
  init_common();
  init_util2();
  init_fen();
  function serverSideUnderboard_default(element, ctrl14) {
    const li7 = window.lidraughts;
    $(element).replaceWith(ctrl14.opts.$underboard);
    $("#adv-chart").attr("id", "acpl-chart");
    const data = ctrl14.getChartData(), maxNodes = 200, $panels = $(".analyse__underboard__panels > div"), $menu = $(".analyse__underboard__menu"), $timeChart = $("#movetimes-chart"), inputFen = document.querySelector(".analyse__underboard__fen"), unselect2 = (chart) => {
      chart.getSelectedPoints().forEach(function(point) {
        point.select(false);
      });
    };
    let lastFen2;
    if (!li7.AnalyseNVUI) {
      li7.pubsub.on("analysis.comp.toggle", (v) => {
        setTimeout(function() {
          (v ? $menu.find('[data-panel="computer-analysis"]') : $menu.find("span:eq(1)")).trigger("mousedown");
        }, 50);
      });
      li7.pubsub.on("analysis.change", (fen, _, mainlinePly) => {
        let chart, point, $chart = $("#acpl-chart");
        if (fen && fen !== lastFen2) {
          inputFen.value = toggleCoordinates(fen, ctrl14.isAlgebraic());
          lastFen2 = fen;
        }
        if ($chart.length) {
          chart = window.Highcharts && $chart.highcharts();
          if (chart) {
            if (mainlinePly != chart.lastPly) {
              if (mainlinePly === false) unselect2(chart);
              else {
                point = chart.series[0].data[mainlinePly - 1 - data.game.startedAtTurn];
                if (defined(point)) point.select();
                else unselect2(chart);
              }
            }
            chart.lastPly = mainlinePly;
          }
        }
        if ($timeChart.length) {
          chart = window.Highcharts && $timeChart.highcharts();
          if (chart) {
            if (mainlinePly != chart.lastPly) {
              if (mainlinePly === false) unselect2(chart);
              else {
                const white = mainlinePly % 2 !== 0;
                const serie = white ? 0 : 1;
                const turn = Math.floor((mainlinePly - 1 - data.game.startedAtTurn) / 2);
                point = chart.series[serie].data[turn];
                if (defined(point)) point.select();
                else unselect2(chart);
              }
            }
            chart.lastPly = mainlinePly;
          }
        }
      });
      li7.pubsub.on("analysis.server.progress", (d) => {
        if (!li7.advantageChart) startAdvantageChart();
        else if (li7.advantageChart.update) li7.advantageChart.update(d);
        if (d.analysis && !d.analysis.partial) $("#acpl-chart-loader").remove();
      });
    }
    var isPartialList = function(n) {
      var count = 0;
      for (let i = 0; i < n.length - 2; i++) {
        var skip2 = i > 0 && n[i].ply === n[i - 1].ply;
        if (!skip2) {
          count++;
          if (count > maxNodes) return false;
          if (!n[i].eval || !Object.keys(n[i].eval).length)
            return true;
        }
      }
      return false;
    };
    function chartLoader() {
      return '<div id="acpl-chart-loader"><span>' + li7.engineName + "<br>server analysis</span>" + li7.spinnerHtml + "</div>";
    }
    ;
    function startAdvantageChart() {
      if (li7.advantageChart || li7.AnalyseNVUI) return;
      const loading = isPartialList(data.treeParts);
      const $panel = $panels.filter(".computer-analysis");
      if (!$("#acpl-chart").length) $panel.html('<div id="acpl-chart"></div>' + (loading ? chartLoader() : ""));
      else if (loading && !$("#acpl-chart-loader").length) $panel.append(chartLoader());
      li7.loadScript("javascripts/chart/acpl.js").then(function() {
        li7.advantageChart(ctrl14.getChartData(), ctrl14.trans, $("#acpl-chart")[0]);
      });
    }
    ;
    const storage2 = li7.storage.make("analysis.panel");
    const setPanel = function(panel2) {
      $menu.children(".active").removeClass("active").end().find(`[data-panel="${panel2}"]`).addClass("active");
      $panels.removeClass("active").filter("." + panel2).addClass("active");
      if ((panel2 == "move-times" || ctrl14.opts.hunter) && !li7.movetimeChart) try {
        li7.loadScript("javascripts/chart/movetime.js").then(function() {
          li7.movetimeChart(data, ctrl14.trans);
        });
      } catch (e) {
      }
      if ((panel2 == "computer-analysis" || ctrl14.opts.hunter) && $("#acpl-chart").length)
        setTimeout(startAdvantageChart, 200);
    };
    $menu.on("mousedown", "span", function() {
      const panel2 = $(this).data("panel");
      storage2.set(panel2);
      setPanel(panel2);
    });
    const stored = storage2.get();
    if (stored && $menu.children(`[data-panel="${stored}"]:visible`).length) setPanel(stored);
    else {
      const $menuCt = $menu.children('[data-panel="ctable"]');
      ($menuCt.length ? $menuCt : $menu.children(":first-child")).trigger("mousedown");
    }
    if (!data.analysis) {
      $panels.find("form.future-game-analysis").submit(function() {
        if ($(this).hasClass("must-login")) {
          if (confirm(ctrl14.trans("youNeedAnAccountToDoThat"))) location.href = "/signup";
          return false;
        }
        $.ajax(__spreadProps(__spreadValues({}, li7.formAjax($(this))), {
          success: startAdvantageChart,
          error: li7.reload
        }));
        return false;
      });
    }
    $panels.on("click", ".pdn", function() {
      const selection = window.getSelection(), range = document.createRange();
      range.selectNodeContents(this);
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
    });
    $panels.on("click", ".embed-howto", function() {
      const url = `${baseUrl()}/embed/${data.game.id}?theme=auto&bg=auto${location.hash}`;
      const iframe = '<iframe src="' + url + '"\nwidth="600" height="397" frameborder="0"></iframe>';
      $.modal($(
        '<strong style="font-size:1.5em">' + $(this).html() + "</strong><br /><br /><pre>" + li7.escapeHtml(iframe) + "</pre><br />" + iframe + '<br /><br /><a class="text" data-icon="\uE005" href="/developers#embed-game">Read more about embedding games</a>'
      ));
    });
    $("button.cheat-list").on("click", function() {
      $.post({
        url: $(this).data("url") + "?v=" + !$(this).hasClass("active")
      });
      $(this).toggleClass("active");
    });
  }

  // ../lidraughts/ui/common/src/gridHacks.ts
  init_throttle();
  function runner(hacks, throttleMs = 100) {
    let timeout;
    const runHacks = throttle(throttleMs, () => {
      window.lidraughts.raf(() => {
        hacks();
        schedule();
      });
    });
    function schedule() {
      timeout && clearTimeout(timeout);
      timeout = setTimeout(runHacks, 500);
    }
    runHacks();
  }
  var lastMainBoardHeight;
  function fixMainBoardHeight(container) {
    const mainBoard = container.querySelector(".main-board"), width = mainBoard.offsetWidth;
    if (lastMainBoardHeight != width) {
      lastMainBoardHeight = width;
      mainBoard.style.height = width + "px";
      mainBoard.querySelector(".cg-wrap").style.height = width + "px";
      window.lidraughts.dispatchEvent(document.body, "draughtsground.resize");
    }
  }
  var boundDraughtsgroundResize = false;
  function bindDraughtsgroundResizeOnce(f) {
    if (!boundDraughtsgroundResize) {
      boundDraughtsgroundResize = true;
      document.body.addEventListener("draughtsground.resize", f);
    }
  }
  function needsBoardHeightFix() {
    if (window.chrome) return false;
    const ffv = navigator.userAgent.split("Firefox/");
    return !ffv[1] || parseInt(ffv[1]) < 61;
  }

  // ../lidraughts/ui/analyse/src/gridHacks.ts
  var booted = false;
  function start4(container) {
    const runHacks = () => {
      if (needsBoardHeightFix()) fixMainBoardHeight(container);
      fixChatHeight(container);
    };
    runner(runHacks);
    bindDraughtsgroundResizeOnce(runHacks);
    if (!booted) {
      window.lidraughts.pubsub.on("chat.resize", runHacks);
      booted = true;
    }
  }
  function fixChatHeight(container) {
    const chat = container.querySelector(".mchat"), board = container.querySelector(".analyse__board .cg-wrap"), side3 = container.querySelector(".analyse__side");
    if (chat && board && side3) {
      const height = board.offsetHeight - side3.offsetHeight;
      if (height) chat.style.height = `calc(${height}px - 2vmin)`;
    }
  }

  // ../lidraughts/ui/analyse/src/view.ts
  init_fen();
  var li5 = window.lidraughts;
  function renderResult(ctrl14) {
    let result;
    if (ctrl14.data.game.status.id >= 30) switch (ctrl14.data.game.winner) {
      case "white":
        result = ctrl14.data.pref.draughtsResult ? "2-0" : "1-0";
        break;
      case "black":
        result = ctrl14.data.pref.draughtsResult ? "0-2" : "0-1";
        break;
      default:
        result = ctrl14.data.pref.draughtsResult ? "1-1" : "\xBD-\xBD";
    }
    const tags = [];
    if (result) {
      tags.push((0, import_snabbdom45.h)("div.result", result));
      const winner = getPlayer(ctrl14.data, ctrl14.data.game.winner), statusText = status(ctrl14);
      tags.push((0, import_snabbdom45.h)("div.status", [
        statusText,
        winner ? (statusText.length !== 0 ? ", " : "") + ctrl14.trans(winner.color == "white" ? "whiteIsVictorious" : "blackIsVictorious") : null
      ]));
    }
    return tags;
  }
  function makeConcealOf(ctrl14) {
    const conceal = ctrl14.study && ctrl14.study.data.chapter.conceal !== void 0 ? {
      owner: ctrl14.study.isChapterOwner(),
      ply: ctrl14.study.data.chapter.conceal
    } : null;
    if (conceal) return function(isMainline) {
      return function(path, node2) {
        if (!conceal || isMainline && conceal.ply >= node2.ply) return null;
        if (path_exports.contains(ctrl14.path, path)) return null;
        return conceal.owner ? "conceal" : "hide";
      };
    };
  }
  function renderAnalyse(ctrl14, concealOf) {
    return (0, import_snabbdom45.h)("div.analyse__moves.areplay", [
      ctrl14.embed && ctrl14.study ? (0, import_snabbdom45.h)("div.chapter-name", ctrl14.study.currentChapter().name) : null,
      renderOpeningBox(ctrl14),
      render2(ctrl14, concealOf)
    ].concat(renderResult(ctrl14)));
  }
  function wheel(ctrl14, e) {
    const target = e.target;
    if (target.tagName !== "PIECE" && target.tagName !== "SQUARE" && target.tagName !== "CG-BOARD") return;
    e.preventDefault();
    if (e.deltaY > 0) next(ctrl14);
    else if (e.deltaY < 0) prev(ctrl14);
    ctrl14.redraw();
    return false;
  }
  function inputs(ctrl14) {
    if (ctrl14.ongoing || !ctrl14.data.userAnalysis) return;
    if (ctrl14.redirecting) return spinner();
    return (0, import_snabbdom45.h)("div.copyables", [
      (0, import_snabbdom45.h)("div.pair", [
        (0, import_snabbdom45.h)("label.name", "FEN"),
        (0, import_snabbdom45.h)("input.copyable.autoselect.analyse__underboard__fen", {
          attrs: {
            spellCheck: false,
            value: ctrl14.isAlgebraic() ? toggleCoordinates(ctrl14.node.fen, true) : ctrl14.node.fen
          },
          hook: bind("change", (e) => {
            const value = e.target.value;
            if (value !== ctrl14.node.fen) ctrl14.changeFen(value);
          })
        })
      ]),
      (0, import_snabbdom45.h)("div.pdn", [
        (0, import_snabbdom45.h)("div.pair", [
          (0, import_snabbdom45.h)("label.name", "PDN"),
          (0, import_snabbdom45.h)("textarea.copyable.autoselect", {
            attrs: { spellCheck: false },
            hook: {
              postpatch: (_, vnode) => {
                vnode.elm.value = renderFullTxt(ctrl14);
              }
            }
          }),
          (0, import_snabbdom45.h)("button.button.button-thin.action.text", {
            attrs: dataIcon("G"),
            hook: bind("click", (_) => {
              const pdn = $(".copyables .pdn textarea").val();
              if (pdn !== renderFullTxt(ctrl14)) ctrl14.changePdn(pdn);
            }, ctrl14.redraw)
          }, ctrl14.trans.noarg("importPdn"))
        ])
      ])
    ]);
  }
  function jumpButton(icon, effect, enabled) {
    return (0, import_snabbdom45.h)("button.fbt", {
      class: { disabled: !enabled },
      attrs: { "data-act": effect, "data-icon": icon }
    });
  }
  function dataAct(e) {
    const target = e.target;
    return target.getAttribute("data-act") || target.parentNode.getAttribute("data-act");
  }
  function repeater(ctrl14, action2) {
    const repeat = function() {
      control_exports[action2](ctrl14);
      ctrl14.redraw();
      delay = Math.max(100, delay - delay / 15);
      timeout = setTimeout(repeat, delay);
    };
    let delay = 350;
    let timeout = setTimeout(repeat, 500);
    control_exports[action2](ctrl14);
    const eventName = window.lidraughts.hasTouchEvents ? "touchend" : "mouseup";
    document.addEventListener(eventName, () => clearTimeout(timeout), { once: true });
  }
  function controls(ctrl14) {
    const canJumpPrev = ctrl14.path !== "", canJumpNext = !!ctrl14.node.children[0], menuIsOpen = ctrl14.actionMenu.open, multiBoardMenu = ctrl14.study && ctrl14.study.relay && ctrl14.study.members.canContribute() && ctrl14.study.multiBoardMenu, showFullCaptureHint = !ctrl14.embed && !ctrl14.data.isAnon && !ctrl14.data.pref.fullCapture && li5.once("fullcapture-info-seen"), noarg = ctrl14.trans.noarg;
    return (0, import_snabbdom45.h)("div.analyse__controls.analyse-controls", {
      hook: onInsert((el) => {
        bindMobileMousedown(el, (e) => {
          const action2 = dataAct(e);
          if (action2 === "prev" || action2 === "next") repeater(ctrl14, action2);
          else if (action2 === "first") first(ctrl14);
          else if (action2 === "last") last3(ctrl14);
          else if (action2 === "explorer") ctrl14.toggleExplorer();
          else if (action2 === "practice") ctrl14.togglePractice();
          else if (action2 === "menu") {
            ctrl14.actionMenu.toggle();
            if (ctrl14.study && ctrl14.study.multiBoardMenu)
              ctrl14.study.multiBoardMenu.open = false;
          } else if (action2 === "multiboard-menu") {
            ctrl14.actionMenu.open = false;
            if (ctrl14.study && ctrl14.study.multiBoardMenu)
              ctrl14.study.multiBoardMenu.toggle();
          }
        }, ctrl14.redraw);
        if (showFullCaptureHint) {
          setTimeout(() => {
            $(el).powerTip({
              closeDelay: 200,
              offset: 20,
              placement: "n",
              manual: true
            }).data(
              "powertipjq",
              $(el).children(".fullcapture-info").clone().removeClass("none").on("click", function() {
                $(el).powerTip("hide");
              })
            ).powerTip("show");
            setTimeout(() => $(el).powerTip("hide"), 14e3);
          }, 1500);
        }
      })
    }, [
      ctrl14.embed ? null : (0, import_snabbdom45.h)("div.features", ctrl14.studyPractice ? [
        (0, import_snabbdom45.h)("a.fbt", {
          attrs: {
            title: noarg("analysis"),
            target: "_blank",
            href: ctrl14.studyPractice.analysisUrl(),
            "data-icon": "A"
          }
        })
      ] : [
        multiBoardMenu ? (0, import_snabbdom45.h)("button.fbt", {
          class: { active: multiBoardMenu.open },
          attrs: {
            title: "Multiboard",
            "data-act": "multiboard-menu",
            "data-icon": "\uE008"
          }
        }) : null,
        (0, import_snabbdom45.h)("button.fbt", {
          attrs: {
            title: noarg("openingExplorerAndTablebase"),
            "data-act": "explorer",
            "data-icon": "]"
          },
          class: {
            hidden: menuIsOpen || !ctrl14.explorer.allowed() || !!ctrl14.retro,
            active: ctrl14.explorer.enabled()
          }
        }),
        ctrl14.ceval.possible && ctrl14.ceval.allowed() && !ctrl14.isGamebook() ? (0, import_snabbdom45.h)("button.fbt", {
          attrs: {
            title: noarg("practiceWithComputer"),
            "data-act": "practice",
            "data-icon": "\uE001"
          },
          class: {
            hidden: menuIsOpen || !!ctrl14.retro,
            active: !!ctrl14.practice
          }
        }) : null
      ]),
      (0, import_snabbdom45.h)("div.jumps", [
        jumpButton("W", "first", canJumpPrev),
        jumpButton("Y", "prev", canJumpPrev),
        jumpButton("X", "next", canJumpNext),
        jumpButton("V", "last", canJumpNext)
      ]),
      showFullCaptureHint ? (0, import_snabbdom45.h)("div.fullcapture-info.info.none", [
        (0, import_snabbdom45.h)("strong.title.text", { attrs: dataIcon("\uE005") }, noarg("speedUpYourAnalysis")),
        (0, import_snabbdom45.h)("span.content", {
          hook: onInsert((el) => {
            el.innerHTML = ctrl14.trans(
              "enableFullCaptureAtXPreferences",
              '<i><a href="/account/preferences/game-behavior">' + noarg("gameBehavior") + "</a></i>"
            );
          })
        })
      ]) : null,
      (0, import_snabbdom45.h)("div"),
      ctrl14.studyPractice ? (0, import_snabbdom45.h)("div.noop") : (0, import_snabbdom45.h)("button.fbt", {
        class: { active: menuIsOpen },
        attrs: {
          title: noarg("menu"),
          "data-act": "menu",
          "data-icon": "["
        }
      })
    ]);
  }
  function renderOpeningBox(ctrl14) {
    let opening2 = ctrl14.tree.getOpening(ctrl14.nodeList);
    if (!opening2 && !ctrl14.path) opening2 = ctrl14.data.game.opening;
    if (opening2) return (0, import_snabbdom45.h)("div.opening_box", {
      attrs: { title: opening2.code + " " + opening2.name }
    }, [
      (0, import_snabbdom45.h)("strong", opening2.code),
      " " + opening2.name
    ]);
  }
  function forceInnerCoords(ctrl14, v) {
    if (ctrl14.data.pref.coords == 2)
      $("body").toggleClass("coords-in", v).toggleClass("coords-out", !v);
  }
  function addChapterId(study2, cssClass) {
    return cssClass + (study2 && study2.data.chapter ? "." + study2.data.chapter.id : "");
  }
  function view_default(ctrl14) {
    if (ctrl14.nvui) return ctrl14.nvui.render(ctrl14);
    const concealOf = makeConcealOf(ctrl14), study2 = ctrl14.study, showCevalPvs = !(ctrl14.retro && ctrl14.retro.isSolving()) && !ctrl14.practice, menuIsOpen = ctrl14.actionMenu.open, multiBoardMenu = ctrl14.study && ctrl14.study.multiBoardMenu, multiBoardMenuIsOpen = multiBoardMenu && multiBoardMenu.open && ctrl14.study && ctrl14.study.members.canContribute(), gamebookPlay = ctrl14.gamebookPlay(), gamebookPlayView = gamebookPlay && render6(gamebookPlay), gamebookEditView = running(ctrl14) ? render5(ctrl14) : void 0, playerBars = playerBars_default(ctrl14), clocks = !playerBars && renderClocks(ctrl14), gaugeOn = ctrl14.showEvalGauge(), needsInnerCoords = !!gaugeOn || !!playerBars, intro = relayIntroView_default(ctrl14);
    return (0, import_snabbdom45.h)("main.analyse.variant-" + ctrl14.data.game.variant.key, {
      hook: {
        insert: (vn) => {
          forceInnerCoords(ctrl14, needsInnerCoords);
          if (!!playerBars != $("body").hasClass("header-margin")) {
            li5.raf(() => {
              $("body").toggleClass("header-margin", !!playerBars);
              ctrl14.redraw();
            });
          }
          start4(vn.elm);
        },
        update(_, _2) {
          forceInnerCoords(ctrl14, needsInnerCoords);
        },
        postpatch(old, vnode) {
          if (old.data.gaugeOn !== gaugeOn) li5.dispatchEvent(document.body, "draughtsground.resize");
          vnode.data.gaugeOn = gaugeOn;
        }
      },
      class: {
        "comp-off": !ctrl14.showComputer(),
        "gauge-on": gaugeOn,
        "has-players": !!playerBars,
        "has-clocks": !!clocks,
        "has-intro": !!intro,
        "analyse-hunter": ctrl14.opts.hunter
      }
    }, [
      ctrl14.keyboardHelp ? view(ctrl14) : null,
      study2 ? overboard(study2) : null,
      intro || (0, import_snabbdom45.h)(addChapterId(study2, "div.analyse__board.main-board.is" + ctrl14.data.game.variant.board.key), {
        hook: window.lidraughts.hasTouchEvents || ctrl14.gamebookPlay() ? void 0 : bind("wheel", (e) => wheel(ctrl14, e))
      }, [
        ...clocks || [],
        playerBars ? playerBars[ctrl14.bottomIsWhite() ? 1 : 0] : null,
        render4(ctrl14),
        playerBars ? playerBars[ctrl14.bottomIsWhite() ? 0 : 1] : null
      ]),
      gaugeOn && !intro ? view_exports.renderGauge(ctrl14) : null,
      gamebookPlayView || (intro ? null : (0, import_snabbdom45.h)(addChapterId(study2, "div.analyse__tools"), [
        ...menuIsOpen ? [view2(ctrl14)] : multiBoardMenu && multiBoardMenuIsOpen ? [multiBoardMenu.view(ctrl14.study)] : [
          view_exports.renderCeval(ctrl14),
          showCevalPvs ? view_exports.renderPvs(ctrl14) : null,
          renderAnalyse(ctrl14, concealOf),
          gamebookEditView || view18(ctrl14, concealOf),
          retroView_default(ctrl14) || practiceView_default(ctrl14) || explorerView_default(ctrl14)
        ]
      ])),
      gamebookPlayView || intro ? null : controls(ctrl14),
      ctrl14.embed || intro ? null : (0, import_snabbdom45.h)("div.analyse__underboard", {
        hook: ctrl14.synthetic || playable(ctrl14.data) ? void 0 : onInsert((elm) => serverSideUnderboard_default(elm, ctrl14))
      }, study2 ? underboard2(ctrl14) : [inputs(ctrl14)]),
      intro ? null : render7(ctrl14),
      ctrl14.embed ? null : ctrl14.studyPractice ? side(study2) : (0, import_snabbdom45.h)(
        "aside.analyse__side",
        {
          hook: onInsert((elm) => {
            ctrl14.opts.$side && ctrl14.opts.$side.length && $(elm).replaceWith(ctrl14.opts.$side);
            $(elm).append($(".streamers").clone().removeClass("none"));
          })
        },
        ctrl14.studyPractice ? [side(study2)] : study2 ? [side2(study2)] : [
          ctrl14.forecast ? forecastView_default(ctrl14, ctrl14.forecast) : null,
          !ctrl14.synthetic && playable(ctrl14.data) ? (0, import_snabbdom45.h)(
            "div.back-to-game",
            (0, import_snabbdom45.h)("a.button.button-empty.text", {
              attrs: {
                href: game(ctrl14.data, ctrl14.data.player.color),
                "data-icon": "i"
              }
            }, ctrl14.trans.noarg("backToGame"))
          ) : null
        ]
      ),
      !intro && study2 && study2.relay ? relayManagerView_default(study2.relay) : null,
      ctrl14.opts.chat && (0, import_snabbdom45.h)("section.mchat", {
        hook: onInsert((_) => {
          if (ctrl14.opts.chat.instance) ctrl14.opts.chat.instance.destroy();
          ctrl14.opts.chat.parseMoves = true;
          li5.makeChat(ctrl14.opts.chat, (chat) => {
            ctrl14.opts.chat.instance = chat;
          });
        })
      }),
      ctrl14.embed ? null : (0, import_snabbdom45.h)("div.chat__members.none", {
        hook: onInsert((el) => $(el).watchers())
      }, [(0, import_snabbdom45.h)("span.number", "\xA0"), " ", ctrl14.trans.noarg("spectators"), " ", (0, import_snabbdom45.h)("span.list")])
    ]);
  }

  // ../lidraughts/ui/chat/src/main.ts
  var main_exports2 = {};
  __export(main_exports2, {
    default: () => LidraughtsChat
  });
  var import_snabbdom52 = __toESM(require_snabbdom());

  // ../lidraughts/ui/chat/src/preset.ts
  var import_snabbdom47 = __toESM(require_snabbdom());

  // ../lidraughts/ui/chat/src/util.ts
  var import_snabbdom46 = __toESM(require_snabbdom());
  function userLink(u, title, id) {
    let trunc = u;
    if (trunc.length > 14) {
      const space = trunc.indexOf(" ");
      if (space > 2) {
        trunc = trunc.slice(0, 1) + "." + trunc.slice(space);
      }
      trunc = trunc.slice(0, 14);
    }
    const title64 = title && title.endsWith("-64");
    return (0, import_snabbdom46.h)("a", {
      // can't be inlined because of thunks
      class: {
        "user-link": true,
        ulpt: true
      },
      attrs: {
        href: "/@/" + (id || u)
      }
    }, title ? [
      (0, import_snabbdom46.h)(
        "span.title",
        title64 ? { attrs: { "data-title64": true } } : title == "BOT" ? { attrs: { "data-bot": true } } : {},
        title64 ? title.slice(0, title.length - 3) : title
      ),
      trunc
    ] : [trunc]);
  }
  function spinner2() {
    return (0, import_snabbdom46.h)("div.spinner", [
      (0, import_snabbdom46.h)("svg", { attrs: { viewBox: "0 0 40 40" } }, [
        (0, import_snabbdom46.h)("circle", {
          attrs: { cx: 20, cy: 20, r: 18, fill: "none" }
        })
      ])
    ]);
  }
  function bind3(eventName, f) {
    return {
      insert: (vnode) => {
        vnode.elm.addEventListener(eventName, f);
      }
    };
  }

  // ../lidraughts/ui/chat/src/preset.ts
  var groups = {
    start: [
      "hi/Hello",
      "gl/Good luck",
      "hf/Have fun!",
      "u2/You too!"
    ].map(splitIt),
    end: [
      "gg/Good game",
      "wp/Well played",
      "ty/Thank you",
      "gtg/I've got to go",
      "bye/Bye!"
    ].map(splitIt)
  };
  function presetCtrl(opts) {
    let group = opts.initialGroup;
    let said = [];
    return {
      group: () => group,
      said: () => said,
      setGroup(p) {
        if (p !== group) {
          group = p;
          if (!p) said = [];
          opts.redraw();
        }
      },
      post(preset) {
        if (!group) return;
        const sets = groups[group];
        if (!sets) return;
        if (said.includes(preset.key)) return;
        opts.post(preset.text);
        said.push(preset.key);
      }
    };
  }
  function presetView(ctrl14) {
    const group = ctrl14.group();
    if (!group) return;
    const sets = groups[group];
    const said = ctrl14.said();
    return sets && said.length < 2 ? (0, import_snabbdom47.h)("div.mchat__presets", sets.map((p) => {
      const disabled2 = said.includes(p.key);
      return (0, import_snabbdom47.h)("span", {
        class: {
          disabled: disabled2
        },
        attrs: {
          title: p.text,
          disabled: disabled2
        },
        hook: bind3("click", () => {
          !disabled2 && ctrl14.post(p);
        })
      }, p.key);
    })) : void 0;
  }
  function splitIt(s) {
    const parts = s.split("/");
    return {
      key: parts[0],
      text: parts[1]
    };
  }

  // ../lidraughts/ui/chat/src/note.ts
  var import_snabbdom48 = __toESM(require_snabbdom());

  // ../lidraughts/ui/chat/src/xhr.ts
  function userModInfo(username) {
    return $.get("/mod/chat-user/" + username);
  }
  function flag(resource, username, text) {
    return $.post("/report/flag", { username, resource, text });
  }
  function getNote(id) {
    return $.get(noteUrl(id));
  }
  function setNote(id, text) {
    return $.post(noteUrl(id), { text });
  }
  function noteUrl(id) {
    return `/${id}/note`;
  }

  // ../lidraughts/ui/chat/src/note.ts
  function noteCtrl(opts) {
    let text;
    const doPost = window.lidraughts.debounce(() => {
      setNote(opts.id, text);
    }, 1e3);
    return {
      id: opts.id,
      trans: opts.trans,
      text: () => text,
      fetch() {
        getNote(opts.id).then((t) => {
          text = t || "";
          opts.redraw();
        });
      },
      post(t) {
        text = t;
        doPost();
      }
    };
  }
  function noteView(ctrl14) {
    const text = ctrl14.text();
    if (text == void 0) return (0, import_snabbdom48.h)("div.loading", {
      hook: {
        insert: ctrl14.fetch
      }
    }, [spinner2()]);
    return (0, import_snabbdom48.h)("textarea", {
      attrs: {
        placeholder: ctrl14.trans("typePrivateNotesHere")
      },
      hook: {
        insert(vnode) {
          const $el = $(vnode.elm);
          $el.val(text).on("change keyup paste", () => {
            ctrl14.post($el.val());
          });
        }
      }
    });
  }

  // ../lidraughts/ui/chat/src/moderation.ts
  var import_snabbdom49 = __toESM(require_snabbdom());
  function moderationCtrl(opts) {
    let data;
    let loading = false;
    const open = (username) => {
      if (opts.permissions.timeout) {
        loading = true;
        userModInfo(username).then((d) => {
          data = d;
          loading = false;
          opts.redraw();
        });
      } else {
        data = {
          id: username,
          username
        };
      }
      opts.redraw();
    };
    const close = () => {
      data = void 0;
      loading = false;
      opts.redraw();
    };
    return {
      loading: () => loading,
      data: () => data,
      reasons: opts.reasons,
      permissions: () => opts.permissions,
      open,
      close,
      timeout(reason) {
        data && window.lidraughts.pubsub.emit("socket.send", "timeout", {
          userId: data.id,
          reason: reason.key
        });
        close();
        opts.redraw();
      },
      shadowban() {
        loading = true;
        data && $.post("/mod/" + data.id + "/troll/true").then(() => data && open(data.username));
        opts.redraw();
      }
    };
  }
  function lineAction(username) {
    return (0, import_snabbdom49.h)("i.mod", {
      attrs: {
        "data-icon": "\uE002",
        "data-username": username,
        title: "Moderation"
      }
    });
  }
  function moderationView(ctrl14) {
    if (!ctrl14) return;
    if (ctrl14.loading()) return [(0, import_snabbdom49.h)("div.loading", spinner2())];
    const data = ctrl14.data();
    if (!data) return;
    const perms = ctrl14.permissions();
    const infos = data.history ? (0, import_snabbdom49.h)("div.infos.block", [
      window.lidraughts.numberFormat(data.games || 0) + " games",
      data.troll ? "TROLL" : void 0,
      data.engine ? "ENGINE" : void 0,
      data.booster ? "BOOSTER" : void 0
    ].map((t) => t && (0, import_snabbdom49.h)("span", t)).concat([
      (0, import_snabbdom49.h)("a", {
        attrs: {
          href: "/@/" + data.username + "?mod"
        }
      }, "profile")
    ]).concat(
      perms.shadowban ? [
        (0, import_snabbdom49.h)("a", {
          attrs: {
            href: "/mod/" + data.username + "/communication"
          }
        }, "coms")
      ] : []
    )) : void 0;
    const timeout = perms.timeout ? (0, import_snabbdom49.h)("div.timeout.block", [
      (0, import_snabbdom49.h)("strong", "Timeout 10 minutes for"),
      ...ctrl14.reasons.map((r) => {
        return (0, import_snabbdom49.h)("a.text", {
          attrs: { "data-icon": "p" },
          hook: bind3("click", () => ctrl14.timeout(r))
        }, r.name);
      }),
      ...data.troll || !perms.shadowban ? [] : [(0, import_snabbdom49.h)("div.shadowban", [
        "Or ",
        (0, import_snabbdom49.h)("button.button.button-red.button-empty", {
          hook: bind3("click", ctrl14.shadowban)
        }, "shadowban")
      ])]
    ]) : (0, import_snabbdom49.h)("div.timeout.block", [
      (0, import_snabbdom49.h)("strong", "Moderation"),
      (0, import_snabbdom49.h)("a.text", {
        attrs: { "data-icon": "p" },
        hook: bind3("click", () => ctrl14.timeout(ctrl14.reasons[0]))
      }, "Timeout 10 minutes")
    ]);
    const history2 = data.history ? (0, import_snabbdom49.h)("div.history.block", [
      (0, import_snabbdom49.h)("strong", "Timeout history"),
      (0, import_snabbdom49.h)("table", (0, import_snabbdom49.h)("tbody.slist", {
        hook: {
          insert: () => window.lidraughts.pubsub.emit("content_loaded")
        }
      }, data.history.map(function(e) {
        return (0, import_snabbdom49.h)("tr", [
          (0, import_snabbdom49.h)("td.reason", e.reason),
          (0, import_snabbdom49.h)("td.mod", e.mod),
          (0, import_snabbdom49.h)("td", (0, import_snabbdom49.h)("time.timeago", {
            attrs: { datetime: e.date }
          }))
        ]);
      })))
    ]) : void 0;
    return [
      (0, import_snabbdom49.h)("div.top", { key: "mod-" + data.id }, [
        (0, import_snabbdom49.h)("span.text", {
          attrs: { "data-icon": "\uE002" }
        }, [userLink(data.username)]),
        (0, import_snabbdom49.h)("a", {
          attrs: { "data-icon": "L" },
          hook: bind3("click", ctrl14.close)
        })
      ]),
      (0, import_snabbdom49.h)("div.mchat__content.moderation", [
        infos,
        timeout,
        history2
      ])
    ];
  }

  // ../lidraughts/ui/chat/src/ctrl.ts
  init_common();
  var li6 = window.lidraughts;
  function ctrl_default2(opts, redraw) {
    const data = opts.data;
    data.domVersion = 1;
    const maxLines = 200;
    const maxLinesDrop = 50;
    const palantir = {
      instance: void 0,
      loaded: false,
      enabled: prop(!!data.palantir)
    };
    const allTabs = ["discussion"];
    if (opts.noteId) allTabs.push("note");
    if (opts.plugin) allTabs.push(opts.plugin.tab.key);
    const tabStorage = li6.storage.make("chat.tab"), storedTab = tabStorage.get();
    let moderation;
    const vm = {
      tab: allTabs.find((tab) => tab === storedTab) || allTabs[0],
      enabled: opts.alwaysEnabled || !li6.storage.get("nochat"),
      placeholderKey: "talkInChat",
      loading: false,
      timeout: opts.timeout,
      writeable: opts.writeable
    };
    if (allTabs.length > 1 && vm.tab === "discussion" && li6.storage.get("nochat")) vm.tab = allTabs[1];
    const post = function(text) {
      text = text.trim();
      if (!text) return;
      if (text.length > 140) {
        alert("Max length: 140 chars. " + text.length + " chars used.");
        return;
      }
      li6.pubsub.emit("socket.send", "talk", text);
    };
    const onTimeout = function(username) {
      data.lines.forEach((l) => {
        if (l.u === username) l.d = true;
      });
      if (username.toLowerCase() === data.userId) vm.timeout = true;
      data.domVersion++;
      redraw();
    };
    const onReinstate = function(userId) {
      if (userId === data.userId) {
        vm.timeout = false;
        redraw();
      }
    };
    const onMessage = function(line) {
      data.lines.push(line);
      const nb = data.lines.length;
      if (nb > maxLines) {
        data.lines.splice(0, nb - maxLines + maxLinesDrop);
        data.domVersion++;
      }
      redraw();
    };
    const onWriteable = function(v) {
      vm.writeable = v;
      redraw();
    };
    const onPermissions = function(obj) {
      let p;
      for (p in obj) opts.permissions[p] = obj[p];
      instanciateModeration();
      redraw();
    };
    const trans = li6.trans(opts.i18n);
    function canMod() {
      return opts.permissions.timeout || opts.permissions.local;
    }
    function instanciateModeration() {
      moderation = canMod() ? moderationCtrl({
        reasons: opts.timeoutReasons || [{ key: "other", name: "Inappropriate behavior" }],
        permissions: opts.permissions,
        redraw
      }) : void 0;
      if (canMod()) opts.loadCss("chat.mod");
    }
    instanciateModeration();
    const note = opts.noteId ? noteCtrl({
      id: opts.noteId,
      trans,
      redraw
    }) : void 0;
    const preset = presetCtrl({
      initialGroup: opts.preset,
      post,
      redraw
    });
    const subs = [
      ["socket.in.message", onMessage],
      ["socket.in.chat_timeout", onTimeout],
      ["socket.in.chat_reinstate", onReinstate],
      ["chat.writeable", onWriteable],
      ["chat.permissions", onPermissions],
      ["palantir.toggle", palantir.enabled]
    ];
    subs.forEach(([eventName, callback]) => li6.pubsub.on(eventName, callback));
    const destroy = () => {
      subs.forEach(([eventName, callback]) => li6.pubsub.off(eventName, callback));
    };
    const emitEnabled = () => li6.pubsub.emit("chat.enabled", vm.enabled);
    emitEnabled();
    return {
      data,
      opts,
      vm,
      allTabs,
      setTab(t) {
        vm.tab = t;
        tabStorage.set(t);
        if (t === "discussion") li6.requestIdleCallback(() => $(".mchat__say").focus());
        redraw();
      },
      moderation: () => moderation,
      note,
      preset,
      post,
      trans,
      plugin: opts.plugin,
      setEnabled(v) {
        vm.enabled = v;
        emitEnabled();
        if (!v) li6.storage.set("nochat", "1");
        else li6.storage.remove("nochat");
        redraw();
      },
      redraw,
      palantir,
      destroy
    };
  }

  // ../lidraughts/ui/chat/src/view.ts
  var import_snabbdom51 = __toESM(require_snabbdom());

  // ../lidraughts/ui/chat/src/discussion.ts
  var import_snabbdom50 = __toESM(require_snabbdom());

  // ../lidraughts/ui/chat/src/spam.ts
  function skip(txt) {
    return analyse(txt) && window.lidraughts.storage.get("chat-spam") != "1";
  }
  function hasTeamUrl(txt) {
    return !!txt.match(teamUrlRegex);
  }
  function report(txt) {
    if (analyse(txt)) {
      $.post("/jslog/" + window.location.href.substr(-12) + "?n=spam");
      window.lidraughts.storage.set("chat-spam", "1");
    }
  }
  var spamRegex = new RegExp([
    "xcamweb.com",
    "(^|[^i])chess-bot",
    "chess-cheat",
    "coolteenbitch",
    "letcafa.webcam",
    "tinyurl.com/",
    "wooga.info/",
    "bit.ly/",
    "wbt.link/",
    "eb.by/",
    "001.rs/",
    "shr.name/",
    "u.to/",
    ".3-a.net",
    ".ssl443.org",
    ".ns02.us",
    ".myftp.info",
    ".flinkup.com",
    ".serveusers.com",
    "badoogirls.com",
    "hide.su",
    "wyon.de",
    "sexdatingcz.club"
  ].map((url) => {
    return url.replace(/\./g, "\\.").replace(/\//g, "\\/");
  }).join("|"));
  function analyse(txt) {
    return !!txt.match(spamRegex);
  }
  var teamUrlRegex = /lidraughts\.org\/team\//;

  // ../lidraughts/ui/chat/src/enhance.ts
  function enhance(text, parseMoves) {
    const escaped = window.lidraughts.escapeHtml(text);
    const linked = autoLink(escaped);
    const plied = parseMoves && linked === escaped ? addPlies(linked) : linked;
    return plied;
  }
  var moreThanTextPattern = /[&<>"@]/;
  var possibleLinkPattern = /\.\w/;
  function isMoreThanText(str) {
    return moreThanTextPattern.test(str) || possibleLinkPattern.test(str);
  }
  var linkPattern = /\b(https?:\/\/|lidraughts\.org\/)[-–—\w+&'@#\/%?=()~|!:,.;]+[\w+&@#\/%=~|]/gi;
  function linkReplace(url, scheme) {
    if (url.includes("&quot;")) return url;
    const fullUrl = scheme === "lidraughts.org/" ? "https://" + url : url;
    const minUrl = url.replace(/^https:\/\//, "");
    return '<a target="_blank" rel="nofollow noopener noreferrer" href="' + fullUrl + '">' + minUrl + "</a>";
  }
  var userPattern = /(^|[^\w@#/])(@|(?:https:\/\/)?lidraughts\.org\/@\/)([\w-]{2,})/g;
  var pawnDropPattern = /^[a-h][2-7]$/;
  function userLinkReplace(orig, prefix, scheme, user) {
    if (user.length > 20 || scheme === "@" && user.match(pawnDropPattern)) return orig;
    return prefix + '<a href="/@/' + user + '">@' + user + "</a>";
  }
  function autoLink(html) {
    return html.replace(userPattern, userLinkReplace).replace(linkPattern, linkReplace);
  }
  var movePattern = /\b(\d+)\s*(\.+)\s*(?:\d{1,2}[x-]{1}\d{1,2}|\d{4})[!\?=]{0,5}/gi;
  function moveReplacer(match, turn, dots) {
    if (turn < 1 || turn > 200) return match;
    const ply = turn * 2 - (dots.length > 1 ? 0 : 1);
    return '<a class="jump" data-ply="' + ply + '">' + match + "</a>";
  }
  function addPlies(html) {
    return html.replace(movePattern, moveReplacer);
  }

  // ../lidraughts/ui/chat/src/discussion.ts
  var whisperRegex = /^\/w(?:hisper)?\s/;
  function discussion_default(ctrl14) {
    if (!ctrl14.vm.enabled) return [];
    const scrollCb = (vnode) => {
      const el = vnode.elm;
      if (ctrl14.data.lines.length > 5) {
        const autoScroll2 = el.scrollTop === 0 || el.scrollTop > el.scrollHeight - el.clientHeight - 100;
        if (autoScroll2) {
          el.scrollTop = 999999;
          setTimeout((_) => el.scrollTop = 999999, 300);
        }
      }
    }, mod = ctrl14.moderation();
    const vnodes = [
      (0, import_snabbdom50.h)("ol.mchat__messages.chat-v-" + ctrl14.data.domVersion, {
        attrs: {
          role: "log",
          "aria-live": "polite",
          "aria-atomic": false
        },
        hook: {
          insert(vnode) {
            const $el = $(vnode.elm).on("click", "a.jump", (e) => {
              window.lidraughts.pubsub.emit("jump", e.target.getAttribute("data-ply"));
            });
            if (mod) $el.on("click", ".mod", (e) => {
              mod.open(e.target.getAttribute("data-username").split(" ")[0]);
            });
            else $el.on(
              "click",
              ".flag",
              (e) => report2(ctrl14, e.target.parentNode)
            );
            scrollCb(vnode);
          },
          postpatch: (_, vnode) => scrollCb(vnode)
        }
      }, selectLines(ctrl14).map((line) => renderLine(ctrl14, line))),
      renderInput(ctrl14)
    ];
    const presets = presetView(ctrl14.preset);
    if (presets) vnodes.push(presets);
    return vnodes;
  }
  function renderInput(ctrl14) {
    if (!ctrl14.vm.writeable) return;
    if (ctrl14.data.loginRequired && !ctrl14.data.userId || ctrl14.data.restricted)
      return (0, import_snabbdom50.h)("input.mchat__say", {
        attrs: {
          placeholder: ctrl14.trans("loginToChat"),
          disabled: true
        }
      });
    let placeholder;
    if (ctrl14.vm.timeout) placeholder = ctrl14.trans("youHaveBeenTimedOut");
    else if (ctrl14.opts.blind) placeholder = "Chat";
    else placeholder = ctrl14.trans.noarg(ctrl14.vm.placeholderKey);
    return (0, import_snabbdom50.h)("input.mchat__say", {
      attrs: {
        placeholder,
        autocomplete: "off",
        maxlength: 140,
        disabled: ctrl14.vm.timeout || !ctrl14.vm.writeable
      },
      hook: {
        insert(vnode) {
          setupHooks(ctrl14, vnode.elm);
        }
      }
    });
  }
  var mouchListener;
  var setupHooks = (ctrl14, chatEl) => {
    chatEl.addEventListener(
      "keypress",
      (e) => setTimeout(() => {
        const el = e.target, txt = el.value, pub = ctrl14.opts.public;
        if (e.which == 10 || e.which == 13) {
          if (txt === "") $(".keyboard-move input").focus();
          else {
            report(txt);
            if (pub && hasTeamUrl(txt)) alert("Please don't advertise teams in the chat.");
            else ctrl14.post(txt);
            el.value = "";
            if (!pub) el.classList.remove("whisper");
          }
        } else {
          el.removeAttribute("placeholder");
          if (!pub) el.classList.toggle("whisper", !!txt.match(whisperRegex));
        }
      })
    );
    window.Mousetrap.bind("c", () => {
      chatEl.focus();
      return false;
    });
    window.Mousetrap(chatEl).bind("esc", () => chatEl.blur());
    const mouchEvents = ["touchstart", "mousedown"];
    if (mouchListener) mouchEvents.forEach(
      (event) => document.body.removeEventListener(event, mouchListener, { capture: true })
    );
    mouchListener = (e) => {
      if (!e.shiftKey && e.buttons !== 2 && e.button !== 2) chatEl.blur();
    };
    chatEl.onfocus = () => mouchEvents.forEach((event) => document.body.addEventListener(
      event,
      mouchListener,
      { passive: true, capture: true }
    ));
    chatEl.onblur = () => mouchEvents.forEach(
      (event) => document.body.removeEventListener(event, mouchListener, { capture: true })
    );
  };
  function sameLines(l1, l2) {
    return l1.d && l2.d && l1.u === l2.u;
  }
  function selectLines(ctrl14) {
    let prev2, ls = [];
    ctrl14.data.lines.forEach((line) => {
      if (!line.d && (!prev2 || !sameLines(prev2, line)) && (!line.r || ctrl14.opts.kobold) && !skip(line.t)) ls.push(line);
      prev2 = line;
    });
    return ls;
  }
  function updateText(parseMoves) {
    return (oldVnode, vnode) => {
      if (vnode.data.lidraughtsChat !== oldVnode.data.lidraughtsChat) {
        vnode.elm.innerHTML = enhance(vnode.data.lidraughtsChat, parseMoves);
      }
    };
  }
  function renderText(t, parseMoves) {
    if (isMoreThanText(t)) {
      const hook = updateText(parseMoves);
      return (0, import_snabbdom50.h)("t", {
        lidraughtsChat: t,
        hook: {
          create: hook,
          update: hook
        }
      });
    }
    return (0, import_snabbdom50.h)("t", t);
  }
  function report2(ctrl14, line) {
    const userA = line.querySelector("a.user-link");
    const text = line.querySelector("t").innerText;
    if (userA && confirm(`Report "${text}" to moderators?`)) flag(
      ctrl14.data.resourceId,
      userA.href.split("/")[4],
      text
    );
  }
  function renderLine(ctrl14, line) {
    const textNode = renderText(line.t, ctrl14.opts.parseMoves);
    if (line.u === "lidraughts") return (0, import_snabbdom50.h)("li.system", textNode);
    if (line.c) return (0, import_snabbdom50.h)("li", [
      (0, import_snabbdom50.h)("span.color", "[" + line.c + "]"),
      textNode
    ]);
    const displayName = line.n || line.u;
    const userNode = (0, import_snabbdom50.thunk)("a", displayName, userLink, [displayName, line.title, line.u]);
    return (0, import_snabbdom50.h)("li", {}, ctrl14.moderation() ? [
      line.u ? lineAction(line.u) : null,
      userNode,
      textNode
    ] : [
      ctrl14.data.userId && line.u && ctrl14.data.userId != line.u ? (0, import_snabbdom50.h)("i.flag", {
        attrs: {
          "data-icon": "!",
          title: "Report"
        }
      }) : null,
      userNode,
      textNode
    ]);
  }

  // ../lidraughts/ui/chat/src/view.ts
  function view_default2(ctrl14) {
    const mod = ctrl14.moderation();
    return (0, import_snabbdom51.h)("section.mchat" + (ctrl14.opts.alwaysEnabled ? "" : ".mchat-optional"), {
      class: {
        "mchat-mod": !!mod
      },
      hook: {
        destroy: ctrl14.destroy
      }
    }, moderationView(mod) || normalView(ctrl14));
  }
  function renderPalantir(ctrl14) {
    const p = ctrl14.palantir;
    if (!p.enabled()) return;
    return p.instance ? p.instance.render(import_snabbdom51.h) : (0, import_snabbdom51.h)("div.mchat__tab.palantir.palantir-slot", {
      attrs: {
        "data-icon": "\uE020",
        title: "Voice chat"
      },
      hook: bind3("click", () => {
        if (!p.loaded) {
          p.loaded = true;
          const li7 = window.lidraughts;
          li7.loadScript("javascripts/vendor/peerjs.min.js").then(() => {
            li7.loadScript(li7.compiledScript("palantir")).then(() => {
              p.instance = window.Palantir.palantir({
                uid: ctrl14.data.userId,
                redraw: ctrl14.redraw
              });
              ctrl14.redraw();
            });
          });
        }
      })
    });
  }
  function normalView(ctrl14) {
    const active = ctrl14.vm.tab;
    return [
      (0, import_snabbdom51.h)("div.mchat__tabs.nb_" + ctrl14.allTabs.length, [
        ...ctrl14.allTabs.map((t) => renderTab(ctrl14, t, active)),
        renderPalantir(ctrl14)
      ]),
      (0, import_snabbdom51.h)(
        "div.mchat__content." + active,
        active === "note" && ctrl14.note ? [noteView(ctrl14.note)] : ctrl14.plugin && active === ctrl14.plugin.tab.key ? [ctrl14.plugin.view()] : discussion_default(ctrl14)
      )
    ];
  }
  function renderTab(ctrl14, tab, active) {
    return (0, import_snabbdom51.h)("div.mchat__tab." + tab, {
      class: { "mchat__tab-active": tab === active },
      hook: bind3("click", () => ctrl14.setTab(tab))
    }, tabName(ctrl14, tab));
  }
  function tabName(ctrl14, tab) {
    if (tab === "discussion") return [
      (0, import_snabbdom51.h)("span", ctrl14.data.name),
      ctrl14.opts.alwaysEnabled ? void 0 : (0, import_snabbdom51.h)("input", {
        attrs: {
          type: "checkbox",
          title: ctrl14.trans.noarg("toggleTheChat"),
          checked: ctrl14.vm.enabled
        },
        hook: bind3("change", (e) => {
          ctrl14.setEnabled(e.target.checked);
        })
      })
    ];
    if (tab === "note") return [(0, import_snabbdom51.h)("span", ctrl14.trans.noarg("notes"))];
    if (ctrl14.plugin && tab === ctrl14.plugin.tab.key) return [(0, import_snabbdom51.h)("span", ctrl14.plugin.tab.name)];
    return [];
  }

  // ../lidraughts/ui/chat/src/main.ts
  var import_class = __toESM(require_class());
  var import_attributes = __toESM(require_attributes());
  function LidraughtsChat(element, opts) {
    const patch2 = (0, import_snabbdom52.init)([import_class.default, import_attributes.default]);
    let vnode, ctrl14;
    function redraw() {
      vnode = patch2(vnode, view_default2(ctrl14));
    }
    ctrl14 = ctrl_default2(opts, redraw);
    const blueprint = view_default2(ctrl14);
    element.innerHTML = "";
    vnode = patch2(element, blueprint);
    return ctrl14;
  }

  // ../lidraughts/ui/analyse/src/main.ts
  var import_snabbdom53 = __toESM(require_snabbdom());
  var import_class2 = __toESM(require_class());
  var import_attributes2 = __toESM(require_attributes());

  // ../lidraughts/ui/common/src/menuHover.ts
  var menuHover = () => window.lidraughts.raf(function() {
    if (window.lidraughts.hasTouchEvents) return;
    let interval = 100;
    let sensitivity = 10;
    let cX, cY;
    let track = function(ev) {
      cX = ev.pageX;
      cY = ev.pageY;
    };
    let state = {};
    $("#topnav.hover").each(function() {
      const $el = $(this).removeClass("hover"), handler = () => $el.toggleClass("hover");
      const compare = function() {
        if (Math.sqrt((state.pX - cX) * (state.pX - cX) + (state.pY - cY) * (state.pY - cY)) < sensitivity) {
          $el.off(state.event, track);
          delete state.timeoutId;
          state.isActive = true;
          handler();
        } else {
          state.pX = cX;
          state.pY = cY;
          state.timeoutId = setTimeout(compare, interval);
        }
      };
      var handleHover = function(ev) {
        if (state.timeoutId) {
          state.timeoutId = clearTimeout(state.timeoutId);
        }
        var mousemove = state.event = "mousemove";
        if (ev.type == "mouseenter") {
          if (state.isActive || ev.originalEvent.buttons) return;
          state.pX = ev.pageX;
          state.pY = ev.pageY;
          $el.off(mousemove, track).on(mousemove, track);
          state.timeoutId = setTimeout(compare, interval);
        } else {
          if (!state.isActive) return;
          $el.off(mousemove, track);
          state = {};
          handler();
        }
      };
      $el.on("mouseenter", handleHover).on("mouseleave", handleHover);
    });
  });

  // ../lidraughts/ui/analyse/src/main.ts
  menuHover();
  var patch = (0, import_snabbdom53.init)([import_class2.default, import_attributes2.default]);
  function start5(opts) {
    opts.element = document.querySelector("main.analyse");
    let vnode, ctrl14;
    function redraw() {
      vnode = patch(vnode, view_default(ctrl14));
    }
    ctrl14 = new AnalyseCtrl(opts, redraw);
    window.lidraughts.analyseCtrl = ctrl14;
    const blueprint = view_default(ctrl14);
    opts.element.innerHTML = "";
    vnode = patch(opts.element, blueprint);
    return {
      socketReceive: ctrl14.socket.receive,
      path: () => ctrl14.path,
      setChapter(id) {
        if (ctrl14.study) ctrl14.study.setChapter(id);
      }
    };
  }
  window.Draughtsground = Draughtsground;
  window.LidraughtsChat = main_exports2;

  // entry.ts
  init_main();
  window.$ = import_jquery.default;
  window.jQuery = import_jquery.default;
  import_jquery.default.fn.watchers = function() {
    return this;
  };
  import_jquery.default.fn.powerTip = function() {
    return this;
  };
  import_jquery.default.fn.typeahead = function() {
    return this;
  };
  var lid = window.lidraughts = window.lidraughts || {};
  var IS12 = /[?&]variant=12(&|#|$)/.test(location.search);
  var IS_MALAY = /[?&]variant=malay(&|#|$)/.test(location.search);
  var IS8 = /[?&]variant=8(&|#|$)/.test(location.search);
  var SINGLE = IS12 || IS_MALAY || IS8; // one engine for the whole game: no Lidraughts Scan
  var sqList = (a, b) => {
    const r = [];
    for (let i = a; i <= b; i++) r.push(i);
    return r.join(",");
  };
  var CFG = IS8 ? {
    n: 32,
    boardKey: "64",
    size: [8, 8],
    name: "Frisian 8x8",
    worker: "engines/frisian8/worker.js",
    startFen: "W:W" + sqList(21, 32) + ":B" + sqList(1, 12) + ":H0:F1"
  } : IS_MALAY ? {
    n: 50,
    key: "malay",
    boardKey: "100",
    size: [10, 10],
    name: "Malay",
    worker: "engines/malay-v2/worker.js",
    startFen: "W:W" + sqList(31, 50) + ":B" + sqList(1, 20) + ":H0:F1"
  } : IS12 ? {
    n: 72,
    boardKey: "144",
    size: [12, 12],
    name: "Frisian 12x12",
    worker: "engines/frisian12/worker.js",
    startFen: "W:W" + sqList(43, 72) + ":B" + sqList(1, 30) + ":H0:F1"
  } : {
    n: 50,
    boardKey: "100",
    size: [10, 10],
    name: "Frisian",
    worker: "engines/frisian-fen/worker.js",
    startFen: "W:W" + sqList(31, 50) + ":B" + sqList(1, 20) + ":H0:F1"
  };
  lid.cfg = CFG;
  var getCtrl = () => lid.analyseCtrl;
  function notationOfNode(n) {
    const parts = [];
    const uci = n.uci || "";
    for (let i = 0; i + 1 < uci.length; i += 2) parts.push(uci.substr(i, 2).replace(/^0/, ""));
    if (parts.length < 2) return "";
    return (n.san || "").indexOf("x") >= 0 || parts.length > 2 ? parts.join("x") : parts[0] + "-" + parts[1];
  }
  function scanMove(n) {
    const p = n.split(/[-x]/);
    return p.length > 2 ? p.join("x") : p[0] + "-" + p[p.length - 1];
  }
  var rootFen = null;
  var plyBase = 0;
  function rootFenForEngine() {
    return rootFen;
  }
  var keyOf = (moves) => (rootFen ? rootFen + "#" : "") + moves.join(" ");
  var store = { scan: {}, frisian: {} };
  var clampMen = (v) => Math.max(-10, Math.min(10, v));
  function putEv(engine, key, ev) {
    const old = store[engine][key];
    if (!old || ev.fixed || !old.fixed && ev.depth >= old.depth) store[engine][key] = ev;
  }
  var FrisianWorker = class {
    constructor(url) {
      __publicField(this, "worker", null);
      __publicField(this, "ready");
      __publicField(this, "nextId", 0);
      __publicField(this, "waiting", {});
      __publicField(this, "failed", false);
      __publicField(this, "onReady", () => {
      });
      this.ready = new Promise((resolve) => {
        try {
          this.worker = new Worker(url);
          this.worker.onmessage = (e) => {
            const m = e.data;
            if (m.type === "ready") {
              resolve();
              this.onReady();
              return;
            }
            if (m.type === "error") {
              this.failed = true;
              return;
            }
            const cb = this.waiting[m.id];
            if (cb) {
              delete this.waiting[m.id];
              cb(m.result);
            }
          };
          this.worker.onerror = () => {
            this.failed = true;
          };
        } catch (e) {
          this.failed = true;
        }
      });
    }
    // fen: start position of the game (default: the page's current root; null: the standard start)
    ask(moves, ms, fen, depth) {
      const f = fen === void 0 ? rootFenForEngine() : fen;
      return this.ready.then(() => new Promise((resolve) => {
        const id = ++this.nextId;
        this.waiting[id] = resolve;
        const msg = f ? { id, moves, ms, book: false, fen: f } : { id, moves, ms, book: false };
        if (depth) msg.depth = depth;
        this.worker.postMessage(msg);
      }));
    }
  };
  var sq2p = {};
  for (const c in piotr_default) sq2p[String(parseInt(piotr_default[c], 10))] = c;
  var id2 = (sq) => String.fromCharCode(35 + sq - 1);
  var pad = (n) => n.length < 2 ? "0" + n : n;
  function uciOf(n) {
    return n.split(/[-x]/).map(pad).join("");
  }
  function sanOf(n) {
    const cap = n.indexOf("x") >= 0, p = n.split(cap ? "x" : "-");
    return cap ? p.join("x") : p[0] + "-" + p[p.length - 1];
  }
  function fenOf(board, turn, plies) {
    const w = [], b = [];
    for (let i = 0; i < board.length; i++) {
      const c = board.charAt(i), n = String(i + 1);
      if (c === "w") w.push(n);
      else if (c === "W") w.push("K" + n);
      else if (c === "b") b.push(n);
      else if (c === "B") b.push("K" + n);
    }
    return (turn === "w" ? "W" : "B") + ":W" + w.join(",") + ":B" + b.join(",") + ":H0:F" + (Math.floor(plies / 2) + 1);
  }
  function destsOf(legal) {
    const byFrom = {};
    let maxCaps = 0;
    for (const m of legal) {
      (byFrom[m.from] = byFrom[m.from] || []).push(sq2p[String(m.to)]);
      maxCaps = Math.max(maxCaps, (m.caps || []).length);
    }
    const tokens = Object.keys(byFrom).map((f) => sq2p[f] + Array.from(new Set(byFrom[f])).join(""));
    const dests = (maxCaps > 0 ? "#" + maxCaps + (tokens.length ? " " : "") : "") + tokens.join(" ");
    return maxCaps > 0 ? { dests, destsUci: legal.map((m) => uciOf(m.n)) } : { dests };
  }
  var rules = new FrisianWorker(CFG.worker);
  var pathMoves = { "": [] };
  var receiver = null;
  var queued = [];
  var deliver = (type, data) => {
    if (receiver) receiver(type, data);
    else queued.push([type, data]);
  };
  var localServer = {
    setReceiver(r) {
      receiver = r;
      queued.splice(0).forEach((q) => r(q[0], q[1]));
    },
    send(type, req) {
      if (type === "anaDests") {
        const moves = pathMoves[req.path];
        if (!moves) {
          deliver("destsFailure", { path: req.path });
          return;
        }
        rules.ask(moves, 0).then((pos) => {
          if (!pos || pos.error) {
            deliver("destsFailure", { path: req.path });
            return;
          }
          const d = destsOf(pos.over ? [] : pos.legal);
          deliver("dests", { dests: d.dests, destsUci: d.destsUci, path: req.path });
        });
      } else if (type === "anaMove") {
        const moves = pathMoves[req.path];
        if (!moves) {
          deliver("stepFailure", {});
          return;
        }
        rules.ask(moves, 0).then((pos) => {
          if (!pos || pos.error || pos.over) {
            deliver("stepFailure", {});
            return;
          }
          const orig = parseInt(req.orig, 10), dest = parseInt(req.dest, 10);
          const cand = pos.legal.filter((m2) => m2.from === orig && m2.to === dest && (!req.uci || uciOf(m2.n) === req.uci));
          if (!cand.length) {
            deliver("stepFailure", {});
            return;
          }
          const m = cand[0], next2 = moves.concat(m.n);
          return rules.ask(next2, 0).then((pos2) => {
            if (!pos2 || pos2.error) {
              deliver("stepFailure", {});
              return;
            }
            const id = id2(orig) + id2(dest), d = destsOf(pos2.over ? [] : pos2.legal);
            pathMoves[req.path + id] = next2;
            deliver("node", {
              node: {
                id,
                ply: plyBase + next2.length,
                fen: fenOf(pos2.board, pos2.turn, next2.length),
                uci: uciOf(m.n),
                san: sanOf(m.n),
                children: [],
                dests: d.dests,
                destsUci: d.destsUci
              },
              path: req.path
            });
          });
        });
      }
    }
  };
  window.lidraughtsLocalServer = localServer;
  var FRISIAN_MS = 3e3;
  var QUICK_MS = 150; // first number on screen; the engine iterates deeper within the budget
  var analysisWorker = new FrisianWorker(CFG.worker);
  var panel = (() => {
    const el = document.createElement("div");
    el.id = "frisian-ceval";
    el.className = "ceval enabled";
    el.innerHTML = '<pearl data-f="score">?</pearl><div class="engine"><span class="name">' + (IS12 ? "Scan 12x12 (72 squares)" : IS_MALAY ? "Malay engine" : IS8 ? "8x8 engine (material search)" : "Frisian engine") + '</span><span class="info" data-f="info">loading</span></div>';
    const pv = document.createElement("div");
    pv.id = "frisian-pv";
    pv.className = "pv_box";
    pv.innerHTML = '<div class="pv"><span data-f="best"></span></div>';
    const place = () => {
      const scanBox = document.querySelector(".analyse__tools .ceval:not(#frisian-ceval)");
      if (!scanBox) return;
      const nx = scanBox.nextElementSibling;
      const scanLine = nx && nx.classList.contains("pv_box") && nx.id !== "frisian-pv" ? nx : null;
      const anchor = scanLine || scanBox;
      if (anchor.nextElementSibling !== el) anchor.insertAdjacentElement("afterend", el);
      if (el.nextElementSibling !== pv) el.insertAdjacentElement("afterend", pv);
    };
    const go = () => {
      place();
      new MutationObserver(place).observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) go();
    else document.addEventListener("DOMContentLoaded", go);
    return el;
  })();
  var setF = (k, v) => {
    const e = document.querySelector('#frisian-ceval [data-f="' + k + '"], #frisian-pv [data-f="' + k + '"]');
    if (e) e.textContent = v;
  };
  var lastInfo = { depth: "", nodes: "" };
  var setInfo = (state) => setF("info", state === "done" ? "Depth " + lastInfo.depth + " \xB7 " + lastInfo.nodes + " nodes" : state);
  var frisianBusy = false;
  var frisianNext = null;
  var frisianCur = null;
  function frisianRun() {
    if (frisianBusy || !frisianNext) return;
    const { moves, path } = frisianNext;
    frisianNext = null;
    frisianBusy = true;
    setInfo("analysing\u2026");
    const key = keyOf(moves);
    // Two passes: a short search gives a number at once (about 0.15 s, depth 14 to 17 on 10x10),
    // then the full 3 s search refines it. The deep pass is skipped when another position is waiting.
    const show = (r, final) => {
      const men = (r.turn === "w" ? 1 : -1) * r.score / 100;
      lastInfo = { depth: String(r.depth), nodes: Number(r.nodes).toLocaleString() };
      putEv("frisian", key, { cp: clampMen(men), depth: Number(r.depth), best: r.engine || "", fixed: false });
      frisianCur = { key, path };
      const c = getCtrl();
      if (c && c.path !== path) return; // the user has moved on: keep the cache, leave the board alone
      setF("score", (men > 0 ? "+" : "") + Math.round(men * 10) / 10);
      setF("best", r.engine ? "1. " + r.engine : "");
      setInfo(Number(r.depth) === 0 ? "forced move" : final ? "done" : "refining…");
      if (c) c.setAutoShapes();
    };
    const fail = (r) => setInfo("error: " + (r && r.error || "no answer"));
    analysisWorker.ask(moves, QUICK_MS).then((q) => {
      if (q && !q.error) show(q, false);
      else fail(q);
      if (frisianNext) { // a newer position is waiting: do not spend 3 s on this one
        frisianBusy = false;
        frisianRun();
        return;
      }
      analysisWorker.ask(moves, FRISIAN_MS).then((r) => {
        frisianBusy = false;
        if (r && !r.error) show(r, true);
        else fail(r);
        frisianRun();
      });
    });
  }
  lid.frisianAnalyse = (nodes) => {
    const c = getCtrl();
    frisianNext = { moves: nodes.map(notationOfNode).filter(Boolean), path: c ? c.path : "" };
    frisianRun();
  };
  lid.frisianBest = (path) => {
    const e = frisianCur && frisianCur.path === path ? store.frisian[frisianCur.key] : void 0;
    return e && e.best ? e.best : void 0;
  };
  analysisWorker.onReady = () => {
    setInfo("ready");
    frisianRun();
  };
  var START_FEN = CFG.startFen;
  lid.makeData = (treeParts, turns) => ({
    game: {
      id: "synthetic",
      status: { id: 20, name: "started" },
      player: (plyBase + turns) % 2 ? "black" : "white",
      turns,
      startedAtTurn: 0,
      source: "import",
      speed: "correspondence",
      initialFen: treeParts[0].fen,
      variant: { key: "frisian", name: CFG.name, short: "Frisian", gameType: "40", board: { key: CFG.boardKey, name: CFG.size[0] + "x" + CFG.size[1], size: CFG.size } },
      perf: "correspondence"
    },
    player: { color: "white", user: null },
    opponent: { color: "black", user: null },
    orientation: "white",
    takebackable: false,
    moretimeable: false,
    userAnalysis: true,
    puzzleEditor: false,
    treeParts,
    pref: { fullCapture: true, coordSystem: 0 },
    url: { socket: "" }
  });
  function parseFen(text) {
    let t = text.trim();
    const tag = /\[\s*FEN\s+"([^"]*)"\s*\]/i.exec(t);
    if (tag) t = tag[1];
    const parts = t.replace(/\s+/g, "").split(":");
    const turn = (parts[0] || "").toUpperCase();
    if (turn !== "W" && turn !== "B") throw new Error("FEN must start with W: or B:");
    const out = { turn, white: [], black: [] };
    const seen = {};
    for (const part of parts.slice(1)) {
      const c = part.charAt(0).toUpperCase();
      if (c !== "W" && c !== "B") continue;
      for (const tok of part.slice(1).split(",").filter(Boolean)) {
        const king = tok.charAt(0).toUpperCase() === "K";
        const body = king ? tok.slice(1) : tok;
        const m = /^(\d+)(?:-(\d+))?$/.exec(body);
        if (!m) throw new Error("Bad square in FEN: " + tok);
        const a = +m[1], b = m[2] ? +m[2] : a;
        for (let q = a; q <= b; q++) {
          if (q < 1 || q > 72 || seen[q]) throw new Error("Bad or repeated square in FEN: " + q);
          seen[q] = true;
          (c === "W" ? out.white : out.black).push([q, king]);
        }
      }
    }
    if (!out.white.length && !out.black.length) throw new Error("FEN has no pieces");
    return out;
  }
  function buildFen(f) {
    const side3 = (l) => l.slice().sort((x, y) => x[0] - y[0]).map((e) => (e[1] ? "K" : "") + e[0]).join(",");
    return f.turn + ":W" + side3(f.white) + ":B" + side3(f.black) + ":H0:F1";
  }
  function fenToScan(fen) {
    const f = parseFen(fen), b = [];
    for (let i = 0; i < 50; i++) b.push("e");
    f.white.forEach((e) => {
      b[e[0] - 1] = e[1] ? "W" : "w";
    });
    f.black.forEach((e) => {
      b[e[0] - 1] = e[1] ? "B" : "b";
    });
    return f.turn + b.join("");
  }
  async function setRoot(fenText) {
    const prev2 = { rootFen, plyBase };
    const parsed = fenText && fenText.trim() ? parseFen(fenText) : null;
    if (parsed && parsed.white.concat(parsed.black).some((e) => e[0] > CFG.n)) throw new Error("This position uses squares above " + CFG.n + ", which is not on the " + CFG.size[0] + "x" + CFG.size[1] + " board");
    const canon = parsed ? buildFen(parsed) : START_FEN;
    rootFen = canon === START_FEN ? null : canon;
    plyBase = parsed && parsed.turn === "B" ? 1 : 0;
    const pos = await rules.ask([], 0);
    if (!pos || pos.error) {
      rootFen = prev2.rootFen;
      plyBase = prev2.plyBase;
      throw new Error("The engine rejected this position" + (pos && pos.error ? " (" + pos.error + ")" : ""));
    }
    for (const k of Object.keys(pathMoves)) delete pathMoves[k];
    pathMoves[""] = [];
    return { canon, pos };
  }
  lid.importFen = async (text) => {
    const c = getCtrl();
    if (!c) return;
    if (!SINGLE && fenMax(text) > 50) {
      location.href = "?variant=12#fen=" + encodeURIComponent(text);
      return;
    }
    const prev2 = { rootFen, plyBase };
    try {
      const { canon, pos } = await setRoot(text);
      const d = destsOf(pos.over ? [] : pos.legal);
      const root2 = { id: "", ply: plyBase, fen: canon, dests: d.dests };
      if (d.destsUci) root2.destsUci = d.destsUci;
      c.reloadData(lid.makeData([root2], 0), false);
      c.userJump(c.mainlinePathToPly(c.tree.lastPly()));
      c.startCeval();
      c.setAutoShapes();
      c.redraw();
    } catch (err) {
      rootFen = prev2.rootFen;
      plyBase = prev2.plyBase;
      console.log(err);
      c.redirecting = false;
      c.redraw();
      const box = document.getElementById("pg-status");
      if (box) box.textContent = "FEN import failed: " + (err && err.message || err);
    }
  };
  var RESULTS = /^(1-0|0-1|2-0|0-2|1-1|1\/2-1\/2|\*)$/;
  function pdnMoves(pdn) {
    const fenTag = /\[\s*FEN\s+"([^"]*)"\s*\]/i.exec(pdn);
    let text = pdn.replace(/\[[^\]]*\]/g, " ").replace(/\{[^}]*\}/g, " ").replace(/;[^\n]*/g, " ");
    for (let i = 0; i < 8; i++) text = text.replace(/\([^()]*\)/g, " ");
    text = text.replace(/\$\d+/g, " ").replace(/\d+\.(\.\.)?/g, " ");
    const moves = text.split(/\s+/).filter((t) => /^\d+([-x]\d+)+$/.test(t) && !RESULTS.test(t)).filter((t) => t.split(/[-x]/).every((q) => +q >= 1 && +q <= 72));
    return { moves, fen: fenTag ? fenTag[1] : void 0 };
  }
  function fenMax(text) {
    if (!text) return 0;
    try {
      const f = parseFen(text);
      return Math.max(0, ...f.white.concat(f.black).map((e) => e[0]));
    } catch (e) {
      return 0;
    }
  }
  async function pdnToData(pdn) {
    const { moves: toks, fen } = pdnMoves(pdn);
    if (!toks.length) throw new Error("No moves found in the PDN");
    const high = toks.some((t) => t.split(/[-x]/).some((q) => +q > 50)) || fenMax(fen) > 50;
    if (!SINGLE && /\[\s*Variant\s+"8x8"/i.test(pdn)) {
      location.href = "?variant=8#pdn=" + encodeURIComponent(pdn);
      throw new Error("This is an 8x8 game, opening the 8x8 board\u2026");
    }
    if (!SINGLE && /\[\s*Variant\s+"Malay"/i.test(pdn)) {
      location.href = "?variant=malay#pdn=" + encodeURIComponent(pdn);
      throw new Error("This is a Malay game, opening the Malay board\u2026");
    }
    if (high && !SINGLE) {
      location.href = "?variant=12#pdn=" + encodeURIComponent(pdn);
      throw new Error("This is a 12x12 game, opening the 12x12 board\u2026");
    }
    const moves = [];
    const prevRoot = { rootFen, plyBase };
    let canon = START_FEN, pos, path = "";
    try {
      ({ canon, pos } = await setRoot(fen || null));
    } catch (e) {
      rootFen = prevRoot.rootFen;
      plyBase = prevRoot.plyBase;
      throw e;
    }
    const parts = [{ id: "", ply: plyBase, fen: canon }];
    for (const tok of toks) {
      if (!pos || pos.error || pos.over) break;
      const sq = tok.split(/[-x]/).map(Number), from = sq[0], to = sq[sq.length - 1];
      let cand = pos.legal.filter((m2) => m2.from === from && m2.to === to);
      if (cand.length > 1 && sq.length > 2) {
        const sel = cand.filter((m2) => sq.slice(1, -1).every((q) => m2.n.split(/[-x]/).map(Number).indexOf(q) >= 0));
        if (sel.length) cand = sel;
      }
      if (!cand.length) break;
      const m = cand[0];
      moves.push(m.n);
      pos = await rules.ask(moves, 0);
      const id = id2(from) + id2(to);
      path += id;
      pathMoves[path] = moves.slice();
      parts.push({ id, ply: plyBase + moves.length, fen: fenOf(pos.board, pos.turn, moves.length), uci: uciOf(m.n), san: sanOf(m.n) });
    }
    if (parts.length < 2) throw new Error("The first move of the PDN is not legal in the start position");
    const d = destsOf(pos && !pos.over ? pos.legal : []);
    parts[parts.length - 1].dests = d.dests;
    if (d.destsUci) parts[parts.length - 1].destsUci = d.destsUci;
    return lid.makeData(parts, parts.length - 1);
  }
  var origAjax = import_jquery.default.ajax;
  import_jquery.default.ajax = function(a, b) {
    const o = typeof a === "string" ? Object.assign({}, b, { url: a }) : a;
    if (o && o.url === "/analysis/pdn") {
      const dfd = import_jquery.default.Deferred();
      pdnToData(String(o.data && o.data.pdn || "")).then((data) => {
        if (o.success) o.success(data);
        dfd.resolve(data);
      }, (err) => {
        console.log(err);
        if (o.error) o.error(err);
        dfd.reject(err);
        const box = document.getElementById("pg-status");
        if (box) box.textContent = "PDN import failed: " + (err && err.message || err);
      });
      return dfd.promise();
    }
    if (o && typeof o.url === "string" && o.url.indexOf("/explorer") === 0 && lid.explorerAjax) return lid.explorerAjax(o);
    return origAjax.apply(this, arguments);
  };
  var SCAN_START = "Wbbbbbbbbbbbbbbbbbbbbeeeeeeeeeewwwwwwwwwwwwwwwwwwww";
  var SCAN_INFO = /^info depth=(\d+) mean-depth=\S+ score=(\S+) nodes=(\d+) (?:time=\S+ )?(?:nps=\S+ )?pv="?([0-9\-xX\s]+)"?/;
  var ScanFixed = class {
    constructor(url) {
      __publicField(this, "w");
      __publicField(this, "cb", null);
      this.w = new Worker(url);
      this.w.onmessage = (e) => {
        if (this.cb) this.cb(String(e.data));
      };
      ["hub", "set-param name=tt-size value=22", "set-param name=variant value=frisian", "set-param name=bb-size value=3", "init"].forEach((c) => this.w.postMessage(c));
    }
    analyse(moves, depth) {
      return new Promise((resolve) => {
        let last4 = null;
        const timer2 = setTimeout(() => this.w.postMessage("stop"), 12e4);
        this.cb = (line) => {
          if (line.indexOf("done") === 0) {
            clearTimeout(timer2);
            this.cb = null;
            resolve(last4);
            return;
          }
          const m = SCAN_INFO.exec(line);
          if (!m) return;
          const sc = parseFloat(m[2]) * ((plyBase + moves.length) % 2 ? -1 : 1);
          last4 = { cp: clampMen(sc), depth: parseInt(m[1], 10), best: m[4].trim().split(/\s+/)[0], fixed: true };
        };
        this.w.postMessage("pos pos=" + (rootFen ? fenToScan(rootFen) : SCAN_START) + (moves.length ? ' moves="' + moves.map(scanMove).join(" ") + '"' : ""));
        this.w.postMessage("level depth=" + depth);
        this.w.postMessage("go analyze");
      });
    }
    stop() {
      this.w.postMessage("stop");
    }
  };
  async function frisianToDepth(w, moves, depth) {
    let ms = 250, r = null;
    if (SINGLE) {
      r = await w.ask(moves, 12e4, void 0, depth);
      if (!r || r.error) return null;
      return { cp: clampMen((r.turn === "w" ? 1 : -1) * r.score / 100), depth: Number(r.depth), best: r.engine || "", fixed: true };
    }
    for (; ; ) {
      r = await w.ask(moves, ms);
      if (!r || r.error) return null;
      if (r.depth >= depth || r.over || ms >= 32e3) break;
      ms *= 2;
    }
    return { cp: clampMen((r.turn === "w" ? 1 : -1) * r.score / 100), depth: Number(r.depth), best: r.engine || "", fixed: true };
  }
  var scanFixed = null;
  var fixedWorker = null;
  var fdToken = 0;
  var progress = { scan: [0, 0], frisian: [0, 0], depth: 0, running: false };
  var statusEl = () => document.getElementById("pg-status");
  function showStatus() {
    const el = statusEl();
    if (!el) return;
    el.textContent = SINGLE ? progress.running || progress.frisian[1] ? "Depth " + progress.depth + (IS8 ? " \xB7 8x8 " : IS12 ? " \xB7 Scan 12x12 " : " \xB7 Malay ") + progress.frisian[0] + "/" + progress.frisian[1] + (progress.running ? "" : " \xB7 finished") : "" : progress.running || progress.scan[1] ? "Depth " + progress.depth + " \xB7 Scan " + progress.scan[0] + "/" + progress.scan[1] + " \xB7 Frisian " + progress.frisian[0] + "/" + progress.frisian[1] + (progress.running ? "" : " \xB7 finished") : "";
  }
  lid.fixedDepth = async (path) => {
    const c = getCtrl();
    if (!c) return;
    const inp = document.getElementById("pg-depth");
    const depth = Math.max(1, Math.min(40, parseInt(inp ? inp.value : "12", 10) || 12));
    const list = c.tree.getNodeList(path || "");
    let last4 = list[list.length - 1];
    while (last4.children && last4.children.length) {
      last4 = last4.children[0];
      list.push(last4);
    }
    const first2 = path ? c.tree.getNodeList(path).length - 1 : 0;
    const jobs = [];
    for (let i = first2; i < list.length; i++) jobs.push(list.slice(1, i + 1).map(notationOfNode));
    const token = ++fdToken;
    if (scanFixed) scanFixed.stop();
    if (!SINGLE) scanFixed = scanFixed || new ScanFixed("vendor/scan/scan_frisian.wasm.js");
    fixedWorker = fixedWorker || new FrisianWorker(CFG.worker);
    progress.depth = depth;
    progress.running = true;
    progress.scan = [0, SINGLE ? 0 : jobs.length];
    progress.frisian = [0, jobs.length];
    showStatus();
    const run = async (engine) => {
      for (const moves of jobs) {
        if (token !== fdToken) return;
        const key = keyOf(moves);
        const have = store[engine][key];
        if (!(have && have.fixed && have.depth >= depth)) {
          const ev = engine === "scan" ? await scanFixed.analyse(moves, depth) : await frisianToDepth(fixedWorker, moves, depth);
          if (token !== fdToken) return;
          if (ev) putEv(engine, key, ev);
        }
        progress[engine][0]++;
        showStatus();
        renderGraphs(true);
      }
    };
    await Promise.all([SINGLE ? Promise.resolve() : run("scan"), run("frisian")]);
    if (token === fdToken) {
      progress.running = false;
      showStatus();
    }
  };
  function stopFixed() {
    fdToken++;
    progress.running = false;
    if (scanFixed) scanFixed.stop();
    showStatus();
  }
  var graphCss = document.createElement("style");
  graphCss.textContent = `
#port-graphs { margin-top: 12px; font-size: 13px; }
#port-graphs .pg-head { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 6px; }
#port-graphs input { width: 56px; }
#port-graphs .pg-title { display: flex; justify-content: space-between; opacity: .8; margin: 6px 0 2px; }
#port-vgraphs { display: flex; gap: 8px; margin-top: 12px; }
#port-vgraphs > div { flex: 1; min-width: 0; }
#port-vgraphs .pg-title { font-size: 12px; opacity: .8; margin: 0 0 2px; justify-content: center; display: flex; }
#port-vgraphs svg { width: 100%; height: 560px; display: block; background: rgba(127,127,127,.12); border-radius: 4px; cursor: pointer; }
#port-graphs .pg-status { opacity: .8; }
`;
  document.head.appendChild(graphCss);
  var graphSig = "";
  function mainlineList() {
    const c = getCtrl();
    const out = [];
    if (!c) return out;
    let n = c.tree.root;
    out.push(n);
    while (n.children && n.children.length) {
      n = n.children[0];
      out.push(n);
    }
    return out;
  }
  function liveScan(n) {
    const ce = n.ceval;
    if (!ce) return null;
    const cp = ce.win !== void 0 && ce.win !== null ? ce.win > 0 ? 10 : -10 : ce.cp !== void 0 ? clampMen(ce.cp / 100) : null;
    if (cp === null) return null;
    return { cp, depth: ce.depth || 0, best: ce.pvs && ce.pvs[0] && ce.pvs[0].moves ? ce.pvs[0].moves[0] : "", fixed: false };
  }
  function drawGraph(svg, pts, cur, color) {
    const W = 110, H = 600, pad3 = 10, n = pts.length;
    const y = (i) => pad3 + (n > 1 ? i * (H - 2 * pad3) / (n - 1) : 0);
    const x = (v) => W / 2 + Math.tanh(v / 3) * (W / 2 - 8);
    let html = '<line y1="0" y2="' + H + '" x1="' + W / 2 + '" x2="' + W / 2 + '" stroke="currentColor" stroke-opacity=".35"/>';
    let d = "", area = "";
    pts.forEach((p, i) => {
      if (p) {
        d += (d && pts[i - 1] ? "L" : "M") + x(p.cp).toFixed(1) + " " + y(i).toFixed(1);
      }
    });
    pts.forEach((p, i) => {
      if (p) area += (area ? "L" : "M") + x(p.cp).toFixed(1) + " " + y(i).toFixed(1);
    });
    if (area) html += '<path d="' + area + "L" + W / 2 + " " + y(n - 1).toFixed(1) + "L" + W / 2 + " " + y(0).toFixed(1) + 'Z" fill="' + color + '" fill-opacity=".12"/>';
    if (d) html += '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="2"/>';
    pts.forEach((p, i) => {
      if (!p) return;
      html += '<circle cx="' + x(p.cp).toFixed(1) + '" cy="' + y(i).toFixed(1) + '" r="' + (p.fixed ? 3 : 2) + '" fill="' + color + '"><title>ply ' + i + ": " + (p.cp > 0 ? "+" : "") + p.cp.toFixed(2) + " at depth " + p.depth + (p.best ? ", best " + p.best : "") + "</title></circle>";
    });
    if (cur >= 0 && cur < n) html += '<line y1="' + y(cur).toFixed(1) + '" y2="' + y(cur).toFixed(1) + '" x1="0" x2="' + W + '" stroke="currentColor" stroke-opacity=".7" stroke-dasharray="3 3"/>';
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = html;
    svg.__n = n;
  }
  function renderGraphs(force) {
    const c = getCtrl();
    const host = document.getElementById("pg-scan");
    if (!c || !host) return;
    const list = mainlineList();
    const curIdx = Math.max(0, list.findIndex((n) => n === c.node));
    const scan = [], fr = [];
    const keys = [];
    list.forEach((n, i) => {
      keys.push(keyOf(list.slice(1, i + 1).map(notationOfNode)));
      scan.push(store.scan[keys[i]] || liveScan(n));
      fr.push(store.frisian[keys[i]] || null);
    });
    const sig = [curIdx, scan.map((e) => e ? e.cp + "/" + e.depth : "-").join(","), fr.map((e) => e ? e.cp + "/" + e.depth : "-").join(",")].join("|");
    if (sig === graphSig && !force) return;
    graphSig = sig;
    drawGraph(host, scan, curIdx, "#2f6fbf");
    drawGraph(document.getElementById("pg-frisian"), fr, curIdx, "#2f9f5f");
  }
  function ensureGraphPanel() {
    const under = document.querySelector(".analyse__underboard");
    const side3 = document.querySelector(".analyse__side");
    if (!under || !side3 || document.getElementById("port-graphs")) return;
    const box = document.createElement("div");
    box.id = "port-graphs";
    box.innerHTML = '<div class="pg-head"><label>Fixed depth <input id="pg-depth" type="number" min="1" max="40" value="12"></label><button id="pg-run" class="button button-thin" type="button">Analyse mainline</button><button id="pg-stop" class="button button-thin" type="button">Stop</button><span id="pg-status" class="pg-status"></span></div><div id="pg-explorer" class="pg-status"></div>';
    under.appendChild(box);
    const v = document.createElement("div");
    v.id = "port-vgraphs";
    v.innerHTML = "<div" + (SINGLE ? ' style="display:none"' : "") + '><div class="pg-title">Scan</div><svg id="pg-scan" role="img" aria-label="Scan eval graph"></svg></div><div><div class="pg-title">' + (IS8 ? "8x8" : IS12 ? "Scan 12x12" : IS_MALAY ? "Malay" : "Frisian") + '</div><svg id="pg-frisian" role="img" aria-label="Frisian engine eval graph"></svg></div>';
    side3.appendChild(v);
    document.getElementById("pg-run").onclick = () => lid.fixedDepth("");
    document.getElementById("pg-stop").onclick = stopFixed;
    const click = (e) => {
      const svg = e.currentTarget, n = svg.__n || 0, c = getCtrl();
      if (!c || n < 1) return;
      const r = svg.getBoundingClientRect();
      const i = Math.max(0, Math.min(n - 1, Math.round(((e.clientY - r.top) / r.height * 600 - 10) / (580 / Math.max(1, n - 1)))));
      c.jumpToIndex(i - 1);
      c.redraw();
    };
    document.getElementById("pg-scan").onclick = click;
    document.getElementById("pg-frisian").onclick = click;
    graphSig = "";
    showStatus();
    const ex = document.getElementById("pg-explorer");
    if (ex) ex.textContent = bookInfo;
  }
  setInterval(() => {
    ensureGraphPanel();
    renderGraphs();
  }, 500);
  var bookWorker = new FrisianWorker(CFG.worker);
  var book = {};
  var bookGames = {};
  var bookPromise = null;
  var bookInfo = "";
  var fenKey = (f) => f.replace(/:H\d+/, "").replace(/:F\d+/, "");
  async function loadBook() {
    const info = (t) => {
      bookInfo = t;
      const el = document.getElementById("pg-explorer");
      if (el) el.textContent = t;
    };
    info("Explorer: loading the latest Daily Frisian Arena from lidraughts.org\u2026");
    const list = await fetch("https://lidraughts.org/api/tournament", { headers: { Accept: "application/json" } }).then((r) => r.json());
    const arenas = (list.finished || []).concat(list.started || []).filter((t) => /daily frisian arena/i.test(t.fullName || "")).sort((a, b) => b.startsAt - a.startsAt);
    if (!arenas.length) throw new Error("no Daily Frisian Arena found");
    const arena = arenas[0];
    const text = await fetch(
      "https://lidraughts.org/api/tournament/" + arena.id + "/games?moves=true&clocks=false&evals=false&opening=false",
      { headers: { Accept: "application/x-ndjson" } }
    ).then((r) => r.text());
    const games = text.split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((g) => g.moves).map((g) => ({
      id: g.id,
      winner: g.winner,
      year: String(new Date(g.createdAt).getFullYear()),
      moves: String(g.moves).trim().split(/\s+/),
      white: { name: (g.players.white.user || {}).name || "Anonymous", rating: g.players.white.rating || 0 },
      black: { name: (g.players.black.user || {}).name || "Anonymous", rating: g.players.black.rating || 0 }
    }));
    let done = 0;
    for (const g of games) {
      bookGames[g.id] = g;
      const played = [];
      let pos = await bookWorker.ask([], 0, null);
      for (const tok of g.moves) {
        if (!pos || pos.error || pos.over) break;
        const sq = tok.split(/[-x]/).map(Number), from = sq[0], to = sq[sq.length - 1];
        let cand = pos.legal.filter((m2) => m2.from === from && m2.to === to);
        if (cand.length > 1 && sq.length > 2) {
          const sel = cand.filter((m2) => sq.slice(1, -1).every((q) => m2.n.split(/[-x]/).map(Number).indexOf(q) >= 0));
          if (sel.length) cand = sel;
        }
        if (!cand.length) break;
        const m = cand[0], key = fenKey(fenOf(pos.board, pos.turn, played.length));
        const entry = book[key] = book[key] || { moves: {}, games: [] };
        const uci = uciOf(m.n);
        const bm = entry.moves[uci] = entry.moves[uci] || { uci, san: sanOf(m.n), white: 0, draws: 0, black: 0, rating: 0, n: 0 };
        if (g.winner === "white") bm.white++;
        else if (g.winner === "black") bm.black++;
        else bm.draws++;
        bm.rating += (g.white.rating + g.black.rating) / 2;
        bm.n++;
        if (entry.games.indexOf(g) < 0) entry.games.push(g);
        played.push(m.n);
        pos = await bookWorker.ask(played, 0, null);
      }
      info("Explorer: indexing " + ++done + "/" + games.length + " games\u2026");
    }
    info("Explorer data: " + arena.fullName + ", " + new Date(arena.startsAt).toISOString().slice(0, 10) + ", " + games.length + " games");
  }
  lid.explorerPlayers = ["BK", "Folkert-Groenveld", "JelleWiersma", "Karimov", "T3rm1n4t0r", "WillemSchaap", "Wolfgang", "mazovia", "siebewalinga"];
  var shardCache = {};
  var shardName = (path) => path.length ? path.slice(0, 4).join("_") : "_root";
  var BOOK_DEPTH = 30;
  function loadShard(dir, name) {
    const url = "book/" + dir + "/" + name + ".json";
    return shardCache[url] || (shardCache[url] = fetch(url).then((r) => r.ok ? r.json() : {}).catch(() => ({})));
  }
  async function bookNode(dir, path) {
    const sh = await loadShard(dir, shardName(path));
    return sh[path.length ? path.join(" ") : "_root"] || sh[path.length ? path.join(" ") : ""] || null;
  }
  var RATING_STARTS = [0, 1400, 1600, 1800, 2e3, 2200];
  var ALL_YEARS = 8;
  var ALL_SPEEDS = ["bullet", "blitz", "rapid", "classical", "corr"];
  function filterOf(data) {
    const arr = (v) => Array.isArray(v) ? v : v === void 0 || v === "" ? [] : [v];
    const ratings = arr(data && data["ratings[]"]).map(Number), speeds = arr(data && data["speeds[]"]).map(String);
    const player = String(data && data.player || "");
    const noTimeouts = String(data && data.noTimeouts) === "1", noProvisional = String(data && data.noProvisional) === "1";
    const years = arr(data && data["years[]"]).map(Number);
    const plain = !player && !noTimeouts && !noProvisional && ratings.length >= RATING_STARTS.length && speeds.length >= ALL_SPEEDS.length && years.length >= ALL_YEARS;
    return { ratings, speeds, years, player, noTimeouts, noProvisional, plain };
  }
  function comboOk(combo, f) {
    const p = combo.split("|"), band = p[0], speed = p[1], flags = p[2] || "00";
    if (p[3] && f.years.length < ALL_YEARS && f.years.indexOf(+p[3]) < 0) return false;
    if (f.noTimeouts && flags.charAt(0) === "1") return false;
    if (f.noProvisional && flags.charAt(1) === "1") return false;
    if (speed === "other" ? f.speeds.length < ALL_SPEEDS.length : f.speeds.indexOf(speed) < 0) return false;
    if (band === "na") return f.ratings.length >= RATING_STARTS.length;
    const b = +band;
    let bucket = 0;
    for (let i = 0; i < RATING_STARTS.length; i++) if (b >= RATING_STARTS[i]) bucket = i;
    return f.ratings.indexOf(RATING_STARTS[bucket]) >= 0;
  }
  function sumCombos(c, f) {
    const t = [0, 0, 0, 0];
    if (c) {
      for (const k of Object.keys(c)) if (comboOk(k, f)) {
        for (let i = 0; i < 4; i++) t[i] += c[k][i];
      }
    }
    return t;
  }
  function bookInfoText(f, n) {
    return "Explorer: " + (f.player ? "games of " + f.player : "games of top Frisian players") + (f.plain ? "" : " (filtered)") + ", " + n.toLocaleString() + " game" + (n === 1 ? "" : "s") + " here (book up to " + BOOK_DEPTH + " plies)";
  }
  async function bookMoves(path, f) {
    if (rootFen || path.length > BOOK_DEPTH) return null;
    const node2 = await bookNode(f.player ? "players/" + f.player : "shards", path);
    if (!node2) return null;
    const total = sumCombos(node2.c, f)[0];
    const list = Object.keys(node2.k || {}).map((tok) => ({ tok, r: sumCombos(node2.k[tok], f) })).filter((e) => e.r[0] > 0).sort((a, b) => b.r[0] - a.r[0]).slice(0, 12);
    if (!list.length) return { moves: [], total };
    const pos = await rules.ask(path, 0);
    if (!pos || pos.error || pos.over) return null;
    const out = [];
    for (const e of list) {
      const sq = e.tok.split(/[-x]/).map(Number);
      if (sq.length < 2 || sq.some(isNaN)) continue;
      const cand = pos.legal.filter((m2) => m2.from === sq[0] && m2.to === sq[sq.length - 1]);
      const m = cand.filter((x) => x.n === e.tok)[0] || cand[0];
      if (!m) continue;
      out.push({ uci: uciOf(m.n), san: sanOf(m.n), white: e.r[1], draws: e.r[2], black: e.r[3], averageRating: 0 });
    }
    return { moves: out, total };
  }
  function arenaAnswer(o, dfd) {
    bookPromise = bookPromise || loadBook();
    bookPromise.then(() => {
      const fen = String(o.data && o.data.fen || "");
      const e = book[fenKey(fen)];
      const moves = e ? Object.keys(e.moves).map((k) => e.moves[k]).sort((a, b) => b.n - a.n).map((m) => ({
        uci: m.uci,
        san: m.san,
        white: m.white,
        draws: m.draws,
        black: m.black,
        averageRating: Math.round(m.rating / m.n)
      })) : [];
      const topGames = e ? e.games.slice(0, 4).map((g) => ({ id: g.id, white: g.white, black: g.black, winner: g.winner, year: g.year })) : [];
      dfd.resolve({ moves, topGames, recentGames: [] });
    }, (err) => {
      bookPromise = null;
      console.log("explorer failed", err);
      dfd.reject(err);
    });
  }
  lid.explorerAjax = (o) => {
    const dfd = import_jquery.default.Deferred();
    if (SINGLE) {
      bookInfo = IS8 ? "Explorer: no opening data for 8x8" : IS12 ? "Explorer: no opening data for 12x12" : "Explorer: no opening data for Malay draughts";
      const el = document.getElementById("pg-explorer");
      if (el) el.textContent = bookInfo;
      dfd.resolve({ moves: [], topGames: [], recentGames: [] });
      return dfd.promise();
    }
    const c = getCtrl();
    const fen = String(o.data && o.data.fen || "");
    const path = c && c.nodeList && c.node && fenKey(c.node.fen) === fenKey(fen) ? c.nodeList.slice(1).map(notationOfNode) : null;
    const setInfo2 = (t) => {
      bookInfo = t;
      const el = document.getElementById("pg-explorer");
      if (el) el.textContent = t;
    };
    const f = filterOf(o.data);
    (path && path.every(Boolean) ? bookMoves(path, f) : Promise.resolve(null)).then((res) => {
      if (res) {
        setInfo2(bookInfoText(f, res.total));
        dfd.resolve({ moves: res.moves, topGames: [], recentGames: [] });
      } else if (f.plain) arenaAnswer(o, dfd);
      else {
        setInfo2(bookInfoText(f, 0));
        dfd.resolve({ moves: [], topGames: [], recentGames: [] });
      }
    }, () => f.plain ? arenaAnswer(o, dfd) : dfd.resolve({ moves: [], topGames: [], recentGames: [] }));
    return dfd.promise();
  };
  lid.explorerOpenGame = (id) => {
    const g = bookGames[id], c = getCtrl();
    if (!g || !c) return;
    let pdn = "";
    g.moves.forEach((m, i) => {
      pdn += (i % 2 ? "" : i / 2 + 1 + ". ") + m + " ";
    });
    c.changePdn(pdn);
  };
  window.lidraughtsAnalyse = { start: start5 };
})();
/*!
 * hoverIntent v1.10.0 // 2019.02.25 // jQuery v1.7.0+
 * http://briancherne.github.io/jquery-hoverIntent/
 *
 * You may use hoverIntent under the terms of the MIT license. Basically that
 * means you are free to use hoverIntent as long as this header is left intact.
 * Copyright 2007-2019 Brian Cherne
 */
/*! Bundled license information:

jquery/dist/jquery.js:
  (*!
   * jQuery JavaScript Library v3.7.1
   * https://jquery.com/
   *
   * Copyright OpenJS Foundation and other contributors
   * Released under the MIT license
   * https://jquery.org/license
   *
   * Date: 2023-08-28T13:37Z
   *)
*/
