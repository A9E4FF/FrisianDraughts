(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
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

  // ../port/node_modules/jquery/dist/jquery.js
  var require_jquery = __commonJS({
    "../port/node_modules/jquery/dist/jquery.js"(exports, module) {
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
        function DOMEval(code, node, doc) {
          doc = doc || document2;
          var i, val, script = doc.createElement("script");
          script.text = code;
          if (node) {
            for (i in preservedScriptAttributes) {
              val = node[i] || node.getAttribute && node.getAttribute(i);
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
        var version = "3.7.1", rhtmlSuffix = /HTML$/i, jQuery = function(selector, context) {
          return new jQuery.fn.init(selector, context);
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
            var node, ret = "", i = 0, nodeType = elem.nodeType;
            if (!nodeType) {
              while (node = elem[i++]) {
                ret += jQuery.text(node);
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
          merge: function(first, second) {
            var len = +second.length, j = 0, i = first.length;
            for (; j < len; j++) {
              first[i++] = second[j];
            }
            first.length = i;
            return first;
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
          function find(selector, context, results, seed) {
            var m, i2, elem, nid, match, groups2, newSelector, newContext = context && context.ownerDocument, nodeType = context ? context.nodeType : 9;
            results = results || [];
            if (typeof selector !== "string" || !selector || nodeType !== 1 && nodeType !== 9 && nodeType !== 11) {
              return results;
            }
            if (!seed) {
              setDocument(context);
              context = context || document3;
              if (documentIsHTML) {
                if (nodeType !== 11 && (match = rquickExpr2.exec(selector))) {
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
                    push2.apply(results, context.getElementsByTagName(selector));
                    return results;
                  } else if ((m = match[3]) && context.getElementsByClassName) {
                    push2.apply(results, context.getElementsByClassName(m));
                    return results;
                  }
                }
                if (!nonnativeSelectorCache[selector + " "] && (!rbuggyQSA || !rbuggyQSA.test(selector))) {
                  newSelector = selector;
                  newContext = context;
                  if (nodeType === 1 && (rdescend.test(selector) || rleadingCombinator.test(selector))) {
                    newContext = rsibling.test(selector) && testContext(context.parentNode) || context;
                    if (newContext != context || !support.scope) {
                      if (nid = context.getAttribute("id")) {
                        nid = jQuery.escapeSelector(nid);
                      } else {
                        context.setAttribute("id", nid = expando);
                      }
                    }
                    groups2 = tokenize(selector);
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
                    nonnativeSelectorCache(selector, true);
                  } finally {
                    if (nid === expando) {
                      context.removeAttribute("id");
                    }
                  }
                }
              }
            }
            return select(selector.replace(rtrimCSS, "$1"), context, results, seed);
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
            var el2 = document3.createElement("fieldset");
            try {
              return !!fn(el2);
            } catch (e) {
              return false;
            } finally {
              if (el2.parentNode) {
                el2.parentNode.removeChild(el2);
              }
              el2 = null;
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
          function createDisabledPseudo(disabled) {
            return function(elem) {
              if ("form" in elem) {
                if (elem.parentNode && elem.disabled === false) {
                  if ("label" in elem) {
                    if ("label" in elem.parentNode) {
                      return elem.parentNode.disabled === disabled;
                    } else {
                      return elem.disabled === disabled;
                    }
                  }
                  return elem.isDisabled === disabled || // Where there is no isDisabled, check manually
                  elem.isDisabled !== !disabled && inDisabledFieldset(elem) === disabled;
                }
                return elem.disabled === disabled;
              } else if ("label" in elem) {
                return elem.disabled === disabled;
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
          function setDocument(node) {
            var subWindow, doc = node ? node.ownerDocument || node : preferredDoc;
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
            support.getById = assert(function(el2) {
              documentElement2.appendChild(el2).id = jQuery.expando;
              return !document3.getElementsByName || !document3.getElementsByName(jQuery.expando).length;
            });
            support.disconnectedMatch = assert(function(el2) {
              return matches.call(el2, "*");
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
                  var node2 = typeof elem.getAttributeNode !== "undefined" && elem.getAttributeNode("id");
                  return node2 && node2.value === attrId;
                };
              };
              Expr.find.ID = function(id, context) {
                if (typeof context.getElementById !== "undefined" && documentIsHTML) {
                  var node2, i2, elems, elem = context.getElementById(id);
                  if (elem) {
                    node2 = elem.getAttributeNode("id");
                    if (node2 && node2.value === id) {
                      return [elem];
                    }
                    elems = context.getElementsByName(id);
                    i2 = 0;
                    while (elem = elems[i2++]) {
                      node2 = elem.getAttributeNode("id");
                      if (node2 && node2.value === id) {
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
            assert(function(el2) {
              var input;
              documentElement2.appendChild(el2).innerHTML = "<a id='" + expando + "' href='' disabled='disabled'></a><select id='" + expando + "-\r\\' disabled='disabled'><option selected=''></option></select>";
              if (!el2.querySelectorAll("[selected]").length) {
                rbuggyQSA.push("\\[" + whitespace + "*(?:value|" + booleans + ")");
              }
              if (!el2.querySelectorAll("[id~=" + expando + "-]").length) {
                rbuggyQSA.push("~=");
              }
              if (!el2.querySelectorAll("a#" + expando + "+*").length) {
                rbuggyQSA.push(".#.+[+~]");
              }
              if (!el2.querySelectorAll(":checked").length) {
                rbuggyQSA.push(":checked");
              }
              input = document3.createElement("input");
              input.setAttribute("type", "hidden");
              el2.appendChild(input).setAttribute("name", "D");
              documentElement2.appendChild(el2).disabled = true;
              if (el2.querySelectorAll(":disabled").length !== 2) {
                rbuggyQSA.push(":enabled", ":disabled");
              }
              input = document3.createElement("input");
              input.setAttribute("name", "");
              el2.appendChild(input);
              if (!el2.querySelectorAll("[name='']").length) {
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
              ATTR: function(name, operator, check2) {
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
                    return result === check2;
                  }
                  if (operator === "!=") {
                    return result !== check2;
                  }
                  if (operator === "^=") {
                    return check2 && result.indexOf(check2) === 0;
                  }
                  if (operator === "*=") {
                    return check2 && result.indexOf(check2) > -1;
                  }
                  if (operator === "$=") {
                    return check2 && result.slice(-check2.length) === check2;
                  }
                  if (operator === "~=") {
                    return (" " + result.replace(rwhitespace, " ") + " ").indexOf(check2) > -1;
                  }
                  if (operator === "|=") {
                    return result === check2 || result.slice(0, check2.length + 1) === check2 + "-";
                  }
                  return false;
                };
              },
              CHILD: function(type, what, _argument, first, last) {
                var simple = type.slice(0, 3) !== "nth", forward = type.slice(-4) !== "last", ofType = what === "of-type";
                return first === 1 && last === 0 ? (
                  // Shortcut for :nth-*(n)
                  function(elem) {
                    return !!elem.parentNode;
                  }
                ) : function(elem, _context, xml) {
                  var cache, outerCache, node, nodeIndex, start5, dir2 = simple !== forward ? "nextSibling" : "previousSibling", parent = elem.parentNode, name = ofType && elem.nodeName.toLowerCase(), useCache = !xml && !ofType, diff = false;
                  if (parent) {
                    if (simple) {
                      while (dir2) {
                        node = elem;
                        while (node = node[dir2]) {
                          if (ofType ? nodeName(node, name) : node.nodeType === 1) {
                            return false;
                          }
                        }
                        start5 = dir2 = type === "only" && !start5 && "nextSibling";
                      }
                      return true;
                    }
                    start5 = [forward ? parent.firstChild : parent.lastChild];
                    if (forward && useCache) {
                      outerCache = parent[expando] || (parent[expando] = {});
                      cache = outerCache[type] || [];
                      nodeIndex = cache[0] === dirruns && cache[1];
                      diff = nodeIndex && cache[2];
                      node = nodeIndex && parent.childNodes[nodeIndex];
                      while (node = ++nodeIndex && node && node[dir2] || // Fallback to seeking `elem` from the start
                      (diff = nodeIndex = 0) || start5.pop()) {
                        if (node.nodeType === 1 && ++diff && node === elem) {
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
                        while (node = ++nodeIndex && node && node[dir2] || (diff = nodeIndex = 0) || start5.pop()) {
                          if ((ofType ? nodeName(node, name) : node.nodeType === 1) && ++diff) {
                            if (useCache) {
                              outerCache = node[expando] || (node[expando] = {});
                              outerCache[type] = [dirruns, diff];
                            }
                            if (node === elem) {
                              break;
                            }
                          }
                        }
                      }
                    }
                    diff -= last;
                    return diff === first || diff % first === 0 && diff / first >= 0;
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
              not: markFunction(function(selector) {
                var input = [], results = [], matcher = compile(selector.replace(rtrimCSS, "$1"));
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
              has: markFunction(function(selector) {
                return function(elem) {
                  return find(selector, elem).length > 0;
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
          function tokenize(selector, parseOnly) {
            var matched, match, tokens, type, soFar, groups2, preFilters, cached = tokenCache[selector + " "];
            if (cached) {
              return parseOnly ? 0 : cached.slice(0);
            }
            soFar = selector;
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
            return soFar ? find.error(selector) : (
              // Cache the tokens
              tokenCache(selector, groups2).slice(0)
            );
          }
          function toSelector(tokens) {
            var i2 = 0, len = tokens.length, selector = "";
            for (; i2 < len; i2++) {
              selector += tokens[i2].value;
            }
            return selector;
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
          function multipleContexts(selector, contexts, results) {
            var i2 = 0, len = contexts.length;
            for (; i2 < len; i2++) {
              find(selector, contexts[i2], results);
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
          function setMatcher(preFilter, selector, matcher, postFilter, postFinder, postSelector) {
            if (postFilter && !postFilter[expando]) {
              postFilter = setMatcher(postFilter);
            }
            if (postFinder && !postFinder[expando]) {
              postFinder = setMatcher(postFinder, postSelector);
            }
            return markFunction(function(seed, results, context, xml) {
              var temp, i2, elem, matcherOut, preMap = [], postMap = [], preexisting = results.length, elems = seed || multipleContexts(
                selector || "*",
                context.nodeType ? [context] : context,
                []
              ), matcherIn = preFilter && (seed || !selector) ? condense(elems, preMap, preFilter, context, xml) : elems;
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
          function compile(selector, match) {
            var i2, setMatchers = [], elementMatchers = [], cached = compilerCache[selector + " "];
            if (!cached) {
              if (!match) {
                match = tokenize(selector);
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
                selector,
                matcherFromGroupMatchers(elementMatchers, setMatchers)
              );
              cached.selector = selector;
            }
            return cached;
          }
          function select(selector, context, results, seed) {
            var i2, tokens, token, type, find2, compiled = typeof selector === "function" && selector, match = !seed && tokenize(selector = compiled.selector || selector);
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
                selector = selector.slice(tokens.shift().value.length);
              }
              i2 = matchExpr.needsContext.test(selector) ? 0 : tokens.length;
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
                    selector = seed.length && toSelector(tokens);
                    if (!selector) {
                      push2.apply(results, seed);
                      return results;
                    }
                    break;
                  }
                }
              }
            }
            (compiled || compile(selector, match))(
              seed,
              context,
              !documentIsHTML,
              results,
              !context || rsibling.test(selector) && testContext(context.parentNode) || context
            );
            return results;
          }
          support.sortStable = expando.split("").sort(sortOrder).join("") === expando;
          setDocument();
          support.sortDetached = assert(function(el2) {
            return el2.compareDocumentPosition(document3.createElement("fieldset")) & 1;
          });
          jQuery.find = find;
          jQuery.expr[":"] = jQuery.expr.pseudos;
          jQuery.unique = jQuery.uniqueSort;
          find.compile = compile;
          find.select = select;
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
          find: function(selector) {
            var i, ret, len = this.length, self = this;
            if (typeof selector !== "string") {
              return this.pushStack(jQuery(selector).filter(function() {
                for (i = 0; i < len; i++) {
                  if (jQuery.contains(self[i], this)) {
                    return true;
                  }
                }
              }));
            }
            ret = this.pushStack([]);
            for (i = 0; i < len; i++) {
              jQuery.find(selector, self[i], ret);
            }
            return len > 1 ? jQuery.uniqueSort(ret) : ret;
          },
          filter: function(selector) {
            return this.pushStack(winnow(this, selector || [], false));
          },
          not: function(selector) {
            return this.pushStack(winnow(this, selector || [], true));
          },
          is: function(selector) {
            return !!winnow(
              this,
              // If this is a positional/relative selector, check membership in the returned set
              // so $("p:first").is("p:last") won't return true for a doc with two "p".
              typeof selector === "string" && rneedsContext.test(selector) ? jQuery(selector) : selector || [],
              false
            ).length;
          }
        });
        var rootjQuery, rquickExpr = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/, init6 = jQuery.fn.init = function(selector, context, root) {
          var match, elem;
          if (!selector) {
            return this;
          }
          root = root || rootjQuery;
          if (typeof selector === "string") {
            if (selector[0] === "<" && selector[selector.length - 1] === ">" && selector.length >= 3) {
              match = [null, selector, null];
            } else {
              match = rquickExpr.exec(selector);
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
              return (context || root).find(selector);
            } else {
              return this.constructor(context).find(selector);
            }
          } else if (selector.nodeType) {
            this[0] = selector;
            this.length = 1;
            return this;
          } else if (isFunction(selector)) {
            return root.ready !== void 0 ? root.ready(selector) : (
              // Execute immediately if ready is not present
              selector(jQuery)
            );
          }
          return jQuery.makeArray(selector, this);
        };
        init6.prototype = jQuery.fn;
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
          add: function(selector, context) {
            return this.pushStack(
              jQuery.uniqueSort(
                jQuery.merge(this.get(), jQuery(selector, context))
              )
            );
          },
          addBack: function(selector) {
            return this.add(
              selector == null ? this.prevObject : this.prevObject.filter(selector)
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
          jQuery.fn[name] = function(until, selector) {
            var matched = jQuery.map(this, fn, until);
            if (name.slice(-5) !== "Until") {
              selector = until;
            }
            if (selector && typeof selector === "string") {
              matched = jQuery.filter(selector, matched);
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
            var tmp, count = 1, defer = jQuery.Deferred(), elements = this, i = this.length, resolve = function() {
              if (!--count) {
                defer.resolveWith(elements, [elements]);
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
            return defer.promise(obj);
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
        var isHiddenWithinTree = function(elem, el2) {
          elem = el2 || elem;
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
        function showHide(elements, show) {
          var display, elem, values = [], index = 0, length = elements.length;
          for (; index < length; index++) {
            elem = elements[index];
            if (!elem.style) {
              continue;
            }
            display = elem.style.display;
            if (show) {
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
        function on(elem, types, selector, data, fn, one) {
          var origFn, type;
          if (typeof types === "object") {
            if (typeof selector !== "string") {
              data = data || selector;
              selector = void 0;
            }
            for (type in types) {
              on(elem, type, selector, data, types[type], one);
            }
            return elem;
          }
          if (data == null && fn == null) {
            fn = selector;
            data = selector = void 0;
          } else if (fn == null) {
            if (typeof selector === "string") {
              fn = data;
              data = void 0;
            } else {
              fn = data;
              data = selector;
              selector = void 0;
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
            jQuery.event.add(this, types, fn, data, selector);
          });
        }
        jQuery.event = {
          global: {},
          add: function(elem, types, handler, data, selector) {
            var handleObjIn, eventHandle, tmp, events, t, handleObj, special, handlers, type, namespaces, origType, elemData = dataPriv.get(elem);
            if (!acceptData(elem)) {
              return;
            }
            if (handler.handler) {
              handleObjIn = handler;
              handler = handleObjIn.handler;
              selector = handleObjIn.selector;
            }
            if (selector) {
              jQuery.find.matchesSelector(documentElement, selector);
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
              type = (selector ? special.delegateType : special.bindType) || type;
              special = jQuery.event.special[type] || {};
              handleObj = jQuery.extend({
                type,
                origType,
                data,
                handler,
                guid: handler.guid,
                selector,
                needsContext: selector && jQuery.expr.match.needsContext.test(selector),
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
              if (selector) {
                handlers.splice(handlers.delegateCount++, 0, handleObj);
              } else {
                handlers.push(handleObj);
              }
              jQuery.event.global[type] = true;
            }
          },
          // Detach an event or set of events from an element
          remove: function(elem, types, handler, selector, mappedTypes) {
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
                  jQuery.event.remove(elem, type + types[t], handler, selector, true);
                }
                continue;
              }
              special = jQuery.event.special[type] || {};
              type = (selector ? special.delegateType : special.bindType) || type;
              handlers = events[type] || [];
              tmp = tmp[2] && new RegExp("(^|\\.)" + namespaces.join("\\.(?:.*\\.|)") + "(\\.|$)");
              origCount = j = handlers.length;
              while (j--) {
                handleObj = handlers[j];
                if ((mappedTypes || origType === handleObj.origType) && (!handler || handler.guid === handleObj.guid) && (!tmp || tmp.test(handleObj.namespace)) && (!selector || selector === handleObj.selector || selector === "**" && handleObj.selector)) {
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
                var el2 = this || data;
                if (rcheckableType.test(el2.type) && el2.click && nodeName(el2, "input")) {
                  leverageNative(el2, "click", true);
                }
                return false;
              },
              trigger: function(data) {
                var el2 = this || data;
                if (rcheckableType.test(el2.type) && el2.click && nodeName(el2, "input")) {
                  leverageNative(el2, "click");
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
        function leverageNative(el2, type, isSetup) {
          if (!isSetup) {
            if (dataPriv.get(el2, type) === void 0) {
              jQuery.event.add(el2, type, returnTrue);
            }
            return;
          }
          dataPriv.set(el2, type, false);
          jQuery.event.add(el2, type, {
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
          on: function(types, selector, data, fn) {
            return on(this, types, selector, data, fn);
          },
          one: function(types, selector, data, fn) {
            return on(this, types, selector, data, fn, 1);
          },
          off: function(types, selector, fn) {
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
                this.off(type, selector, types[type]);
              }
              return this;
            }
            if (selector === false || typeof selector === "function") {
              fn = selector;
              selector = void 0;
            }
            if (fn === false) {
              fn = returnFalse;
            }
            return this.each(function() {
              jQuery.event.remove(this, types, fn, selector);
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
          var fragment, first, scripts, hasScripts, node, doc, i = 0, l = collection.length, iNoClone = l - 1, value = args[0], valueIsFunction = isFunction(value);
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
            first = fragment.firstChild;
            if (fragment.childNodes.length === 1) {
              fragment = first;
            }
            if (first || ignored) {
              scripts = jQuery.map(getAll(fragment, "script"), disableScript);
              hasScripts = scripts.length;
              for (; i < l; i++) {
                node = fragment;
                if (i !== iNoClone) {
                  node = jQuery.clone(node, true, true);
                  if (hasScripts) {
                    jQuery.merge(scripts, getAll(node, "script"));
                  }
                }
                callback.call(collection[i], node, i);
              }
              if (hasScripts) {
                doc = scripts[scripts.length - 1].ownerDocument;
                jQuery.map(scripts, restoreScript);
                for (i = 0; i < hasScripts; i++) {
                  node = scripts[i];
                  if (rscriptType.test(node.type || "") && !dataPriv.access(node, "globalEval") && jQuery.contains(doc, node)) {
                    if (node.src && (node.type || "").toLowerCase() !== "module") {
                      if (jQuery._evalUrl && !node.noModule) {
                        jQuery._evalUrl(node.src, {
                          nonce: node.nonce || node.getAttribute("nonce")
                        }, doc);
                      }
                    } else {
                      DOMEval(node.textContent.replace(rcleanScript, ""), node, doc);
                    }
                  }
                }
              }
            }
          }
          return collection;
        }
        function remove(elem, selector, keepData) {
          var node, nodes = selector ? jQuery.filter(selector, elem) : elem, i = 0;
          for (; (node = nodes[i]) != null; i++) {
            if (!keepData && node.nodeType === 1) {
              jQuery.cleanData(getAll(node));
            }
            if (node.parentNode) {
              if (keepData && isAttached(node)) {
                setGlobalEval(getAll(node, "script"));
              }
              node.parentNode.removeChild(node);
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
          detach: function(selector) {
            return remove(this, selector, true);
          },
          remove: function(selector) {
            return remove(this, selector);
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
          jQuery.fn[name] = function(selector) {
            var elems, ret = [], insert = jQuery(selector), last = insert.length - 1, i = 0;
            for (; i <= last; i++) {
              elems = i === last ? this : this.clone(true);
              jQuery(insert[i])[original](elems);
              push.apply(ret, elems.get());
            }
            return this.pushStack(ret);
          };
        });
        var rnumnonpx = new RegExp("^(" + pnum + ")(?!px)[a-z%]+$", "i");
        var rcustomProp = /^--/;
        var getStyles = function(elem) {
          var view = elem.ownerDocument.defaultView;
          if (!view || !view.opener) {
            view = window2;
          }
          return view.getComputedStyle(elem);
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
            var empty = jQuery.isEmptyObject(prop2), optall = jQuery.speed(speed, easing2, callback), doAnimation = function() {
              var anim2 = Animation(this, jQuery.extend({}, prop2), optall);
              if (empty || dataPriv.get(this, "finish")) {
                anim2.stop(true);
              }
            };
            doAnimation.finish = doAnimation;
            return empty || optall.queue === false ? this.each(doAnimation) : this.queue(optall.queue, doAnimation);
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
          var input = document2.createElement("input"), select = document2.createElement("select"), opt = select.appendChild(document2.createElement("option"));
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
          hasClass: function(selector) {
            var className, elem, i = 0;
            className = " " + selector + " ";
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
                var value, option, i, options = elem.options, index = elem.selectedIndex, one = elem.type === "select-one", values = one ? null : [], max = one ? index + 1 : options.length;
                if (index < 0) {
                  i = max;
                } else {
                  i = one ? index : 0;
                }
                for (; i < max; i++) {
                  option = options[i];
                  if ((option.selected || i === index) && // Don't return options that are disabled or in a disabled optgroup
                  !option.disabled && (!option.parentNode.disabled || !nodeName(option.parentNode, "optgroup"))) {
                    value = jQuery(option).val();
                    if (one) {
                      return value;
                    }
                    values.push(value);
                  }
                }
                return values;
              },
              set: function(elem, value) {
                var optionSet, option, options = elem.options, values = jQuery.makeArray(value), i = options.length;
                while (i--) {
                  option = options[i];
                  if (option.selected = jQuery.inArray(jQuery.valHooks.option.get(option), values) > -1) {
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
            jQuery.error("Invalid XML: " + (parserErrorElem ? jQuery.map(parserErrorElem.childNodes, function(el2) {
              return el2.textContent;
            }).join("\n") : data));
          }
          return xml;
        };
        var rfocusMorph = /^(?:focusinfocus|focusoutblur)$/, stopPropagationCallback = function(e) {
          e.stopPropagation();
        };
        jQuery.extend(jQuery.event, {
          trigger: function(event, data, elem, onlyHandlers) {
            var i, cur, tmp, bubbleType, ontype, handle, special, lastElement, eventPath = [elem || document2], type = hasOwn.call(event, "type") ? event.type : event, namespaces = hasOwn.call(event, "namespace") ? event.namespace.split(".") : [];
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
                eventPath.push(cur);
                tmp = cur;
              }
              if (tmp === (elem.ownerDocument || document2)) {
                eventPath.push(tmp.defaultView || tmp.parentWindow || window2);
              }
            }
            i = 0;
            while ((cur = eventPath[i++]) && !event.isPropagationStopped()) {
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
              if ((!special._default || special._default.apply(eventPath.pop(), data) === false) && acceptData(elem)) {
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
          var conv2, current2, conv, tmp, prev2, converters = {}, dataTypes = s.dataTypes.slice();
          if (dataTypes[1]) {
            for (conv in s.converters) {
              converters[conv.toLowerCase()] = s.converters[conv];
            }
          }
          current2 = dataTypes.shift();
          while (current2) {
            if (s.responseFields[current2]) {
              jqXHR[s.responseFields[current2]] = response;
            }
            if (!prev2 && isSuccess && s.dataFilter) {
              response = s.dataFilter(response, s.dataType);
            }
            prev2 = current2;
            current2 = dataTypes.shift();
            if (current2) {
              if (current2 === "*") {
                current2 = prev2;
              } else if (prev2 !== "*" && prev2 !== current2) {
                conv = converters[prev2 + " " + current2] || converters["* " + current2];
                if (!conv) {
                  for (conv2 in converters) {
                    tmp = conv2.split(" ");
                    if (tmp[1] === current2) {
                      conv = converters[prev2 + " " + tmp[0]] || converters["* " + tmp[0]];
                      if (conv) {
                        if (conv === true) {
                          conv = converters[conv2];
                        } else if (converters[conv2] !== true) {
                          current2 = tmp[0];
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
                        error: conv ? e : "No conversion from " + prev2 + " to " + current2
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
            function done(status3, nativeStatusText, responses, headers2) {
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
              jqXHR.readyState = status3 > 0 ? 4 : 0;
              isSuccess = status3 >= 200 && status3 < 300 || status3 === 304;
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
                if (status3 === 204 || s.type === "HEAD") {
                  statusText = "nocontent";
                } else if (status3 === 304) {
                  statusText = "notmodified";
                } else {
                  statusText = response.state;
                  success = response.data;
                  error = response.error;
                  isSuccess = !error;
                }
              } else {
                error = statusText;
                if (status3 || !statusText) {
                  statusText = "error";
                  if (status3 < 0) {
                    status3 = 0;
                  }
                }
              }
              jqXHR.status = status3;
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
          unwrap: function(selector) {
            this.parent(selector).not("body").each(function() {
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
          var selector, type, response, self = this, off = url.indexOf(" ");
          if (off > -1) {
            selector = stripAndCollapse(url.slice(off));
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
              self.html(selector ? (
                // If a selector was specified, locate the right elements in a dummy div
                // Exclude scripts to avoid IE 'Permission Denied' errors
                jQuery("<div>").append(jQuery.parseHTML(responseText)).find(selector)
              ) : (
                // Otherwise use the full result
                responseText
              ));
            }).always(callback && function(jqXHR, status3) {
              self.each(function() {
                callback.apply(this, response || [jqXHR.responseText, status3, jqXHR]);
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
          delegate: function(selector, types, data, fn) {
            return this.on(types, selector, data, fn);
          },
          undelegate: function(selector, types, fn) {
            return arguments.length === 1 ? this.off(selector, "**") : this.off(types, selector || "**", fn);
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
      "use strict";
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
      translateAbs = (el2, pos) => {
        el2.style.transform = `translate(${pos[0]}px,${pos[1]}px)`;
      };
      translateRel = (el2, percents) => {
        el2.style.left = percents[0] + "%";
        el2.style.top = percents[1] + "%";
      };
      translateAway = (el2) => translateAbs(el2, [-99999, -99999]);
      eventPosition = (e) => {
        if (e.clientX || e.clientX === 0) return [e.clientX, e.clientY];
        if (e.touches && e.targetTouches[0]) return [e.targetTouches[0].clientX, e.targetTouches[0].clientY];
        return void 0;
      };
      isRightButton = (e) => e.buttons === 2 || e.button === 2;
      createEl = (tagName, className) => {
        const el2 = document.createElement(tagName);
        if (className) el2.className = className;
        return el2;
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
      let first = fenPart.slice(0, 1), clr;
      if (first === "W") clr = "white";
      else if (first === "B") clr = "black";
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
  function countGhosts(fen) {
    if (!fen || fen === "start") return 0;
    let ghosts = 0;
    for (let fenPart of fen.split(":")) {
      if (fenPart.length <= 1) continue;
      let first = fenPart.slice(0, 1);
      if (first === "W" || first === "B") {
        const fenPieces = fenPart.slice(1).split(",");
        for (let fenPiece of fenPieces) {
          first = fenPiece.slice(0, 1);
          if (first === "G" || first === "P")
            ghosts++;
        }
      }
    }
    return ghosts;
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

  // ../port/node_modules/snabbdom/vnode.js
  var require_vnode = __commonJS({
    "../port/node_modules/snabbdom/vnode.js"(exports) {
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

  // ../port/node_modules/snabbdom/is.js
  var require_is = __commonJS({
    "../port/node_modules/snabbdom/is.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.array = Array.isArray;
      function primitive(s) {
        return typeof s === "string" || typeof s === "number";
      }
      exports.primitive = primitive;
    }
  });

  // ../port/node_modules/snabbdom/htmldomapi.js
  var require_htmldomapi = __commonJS({
    "../port/node_modules/snabbdom/htmldomapi.js"(exports) {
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
      function removeChild(node, child) {
        node.removeChild(child);
      }
      function appendChild(node, child) {
        node.appendChild(child);
      }
      function parentNode(node) {
        return node.parentNode;
      }
      function nextSibling(node) {
        return node.nextSibling;
      }
      function tagName(elm) {
        return elm.tagName;
      }
      function setTextContent(node, text) {
        node.textContent = text;
      }
      function getTextContent(node) {
        return node.textContent;
      }
      function isElement(node) {
        return node.nodeType === 1;
      }
      function isText(node) {
        return node.nodeType === 3;
      }
      function isComment(node) {
        return node.nodeType === 8;
      }
      exports.htmlDomApi = {
        createElement: createElement2,
        createElementNS,
        createTextNode,
        createComment,
        insertBefore,
        removeChild,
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

  // ../port/node_modules/snabbdom/h.js
  var require_h = __commonJS({
    "../port/node_modules/snabbdom/h.js"(exports) {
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
      function h19(sel, b, c) {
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
      exports.h = h19;
      exports.default = h19;
    }
  });

  // ../port/node_modules/snabbdom/thunk.js
  var require_thunk = __commonJS({
    "../port/node_modules/snabbdom/thunk.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var h_1 = require_h();
      function copyToThunk(vnode, thunk2) {
        thunk2.elm = vnode.elm;
        vnode.data.fn = thunk2.data.fn;
        vnode.data.args = thunk2.data.args;
        thunk2.data = vnode.data;
        thunk2.children = vnode.children;
        thunk2.text = vnode.text;
        thunk2.elm = vnode.elm;
      }
      function init6(thunk2) {
        var cur = thunk2.data;
        var vnode = cur.fn.apply(void 0, cur.args);
        copyToThunk(vnode, thunk2);
      }
      function prepatch(oldVnode, thunk2) {
        var i, old = oldVnode.data, cur = thunk2.data;
        var oldArgs = old.args, args = cur.args;
        if (old.fn !== cur.fn || oldArgs.length !== args.length) {
          copyToThunk(cur.fn.apply(void 0, args), thunk2);
          return;
        }
        for (i = 0; i < args.length; ++i) {
          if (oldArgs[i] !== args[i]) {
            copyToThunk(cur.fn.apply(void 0, args), thunk2);
            return;
          }
        }
        copyToThunk(oldVnode, thunk2);
      }
      exports.thunk = function thunk2(sel, key, fn, args) {
        if (args === void 0) {
          args = fn;
          fn = key;
          key = void 0;
        }
        return h_1.h(sel, {
          key,
          hook: { init: init6, prepatch },
          fn,
          args
        });
      };
      exports.default = exports.thunk;
    }
  });

  // ../port/node_modules/snabbdom/snabbdom.js
  var require_snabbdom = __commonJS({
    "../port/node_modules/snabbdom/snabbdom.js"(exports) {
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
      function init6(modules, domApi) {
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
        function updateChildren(parentElm, oldCh, newCh, insertedVnodeQueue) {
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
                updateChildren(elm, oldCh, ch, insertedVnodeQueue);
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
        return function patch(oldVnode, vnode) {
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
      exports.init = init6;
    }
  });

  // ../port/node_modules/snabbdom/modules/class.js
  var require_class = __commonJS({
    "../port/node_modules/snabbdom/modules/class.js"(exports) {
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

  // ../port/node_modules/snabbdom/modules/attributes.js
  var require_attributes = __commonJS({
    "../port/node_modules/snabbdom/modules/attributes.js"(exports) {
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

  // ../lidraughts/ui/draughts/src/piotr.ts
  var init_piotr = __esm({
    "../lidraughts/ui/draughts/src/piotr.ts"() {
      "use strict";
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
  function san2alg2(san) {
    if (!san) return "";
    const capture2 = san.includes("x"), fields = san.split(capture2 ? "x" : "-"), algs = fields.map((f) => san2alg[f]);
    return algs.join(capture2 ? ":" : "-");
  }
  var init_main = __esm({
    "../lidraughts/ui/draughts/src/main.ts"() {
      init_piotr();
      init_util();
    }
  });

  // ../lidraughts/ui/round/src/round.ts
  function mergeSteps(steps, coordSystem) {
    const mergedSteps = new Array();
    if (steps.length == 0) return mergedSteps;
    else mergedSteps.push(addNotation(steps[0], coordSystem));
    if (steps.length == 1) return mergedSteps;
    for (let i = 1; i < steps.length; i++) {
      const step3 = steps[i - 1];
      if (step3.captLen === void 0 || step3.captLen < 2 || step3.ply < steps[i].ply) {
        mergedSteps.push(addNotation(steps[i], coordSystem));
      } else {
        const originalStep = steps[i];
        for (let m = 0; m < step3.captLen - 1 && i + 1 < steps.length; m++) {
          if (m === 0) {
            originalStep.uci = originalStep.uci.slice(0, 4);
          } else if (steps[i].uci.slice(-2) != steps[i + 1].uci.slice(0, 2)) {
            break;
          }
          i++;
          mergeStep(originalStep, steps[i]);
        }
        if (countGhosts(originalStep.fen) > 0)
          originalStep.ply++;
        mergedSteps.push(addNotation(originalStep, coordSystem));
      }
    }
    return mergedSteps;
  }
  function addNotation(step3, coordSystem) {
    if (coordSystem) {
      step3.alg = san2alg2(step3.san);
    }
    return step3;
  }
  function mergeStep(originalStep, mergeStep2) {
    originalStep.ply = mergeStep2.ply;
    originalStep.fen = mergeStep2.fen;
    originalStep.san = originalStep.san.slice(0, originalStep.san.indexOf("x") + 1) + mergeStep2.san.substr(mergeStep2.san.indexOf("x") + 1);
    originalStep.uci = originalStep.uci + mergeStep2.uci.substr(2, 2);
  }
  function addStep(steps, newStep, coordSystem) {
    if (steps.length == 0 || countGhosts(steps[steps.length - 1].fen) === 0)
      steps.push(newStep);
    else
      mergeStep(steps[steps.length - 1], newStep);
    if (countGhosts(steps[steps.length - 1].fen) > 0)
      steps[steps.length - 1].ply++;
    return addNotation(steps[steps.length - 1], coordSystem);
  }
  function firstPly(d) {
    return d.steps[0].ply;
  }
  function lastPly(d) {
    return d.steps[d.steps.length - 1].ply;
  }
  function plyStep(d, ply) {
    let index = ply - firstPly(d);
    return d.steps[index];
  }
  function massage(d) {
    if (d.clock) {
      d.clock.showTenths = d.pref.clockTenths;
      d.clock.showBar = d.pref.clockBar;
    }
    if (d.correspondence) d.correspondence.showBar = d.pref.clockBar;
    if (d.expiration) d.expiration.movedAt = Date.now() - d.expiration.idleMillis;
  }
  var init_round = __esm({
    "../lidraughts/ui/round/src/round.ts"() {
      "use strict";
      init_fen();
      init_main();
    }
  });

  // ../lidraughts/ui/round/src/util.ts
  var util_exports2 = {};
  __export(util_exports2, {
    bind: () => bind,
    getMaterialDiff: () => getMaterialDiff,
    getScore: () => getScore,
    justIcon: () => justIcon,
    onInsert: () => onInsert,
    parsePossibleMoves: () => parsePossibleMoves,
    spinner: () => spinner,
    uci2move: () => uci2move
  });
  function justIcon(icon) {
    return {
      attrs: { "data-icon": icon }
    };
  }
  function uci2move(uci) {
    if (!uci)
      return void 0;
    else
      return decomposeUci2(uci);
  }
  function onInsert(f) {
    return {
      insert(vnode) {
        f(vnode.elm);
      }
    };
  }
  function bind(eventName, f, redraw, passive = true) {
    return onInsert((el2) => {
      el2.addEventListener(eventName, !redraw ? f : (e) => {
        const res = f(e);
        redraw();
        return res;
      }, { passive });
    });
  }
  function parsePossibleMoves(dests) {
    if (!dests) return {};
    const dec = {};
    if (typeof dests == "string")
      dests.split(" ").forEach((ds) => {
        dec[ds.slice(0, 2)] = ds.slice(2).match(/.{2}/g);
      });
    else for (let k in dests) dec[k] = dests[k].match(/.{2}/g);
    return dec;
  }
  function getMaterialDiff(pieces) {
    const diff = {
      white: { king: 0, man: 0 },
      black: { king: 0, man: 0 }
    };
    for (let k in pieces) {
      const p = pieces[k];
      if (p.role != "ghostman" && p.role != "ghostking") {
        const them = diff[opposite(p.color)];
        if (them[p.role] > 0) them[p.role]--;
        else diff[p.color][p.role]++;
      }
    }
    return diff;
  }
  function getScore(pieces) {
    let score = 0, k;
    for (k in pieces) {
      score += pieceScores[pieces[k].role] * (pieces[k].color === "white" ? 1 : -1);
    }
    return score;
  }
  function spinner() {
    return (0, import_snabbdom.h)("div.spinner", {
      "aria-label": "loading"
    }, [
      (0, import_snabbdom.h)("svg", { attrs: { viewBox: "0 0 40 40" } }, [
        (0, import_snabbdom.h)("circle", {
          attrs: { cx: 20, cy: 20, r: 18, fill: "none" }
        })
      ])
    ]);
  }
  var import_snabbdom, pieceScores;
  var init_util2 = __esm({
    "../lidraughts/ui/round/src/util.ts"() {
      "use strict";
      import_snabbdom = __toESM(require_snabbdom());
      init_util();
      init_main();
      pieceScores = {
        man: 1,
        king: 2,
        ghostman: 0,
        ghostking: 0
      };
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

  // ../lidraughts/ui/round/src/xhr.ts
  var xhr_exports = {};
  __export(xhr_exports, {
    challengeRematch: () => challengeRematch,
    headers: () => headers,
    reload: () => reload2,
    timeOutGame: () => timeOutGame,
    whatsNext: () => whatsNext
  });
  function reload2(ctrl3) {
    return $.ajax({
      url: ctrl3.data.url.round,
      headers
    }).fail(window.lidraughts.reload);
  }
  function whatsNext(ctrl3) {
    return $.ajax({
      url: "/whats-next/" + ctrl3.data.game.id + ctrl3.data.player.id,
      headers
    });
  }
  function timeOutGame(ctrl3, simulId, seconds) {
    return $.ajax({
      method: "POST",
      url: "/timeout/" + simulId + "/" + ctrl3.data.game.id + "/" + seconds,
      headers
    });
  }
  function challengeRematch(gameId) {
    return $.ajax({
      method: "POST",
      url: "/challenge/rematch-of/" + gameId,
      headers
    });
  }
  var headers;
  var init_xhr = __esm({
    "../lidraughts/ui/round/src/xhr.ts"() {
      "use strict";
      headers = {
        "Accept": "application/vnd.lidraughts.v3+json"
      };
    }
  });

  // ../lidraughts/ui/round/src/sound.ts
  var sound_exports = {};
  __export(sound_exports, {
    capture: () => capture,
    check: () => check,
    explode: () => explode,
    move: () => move3
  });
  function throttled(sound2) {
    return throttle(100, () => window.lidraughts.sound[sound2]());
  }
  var move3, capture, check, explode;
  var init_sound = __esm({
    "../lidraughts/ui/round/src/sound.ts"() {
      "use strict";
      init_throttle();
      move3 = throttled("move");
      capture = throttled("capture");
      check = throttled("check");
      explode = throttled("explode");
    }
  });

  // ../lidraughts/ui/round/src/view/user.ts
  var user_exports = {};
  __export(user_exports, {
    aiName: () => aiName,
    userHtml: () => userHtml,
    userTxt: () => userTxt
  });
  function aiName(ctrl3, level) {
    const vk = window.lidraughtsPlayVariant;
    return (vk === "malay" ? "Malay engine" : vk === "8" ? "8x8 engine" : "Frisian engine") + ", depth " + level;
  }
  function userHtml(ctrl3, player, position) {
    const d = ctrl3.data, user = player.user, perf = user ? user.perfs[d.game.perf] : null, rating = player.rating ? player.rating : perf && perf.rating, rd = player.ratingDiff, ratingDiff = rd === 0 ? (0, import_snabbdom6.h)("span", "\xB10") : rd && rd > 0 ? (0, import_snabbdom6.h)("good", "+" + rd) : rd && rd < 0 ? (0, import_snabbdom6.h)("bad", "\u2212" + -rd) : void 0;
    if (user) {
      const connecting2 = !player.onGame && ctrl3.firstSeconds && user.online, title64 = user.title && user.title.endsWith("-64"), displayName = user.displayName || user.username;
      return (0, import_snabbdom6.h)(`div.ruser-${position}.ruser.user-link`, {
        class: {
          online: player.onGame,
          offline: !player.onGame,
          long: displayName.length > 16,
          connecting: connecting2
        }
      }, [
        (0, import_snabbdom6.h)("i.line" + (user.patron ? ".patron" : ""), {
          attrs: {
            title: connecting2 ? "Connecting to the game" : player.onGame ? "Joined the game" : "Left the game"
          }
        }),
        (0, import_snabbdom6.h)("a.text.ulpt", {
          attrs: {
            "data-pt-pos": "s",
            href: "/@/" + user.username,
            target: ctrl3.isPlaying() ? "_blank" : "_self"
          }
        }, user.title ? [
          (0, import_snabbdom6.h)(
            "span.title",
            title64 ? { attrs: { "data-title64": true } } : user.title == "BOT" ? { attrs: { "data-bot": true } } : {},
            title64 ? user.title.slice(0, user.title.length - 3) : user.title
          ),
          " ",
          displayName
        ] : [displayName]),
        rating ? (0, import_snabbdom6.h)("rating", rating + (player.provisional ? "?" : "")) : null,
        ratingDiff,
        player.engine ? (0, import_snabbdom6.h)("span", {
          attrs: {
            "data-icon": "j",
            title: ctrl3.trans.noarg("thisPlayerUsesDraughtsComputerAssistance")
          }
        }) : null
      ]);
    }
    const connecting = !player.onGame && ctrl3.firstSeconds;
    return (0, import_snabbdom6.h)(`div.ruser-${position}.ruser.user-link`, {
      class: {
        online: player.onGame,
        offline: !player.onGame,
        connecting
      }
    }, [
      (0, import_snabbdom6.h)("i.line", {
        attrs: {
          title: connecting ? "Connecting to the game" : player.onGame ? "Joined the game" : "Left the game"
        }
      }),
      (0, import_snabbdom6.h)("name", player.name || "Anonymous")
    ]);
  }
  function userTxt(ctrl3, player) {
    if (player.user) {
      return (player.user.title ? (player.user.title.endsWith("-64") ? player.user.title.slice(0, player.user.title.length - 3) : player.user.title) + " " : "") + player.user.username;
    } else if (player.ai) return aiName(ctrl3, player.ai);
    else return "Anonymous";
  }
  var import_snabbdom6;
  var init_user = __esm({
    "../lidraughts/ui/round/src/view/user.ts"() {
      "use strict";
      import_snabbdom6 = __toESM(require_snabbdom());
    }
  });

  // ../lidraughts/ui/round/src/cevalSub.ts
  var cevalSub_exports = {};
  __export(cevalSub_exports, {
    publish: () => publish,
    subscribe: () => subscribe
  });
  function truncateFen(fen) {
    const fenParts = fen.split(":"), truncatedParts = [];
    for (let i = 0; i < Math.min(3, fenParts.length); i++) {
      if (fenParts[i].length > 1 && "WB".indexOf(fenParts[i].slice(0, 1)) !== -1) {
        truncatedParts.push(fenParts[i]);
      }
    }
    return truncatedParts.join(":");
  }
  function subscribe(ctrl3) {
    if (ctrl3.data.opponent.ai) return;
    if (!ctrl3.data.game.rated && ctrl3.opts.userId) return;
    if (ctrl3.data.player.user && ctrl3.data.player.user.title === "BOT") return;
    li2.storage.make("ceval.fen").listen((ev) => {
      const v = ev.newValue;
      if (!v) return;
      else if (v.startsWith("start:")) return li2.storage.set("round.ongoing", v);
      const d = ctrl3.data;
      if (!found && ctrl3.ply > Math.max(14, lastPly(d) - 20) && ctrl3.isPlaying() && truncateFen(plyStep(d, ctrl3.ply).fen) === truncateFen(v)) {
        $.post("/jslog/" + d.game.id + d.player.id + "?n=ceval");
        found = true;
      }
      return;
    });
  }
  function publish(d, move4) {
    if (d.opponent.ai) li2.storage.set("ceval.fen", move4.fen);
  }
  var li2, found;
  var init_cevalSub = __esm({
    "../lidraughts/ui/round/src/cevalSub.ts"() {
      "use strict";
      init_round();
      li2 = window.lidraughts;
      found = false;
    }
  });

  // entry.ts
  var import_jquery = __toESM(require_jquery());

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
        const metadata = {
          premove: false,
          ctrlKey: state.stats.ctrlKey,
          holdTime
        };
        if (result !== true) metadata.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, metadata);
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
    const move4 = state.premovable.current;
    if (!move4) return false;
    const orig = move4[0], dest = move4[1];
    let success = false;
    if (canMove(state, orig, dest)) {
      const result = baseUserMove(state, orig, dest);
      if (result) {
        const metadata = { premove: true };
        if (result !== true) metadata.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, metadata);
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

  // ../lidraughts/ui/draughtsground/src/api.ts
  init_fen();

  // ../lidraughts/ui/draughtsground/src/config.ts
  init_fen();
  function configure(state, config) {
    if (config.movable && config.movable.dests) state.movable.dests = void 0;
    if (config.movable && config.movable.captureUci) state.movable.captureUci = void 0;
    merge(state, config);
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
  function merge(base, extend) {
    for (let key in extend) {
      if (isObject(base[key]) && isObject(extend[key])) merge(base[key], extend[key]);
      else base[key] = extend[key];
    }
  }
  function isObject(o) {
    return typeof o === "object";
  }

  // ../lidraughts/ui/draughtsground/src/anim.ts
  init_util();
  function anim(mutation, state, fadeOnly = false, noCaptSequences = false) {
    return state.animation.enabled ? animate(mutation, state, fadeOnly, noCaptSequences) : render(mutation, state);
  }
  function render(mutation, state) {
    const result = mutation(state);
    state.dom.redraw();
    return result;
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
  function computePlan(prevPieces, current2, fadeOnly = false, noCaptSequences = false) {
    let missingsW = [], missingsB = [], newsW = [], newsB = [];
    const prePieces = {}, samePieces = {}, bs = current2.boardSize, variant = current2.movable && current2.movable.variant || current2.premovable && current2.premovable.variant;
    let curP, preP, i, prevGhosts = 0;
    for (i in prevPieces) {
      prePieces[i] = makePiece(i, bs, prevPieces[i]);
      if (prevPieces[i].role === "ghostman" || prevPieces[i].role === "ghostking")
        prevGhosts++;
    }
    for (const key of allKeys) {
      curP = current2.pieces[key];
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
    const captAnim = !noCaptSequences && (prevGhosts === 0 || current2.animateFrom) && current2.lastMove && current2.lastMove.length > 2;
    const animateFrom = current2.animateFrom || 0;
    if (!fadeOnly && captAnim && current2.lastMove && current2.lastMove[animateFrom] === current2.lastMove[current2.lastMove.length - 1]) {
      const doubleKey = current2.lastMove[animateFrom];
      curP = current2.pieces[doubleKey];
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
          if (captAnim && current2.lastMove && current2.lastMove[animateFrom] === preP.key && current2.lastMove[current2.lastMove.length - 1] === newP.key) {
            let lastPos = key2pos(current2.lastMove[animateFrom + 1], bs), newPos;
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
            for (i = animateFrom + 2; i < current2.lastMove.length; i++) {
              newPos = key2pos(current2.lastMove[i], bs);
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
  function addShape(drawable2, cur) {
    const sameShape = (s) => s.orig === cur.orig && s.dest === cur.dest;
    const similar = drawable2.shapes.filter(sameShape)[0];
    if (similar) drawable2.shapes = drawable2.shapes.filter((s) => !sameShape(s));
    if (!similar || similar.brush !== cur.brush) drawable2.shapes.push(cur);
    onChange(drawable2);
  }
  function onChange(drawable2) {
    if (drawable2.onChange) drawable2.onChange(drawable2.shapes);
  }

  // ../lidraughts/ui/draughtsground/src/render.ts
  init_util();
  init_util();
  function render2(s) {
    const asWhite = whitePov(s), bs = s.boardSize, posToTranslate = s.dom.relative ? posToTranslateRel(bs) : posToTranslateAbs(s.dom.bounds(), bs), translate = s.dom.relative ? translateRel : translateAbs, boardEl = s.dom.elements.board, pieces = s.pieces, curAnim = s.animation.current, anims = curAnim ? curAnim.plan.anims : {}, temporaryPieces = curAnim ? curAnim.plan.captures : {}, temporaryRoles = curAnim ? curAnim.plan.tempRole : {}, curDrag = s.draggable.current, squares = computeSquareClasses(s), samePieces = {}, sameSquares = {}, movedPieces = {}, movedSquares = {}, piecesKeys = Object.keys(pieces);
    let animDoubleKey = curAnim && curAnim.lastMove && curAnim.lastMove.length > 2 && curAnim.lastMove[0] === curAnim.lastMove[curAnim.lastMove.length - 1] ? curAnim.lastMove[0] : void 0;
    let k, p, el2, pieceAtKey, elPieceName, anim2, tempPiece, tempRole, pMvdset, pMvd, sMvdset, sMvd;
    el2 = boardEl.firstChild;
    while (el2) {
      k = el2.cgKey;
      if (isPieceNode(el2)) {
        pieceAtKey = pieces[k];
        anim2 = anims[k];
        tempPiece = temporaryPieces[k];
        tempRole = temporaryRoles[k];
        elPieceName = el2.cgPiece;
        if (el2.cgDragging && (!curDrag || curDrag.orig !== k)) {
          el2.classList.remove("dragging");
          translate(el2, posToTranslate(key2pos(k, bs), asWhite, 0));
          el2.cgDragging = false;
        }
        if (el2.classList.contains("temporary") && tempPiece) {
          const fullPieceName = pieceNameOf(tempPiece) + " temporary";
          if (elPieceName !== fullPieceName)
            el2.className = fullPieceName;
          samePieces[k] = true;
        } else if (pieceAtKey) {
          if (anim2 && el2.cgAnimating && elPieceName === pieceNameOf(pieceAtKey)) {
            animDoubleKey = void 0;
            const pos = key2pos(k, bs);
            pos[0] += anim2[2];
            pos[1] += anim2[3];
            if (curAnim && curAnim.plan.nextPlan && curAnim.plan.nextPlan.anims[k] && !isObjectEmpty(curAnim.plan.nextPlan.anims[k])) {
              pos[0] += curAnim.plan.nextPlan.anims[k][2];
              pos[1] += curAnim.plan.nextPlan.anims[k][3];
            }
            el2.classList.add("anim");
            if (tempRole) {
              el2.className = el2.className.replace(pieceAtKey.role, tempRole);
              el2.classList.add("temprole");
            } else if (el2.classList.contains("temprole")) {
              el2.classList.remove("temprole");
              if (pieceAtKey.role === "king")
                el2.className = el2.className.replace("man", "king");
              else if (pieceAtKey.role === "man")
                el2.className = el2.className.replace("king", "man");
            }
            translate(el2, posToTranslate(pos, asWhite, anim2[4]));
          } else if (el2.cgAnimating) {
            el2.cgAnimating = false;
            el2.classList.remove("anim");
            if (el2.classList.contains("temprole")) {
              el2.classList.remove("temprole");
              if (pieceAtKey.role === "king")
                el2.className = el2.className.replace("man", "king");
              else if (pieceAtKey.role === "man")
                el2.className = el2.className.replace("king", "man");
            }
            translate(el2, posToTranslate(key2pos(k, bs), asWhite, 0));
            if (s.addPieceZIndex) el2.style.zIndex = posZIndex(key2pos(k, bs), asWhite);
          }
          if (elPieceName === pieceNameOf(pieceAtKey) && k !== animDoubleKey) {
            samePieces[k] = true;
          } else {
            if (movedPieces[elPieceName]) movedPieces[elPieceName].push(el2);
            else movedPieces[elPieceName] = [el2];
          }
        } else {
          if (movedPieces[elPieceName]) movedPieces[elPieceName].push(el2);
          else movedPieces[elPieceName] = [el2];
        }
      } else if (isSquareNode(el2)) {
        const cn = el2.className;
        if (squares[k] === cn) sameSquares[k] = true;
        else if (movedSquares[cn]) movedSquares[cn].push(el2);
        else movedSquares[cn] = [el2];
      }
      el2 = el2.nextSibling;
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
    let el2 = s.dom.elements.board.firstChild;
    while (el2) {
      if (isPieceNode(el2) && !el2.cgAnimating || isSquareNode(el2) || isFieldNumber(el2)) {
        translateAbs(el2, posToTranslate(key2pos(el2.cgKey, s.boardSize), asWhite, 0));
      }
      el2 = el2.nextSibling;
    }
  }
  function isPieceNode(el2) {
    return el2.tagName === "PIECE";
  }
  function isSquareNode(el2) {
    return el2.tagName === "SQUARE";
  }
  function isFieldNumber(el2) {
    return el2.tagName === "FIELDNUMBER";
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
            const found2 = cur.element();
            if (!found2) return;
            found2.cgDragging = true;
            found2.classList.add("dragging");
            cur.element = found2;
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
    const pos = key2pos(key, boardSize), w = boardSize[0], h19 = boardSize[1];
    if (!asWhite) {
      pos[0] = w / 2 + 1 - pos[0];
      pos[1] = h19 + 1 - pos[1];
    }
    return {
      left: bounds.left + bounds.width * ((pos[0] - 1) * 2 + (pos[1] % 2 !== 0 ? 1 : 0)) / w,
      top: bounds.top + bounds.height * (pos[1] - 1) / h19,
      width: bounds.width / w,
      height: bounds.height / h19
    };
  }
  function pieceElementByKey(s, key) {
    let el2 = s.dom.elements.board.firstChild;
    while (el2) {
      if (el2.cgKey === key && el2.tagName === "PIECE") return el2;
      el2 = el2.nextSibling;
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
  function renderSvg(state, root) {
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
    const defsEl = root.firstChild;
    syncDefs(d, shapes, defsEl);
    syncShapes(state, shapes, d.brushes, arrowDests, root, defsEl);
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
    let el2 = defsEl.firstChild;
    while (el2) {
      keysInDom[el2.getAttribute("cgKey")] = true;
      el2 = el2.nextSibling;
    }
    for (let key in brushes2) {
      if (!keysInDom[key]) defsEl.appendChild(renderMarker(brushes2[key]));
    }
  }
  function syncShapes(state, shapes, brushes2, arrowDests, root, defsEl) {
    const bounds = state.dom.bounds(), hashesInDom = {}, toRemove = [];
    shapes.forEach((sc) => {
      hashesInDom[sc.hash] = false;
    });
    let el2 = defsEl.nextSibling, elHash;
    while (el2) {
      elHash = el2.getAttribute("cgHash");
      if (hashesInDom.hasOwnProperty(elHash)) hashesInDom[elHash] = true;
      else toRemove.push(el2);
      el2 = el2.nextSibling;
    }
    toRemove.forEach((el3) => root.removeChild(el3));
    shapes.forEach((sc) => {
      if (!hashesInDom[sc.hash]) root.appendChild(renderShape(state, sc, brushes2, arrowDests, bounds, state.boardSize));
    });
  }
  function shapeHash({ orig, dest, brush, piece, modifiers }, arrowDests, current2, bounds) {
    return [
      bounds.width,
      bounds.height,
      current2,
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
  function renderShape(state, { shape, current: current2, hash }, brushes2, arrowDests, bounds, boardSize) {
    let el2;
    if (shape.piece) el2 = renderPiece(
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
        el2 = renderArrow(
          brush,
          orig,
          orient(key2pos(shape.dest, state.boardSize), state.orientation, boardSize),
          current2,
          arrowDests[shape.dest] > 1,
          bounds,
          boardSize
        );
      } else el2 = renderCircle(brushes2[shape.brush], orig, current2, bounds, boardSize);
    }
    el2.setAttribute("cgHash", hash);
    return el2;
  }
  function renderCircle(brush, pos, current2, bounds, boardSize) {
    const o = pos2px(pos, bounds, boardSize), widths = circleWidth(bounds, boardSize), radius = (bounds.width + bounds.height) / (2 * (boardSize[0] + boardSize[1]));
    return setAttributes(createElement("circle"), {
      stroke: brush.color,
      "stroke-width": widths[current2 ? 0 : 1],
      fill: "none",
      opacity: opacity(brush, current2),
      cx: o[0],
      cy: o[1],
      r: radius - widths[1] / 2
    });
  }
  function renderArrow(brush, orig, dest, current2, shorten, bounds, boardSize) {
    const m = arrowMargin(bounds, shorten && !current2, boardSize), a = pos2px(orig, bounds, boardSize), b = pos2px(dest, bounds, boardSize), dx = b[0] - a[0], dy = b[1] - a[1], angle = Math.atan2(dy, dx), xo = Math.cos(angle) * m, yo = Math.sin(angle) * m;
    return setAttributes(createElement("line"), {
      stroke: brush.color,
      "stroke-width": lineWidth(brush, current2, bounds, boardSize),
      "stroke-linecap": "round",
      "marker-end": "url(#arrowhead-" + brush.key + ")",
      opacity: opacity(brush, current2),
      x1: a[0],
      y1: a[1],
      x2: b[0] - xo,
      y2: b[1] - yo
    });
  }
  function renderPiece(baseUrl, pos, piece, bounds, boardSize) {
    const o = pos2px(pos, bounds, boardSize), size = bounds.width / boardSize[0] * (piece.scale || 1), name = piece.color[0] + piece.role[0].toUpperCase();
    return setAttributes(createElement("image"), {
      className: `${piece.role} ${piece.color}`,
      x: o[0] - size / 2,
      y: o[1] - size / 2,
      width: size,
      height: size,
      href: baseUrl + name + ".svg"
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
  function setAttributes(el2, attrs) {
    for (let key in attrs) el2.setAttribute(key, attrs[key]);
    return el2;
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
  function lineWidth(brush, current2, bounds, boardSize) {
    const factor = 512 * boardSize[0] / 10;
    return (brush.lineWidth || 10) * (current2 ? 0.85 : 1) / factor * bounds.width;
  }
  function opacity(brush, current2) {
    return (brush.opacity || 1) * (current2 ? 0.9 : 1);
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
    const el2 = createEl("coords", className);
    let f;
    for (let i in elems) {
      f = createEl("coord");
      f.textContent = elems[i];
      el2.appendChild(f);
    }
    return el2;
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
  function unbindable(el2, eventName, callback, options) {
    el2.addEventListener(eventName, callback, options);
    return () => el2.removeEventListener(eventName, callback);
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
        render2(state);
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

  // ../lidraughts/ui/round/src/main.ts
  var import_snabbdom20 = __toESM(require_snabbdom());
  var import_class2 = __toESM(require_class());
  var import_attributes2 = __toESM(require_attributes());

  // ../lidraughts/ui/round/src/ctrl.ts
  init_round();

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
  function started(data) {
    return data.game.status.id >= ids.started;
  }
  function finished(data) {
    return data.game.status.id >= ids.mate;
  }
  function aborted(data) {
    return data.game.status.id === ids.aborted;
  }
  function playing(data) {
    return started(data) && !finished(data) && !aborted(data);
  }

  // ../lidraughts/ui/game/src/game.ts
  function playable(data) {
    return data.game.status.id < ids.aborted && !imported(data);
  }
  function isPlayerPlaying(data) {
    return playable(data) && !data.player.spectator;
  }
  function isPlayerTurn(data) {
    return isPlayerPlaying(data) && data.game.player == data.player.color;
  }
  function isFriendGame(data) {
    return data.game.source === "friend";
  }
  function isClassical(data) {
    return data.game.perf === "classical";
  }
  function isForceResignable(data) {
    return !(isFriendGame(data) && isClassical(data));
  }
  function mandatory(data) {
    return !!data.tournament || !!data.simul || !!data.swiss;
  }
  function playedTurns(data) {
    return data.game.turns - (data.game.startedAtTurn || 0);
  }
  function bothPlayersHavePlayed(data) {
    return playedTurns(data) > 1;
  }
  function abortable(data) {
    var _a;
    return playable(data) && !bothPlayersHavePlayed(data) && !mandatory(data) && ((_a = data.game.microMatch) == null ? void 0 : _a.index) !== 2;
  }
  function takebackable(data) {
    return playable(data) && data.takebackable && bothPlayersHavePlayed(data) && !data.player.proposingTakeback && !data.opponent.proposingTakeback;
  }
  function drawable(data) {
    return playable(data) && data.game.turns >= 2 && !data.player.offeringDraw && !hasAi(data) && (data.drawLimit === void 0 || data.drawLimit > 0 && data.game.turns >= data.drawLimit * 2);
  }
  function resignable(data) {
    return playable(data) && !abortable(data);
  }
  function berserkableBy(data) {
    return !!data.tournament && data.tournament.berserkable && isPlayerPlaying(data) && !bothPlayersHavePlayed(data);
  }
  function moretimeable(data) {
    return isPlayerPlaying(data) && data.moretimeable && (!!data.clock || !!data.correspondence && data.correspondence[data.opponent.color] < data.correspondence.increment - 3600);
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
  function hasAi(data) {
    return !!(data.player.ai || data.opponent.ai);
  }
  function userAnalysable(data) {
    return finished(data) || playable(data) && (!data.clock || !isPlayerPlaying(data));
  }
  function isCorrespondence(data) {
    return data.game.speed === "correspondence";
  }
  function setOnGame(data, color, onGame) {
    var player = getPlayer(data, color);
    onGame = onGame || !!player.ai;
    player.onGame = onGame;
    if (onGame) setIsGone(data, color, false);
  }
  function setIsGone(data, color, isGone) {
    var player = getPlayer(data, color);
    isGone = isGone && !player.ai;
    player.isGone = isGone;
    if (!isGone && player.user) player.user.online = true;
  }
  function nbMoves(data, color) {
    return Math.floor((data.game.turns + (color == "white" ? 1 : 0)) / 2);
  }
  function isSwitchable(data) {
    return !hasAi(data) && (!!data.simul || isCorrespondence(data));
  }

  // ../lidraughts/ui/round/src/ground.ts
  var import_snabbdom2 = __toESM(require_snabbdom());
  init_fen();

  // ../lidraughts/ui/common/src/resize.ts
  function resizeHandle(els, pref, ply, visible) {
    if (!pref) return;
    const el2 = document.createElement("cg-resize");
    els.container.appendChild(el2);
    const mousemoveEvent = window.lidraughts.hasTouchEvents ? "touchmove" : "mousemove";
    const mouseupEvent = window.lidraughts.hasTouchEvents ? "touchend" : "mouseup";
    el2.addEventListener(window.lidraughts.mousedownEvent, (start5) => {
      start5.preventDefault();
      const startPos = eventPosition2(start5);
      const initialZoom = parseInt(getComputedStyle(document.body).getPropertyValue("--zoom"));
      let zoom = initialZoom;
      const saveZoom = window.lidraughts.debounce(() => {
        $.ajax({ method: "post", url: "/pref/zoom?v=" + (100 + zoom) });
      }, 700);
      const resize = (move4) => {
        const pos = eventPosition2(move4);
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
      const toggle = (ply2) => el2.classList.toggle("none", visible ? !visible(ply2) : ply2 >= 2);
      toggle(ply);
      window.lidraughts.pubsub.on("ply", toggle);
    }
    addNag(el2);
  }
  function eventPosition2(e) {
    if (e.clientX || e.clientX === 0) return [e.clientX, e.clientY];
    if (e.touches && e.targetTouches[0]) return [e.targetTouches[0].clientX, e.targetTouches[0].clientY];
    return void 0;
  }
  function addNag(el2) {
    const storage = window.lidraughts.storage.makeBoolean("resize-nag");
    if (storage.get()) return;
    window.lidraughts.loadCssPath("nag-circle");
    el2.title = "Drag to resize";
    el2.innerHTML = '<div class="nag-circle"></div>';
    el2.addEventListener(window.lidraughts.mousedownEvent, () => {
      storage.set(true);
      el2.innerHTML = "";
    }, { once: true });
    setTimeout(() => storage.set(true), 15e3);
  }

  // ../lidraughts/ui/round/src/ground.ts
  init_util2();
  init_round();
  function makeConfig(ctrl3) {
    const data = ctrl3.data, hooks = ctrl3.makeCgHooks(), step3 = plyStep(data, ctrl3.ply), playing2 = ctrl3.isPlaying(), ghosts = countGhosts(step3.fen), noAssistance = data.simul && data.simul.noAssistance;
    return {
      fen: step3.fen,
      orientation: boardOrientation(data, ctrl3.flip),
      boardSize: data.game.variant.board.size,
      turnColor: (step3.ply - (ghosts == 0 ? 0 : 1)) % 2 === 0 ? "white" : "black",
      lastMove: uci2move(step3.uci),
      captureLength: data.captureLength,
      coordinates: data.pref.coords,
      coordSystem: ctrl3.coordSystem(),
      addPieceZIndex: ctrl3.data.pref.is3d,
      highlight: {
        lastMove: data.pref.highlight,
        kingMoves: !noAssistance && data.pref.showKingMoves && (data.game.variant.key === "frisian" || data.game.variant.key === "frysk")
      },
      events: {
        move: hooks.onMove,
        dropNewPiece: hooks.onNewPiece,
        insert(elements) {
          resizeHandle(elements, ctrl3.data.pref.resizeHandle, ctrl3.ply);
        }
      },
      movable: {
        free: false,
        color: playing2 ? data.player.color : void 0,
        dests: playing2 ? parsePossibleMoves(data.possibleMoves) : {},
        captureUci: data.pref.fullCapture && data.destsUci && data.destsUci.length ? data.destsUci : void 0,
        showDests: !noAssistance && data.pref.destination,
        variant: data.game.variant.key,
        events: {
          after: hooks.onUserMove
        }
      },
      animation: {
        enabled: true,
        duration: data.pref.animationDuration
      },
      premovable: {
        enabled: !noAssistance && data.pref.enablePremove,
        showDests: !noAssistance && data.pref.destination,
        castle: false,
        variant: data.game.variant.key
      },
      predroppable: {
        enabled: false
      },
      draggable: {
        enabled: data.pref.moveEvent > 0,
        showGhost: data.pref.highlight
      },
      selectable: {
        enabled: data.pref.moveEvent !== 1
      },
      drawable: {
        enabled: true
      },
      disableContextMenu: true
    };
  }
  function reload(ctrl3) {
    ctrl3.draughtsground.set(makeConfig(ctrl3));
  }
  function boardOrientation(data, flip) {
    return flip ? data.opponent.color : data.player.color;
  }
  function render3(ctrl3) {
    return (0, import_snabbdom2.h)("div.cg-wrap", {
      hook: onInsert((el2) => ctrl3.setDraughtsground(Draughtsground(el2, makeConfig(ctrl3))))
    });
  }

  // ../lidraughts/ui/common/src/notification.ts
  var notifications = [];
  var listening = false;
  function listenToFocus() {
    if (!listening) {
      listening = true;
      window.addEventListener("focus", () => {
        notifications.forEach((n) => n.close());
        notifications = [];
      });
    }
  }
  function notify(msg) {
    const storage = window.lidraughts.storage.make("just-notified");
    if (document.hasFocus() || Date.now() - parseInt(storage.get(), 10) < 1e3) return;
    storage.set("" + Date.now());
    if ($.isFunction(msg)) msg = msg();
    const notification = new Notification("lidraughts.org", {
      icon: "//lidraughts.org/assets/images/logo.256.png",
      body: msg
    });
    notification.onclick = () => window.focus();
    notifications.push(notification);
    listenToFocus();
  }
  function notification_default(msg) {
    if (document.hasFocus() || !("Notification" in window)) return;
    if (Notification.permission === "granted") {
      setTimeout(notify, 10 + Math.random() * 500, msg);
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission(function(p) {
        if (p === "granted") {
          notify(msg);
          window.lidraughts.pushSubscribe(false);
        }
      });
    }
    ;
  }

  // ../lidraughts/ui/round/src/socket.ts
  init_throttle();
  init_xhr();
  init_sound();

  // ../lidraughts/ui/round/src/simulStanding.ts
  function getToMove() {
    const elm = $(".simul-tomove .tomove-count");
    if (elm && elm.text()) {
      const curToMove = Number(elm.text());
      if (!isNaN(curToMove))
        return curToMove;
    }
    return;
  }
  function setToMove(toMove, trans) {
    $(".simul-tomove .tomove-count").text(toMove);
    $(".simul-tomove .simul-tomove-count").text(trans.plural("nbGames", toMove));
  }
  function incSimulToMove(trans) {
    const curToMove = getToMove();
    if (curToMove !== void 0)
      setToMove(curToMove + 1, trans);
  }
  function decSimulToMove(trans) {
    const curToMove = getToMove();
    if (curToMove && curToMove > 0)
      setToMove(curToMove - 1, trans);
  }

  // ../lidraughts/ui/round/src/socket.ts
  var li = window.lidraughts;
  function make(send, ctrl3) {
    function reload3(o, isRetry) {
      if (o && o.t) {
        ctrl3.setLoading(false);
        handlers[o.t](o.d);
      } else reload2(ctrl3).then((data) => {
        if (li.socket.getVersion() > data.player.version) {
          if (isRetry) li.reload();
          else reload3(o, true);
        } else ctrl3.reload(data);
      });
    }
    ;
    const handlers = {
      takebackOffers(o) {
        ctrl3.setLoading(false);
        ctrl3.data.player.proposingTakeback = o[ctrl3.data.player.color];
        const fromOp = ctrl3.data.opponent.proposingTakeback = o[ctrl3.data.opponent.color];
        if (fromOp) notification_default(ctrl3.noarg("yourOpponentProposesATakeback"));
        ctrl3.redraw();
      },
      move: ctrl3.apiMove,
      drop: ctrl3.apiMove,
      reload: reload3,
      redirect: ctrl3.setRedirecting,
      clockInc(o) {
        if (ctrl3.clock) {
          ctrl3.clock.addTime(o.color, o.time);
          ctrl3.redraw();
        }
      },
      cclock(o) {
        if (ctrl3.corresClock) {
          ctrl3.data.correspondence.white = o.white;
          ctrl3.data.correspondence.black = o.black;
          ctrl3.corresClock.update(o.white, o.black);
          ctrl3.redraw();
        }
      },
      crowd(o) {
        setOnGame(ctrl3.data, "white", o["white"]);
        setOnGame(ctrl3.data, "black", o["black"]);
        ctrl3.redraw();
      },
      endData(o) {
        ctrl3.endWithData(o);
      },
      rematchOffer(by) {
        ctrl3.data.player.offeringRematch = by === ctrl3.data.player.color;
        if (ctrl3.data.opponent.offeringRematch = by === ctrl3.data.opponent.color)
          notification_default(ctrl3.noarg("yourOpponentWantsToPlayANewGameWithYou"));
        ctrl3.redraw();
      },
      rematchTaken(nextId) {
        ctrl3.data.game.rematch = nextId;
        if (!ctrl3.data.player.spectator) ctrl3.setLoading(true);
        else ctrl3.redraw();
      },
      drawOffer(by) {
        ctrl3.data.player.offeringDraw = by === ctrl3.data.player.color;
        const fromOp = ctrl3.data.opponent.offeringDraw = by === ctrl3.data.opponent.color;
        if (fromOp) notification_default(ctrl3.noarg("yourOpponentOffersADraw"));
        ctrl3.redraw();
      },
      berserk(color) {
        ctrl3.setBerserk(color);
      },
      gone(isGone) {
        if (!ctrl3.data.opponent.ai) {
          setIsGone(ctrl3.data, ctrl3.data.opponent.color, isGone);
          ctrl3.redraw();
        }
      },
      kingMoves(e) {
        if (ctrl3.data.pref.showKingMoves) {
          ctrl3.draughtsground.setKingMoves({
            white: { count: e.white, key: e.whiteKing },
            black: { count: e.black, key: e.blackKing }
          });
          ctrl3.redraw();
        }
      },
      simulPlayerMove(gameId) {
        if (ctrl3.opts.userId && ctrl3.data.simul && ctrl3.opts.userId == ctrl3.data.simul.hostId) {
          incSimulToMove(ctrl3.trans);
          if (gameId !== ctrl3.data.game.id && ctrl3.moveOn.get() && !isPlayerTurn(ctrl3.data)) {
            ctrl3.setRedirecting();
            move3();
            li.hasToReload = true;
            location.href = "/" + gameId;
          }
        }
      },
      simulEnd(simul) {
        li.loadCssPath("modal");
        $.modal($(
          "<p>" + ctrl3.trans("xComplete", simul.name) + '</p><br /><br /><a class="button" href="/simul/' + simul.id + '">' + ctrl3.trans("backToSimul") + "</a>"
        ));
      }
    };
    li.pubsub.on("ab.rep", (n) => send("rep", { n }));
    return {
      send,
      handlers,
      moreTime: throttle(300, () => send("moretime")),
      outoftime: throttle(500, () => send("flag", ctrl3.data.game.player)),
      berserk: throttle(200, () => send("berserk", null, { ackable: true })),
      sendLoading(typ, data) {
        ctrl3.setLoading(true);
        send(typ, data);
      },
      receive(typ, data) {
        if (handlers[typ]) {
          handlers[typ](data);
          return true;
        }
        return false;
      }
    };
  }

  // ../lidraughts/ui/round/src/title.ts
  var initialTitle = document.title;
  var curFaviconIdx = 0;
  var F = [
    "/assets/images/favicon-32-white.png",
    "/assets/images/favicon-32-black.png"
  ].map(function(path, i) {
    return function() {
      if (curFaviconIdx !== i) {
        document.getElementById("favicon").href = path;
        curFaviconIdx = i;
      }
    };
  });
  var tickerTimer;
  function resetTicker() {
    if (tickerTimer) clearTimeout(tickerTimer);
    tickerTimer = void 0;
    F[0]();
  }
  function startTicker() {
    function tick() {
      if (!document.hasFocus()) {
        F[1 - curFaviconIdx]();
        tickerTimer = setTimeout(tick, 1e3);
      }
    }
    if (!tickerTimer) tickerTimer = setTimeout(tick, 200);
  }
  function init() {
    window.addEventListener("focus", resetTicker);
  }
  function set(ctrl3, text) {
    if (ctrl3.data.player.spectator) return;
    if (!text) {
      if (aborted(ctrl3.data) || finished(ctrl3.data)) {
        text = ctrl3.trans("gameOver");
      } else if (isPlayerTurn(ctrl3.data)) {
        text = ctrl3.trans("yourTurn");
        if (!document.hasFocus()) startTicker();
      } else {
        text = ctrl3.trans("waitingForOpponent");
        resetTicker();
      }
    }
    document.title = text + " - " + initialTitle;
  }

  // ../lidraughts/ui/round/src/blur.ts
  var lastFocus = 0;
  var focusCutoff = 0;
  function init2(withBlur) {
    if (!withBlur) focusCutoff = Date.now() + 1e4;
    window.addEventListener("focus", () => lastFocus = Date.now());
  }
  function get() {
    return lastFocus >= focusCutoff;
  }
  function onMove() {
    focusCutoff = Date.now() + 1e3;
  }

  // ../lidraughts/ui/game/src/view/status.ts
  function status(ctrl3) {
    const noarg = ctrl3.trans.noarg, d = ctrl3.data;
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

  // ../lidraughts/ui/round/src/speech.ts
  function setup(ctrl3) {
    window.lidraughts.pubsub.on("speech.enabled", onSpeechChange(ctrl3));
    onSpeechChange(ctrl3)(window.lidraughts.sound.speech());
  }
  function onSpeechChange(ctrl3) {
    return function(enabled) {
      if (!window.LidraughtsSpeech && enabled)
        window.lidraughts.loadScript(
          window.lidraughts.compiledScript("speech")
        ).then(() => status2(ctrl3));
      else if (window.LidraughtsSpeech && !enabled) window.LidraughtsSpeech = void 0;
    };
  }
  function status2(ctrl3) {
    const s = status(ctrl3);
    if (s == "playingRightNow") window.LidraughtsSpeech.step(ctrl3.stepAt(ctrl3.ply), false);
    else {
      withSpeech((speech) => speech.say(s, false));
      const w = ctrl3.data.game.winner;
      if (w) withSpeech((speech) => speech.say(ctrl3.noarg(w + "IsVictorious"), false));
    }
  }
  function userJump(ctrl3, ply) {
    withSpeech((s) => s.step(ctrl3.stepAt(ply), true, void 0, ctrl3.isAlgebraic(ctrl3.data)));
  }
  function step2(step3, algebraic) {
    withSpeech((s) => s.step(step3, false, void 0, algebraic));
  }
  function withSpeech(f) {
    if (window.LidraughtsSpeech) f(window.LidraughtsSpeech);
  }

  // ../lidraughts/ui/round/src/ctrl.ts
  init_fen();

  // ../lidraughts/ui/round/src/clock/clockView.ts
  var import_snabbdom4 = __toESM(require_snabbdom());

  // ../lidraughts/ui/round/src/view/button.ts
  var import_snabbdom3 = __toESM(require_snabbdom());
  init_util2();

  // ../lidraughts/ui/game/src/router.ts
  function game(data, color, embed) {
    const id = data.game ? data.game.id : data;
    return (embed ? "/embed/" : "/") + id + (color ? "/" + color : "");
  }

  // ../lidraughts/ui/round/src/view/button.ts
  function analysisBoardOrientation(data) {
    return data.player.color;
  }
  function poolUrl(clock, blocking) {
    return "/#pool/" + clock.initial / 60 + "+" + clock.increment + (blocking ? "/" + blocking.id : "");
  }
  function analysisButton(ctrl3) {
    const d = ctrl3.data, mm = d.game.microMatch, awaitingAutoRematch = !d.game.rematch && !d.player.spectator && mm && mm.index === 1 && !mm.gameId && !aborted(d), url = game(d, analysisBoardOrientation(d)) + "#" + ctrl3.ply;
    return !awaitingAutoRematch && replayable(d) ? (0, import_snabbdom3.h)("a.fbt", {
      attrs: { href: url },
      hook: bind("click", (_) => {
        if (location.pathname === url.split("#")[0]) location.reload();
      })
    }, ctrl3.noarg("analysis")) : null;
  }
  function rematchButtons(ctrl3) {
    const d = ctrl3.data, me = !!d.player.offeringRematch, them = !!d.opponent.offeringRematch, noarg = ctrl3.noarg;
    return [
      them ? (0, import_snabbdom3.h)("button.rematch-decline", {
        attrs: {
          "data-icon": "L",
          title: noarg("decline")
        },
        hook: bind("click", () => {
          ctrl3.socket.send("rematch-no");
        })
      }, ctrl3.nvui ? noarg("decline") : "") : null,
      (0, import_snabbdom3.h)("button.fbt.rematch.white", {
        class: {
          me,
          glowing: them,
          disabled: !me && !(d.opponent.onGame || !d.clock && d.player.user && d.opponent.user)
        },
        attrs: {
          title: them ? noarg("yourOpponentWantsToPlayANewGameWithYou") : me ? noarg("rematchOfferSent") : ""
        },
        hook: bind("click", (e) => {
          const d2 = ctrl3.data;
          if (d2.game.rematch) location.href = game(d2.game.rematch, d2.opponent.color);
          else if (d2.player.offeringRematch) {
            d2.player.offeringRematch = false;
            ctrl3.socket.send("rematch-no");
          } else if (d2.opponent.onGame) {
            d2.player.offeringRematch = true;
            ctrl3.socket.send("rematch-yes");
          } else if (!e.target.classList.contains("disabled")) ctrl3.challengeRematch();
        }, ctrl3.redraw)
      }, [
        me ? spinner() : (0, import_snabbdom3.h)("span", noarg("rematch"))
      ])
    ];
  }
  function standard(ctrl3, condition, icon, hint, socketMsg, onclick, hintArg) {
    const enabled = function() {
      return !condition || condition(ctrl3.data);
    };
    return (0, import_snabbdom3.h)("button.fbt." + socketMsg, {
      attrs: {
        disabled: !enabled(),
        title: hintArg ? ctrl3.trans(hint, hintArg) : ctrl3.noarg(hint)
      },
      hook: bind("click", (_) => {
        if (enabled()) onclick ? onclick() : ctrl3.socket.sendLoading(socketMsg);
      })
    }, [
      (0, import_snabbdom3.h)("span", ctrl3.nvui ? [hintArg ? ctrl3.trans(hint, hintArg) : ctrl3.noarg(hint)] : justIcon(icon))
    ]);
  }
  function forceResign(ctrl3) {
    return ctrl3.forceResignable() ? (0, import_snabbdom3.h)("div.suggestion", [
      (0, import_snabbdom3.h)("p", { hook: onSuggestionHook }, ctrl3.noarg("opponentLeftChoices")),
      (0, import_snabbdom3.h)("button.button", {
        hook: bind("click", () => ctrl3.socket.sendLoading("resign-force"))
      }, ctrl3.noarg("forceResignation")),
      (0, import_snabbdom3.h)("button.button", {
        hook: bind("click", () => ctrl3.socket.sendLoading("draw-force"))
      }, ctrl3.noarg("forceDraw"))
    ]) : null;
  }
  function actConfirm(ctrl3, f, transKey, icon, klass3) {
    return (0, import_snabbdom3.h)("div.act-confirm." + transKey, [
      (0, import_snabbdom3.h)("button.fbt.yes." + (klass3 || ""), {
        attrs: { title: ctrl3.noarg(transKey), "data-icon": icon },
        hook: bind("click", () => f(true))
      }),
      (0, import_snabbdom3.h)("button.fbt.no", {
        attrs: { title: ctrl3.noarg("cancel"), "data-icon": "L" },
        hook: bind("click", () => f(false))
      })
    ]);
  }
  function resignConfirm(ctrl3) {
    return actConfirm(ctrl3, ctrl3.resign, "resign", "b");
  }
  function drawConfirm(ctrl3) {
    return actConfirm(ctrl3, ctrl3.offerDraw, "offerDraw", "2", "draw-yes");
  }
  function threefoldClaimDraw(ctrl3) {
    return ctrl3.data.game.threefold ? (0, import_snabbdom3.h)("div.suggestion", [
      (0, import_snabbdom3.h)("p", {
        hook: onSuggestionHook
      }, ctrl3.noarg("threefoldRepetition")),
      (0, import_snabbdom3.h)("button.button", {
        hook: bind("click", () => ctrl3.socket.sendLoading("draw-claim"))
      }, ctrl3.noarg("claimADraw"))
    ]) : null;
  }
  function cancelDrawOffer(ctrl3) {
    return ctrl3.data.player.offeringDraw ? (0, import_snabbdom3.h)("div.pending", [
      (0, import_snabbdom3.h)("p", ctrl3.noarg("drawOfferSent"))
    ]) : null;
  }
  function answerOpponentDrawOffer(ctrl3) {
    return ctrl3.data.opponent.offeringDraw ? (0, import_snabbdom3.h)("div.negotiation.draw", [
      (0, import_snabbdom3.h)("p", ctrl3.noarg("yourOpponentOffersADraw")),
      acceptButton(ctrl3, "draw-yes", () => ctrl3.socket.sendLoading("draw-yes")),
      declineButton(ctrl3, () => ctrl3.socket.sendLoading("draw-no"))
    ]) : null;
  }
  function cancelTakebackProposition(ctrl3) {
    return ctrl3.data.player.proposingTakeback ? (0, import_snabbdom3.h)("div.pending", [
      (0, import_snabbdom3.h)("p", ctrl3.noarg("takebackPropositionSent")),
      (0, import_snabbdom3.h)("button.button", {
        hook: bind("click", () => ctrl3.socket.sendLoading("takeback-no"))
      }, ctrl3.noarg("cancel"))
    ]) : null;
  }
  function acceptButton(ctrl3, klass3, action, i18nKey = "accept") {
    const text = ctrl3.noarg(i18nKey);
    return ctrl3.nvui ? (0, import_snabbdom3.h)("button." + klass3, {
      hook: bind("click", action)
    }, text) : (0, import_snabbdom3.h)("a.accept", {
      attrs: {
        "data-icon": "E",
        title: text
      },
      hook: bind("click", action)
    });
  }
  function declineButton(ctrl3, action, i18nKey = "decline") {
    const text = ctrl3.noarg(i18nKey);
    return ctrl3.nvui ? (0, import_snabbdom3.h)("button", {
      hook: bind("click", action)
    }, text) : (0, import_snabbdom3.h)("a.decline", {
      attrs: {
        "data-icon": "L",
        title: text
      },
      hook: bind("click", action)
    });
  }
  function answerOpponentTakebackProposition(ctrl3) {
    return ctrl3.data.opponent.proposingTakeback ? (0, import_snabbdom3.h)("div.negotiation.takeback", [
      (0, import_snabbdom3.h)("p", ctrl3.noarg("yourOpponentProposesATakeback")),
      acceptButton(ctrl3, "takeback-yes", ctrl3.takebackYes),
      declineButton(ctrl3, () => ctrl3.socket.sendLoading("takeback-no"))
    ]) : null;
  }
  function submitMove(ctrl3) {
    return ctrl3.moveToSubmit || ctrl3.dropToSubmit ? (0, import_snabbdom3.h)("div.negotiation.move-confirm", [
      (0, import_snabbdom3.h)("p", ctrl3.noarg("moveConfirmation")),
      acceptButton(ctrl3, "confirm-yes", () => ctrl3.submitMove(true)),
      declineButton(ctrl3, () => ctrl3.submitMove(false), "cancel")
    ]) : void 0;
  }
  function backToTournament(ctrl3) {
    var _a;
    const d = ctrl3.data;
    return ((_a = d.tournament) == null ? void 0 : _a.running) ? (0, import_snabbdom3.h)("div.follow-up", [
      (0, import_snabbdom3.h)("a.text.fbt.strong.glowing", {
        attrs: {
          "data-icon": "G",
          href: "/tournament/" + d.tournament.id
        },
        hook: bind("click", ctrl3.setRedirecting)
      }, ctrl3.noarg("backToTournament")),
      (0, import_snabbdom3.h)("form", {
        attrs: {
          method: "post",
          action: "/tournament/" + d.tournament.id + "/withdraw"
        }
      }, [
        (0, import_snabbdom3.h)("button.text.fbt.weak", justIcon("Z"), "Pause")
      ]),
      analysisButton(ctrl3)
    ]) : void 0;
  }
  function backToSwiss(ctrl3) {
    var _a;
    const d = ctrl3.data;
    return ((_a = d.swiss) == null ? void 0 : _a.running) ? (0, import_snabbdom3.h)("div.follow-up", [
      (0, import_snabbdom3.h)("a.text.fbt.strong.glowing", {
        attrs: {
          "data-icon": "G",
          href: "/swiss/" + d.swiss.id
        },
        hook: bind("click", ctrl3.setRedirecting)
      }, ctrl3.noarg("backToTournament")),
      analysisButton(ctrl3)
    ]) : void 0;
  }
  function moretime(ctrl3) {
    return moretimeable(ctrl3.data) ? (0, import_snabbdom3.h)("a.moretime", {
      attrs: {
        title: ctrl3.data.clock ? ctrl3.trans("giveNbSeconds", ctrl3.data.clock.moretime) : ctrl3.noarg("giveMoreTime"),
        "data-icon": "O"
      },
      hook: bind("click", ctrl3.socket.moreTime)
    }) : null;
  }
  function followUp(ctrl3) {
    const d = ctrl3.data, mm = d.game.microMatch, awaitingAutoRematch = !d.game.rematch && mm && mm.index === 1 && !mm.gameId && !aborted(d), rematchable = !d.game.rematch && (finished(d) || aborted(d)) && !d.tournament && !d.simul && !d.swiss && !d.game.boosted && !awaitingAutoRematch, newable = (finished(d) || aborted(d)) && (d.game.source === "lobby" || d.game.source === "pool"), rematchZone = ctrl3.challengeRematched ? [
      (0, import_snabbdom3.h)("div.suggestion.text", {
        hook: onSuggestionHook
      }, ctrl3.noarg("rematchOfferSent"))
    ] : rematchable || d.game.rematch ? rematchButtons(ctrl3) : awaitingAutoRematch ? [(0, import_snabbdom3.h)("button.fbt.rematch.disabled.micromatch", ctrl3.noarg("microMatchRematchAwaiting"))] : [];
    return (0, import_snabbdom3.h)("div.follow-up", [
      ...rematchZone,
      d.tournament ? (0, import_snabbdom3.h)("a.fbt", {
        attrs: { href: "/tournament/" + d.tournament.id }
      }, ctrl3.noarg("viewTournament")) : null,
      d.swiss ? (0, import_snabbdom3.h)("a.fbt", {
        attrs: { href: "/swiss/" + d.swiss.id }
      }, ctrl3.noarg("viewTournament")) : null,
      newable ? (0, import_snabbdom3.h)("a.fbt", {
        attrs: { href: d.game.source === "pool" ? poolUrl(d.clock, d.opponent.user) : "/?hook_like=" + d.game.id }
      }, ctrl3.noarg("newOpponent")) : null,
      analysisButton(ctrl3)
    ]);
  }
  function watcherFollowUp(ctrl3) {
    const d = ctrl3.data, mm = d.game.microMatch, awaitingAutoRematch = !d.game.rematch && mm && mm.index === 1 && !mm.gameId && !aborted(d), content = [
      d.game.rematch ? (0, import_snabbdom3.h)("a.fbt.text", {
        attrs: {
          "data-icon": "v",
          href: `/${d.game.rematch}/${d.opponent.color}`
        }
      }, ctrl3.noarg("viewRematch")) : awaitingAutoRematch ? (0, import_snabbdom3.h)("button.fbt.rematch.disabled.micromatch", ctrl3.noarg("microMatchRematchAwaiting")) : null,
      d.tournament ? (0, import_snabbdom3.h)("a.fbt", {
        attrs: { href: "/tournament/" + d.tournament.id }
      }, ctrl3.noarg("viewTournament")) : null,
      d.swiss ? (0, import_snabbdom3.h)("a.fbt", {
        attrs: { href: "/swiss/" + d.swiss.id }
      }, ctrl3.noarg("viewTournament")) : null,
      analysisButton(ctrl3)
    ];
    return content.find((x) => !!x) ? (0, import_snabbdom3.h)("div.follow-up", content) : null;
  }
  function timeOutButton(ctrl3) {
    const enabled = function() {
      return ctrl3.data.simul && ctrl3.data.simul.nbPlaying > 1 && (!ctrl3.data.simul.timeOutUntil || (/* @__PURE__ */ new Date()).getTime() >= ctrl3.data.simul.timeOutUntil) && ctrl3.clock && ctrl3.clock.millisOf(ctrl3.data.player.color) > 12e4;
    };
    return (0, import_snabbdom3.h)("button.fbt", {
      attrs: {
        disabled: !enabled(),
        title: ctrl3.noarg("simulTimeOut")
      },
      hook: bind("click", (_) => {
        if (enabled()) {
          ctrl3.timeOutConfirm = true;
          ctrl3.redraw();
        }
      })
    }, [
      (0, import_snabbdom3.h)("span", justIcon("p"))
    ]);
  }
  function timeOutConfirm(ctrl3) {
    return (0, import_snabbdom3.h)("div.act-confirm", [
      (0, import_snabbdom3.h)("button.fbt.yes.timeout.active", {
        attrs: { title: ctrl3.noarg("simulTimeOutExplanation") },
        hook: bind("click", () => {
          ctrl3.moveOn.timeOutGame($("div.timeout-choice select").val());
        })
      }, [(0, import_snabbdom3.h)("span", justIcon("p"))]),
      (0, import_snabbdom3.h)("button.fbt.no", {
        attrs: { title: ctrl3.noarg("cancel") },
        hook: bind("click", () => {
          ctrl3.timeOutConfirm = false;
          ctrl3.redraw();
        })
      }, [(0, import_snabbdom3.h)("span", justIcon("L"))])
    ]);
  }
  function timeOutConfirmChoice(ctrl3) {
    return (0, import_snabbdom3.h)("div.timeout-choice", [
      (0, import_snabbdom3.h)(
        "select",
        [1, 2, 3, 4, 5, 6, 8, 10].map(function(m) {
          return (0, import_snabbdom3.h)("option", {
            attrs: {
              value: m * 60,
              selected: m === 1
            }
          }, ctrl3.trans.plural("nbMinutes", m));
        })
      )
    ]);
  }
  var onSuggestionHook = onInsert(
    (el2) => window.lidraughts.pubsub.emit("round.suggestion", el2.textContent)
  );

  // ../lidraughts/ui/round/src/clock/clockView.ts
  init_util2();
  function renderClock(ctrl3, player, position) {
    const clock = ctrl3.clock, millis = clock.millisOf(player.color), isPlayer = ctrl3.data.player.color === player.color, isRunning = player.color === clock.times.activeColor;
    const update = (el2) => {
      const els = clock.elements[player.color], millis2 = clock.millisOf(player.color), isRunning2 = player.color === clock.times.activeColor;
      els.time = el2;
      els.clock = el2.parentElement;
      el2.innerHTML = formatClockTime(millis2, clock.showTenths(millis2), isRunning2, clock.opts.nvui);
    };
    const timeHook = {
      insert: (vnode) => update(vnode.elm),
      postpatch: (_, vnode) => update(vnode.elm)
    };
    return (0, import_snabbdom4.h)("div.rclock.rclock-" + position, {
      class: {
        outoftime: millis <= 0,
        running: isRunning,
        emerg: millis < clock.emergMs
      }
    }, clock.opts.nvui ? [
      (0, import_snabbdom4.h)("div.time", {
        attrs: { role: "timer" },
        hook: timeHook
      })
    ] : [
      clock.showBar && bothPlayersHavePlayed(ctrl3.data) ? showBar(ctrl3, player.color) : void 0,
      (0, import_snabbdom4.h)("div.time", {
        class: {
          hour: millis > 3600 * 1e3
        },
        hook: timeHook
      }),
      renderBerserk(ctrl3, player.color, position),
      isPlayer ? goBerserk(ctrl3) : moretime(ctrl3),
      tourRank(ctrl3, player.color, position)
    ]);
  }
  function pad2(num) {
    return (num < 10 ? "0" : "") + num;
  }
  var sepHigh = "<sep>:</sep>";
  var sepLow = '<sep class="low">:</sep>';
  function formatClockTime(time, showTenths, isRunning, nvui) {
    const date = new Date(time);
    if (nvui) return (time >= 36e5 ? Math.floor(time / 36e5) + "H:" : "") + date.getUTCMinutes() + "M:" + date.getUTCSeconds() + "S";
    const millis = date.getUTCMilliseconds(), sep = isRunning && millis < 500 ? sepLow : sepHigh, baseStr = pad2(date.getUTCMinutes()) + sep + pad2(date.getUTCSeconds());
    if (time >= 36e5) {
      const hours = pad2(Math.floor(time / 36e5));
      return hours + sepHigh + baseStr;
    } else if (showTenths) {
      let tenthsStr = Math.floor(millis / 100).toString();
      if (!isRunning && time < 1e3) {
        tenthsStr += "<huns>" + Math.floor(millis / 10) % 10 + "</huns>";
      }
      return baseStr + "<tenths><sep>.</sep>" + tenthsStr + "</tenths>";
    } else {
      return baseStr;
    }
  }
  function showBar(ctrl3, color) {
    const clock = ctrl3.clock;
    const update = (el2) => {
      if (el2.animate !== void 0) {
        let anim2 = clock.elements[color].barAnim;
        if (anim2 === void 0 || !anim2.effect || anim2.effect.target !== el2) {
          anim2 = el2.animate(
            [
              { transform: "scale(1)" },
              { transform: "scale(0, 1)" }
            ],
            {
              duration: clock.barTime,
              fill: "both"
            }
          );
          clock.elements[color].barAnim = anim2;
        }
        const remaining = clock.millisOf(color);
        anim2.currentTime = clock.barTime - remaining;
        if (color === clock.times.activeColor) {
          if (remaining > 0) anim2.play();
        } else anim2.pause();
      } else {
        clock.elements[color].bar = el2;
        el2.style.transform = "scale(" + clock.timeRatio(clock.millisOf(color)) + ",1)";
      }
    };
    return (0, import_snabbdom4.h)("div.bar", {
      class: { berserk: !!ctrl3.goneBerserk[color] },
      hook: {
        insert: (vnode) => update(vnode.elm),
        postpatch: (_, vnode) => update(vnode.elm)
      }
    });
  }
  function updateElements(clock, els, millis) {
    if (els.time) els.time.innerHTML = formatClockTime(millis, clock.showTenths(millis), true, clock.opts.nvui);
    if (els.bar) els.bar.style.transform = "scale(" + clock.timeRatio(millis) + ",1)";
    if (els.clock) {
      const cl = els.clock.classList;
      if (millis < clock.emergMs) cl.add("emerg");
      else if (cl.contains("emerg")) cl.remove("emerg");
    }
  }
  function showBerserk(ctrl3, color) {
    return !!ctrl3.goneBerserk[color] && ctrl3.data.game.turns <= 1 && playable(ctrl3.data);
  }
  function renderBerserk(ctrl3, color, position) {
    return showBerserk(ctrl3, color) ? (0, import_snabbdom4.h)("div.berserked." + position, justIcon("`")) : null;
  }
  function goBerserk(ctrl3) {
    if (!berserkableBy(ctrl3.data)) return;
    if (ctrl3.goneBerserk[ctrl3.data.player.color]) return;
    return (0, import_snabbdom4.h)("button.fbt.go-berserk", {
      attrs: {
        title: "GO BERSERK! Half the time, no increment, bonus point",
        "data-icon": "`"
      },
      hook: bind("click", ctrl3.goBerserk)
    });
  }
  function tourRank(ctrl3, color, position) {
    var _a, _b;
    const d = ctrl3.data, ranks = ((_a = d.tournament) == null ? void 0 : _a.ranks) || ((_b = d.swiss) == null ? void 0 : _b.ranks);
    return ranks && !showBerserk(ctrl3, color) ? (0, import_snabbdom4.h)("div.tour-rank." + position, {
      attrs: { title: "Current tournament rank" }
    }, "#" + ranks[color]) : null;
  }

  // ../lidraughts/ui/round/src/clock/clockCtrl.ts
  var ClockController = class {
    constructor(d, opts) {
      this.opts = opts;
      this.emergSound = {
        play: window.lidraughts.sound.lowtime,
        delay: 2e4,
        playable: {
          white: true,
          black: true
        }
      };
      this.elements = {
        white: {},
        black: {}
      };
      this.timeRatio = (millis) => Math.min(1, millis * this.timeRatioDivisor);
      this.setClock = (d, white, black, delay = 0) => {
        const isClockRunning = playable(d) && (playedTurns(d) > 1 || d.clock.running), delayMs = delay * 10;
        this.times = {
          white: white * 1e3,
          black: black * 1e3,
          activeColor: isClockRunning ? d.game.player : void 0,
          lastUpdate: performance.now() + delayMs
        };
        if (isClockRunning) this.scheduleTick(this.times[d.game.player], delayMs);
      };
      this.addTime = (color, time) => {
        this.times[color] += time * 10;
      };
      this.stopClock = () => {
        const color = this.times.activeColor;
        if (color) {
          const curElapse = this.elapsed();
          this.times[color] = Math.max(0, this.times[color] - curElapse);
          this.times.activeColor = void 0;
          return curElapse;
        }
      };
      this.hardStopClock = () => this.times.activeColor = void 0;
      this.scheduleTick = (time, extraDelay) => {
        if (this.tickCallback !== void 0) clearTimeout(this.tickCallback);
        this.tickCallback = setTimeout(
          this.tick,
          // changing the value of active node confuses the chromevox screen reader
          // so update the clock less often
          this.opts.nvui ? 1e3 : time % (this.showTenths(time) ? 100 : 500) + 1 + extraDelay
        );
      };
      // Should only be invoked by scheduleTick.
      this.tick = () => {
        this.tickCallback = void 0;
        const color = this.times.activeColor;
        if (color === void 0) return;
        const now = performance.now();
        const millis = Math.max(0, this.times[color] - this.elapsed(now));
        this.scheduleTick(millis, 0);
        if (millis === 0) this.opts.onFlag();
        else updateElements(this, this.elements[color], millis);
        if (this.opts.soundColor === color) {
          if (this.emergSound.playable[color]) {
            if (millis < this.emergMs && !(now < this.emergSound.next)) {
              this.emergSound.play();
              this.emergSound.next = now + this.emergSound.delay;
              this.emergSound.playable[color] = false;
            }
          } else if (millis > 1.5 * this.emergMs) {
            this.emergSound.playable[color] = true;
          }
        }
      };
      this.elapsed = (now = performance.now()) => Math.max(0, now - this.times.lastUpdate);
      this.millisOf = (color) => this.times.activeColor === color ? Math.max(0, this.times[color] - this.elapsed()) : this.times[color];
      this.isRunning = () => this.times.activeColor !== void 0;
      const cdata = d.clock;
      if (cdata.showTenths === 0) this.showTenths = () => false;
      else {
        const cutoff = cdata.showTenths === 1 ? 1e4 : 36e5;
        this.showTenths = (time) => time < cutoff;
      }
      this.showBar = cdata.showBar && !this.opts.nvui;
      this.barTime = 1e3 * (Math.max(cdata.initial, 2) + 5 * cdata.increment);
      this.timeRatioDivisor = 1 / this.barTime;
      this.emergMs = 1e3 * Math.min(60, Math.max(10, cdata.initial * 0.125));
      this.setClock(d, cdata.white, cdata.black);
    }
  };

  // ../lidraughts/ui/round/src/corresClock/corresClockCtrl.ts
  function ctrl(root, data, onFlag) {
    const timePercentDivisor = 0.1 / data.increment;
    function timePercent(color) {
      return Math.max(0, Math.min(100, times[color] * timePercentDivisor));
    }
    let times;
    function update(white, black) {
      times = {
        white: white * 1e3,
        black: black * 1e3,
        lastUpdate: performance.now()
      };
    }
    ;
    update(data.white, data.black);
    function tick(color) {
      const now = performance.now();
      times[color] -= now - times.lastUpdate;
      times.lastUpdate = now;
      if (times[color] <= 0) onFlag();
    }
    function millisOf(color) {
      return Math.max(0, times[color]);
    }
    return {
      root,
      data,
      timePercent,
      millisOf,
      update,
      tick
    };
  }

  // ../lidraughts/ui/round/src/moveOn.ts
  init_xhr();
  var MoveOn = class {
    constructor(ctrl3, key) {
      this.ctrl = ctrl3;
      this.key = key;
      this.value = window.lidraughts.storage.get(this.key) === "1" || window.lidraughts.storage.get(this.key) === "2";
      this.seq = window.lidraughts.storage.get(this.key) === "2";
      this.store = () => window.lidraughts.storage.set(this.key, this.value ? this.seq ? "2" : "1" : "0");
      this.toggle = () => {
        this.value = !this.value;
        this.store();
        this.next(true);
        return this.value;
      };
      this.toggleSeq = () => {
        this.seq = !this.seq;
        this.store();
        return this.seq;
      };
      this.get = () => this.value;
      this.getSeq = () => this.seq;
      this.set = (v) => {
        this.value = v;
        this.store();
      };
      this.redirect = (href) => {
        this.ctrl.setRedirecting();
        window.lidraughts.hasToReload = true;
        window.location.href = href;
      };
      this.next = (force, timeout) => {
        const d = this.ctrl.data;
        if (!this.value || d.player.spectator || !isSwitchable(d) || isPlayerTurn(d) && !timeout) return;
        if (force) this.redirect("/round-next/" + d.game.id);
        else if (d.simul) {
          if (d.simul.hostId === this.ctrl.opts.userId && d.simul.nbPlaying > 1) {
            if (this.seq) this.redirect("/round-next-seq/" + d.game.id);
            else this.redirect("/round-next/" + d.game.id);
          }
        } else whatsNext(this.ctrl).then((data) => {
          if (data.next) this.redirect("/" + data.next);
        });
      };
      this.timeOutGame = (seconds) => {
        if (this.ctrl.data.simul)
          timeOutGame(this.ctrl, this.ctrl.data.simul.id, seconds).then((res) => {
            if (res.ok && seconds > 0) this.next(false, true);
          });
      };
    }
  };

  // ../lidraughts/ui/round/src/keyboardMove.ts
  var import_snabbdom5 = __toESM(require_snabbdom());
  init_util2();
  function ctrl2(root, step3, redraw) {
    let focus = false;
    let handler;
    let preHandlerBuffer = step3.fen;
    let lastSelect = Date.now();
    const dgState = root.draughtsground.state;
    const select = function(key) {
      if (dgState.selected === key) root.draughtsground.cancelMove();
      else {
        root.draughtsground.selectSquare(key, true);
        lastSelect = Date.now();
      }
    };
    let usedSan = false;
    return {
      update(step4, yourMove) {
        if (handler) handler(step4.fen, dgState.movable.dests, dgState.movable.captLen, yourMove);
        else preHandlerBuffer = step4.fen;
      },
      registerHandler(h19) {
        handler = h19;
        if (preHandlerBuffer) handler(preHandlerBuffer, dgState.movable.dests, dgState.movable.captLen);
      },
      hasFocus: () => focus,
      setFocus(v) {
        focus = v;
        redraw();
      },
      san(orig, dest) {
        usedSan = true;
        root.draughtsground.cancelMove();
        select(orig);
        select(dest);
      },
      select,
      hasSelected: () => dgState.selected,
      confirmMove() {
        root.submitMove(true);
      },
      usedSan,
      jump(delta) {
        root.userJump(root.ply + delta);
        redraw();
      },
      justSelected() {
        return Date.now() - lastSelect < 500;
      },
      clock: () => root.clock
    };
  }
  function render4(ctrl3) {
    return (0, import_snabbdom5.h)("div.keyboard-move", [
      (0, import_snabbdom5.h)("input", {
        attrs: {
          spellcheck: false,
          autocomplete: false
        },
        hook: onInsert((el2) => {
          window.lidraughts.loadScript("compiled/lidraughts.round.keyboardMove.min.js").then(() => {
            ctrl3.registerHandler(window.lidraughts.keyboardMove({
              input: el2,
              ctrl: ctrl3
            }));
          });
        })
      }),
      ctrl3.hasFocus() ? (0, import_snabbdom5.h)("em", "Enter moves (14x3, 5-10) or squares (1403, 0510), or type / to focus chat") : (0, import_snabbdom5.h)("strong", "Press <enter> to focus")
    ]);
  }

  // ../lidraughts/ui/round/src/keyboard.ts
  var preventing = (f) => (e) => {
    e.preventDefault();
    f();
  };
  function prev(ctrl3) {
    ctrl3.userJump(ctrl3.ply - 1);
  }
  function next(ctrl3) {
    ctrl3.userJump(ctrl3.ply + 1);
  }
  function init3(ctrl3) {
    const k = window.Mousetrap;
    k.bind(["left", "h"], preventing(function() {
      prev(ctrl3);
      ctrl3.redraw();
    }));
    k.bind(["right", "l"], preventing(function() {
      next(ctrl3);
      ctrl3.redraw();
    }));
    k.bind(["up", "k"], preventing(function() {
      ctrl3.userJump(0);
      ctrl3.redraw();
    }));
    k.bind(["down", "j"], preventing(function() {
      ctrl3.userJump(ctrl3.data.steps.length - 1);
      ctrl3.redraw();
    }));
    k.bind("f", preventing(ctrl3.flipNow));
    k.bind("z", preventing(() => window.lidraughts.pubsub.emit("zen")));
  }

  // ../lidraughts/ui/round/src/ctrl.ts
  var sound = (init_sound(), __toCommonJS(sound_exports));
  var util = (init_util2(), __toCommonJS(util_exports2));
  var xhr = (init_xhr(), __toCommonJS(xhr_exports));
  var renderUser = (init_user(), __toCommonJS(user_exports));
  var cevalSub = (init_cevalSub(), __toCommonJS(cevalSub_exports));
  var li3 = window.lidraughts;
  var RoundController = class {
    constructor(opts, redraw) {
      this.opts = opts;
      this.redraw = redraw;
      this.firstSeconds = true;
      this.flip = false;
      this.loading = false;
      this.redirecting = false;
      this.goneBerserk = {};
      this.resignConfirm = void 0;
      this.drawConfirm = void 0;
      this.timeOutConfirm = false;
      // will be replaced by view layer
      this.autoScroll = $.noop;
      this.challengeRematched = false;
      this.shouldSendMoveTime = false;
      this.showExpiration = () => {
        if (!this.data.expiration) return;
        this.redraw();
        setTimeout(this.showExpiration, 250);
      };
      this.onUserMove = (orig, dest, meta) => {
        if (li3.ab && (!this.keyboardMove || !this.keyboardMove.usedSan)) li3.ab.move(this, meta);
        this.sendMove(orig, dest, void 0, meta);
        if (this.data.simul && this.data.simul.timeOutUntil && this.canTimeOut() && (/* @__PURE__ */ new Date()).getTime() < this.data.simul.timeOutUntil)
          this.moveOn.timeOutGame(0);
      };
      this.onMove = (_orig, _dest, captured) => {
        if (captured) sound.capture();
        else sound.move();
      };
      this.isSimulHost = () => {
        return this.data.simul && this.data.simul.hostId === this.opts.userId;
      };
      this.makeCgHooks = () => ({
        onUserMove: this.onUserMove,
        onMove: this.onMove,
        onNewPiece: sound.move
      });
      this.replaying = () => this.ply !== lastPly(this.data);
      this.userJump = (ply) => {
        this.cancelMove();
        this.draughtsground.selectSquare(null);
        if (ply != this.ply && this.jump(ply)) userJump(this, this.ply);
        else this.redraw();
      };
      this.isPlaying = () => isPlayerPlaying(this.data);
      this.jump = (ply) => {
        ply = Math.max(firstPly(this.data), Math.min(lastPly(this.data), ply));
        const plyDiff = Math.abs(ply - this.ply);
        this.ply = ply;
        this.justDropped = void 0;
        const s = this.stepAt(ply), ghosts = countGhosts(s.fen), config = {
          fen: s.fen,
          lastMove: util.uci2move(s.uci),
          turnColor: (this.ply - (ghosts == 0 ? 0 : 1)) % 2 === 0 ? "white" : "black"
        };
        if (this.replaying()) this.draughtsground.stop();
        else {
          config.movable = {
            color: this.isPlaying() ? this.data.player.color : void 0,
            dests: util.parsePossibleMoves(this.data.possibleMoves)
          };
          config.captureLength = this.data.captureLength;
        }
        this.draughtsground.set(config, plyDiff > 1);
        if (s.san && plyDiff !== 0) {
          if (s.san.includes("x")) sound.capture();
          else sound.move();
        }
        this.autoScroll();
        if (this.keyboardMove) this.keyboardMove.update(s);
        li3.pubsub.emit("ply", ply);
        return true;
      };
      this.replayEnabledByPref = () => {
        const d = this.data;
        return d.pref.replay === 2 || d.pref.replay === 1 && (d.game.speed === "classical" || d.game.speed === "unlimited" || d.game.speed === "correspondence");
      };
      this.isAlgebraic = (d) => {
        return d.pref.coordSystem === 1 && d.game.variant.board.key === "64";
      };
      this.coordSystem = () => {
        return this.isAlgebraic(this.data) ? 1 : 0;
      };
      this.isLate = () => this.replaying() && playing(this.data);
      this.playerAt = (position) => this.flip ^ position === "top" ? this.data.opponent : this.data.player;
      this.flipNow = () => {
        this.flip = !this.nvui && !this.flip;
        this.draughtsground.set({
          orientation: boardOrientation(this.data, this.flip)
        });
        this.redraw();
      };
      //Whos turn / game over in window title
      this.setTitle = () => set(this);
      this.actualSendMove = (type, action, meta = {}) => {
        const socketOpts = {
          ackable: true
        };
        if (this.clock) {
          socketOpts.withLag = !this.shouldSendMoveTime || !this.clock.isRunning;
          if (meta.premove && this.shouldSendMoveTime) {
            this.clock.hardStopClock();
            socketOpts.millis = 0;
          } else {
            const moveMillis = this.clock.stopClock();
            if (moveMillis !== void 0 && this.shouldSendMoveTime) {
              socketOpts.millis = moveMillis;
              if (socketOpts.millis < 3) {
                $.post("/jslog/" + this.data.game.id + this.data.player.id + "?n=instamove:" + Math.round(socketOpts.millis));
              }
            }
          }
        }
        this.socket.send(type, action, socketOpts);
        this.justDropped = meta.justDropped;
        this.justCaptured = meta.justCaptured;
        this.redraw();
      };
      this.sendMove = (orig, dest, prom, meta) => {
        const move4 = {
          u: orig + dest
        };
        if (prom) move4.u += "";
        if (get()) move4.b = 1;
        this.resign(false);
        if (this.data.pref.submitMove && !meta.premove) {
          this.moveToSubmit = move4;
          this.redraw();
        } else {
          this.actualSendMove("move", move4, {
            justCaptured: meta.captured,
            premove: meta.premove
          });
        }
      };
      this.showYourMoveNotification = () => {
        const d = this.data;
        if (isPlayerTurn(d)) notification_default(() => {
          let txt = this.trans("yourTurn"), opponent = renderUser.userTxt(this, d.opponent);
          if (this.ply < 1) txt = opponent + "\njoined the game.\n" + txt;
          else {
            let move4 = d.steps[d.steps.length - 1].san, turn = Math.floor((this.ply - 1) / 2) + 1;
            move4 = turn + (this.ply % 2 === 1 ? "." : "...") + " " + move4;
            txt = opponent + "\nplayed " + move4 + ".\n" + txt;
          }
          return txt;
        });
        else if (this.isPlaying() && this.ply < 1) notification_default(() => {
          return renderUser.userTxt(this, d.opponent) + "\njoined the game.";
        });
      };
      this.playerByColor = (c) => this.data[c === this.data.player.color ? "player" : "opponent"];
      this.apiMove = (o) => {
        const d = this.data, playing2 = this.isPlaying(), ghosts = countGhosts(o.fen);
        d.game.turns = o.ply;
        d.game.player = o.ply % 2 === 0 ? "white" : "black";
        const playedColor = o.ply % 2 === 0 ? "black" : "white", activeColor = d.player.color === d.game.player;
        if (o.status) d.game.status = o.status;
        if (o.winner) d.game.winner = o.winner;
        this.playerByColor("white").offeringDraw = o.wDraw;
        this.playerByColor("black").offeringDraw = o.bDraw;
        d.possibleMoves = activeColor ? o.dests : void 0;
        d.captureLength = o.captLen;
        this.setTitle();
        let keys;
        if (!this.replaying()) {
          this.ply = d.game.turns + (ghosts > 0 ? 1 : 0);
          if (o.role) this.draughtsground.newPiece({
            role: o.role,
            color: playedColor
          }, o.uci.substr(o.uci.length - 2, 2));
          else {
            keys = util.uci2move(o.uci);
            this.draughtsground.move(keys[0], keys[1], ghosts === 0);
          }
          if (ghosts === 0 && o.san.indexOf("x") >= 0) this.draughtsground.set({ fen: o.fen, lastMove: keys ? [keys[0], keys[keys.length - 1]] : void 0 });
          this.draughtsground.set({
            turnColor: d.game.player,
            movable: {
              dests: playing2 ? util.parsePossibleMoves(d.possibleMoves) : {},
              captureUci: d.pref.fullCapture && playing2 && o.destsUci && o.destsUci.length ? o.destsUci : void 0
            },
            captureLength: d.captureLength
          });
          if (o.check) sound.check();
          onMove();
          li3.pubsub.emit("ply", this.ply);
        }
        d.game.threefold = !!o.threefold;
        const step3 = addStep(d.steps, {
          ply: d.game.turns,
          fen: o.fen,
          san: o.san,
          uci: o.uci
        }, this.coordSystem());
        this.justDropped = void 0;
        this.justCaptured = void 0;
        setOnGame(d, playedColor, true);
        this.data.forecastCount = void 0;
        if (o.clock) {
          const oc = o.clock;
          this.shouldSendMoveTime = true;
          const delay = playing2 && activeColor ? 0 : oc.lag || 1;
          if (this.clock) this.clock.setClock(d, oc.white, oc.black, delay);
          else if (this.corresClock) this.corresClock.update(
            oc.white,
            oc.black
          );
        }
        if (this.data.expiration) {
          if (this.data.steps.length > 2) this.data.expiration = void 0;
          else this.data.expiration.movedAt = Date.now();
        }
        this.redraw();
        if (playing2 && playedColor == d.player.color) {
          this.moveOn.next();
          cevalSub.publish(d, o);
          if (this.data.simul && !this.redirecting)
            decSimulToMove(this.trans);
        }
        if (!this.replaying() && playedColor != d.player.color) {
          const premoveDelay = 1;
          setTimeout(() => {
            if (!this.draughtsground.playPremove()) {
              this.showYourMoveNotification();
            }
          }, premoveDelay);
        }
        this.autoScroll();
        this.onChange();
        if (this.keyboardMove) this.keyboardMove.update(step3, playedColor != d.player.color);
        if (this.music) this.music.jump(o);
        step2(o, this.isAlgebraic(this.data));
      };
      this.reload = (d) => {
        d.steps = mergeSteps(d.steps, this.coordSystem());
        if (d.steps.length !== this.data.steps.length) this.ply = d.steps[d.steps.length - 1].ply;
        massage(d);
        this.data = d;
        this.clearJust();
        this.shouldSendMoveTime = false;
        if (this.clock) this.clock.setClock(d, d.clock.white, d.clock.black);
        if (this.corresClock) this.corresClock.update(d.correspondence.white, d.correspondence.black);
        if (!this.replaying()) reload(this);
        this.setTitle();
        this.moveOn.next();
        this.setQuietMode();
        this.redraw();
        this.autoScroll();
        this.onChange();
        this.setLoading(false);
        if (this.keyboardMove) this.keyboardMove.update(d.steps[d.steps.length - 1]);
      };
      this.endWithData = (o) => {
        const d = this.data;
        d.game.winner = o.winner;
        d.game.status = o.status;
        d.game.boosted = o.boosted;
        this.userJump(lastPly(d));
        this.draughtsground.stop();
        if (o.ratingDiff) {
          d.player.ratingDiff = o.ratingDiff[d.player.color];
          d.opponent.ratingDiff = o.ratingDiff[d.opponent.color];
        }
        if (!d.player.spectator && d.game.turns > 1)
          li3.sound[o.winner ? d.player.color === o.winner ? "victory" : "defeat" : "draw"]();
        this.clearJust();
        this.setTitle();
        this.moveOn.next();
        this.setQuietMode();
        this.setLoading(false);
        if (this.clock && o.clock) this.clock.setClock(d, o.clock.wc * 0.01, o.clock.bc * 0.01);
        this.redraw();
        this.autoScroll();
        this.onChange();
        if (d.tv) setTimeout(li3.reload, 1e4);
        status2(this);
      };
      this.challengeRematch = () => {
        this.challengeRematched = true;
        xhr.challengeRematch(this.data.game.id).then(() => {
          li3.challengeApp.open();
          if (li3.once("rematch-challenge")) setTimeout(() => {
            li3.hopscotch(function() {
              window.hopscotch.configure({
                i18n: { doneBtn: "OK, got it" }
              }).startTour({
                id: "rematch-challenge",
                showPrevButton: true,
                steps: [{
                  title: "Challenged to a rematch",
                  content: "Your opponent is offline, but they can accept this challenge later!",
                  target: "#challenge-app",
                  placement: "bottom"
                }]
              });
            });
          }, 1e3);
        }, (_) => {
          this.challengeRematched = false;
        });
      };
      this.makeCorrespondenceClock = () => {
        if (this.data.correspondence && !this.corresClock)
          this.corresClock = ctrl(
            this,
            this.data.correspondence,
            this.socket.outoftime
          );
      };
      this.corresClockTick = () => {
        if (this.corresClock && playable(this.data))
          this.corresClock.tick(this.data.game.player);
      };
      this.setQuietMode = () => {
        const was = li3.quietMode;
        const is = this.isPlaying();
        if (was !== is) {
          li3.quietMode = is;
          $("body").toggleClass("playing", is).toggleClass(
            "no-select",
            is && this.clock && this.clock.millisOf(this.data.player.color) <= 3e5
          );
        }
      };
      this.takebackYes = () => {
        this.socket.sendLoading("takeback-yes");
        this.draughtsground.cancelPremove();
      };
      this.resign = (v) => {
        if (v) {
          if (this.resignConfirm || !this.data.pref.confirmResign) {
            this.socket.sendLoading("resign");
            clearTimeout(this.resignConfirm);
          } else {
            this.resignConfirm = setTimeout(() => this.resign(false), 3e3);
          }
          this.redraw();
        } else if (this.resignConfirm) {
          clearTimeout(this.resignConfirm);
          this.resignConfirm = void 0;
          this.redraw();
        }
      };
      this.goBerserk = () => {
        this.socket.berserk();
        li3.sound.berserk();
      };
      this.setBerserk = (color) => {
        if (this.goneBerserk[color]) return;
        this.goneBerserk[color] = true;
        if (color !== this.data.player.color) li3.sound.berserk();
        this.redraw();
      };
      this.setLoading = (v, duration = 1500) => {
        clearTimeout(this.loadingTimeout);
        if (v) {
          this.loading = true;
          this.loadingTimeout = setTimeout(() => {
            this.loading = false;
            this.redraw();
          }, duration);
          this.redraw();
        } else if (this.loading) {
          this.loading = false;
          this.redraw();
        }
      };
      this.setRedirecting = () => {
        this.redirecting = true;
        setTimeout(() => {
          this.redirecting = false;
          this.redraw();
        }, 2500);
        this.redraw();
      };
      this.submitMove = (v) => {
        const toSubmit = this.moveToSubmit || this.dropToSubmit;
        if (v && toSubmit) {
          if (this.moveToSubmit) this.actualSendMove("move", this.moveToSubmit);
          else this.actualSendMove("drop", this.dropToSubmit);
          li3.sound.confirmation();
        } else this.jump(this.ply);
        this.cancelMove();
        if (toSubmit) this.setLoading(true, 300);
      };
      this.cancelMove = () => {
        this.moveToSubmit = void 0;
        this.dropToSubmit = void 0;
      };
      this.onChange = () => {
        if (this.opts.onChange) setTimeout(() => this.opts.onChange(this.data), 150);
      };
      this.forceResignable = () => {
        const d = this.data;
        return !d.opponent.ai && isForceResignable(d) && !!d.clock && d.opponent.isGone && !isPlayerTurn(d) && resignable(d);
      };
      this.canOfferDraw = () => drawable(this.data) && (this.lastDrawOfferAtPly || -99) < this.ply - 20;
      this.offerDraw = (v) => {
        if (this.canOfferDraw()) {
          if (this.drawConfirm) {
            if (v) this.doOfferDraw();
            clearTimeout(this.drawConfirm);
            this.drawConfirm = void 0;
          } else if (v) {
            if (this.data.pref.confirmResign) this.drawConfirm = setTimeout(() => {
              this.offerDraw(false);
            }, 3e3);
            else this.doOfferDraw();
          }
        }
        this.redraw();
      };
      this.doOfferDraw = () => {
        this.lastDrawOfferAtPly = this.ply;
        this.socket.sendLoading("draw-yes", null);
      };
      this.canTimeOut = () => this.isSimulHost() && this.isPlaying();
      this.setDraughtsground = (dg) => {
        this.draughtsground = dg;
        if (this.data.pref.keyboardMove && !window.lidraughts.hasTouchEvents) {
          this.keyboardMove = ctrl2(this, this.stepAt(this.ply), this.redraw);
          li3.raf(this.redraw);
        }
      };
      this.stepAt = (ply) => plyStep(this.data, ply);
      this.delayedInit = () => {
        const d = this.data;
        if (this.isPlaying() && nbMoves(d, d.player.color) === 0 && !this.isSimulHost()) {
          li3.sound.genericNotify();
        }
        li3.requestIdleCallback(() => {
          const d2 = this.data;
          if (this.isPlaying()) {
            if (!d2.simul || d2.simul.isUnique) init2(d2.steps.length > 2);
            init();
            this.setTitle();
            window.addEventListener("beforeunload", (e) => {
              const d3 = this.data;
              if (li3.hasToReload || this.nvui || !playable(d3) || !d3.clock || d3.opponent.ai || this.isSimulHost()) return;
              this.socket.send("bye2");
              const msg = "There is a game in progress!";
              (e || window.event).returnValue = msg;
              return msg;
            });
            if (!this.nvui && d2.pref.submitMove) {
              window.Mousetrap.bind("esc", () => {
                this.submitMove(false);
                this.draughtsground.cancelMove();
              });
              window.Mousetrap.bind("return", () => this.submitMove(true));
            }
            cevalSub.subscribe(this);
          }
          if (!this.nvui) init3(this);
          setup(this);
          this.onChange();
        });
      };
      opts.data.steps = mergeSteps(opts.data.steps, this.isAlgebraic(opts.data) ? 1 : 0);
      massage(opts.data);
      const d = this.data = opts.data;
      this.ply = lastPly(d);
      this.goneBerserk[d.player.color] = d.player.berserk;
      this.goneBerserk[d.opponent.color] = d.opponent.berserk;
      setTimeout(() => {
        this.firstSeconds = false;
        this.redraw();
      }, 3e3);
      this.socket = make(opts.socketSend, this);
      if (li3.RoundNVUI) this.nvui = li3.RoundNVUI(redraw);
      if (d.clock) this.clock = new ClockController(d, {
        onFlag: () => {
          this.socket.outoftime();
          this.redraw();
        },
        soundColor: d.simul || d.player.spectator || !d.pref.clockSound ? void 0 : d.player.color,
        nvui: !!this.nvui
      });
      else {
        this.makeCorrespondenceClock();
        setInterval(this.corresClockTick, 1e3);
      }
      this.setQuietMode();
      this.moveOn = new MoveOn(this, "lidraughts.move_on");
      this.trans = li3.trans(opts.i18n);
      this.noarg = this.trans.noarg;
      if (this.data.simul && this.data.simul.timeOutUntil) {
        const curMillis = (/* @__PURE__ */ new Date()).getTime();
        if (this.data.simul.timeOutUntil > curMillis)
          setTimeout(this.redraw, this.data.simul.timeOutUntil - curMillis);
      }
      setTimeout(this.delayedInit, 200);
      setTimeout(this.showExpiration, 350);
      if (!document.referrer || document.referrer.indexOf("/service-worker.js") === -1)
        setTimeout(this.showYourMoveNotification, 500);
      li3.pubsub.on("jump", (ply) => {
        this.jump(parseInt(ply));
        this.redraw();
      });
      li3.pubsub.on("sound_set", (set2) => {
        if (!this.music && set2 === "music")
          li3.loadScript("javascripts/music/play.js").then(() => {
            this.music = li3.playMusic();
          });
        if (this.music && set2 !== "music") this.music = void 0;
      });
      li3.pubsub.on("zen", () => {
        if (this.isPlaying()) {
          const zen = !$("body").hasClass("zen");
          $("body").toggleClass("zen", zen);
          li3.dispatchEvent(window, "resize");
          $.post("/pref/zen", { zen: zen ? 1 : 0 });
        }
      });
      if (li3.ab && this.isPlaying()) li3.ab.init(this);
    }
    clearJust() {
      this.justDropped = void 0;
      this.justCaptured = void 0;
    }
  };

  // ../lidraughts/ui/round/src/view/main.ts
  var import_snabbdom11 = __toESM(require_snabbdom());
  init_round();

  // ../lidraughts/ui/round/src/view/table.ts
  var import_snabbdom10 = __toESM(require_snabbdom());

  // ../lidraughts/ui/round/src/corresClock/corresClockView.ts
  var import_snabbdom7 = __toESM(require_snabbdom());
  function prefixInteger(num, length) {
    return (num / Math.pow(10, length)).toFixed(length).substr(2);
  }
  function bold(x) {
    return "<b>" + x + "</b>";
  }
  function formatClockTime2(trans, time) {
    const date = new Date(time), minutes = prefixInteger(date.getUTCMinutes(), 2), seconds = prefixInteger(date.getSeconds(), 2);
    let hours, str = "";
    if (time >= 86400 * 1e3) {
      const days = date.getUTCDate() - 1;
      hours = date.getUTCHours();
      str += (days === 1 ? trans("oneDay") : trans.plural("nbDays", days)) + " ";
      if (hours !== 0) str += trans.plural("nbHours", hours);
    } else if (time >= 3600 * 1e3) {
      hours = date.getUTCHours();
      str += bold(prefixInteger(hours, 2)) + ":" + bold(minutes);
    } else {
      str += bold(minutes) + ":" + bold(seconds);
    }
    return str;
  }
  function corresClockView_default(ctrl3, trans, color, position, runningColor) {
    const millis = ctrl3.millisOf(color), update = (el2) => {
      el2.innerHTML = formatClockTime2(trans, millis);
    }, isPlayer = ctrl3.root.data.player.color === color;
    return (0, import_snabbdom7.h)("div.rclock.rclock-correspondence.rclock-" + position, {
      class: {
        outoftime: millis <= 0,
        running: runningColor === color
      }
    }, [
      ctrl3.data.showBar ? (0, import_snabbdom7.h)("div.bar", [
        (0, import_snabbdom7.h)("span", {
          attrs: { style: `width: ${ctrl3.timePercent(color)}%` }
        })
      ]) : null,
      (0, import_snabbdom7.h)("div.time", {
        hook: {
          insert: (vnode) => update(vnode.elm),
          postpatch: (_, vnode) => update(vnode.elm)
        }
      }),
      isPlayer ? null : moretime(ctrl3.root)
    ]);
  }

  // ../lidraughts/ui/round/src/view/replay.ts
  var import_snabbdom8 = __toESM(require_snabbdom());
  init_round();
  init_throttle();
  init_util2();
  var scrollMax = 99999;
  var moveTag = "m2";
  var autoScroll = throttle(
    100,
    (movesEl, ctrl3) => window.requestAnimationFrame(() => {
      if (ctrl3.data.steps.length < 7) return;
      let st = void 0;
      if (ctrl3.ply < 3) st = 0;
      else if (ctrl3.ply == lastPly(ctrl3.data)) st = scrollMax;
      else {
        const plyEl = movesEl.querySelector(".active");
        if (plyEl) st = window.lidraughts.isCol1() ? plyEl.offsetLeft - movesEl.offsetWidth / 2 + plyEl.offsetWidth / 2 : plyEl.offsetTop - movesEl.offsetHeight / 2 + plyEl.offsetHeight / 2;
      }
      if (typeof st == "number") {
        if (st == scrollMax) movesEl.scrollLeft = movesEl.scrollTop = st;
        else if (window.lidraughts.isCol1()) movesEl.scrollLeft = st;
        else movesEl.scrollTop = st;
      }
    })
  );
  function renderMove(step3, curPly, orEmpty) {
    return step3 ? (0, import_snabbdom8.h)(moveTag, {
      class: { active: step3.ply === curPly }
    }, step3.alg || step3.san) : orEmpty ? (0, import_snabbdom8.h)(moveTag, "\u2026") : void 0;
  }
  function renderResult(ctrl3) {
    let result;
    if (finished(ctrl3.data)) switch (ctrl3.data.game.winner) {
      case "white":
        result = ctrl3.data.pref.draughtsResult ? "2-0" : "1-0";
        break;
      case "black":
        result = ctrl3.data.pref.draughtsResult ? "0-2" : "0-1";
        break;
      default:
        result = ctrl3.data.pref.draughtsResult ? "1-1" : "\xBD-\xBD";
    }
    if (result || aborted(ctrl3.data)) {
      const winner = ctrl3.data.game.winner, status3 = status(ctrl3);
      return (0, import_snabbdom8.h)("div.result-wrap", [
        (0, import_snabbdom8.h)("p.result", result || ""),
        (0, import_snabbdom8.h)("p.status", {
          hook: onInsert(() => {
            if (ctrl3.autoScroll) ctrl3.autoScroll();
            else setTimeout(() => ctrl3.autoScroll(), 200);
          })
        }, [
          status3,
          winner ? (status3 ? " \u2022 " : "") + ctrl3.trans.noarg(winner + "IsVictorious") : ""
        ])
      ]);
    }
    return;
  }
  function renderMoves(ctrl3) {
    const steps = ctrl3.data.steps, firstPly2 = firstPly(ctrl3.data), lastPly2 = lastPly(ctrl3.data);
    if (typeof lastPly2 === "undefined") return [];
    const pairs = [];
    let startAt = 1;
    if (firstPly2 % 2 === 1) {
      pairs.push([null, steps[1]]);
      startAt = 2;
    }
    for (let i = startAt; i < steps.length; i += 2) pairs.push([steps[i], steps[i + 1]]);
    const els = [], curPly = ctrl3.ply;
    for (let i = 0; i < pairs.length; i++) {
      els.push((0, import_snabbdom8.h)("index", i + 1 + ""));
      els.push(renderMove(pairs[i][0], curPly, true));
      els.push(renderMove(pairs[i][1], curPly, false));
    }
    els.push(renderResult(ctrl3));
    return els;
  }
  function analysisButton2(ctrl3) {
    const forecastCount = ctrl3.data.forecastCount;
    return userAnalysable(ctrl3.data) ? (0, import_snabbdom8.h)(
      "a.fbt.analysis",
      {
        class: {
          "text": !!forecastCount
        },
        attrs: {
          title: ctrl3.trans.noarg("analysis"),
          href: game(ctrl3.data, ctrl3.data.player.color) + "/analysis#" + ctrl3.ply,
          "data-icon": "A"
        }
      },
      forecastCount ? ["" + forecastCount] : []
    ) : void 0;
  }
  function renderButtons(ctrl3) {
    const d = ctrl3.data, firstPly2 = firstPly(d), lastPly2 = lastPly(d);
    return (0, import_snabbdom8.h)("div.buttons", {
      hook: bind("mousedown", (e) => {
        const target = e.target;
        const ply = parseInt(target.getAttribute("data-ply") || "");
        if (!isNaN(ply)) ctrl3.userJump(ply);
        else {
          const action = target.getAttribute("data-act") || target.parentNode.getAttribute("data-act");
          if (action === "flip") {
            if (d.tv) location.href = "/tv/" + d.tv.channel + (d.tv.flip ? "" : "?flip=1");
            else if (d.player.spectator) location.href = game(d, d.opponent.color);
            else ctrl3.flipNow();
          }
        }
      }, ctrl3.redraw)
    }, [
      (0, import_snabbdom8.h)("button.fbt.flip", {
        class: { active: ctrl3.flip },
        attrs: {
          title: ctrl3.trans.noarg("flipBoard"),
          "data-act": "flip",
          "data-icon": "B"
        }
      }),
      ...[
        ["W", firstPly2],
        ["Y", ctrl3.ply - 1],
        ["X", ctrl3.ply + 1],
        ["V", lastPly2]
      ].map((b, i) => {
        const enabled = ctrl3.ply !== b[1] && b[1] >= firstPly2 && b[1] <= lastPly2;
        return (0, import_snabbdom8.h)("button.fbt", {
          class: { glowing: i === 3 && ctrl3.isLate() },
          attrs: {
            disabled: !enabled,
            "data-icon": b[0],
            "data-ply": enabled ? b[1] : "-"
          }
        });
      }),
      analysisButton2(ctrl3) || (0, import_snabbdom8.h)("div.noop")
    ]);
  }
  function initMessage(ctrl3) {
    const d = ctrl3.data;
    return playable(d) && d.game.turns === 0 && !d.player.spectator ? (0, import_snabbdom8.h)("div.message", justIcon("\uE005"), [
      (0, import_snabbdom8.h)("div", [
        d.player.color === "white" ? ctrl3.trans.noarg("youPlayTheWhitePieces") : ctrl3.trans.noarg("youPlayTheBlackPieces"),
        ...d.player.color === "white" ? [(0, import_snabbdom8.h)("br"), (0, import_snabbdom8.h)("strong", ctrl3.trans.noarg("itsYourTurn"))] : []
      ])
    ]) : null;
  }
  function col1Button(ctrl3, dir, icon, disabled) {
    return disabled ? null : (0, import_snabbdom8.h)("button.fbt", {
      attrs: {
        disabled,
        "data-icon": icon,
        "data-ply": ctrl3.ply + dir
      },
      hook: bind("mousedown", (e) => {
        e.preventDefault();
        ctrl3.userJump(ctrl3.ply + dir);
        ctrl3.redraw();
      })
    });
  }
  function render5(ctrl3) {
    const d = ctrl3.data, col1 = window.lidraughts.isCol1(), moves = ctrl3.replayEnabledByPref() && (0, import_snabbdom8.h)("div.moves", {
      hook: onInsert((el2) => {
        el2.addEventListener("mousedown", (e) => {
          let node = e.target, offset = -2;
          if (node.tagName !== moveTag.toUpperCase()) return;
          while (node = node.previousSibling) {
            offset++;
            if (node.tagName === "INDEX") {
              ctrl3.userJump(2 * parseInt(node.textContent || "") + offset);
              ctrl3.redraw();
              break;
            }
          }
        });
        ctrl3.autoScroll = () => autoScroll(el2, ctrl3);
        ctrl3.autoScroll();
        window.addEventListener("load", ctrl3.autoScroll);
      })
    }, renderMoves(ctrl3));
    return ctrl3.nvui ? void 0 : (0, import_snabbdom8.h)("div.rmoves", [
      renderButtons(ctrl3),
      initMessage(ctrl3) || (moves ? col1 ? (0, import_snabbdom8.h)("div.col1-moves", [
        col1Button(ctrl3, -1, "Y", ctrl3.ply == firstPly(d)),
        moves,
        col1Button(ctrl3, 1, "X", ctrl3.ply == lastPly(d))
      ]) : moves : renderResult(ctrl3))
    ]);
  }

  // ../lidraughts/ui/round/src/view/expiration.ts
  var import_snabbdom9 = __toESM(require_snabbdom());
  var rang = false;
  function expiration_default(ctrl3) {
    const d = playable(ctrl3.data) && ctrl3.data.expiration;
    if (!d) return;
    const timeLeft = Math.max(0, d.movedAt - Date.now() + d.millisToMove), secondsLeft = Math.floor(timeLeft / 1e3), myTurn = isPlayerTurn(ctrl3.data), emerg = myTurn && timeLeft < 8e3;
    if (!rang && emerg) {
      window.lidraughts.sound.lowtime();
      rang = true;
    }
    const side = myTurn != ctrl3.flip ? "bottom" : "top";
    return (0, import_snabbdom9.h)("div.expiration.expiration-" + side, {
      class: {
        emerg,
        "bar-glider": myTurn
      }
    }, ctrl3.trans.vdomPlural("nbSecondsToPlayTheFirstMove", secondsLeft, (0, import_snabbdom9.h)("strong", "" + secondsLeft)));
  }

  // ../lidraughts/ui/round/src/view/table.ts
  init_user();
  function renderPlayer(ctrl3, position) {
    const player = ctrl3.playerAt(position);
    return ctrl3.nvui ? void 0 : player.ai ? (0, import_snabbdom10.h)("div.user-link.online.ruser.ruser-" + position, [
      (0, import_snabbdom10.h)("i.line"),
      (0, import_snabbdom10.h)("name", aiName(ctrl3, player.ai))
    ]) : userHtml(ctrl3, player, position);
  }
  function isLoading(ctrl3) {
    return ctrl3.loading || ctrl3.redirecting;
  }
  function loader() {
    return (0, import_snabbdom10.h)("i.ddloader");
  }
  function renderTableWith(ctrl3, buttons) {
    return [
      render5(ctrl3),
      buttons.find((x) => !!x) ? (0, import_snabbdom10.h)("div.rcontrols", buttons) : null
    ];
  }
  function renderTableEnd(ctrl3) {
    return renderTableWith(ctrl3, [
      isLoading(ctrl3) ? loader() : backToTournament(ctrl3) || backToSwiss(ctrl3) || followUp(ctrl3)
    ]);
  }
  function renderTableWatch(ctrl3) {
    return renderTableWith(ctrl3, [
      isLoading(ctrl3) ? loader() : playable(ctrl3.data) ? void 0 : watcherFollowUp(ctrl3)
    ]);
  }
  function renderTablePlay(ctrl3) {
    const d = ctrl3.data, loading = isLoading(ctrl3), submit = submitMove(ctrl3), drawHint = d.drawLimit === void 0 ? "offerDraw" : d.drawLimit <= 0 ? "drawOffersNotAllowed" : d.game.turns < d.drawLimit * 2 ? "drawOffersAfterX" : "offerDraw", drawHintArg = d.drawLimit !== void 0 && d.drawLimit > 0 && d.game.turns < d.drawLimit * 2 ? d.drawLimit.toString() : void 0, icons = loading || submit ? [] : [
      abortable(d) ? standard(ctrl3, void 0, "L", "abortGame", "abort") : ctrl3.canTimeOut() ? ctrl3.timeOutConfirm ? timeOutConfirm(ctrl3) : timeOutButton(ctrl3) : standard(ctrl3, takebackable, "i", "proposeATakeback", "takeback-yes", ctrl3.takebackYes),
      ctrl3.timeOutConfirm ? timeOutConfirmChoice(ctrl3) : null,
      ctrl3.timeOutConfirm ? null : ctrl3.drawConfirm ? drawConfirm(ctrl3) : standard(ctrl3, ctrl3.canOfferDraw, "2", drawHint, "draw-yes", () => ctrl3.offerDraw(true), drawHintArg),
      ctrl3.timeOutConfirm ? null : ctrl3.resignConfirm ? resignConfirm(ctrl3) : standard(ctrl3, resignable, "b", "resign", "resign-confirm", () => ctrl3.resign(true)),
      analysisButton2(ctrl3)
    ], buttons = loading ? [loader()] : submit ? [submit] : [
      forceResign(ctrl3),
      threefoldClaimDraw(ctrl3),
      cancelDrawOffer(ctrl3),
      answerOpponentDrawOffer(ctrl3),
      cancelTakebackProposition(ctrl3),
      answerOpponentTakebackProposition(ctrl3)
    ];
    return [
      render5(ctrl3),
      (0, import_snabbdom10.h)("div.rcontrols", [
        (0, import_snabbdom10.h)("div.ricons", {
          class: { "confirm": !!(ctrl3.drawConfirm || ctrl3.resignConfirm || ctrl3.timeOutConfirm) }
        }, icons),
        ...buttons
      ])
    ];
  }
  function whosTurn(ctrl3, color, position) {
    const d = ctrl3.data;
    if (finished(d) || aborted(d)) return;
    return (0, import_snabbdom10.h)("div.rclock.rclock-turn.rclock-" + position, [
      d.game.player === color ? (0, import_snabbdom10.h)(
        "div.rclock-turn__text",
        d.player.spectator ? ctrl3.trans(d.game.player + "Plays") : ctrl3.trans(
          d.game.player === d.player.color ? "yourTurn" : "waitingForOpponent"
        )
      ) : null
    ]);
  }
  function anyClock(ctrl3, position) {
    const player = ctrl3.playerAt(position);
    if (ctrl3.clock) return renderClock(ctrl3, player, position);
    else if (ctrl3.data.correspondence && ctrl3.data.game.turns > 1)
      return corresClockView_default(
        ctrl3.corresClock,
        ctrl3.trans,
        player.color,
        position,
        ctrl3.data.game.player
      );
    else return whosTurn(ctrl3, player.color, position);
  }
  function renderTable(ctrl3) {
    return [
      (0, import_snabbdom10.h)("div.round__app__table"),
      expiration_default(ctrl3),
      renderPlayer(ctrl3, "top"),
      ...ctrl3.data.player.spectator ? renderTableWatch(ctrl3) : playable(ctrl3.data) ? renderTablePlay(ctrl3) : renderTableEnd(ctrl3),
      renderPlayer(ctrl3, "bottom"),
      /* render clocks after players so they display on top of them in col1,
       * since they occupy the same grid cell. This is required to avoid
       * having two columns with min-content, which causes the horizontal moves
       * to overflow: it couldn't be contained in the parent anymore */
      anyClock(ctrl3, "top"),
      anyClock(ctrl3, "bottom")
    ];
  }

  // ../lidraughts/ui/round/src/view/main.ts
  init_fen();
  init_util2();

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

  // ../lidraughts/ui/round/src/view/gridHacks.ts
  function start4(container) {
    if (!needsBoardHeightFix()) return;
    const runHacks = () => fixMainBoardHeight(container);
    runner(runHacks);
    bindDraughtsgroundResizeOnce(runHacks);
  }

  // ../lidraughts/ui/round/src/view/main.ts
  function renderMaterial(material, score, position) {
    const children = [];
    let role, i;
    for (role in material) {
      if (material[role] > 0) {
        const content = [];
        for (i = 0; i < material[role]; i++) content.push((0, import_snabbdom11.h)("mpiece." + role));
        children.push((0, import_snabbdom11.h)("div", content));
      }
    }
    if (score > 0) children.push((0, import_snabbdom11.h)("score", "+" + score));
    return (0, import_snabbdom11.h)("div.material.material-" + position, children);
  }
  function wheel(ctrl3, e) {
    if (ctrl3.isPlaying()) return true;
    e.preventDefault();
    if (e.deltaY > 0) next(ctrl3);
    else if (e.deltaY < 0) prev(ctrl3);
    ctrl3.redraw();
    return false;
  }
  var emptyMaterialDiff = {
    white: {},
    black: {}
  };
  function main(ctrl3) {
    const d = ctrl3.data, cgState = ctrl3.draughtsground && ctrl3.draughtsground.state, topColor = d[ctrl3.flip ? "player" : "opponent"].color, bottomColor = d[ctrl3.flip ? "opponent" : "player"].color, noAssistance = d.simul && d.simul.noAssistance;
    let material, score = 0;
    if (d.pref.showCaptured && !noAssistance) {
      let pieces = cgState ? cgState.pieces : read(plyStep(ctrl3.data, ctrl3.ply).fen);
      material = getMaterialDiff(pieces);
      score = getScore(pieces) * (bottomColor === "white" ? 1 : -1);
    } else material = emptyMaterialDiff;
    return ctrl3.nvui ? ctrl3.nvui.render(ctrl3) : (0, import_snabbdom11.h)("div.round__app.variant-" + d.game.variant.key + ".is" + ctrl3.data.game.variant.board.key, {
      class: { "move-confirm": !!(ctrl3.moveToSubmit || ctrl3.dropToSubmit) },
      hook: onInsert(start4)
    }, [
      (0, import_snabbdom11.h)("div.round__app__board.main-board" + (ctrl3.data.pref.blindfold ? ".blindfold" : ""), {
        hook: window.lidraughts.hasTouchEvents ? void 0 : bind("wheel", (e) => wheel(ctrl3, e), void 0, false)
      }, [
        render3(ctrl3)
      ]),
      renderMaterial(material[topColor], -score, "top"),
      ...renderTable(ctrl3),
      renderMaterial(material[bottomColor], score, "bottom"),
      ctrl3.keyboardMove ? render4(ctrl3.keyboardMove) : null
    ]);
  }

  // ../lidraughts/ui/chat/src/main.ts
  var main_exports = {};
  __export(main_exports, {
    default: () => LidraughtsChat
  });
  var import_snabbdom18 = __toESM(require_snabbdom());

  // ../lidraughts/ui/chat/src/preset.ts
  var import_snabbdom13 = __toESM(require_snabbdom());

  // ../lidraughts/ui/chat/src/util.ts
  var import_snabbdom12 = __toESM(require_snabbdom());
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
    return (0, import_snabbdom12.h)("a", {
      // can't be inlined because of thunks
      class: {
        "user-link": true,
        ulpt: true
      },
      attrs: {
        href: "/@/" + (id || u)
      }
    }, title ? [
      (0, import_snabbdom12.h)(
        "span.title",
        title64 ? { attrs: { "data-title64": true } } : title == "BOT" ? { attrs: { "data-bot": true } } : {},
        title64 ? title.slice(0, title.length - 3) : title
      ),
      trunc
    ] : [trunc]);
  }
  function spinner2() {
    return (0, import_snabbdom12.h)("div.spinner", [
      (0, import_snabbdom12.h)("svg", { attrs: { viewBox: "0 0 40 40" } }, [
        (0, import_snabbdom12.h)("circle", {
          attrs: { cx: 20, cy: 20, r: 18, fill: "none" }
        })
      ])
    ]);
  }
  function bind2(eventName, f) {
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
  function presetView(ctrl3) {
    const group = ctrl3.group();
    if (!group) return;
    const sets = groups[group];
    const said = ctrl3.said();
    return sets && said.length < 2 ? (0, import_snabbdom13.h)("div.mchat__presets", sets.map((p) => {
      const disabled = said.includes(p.key);
      return (0, import_snabbdom13.h)("span", {
        class: {
          disabled
        },
        attrs: {
          title: p.text,
          disabled
        },
        hook: bind2("click", () => {
          !disabled && ctrl3.post(p);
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
  var import_snabbdom14 = __toESM(require_snabbdom());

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
  function noteView(ctrl3) {
    const text = ctrl3.text();
    if (text == void 0) return (0, import_snabbdom14.h)("div.loading", {
      hook: {
        insert: ctrl3.fetch
      }
    }, [spinner2()]);
    return (0, import_snabbdom14.h)("textarea", {
      attrs: {
        placeholder: ctrl3.trans("typePrivateNotesHere")
      },
      hook: {
        insert(vnode) {
          const $el = $(vnode.elm);
          $el.val(text).on("change keyup paste", () => {
            ctrl3.post($el.val());
          });
        }
      }
    });
  }

  // ../lidraughts/ui/chat/src/moderation.ts
  var import_snabbdom15 = __toESM(require_snabbdom());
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
    return (0, import_snabbdom15.h)("i.mod", {
      attrs: {
        "data-icon": "\uE002",
        "data-username": username,
        title: "Moderation"
      }
    });
  }
  function moderationView(ctrl3) {
    if (!ctrl3) return;
    if (ctrl3.loading()) return [(0, import_snabbdom15.h)("div.loading", spinner2())];
    const data = ctrl3.data();
    if (!data) return;
    const perms = ctrl3.permissions();
    const infos = data.history ? (0, import_snabbdom15.h)("div.infos.block", [
      window.lidraughts.numberFormat(data.games || 0) + " games",
      data.troll ? "TROLL" : void 0,
      data.engine ? "ENGINE" : void 0,
      data.booster ? "BOOSTER" : void 0
    ].map((t) => t && (0, import_snabbdom15.h)("span", t)).concat([
      (0, import_snabbdom15.h)("a", {
        attrs: {
          href: "/@/" + data.username + "?mod"
        }
      }, "profile")
    ]).concat(
      perms.shadowban ? [
        (0, import_snabbdom15.h)("a", {
          attrs: {
            href: "/mod/" + data.username + "/communication"
          }
        }, "coms")
      ] : []
    )) : void 0;
    const timeout = perms.timeout ? (0, import_snabbdom15.h)("div.timeout.block", [
      (0, import_snabbdom15.h)("strong", "Timeout 10 minutes for"),
      ...ctrl3.reasons.map((r) => {
        return (0, import_snabbdom15.h)("a.text", {
          attrs: { "data-icon": "p" },
          hook: bind2("click", () => ctrl3.timeout(r))
        }, r.name);
      }),
      ...data.troll || !perms.shadowban ? [] : [(0, import_snabbdom15.h)("div.shadowban", [
        "Or ",
        (0, import_snabbdom15.h)("button.button.button-red.button-empty", {
          hook: bind2("click", ctrl3.shadowban)
        }, "shadowban")
      ])]
    ]) : (0, import_snabbdom15.h)("div.timeout.block", [
      (0, import_snabbdom15.h)("strong", "Moderation"),
      (0, import_snabbdom15.h)("a.text", {
        attrs: { "data-icon": "p" },
        hook: bind2("click", () => ctrl3.timeout(ctrl3.reasons[0]))
      }, "Timeout 10 minutes")
    ]);
    const history2 = data.history ? (0, import_snabbdom15.h)("div.history.block", [
      (0, import_snabbdom15.h)("strong", "Timeout history"),
      (0, import_snabbdom15.h)("table", (0, import_snabbdom15.h)("tbody.slist", {
        hook: {
          insert: () => window.lidraughts.pubsub.emit("content_loaded")
        }
      }, data.history.map(function(e) {
        return (0, import_snabbdom15.h)("tr", [
          (0, import_snabbdom15.h)("td.reason", e.reason),
          (0, import_snabbdom15.h)("td.mod", e.mod),
          (0, import_snabbdom15.h)("td", (0, import_snabbdom15.h)("time.timeago", {
            attrs: { datetime: e.date }
          }))
        ]);
      })))
    ]) : void 0;
    return [
      (0, import_snabbdom15.h)("div.top", { key: "mod-" + data.id }, [
        (0, import_snabbdom15.h)("span.text", {
          attrs: { "data-icon": "\uE002" }
        }, [userLink(data.username)]),
        (0, import_snabbdom15.h)("a", {
          attrs: { "data-icon": "L" },
          hook: bind2("click", ctrl3.close)
        })
      ]),
      (0, import_snabbdom15.h)("div.mchat__content.moderation", [
        infos,
        timeout,
        history2
      ])
    ];
  }

  // ../lidraughts/ui/common/src/common.ts
  function defined(v) {
    return typeof v !== "undefined";
  }
  function prop(initialValue) {
    let value = initialValue;
    const fun = function(v) {
      if (defined(v)) value = v;
      return value;
    };
    return fun;
  }

  // ../lidraughts/ui/chat/src/ctrl.ts
  var li4 = window.lidraughts;
  function ctrl_default(opts, redraw) {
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
    const tabStorage = li4.storage.make("chat.tab"), storedTab = tabStorage.get();
    let moderation;
    const vm = {
      tab: allTabs.find((tab) => tab === storedTab) || allTabs[0],
      enabled: opts.alwaysEnabled || !li4.storage.get("nochat"),
      placeholderKey: "talkInChat",
      loading: false,
      timeout: opts.timeout,
      writeable: opts.writeable
    };
    if (allTabs.length > 1 && vm.tab === "discussion" && li4.storage.get("nochat")) vm.tab = allTabs[1];
    const post = function(text) {
      text = text.trim();
      if (!text) return;
      if (text.length > 140) {
        alert("Max length: 140 chars. " + text.length + " chars used.");
        return;
      }
      li4.pubsub.emit("socket.send", "talk", text);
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
    const trans = li4.trans(opts.i18n);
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
    subs.forEach(([eventName, callback]) => li4.pubsub.on(eventName, callback));
    const destroy = () => {
      subs.forEach(([eventName, callback]) => li4.pubsub.off(eventName, callback));
    };
    const emitEnabled = () => li4.pubsub.emit("chat.enabled", vm.enabled);
    emitEnabled();
    return {
      data,
      opts,
      vm,
      allTabs,
      setTab(t) {
        vm.tab = t;
        tabStorage.set(t);
        if (t === "discussion") li4.requestIdleCallback(() => $(".mchat__say").focus());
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
        if (!v) li4.storage.set("nochat", "1");
        else li4.storage.remove("nochat");
        redraw();
      },
      redraw,
      palantir,
      destroy
    };
  }

  // ../lidraughts/ui/chat/src/view.ts
  var import_snabbdom17 = __toESM(require_snabbdom());

  // ../lidraughts/ui/chat/src/discussion.ts
  var import_snabbdom16 = __toESM(require_snabbdom());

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
  function discussion_default(ctrl3) {
    if (!ctrl3.vm.enabled) return [];
    const scrollCb = (vnode) => {
      const el2 = vnode.elm;
      if (ctrl3.data.lines.length > 5) {
        const autoScroll2 = el2.scrollTop === 0 || el2.scrollTop > el2.scrollHeight - el2.clientHeight - 100;
        if (autoScroll2) {
          el2.scrollTop = 999999;
          setTimeout((_) => el2.scrollTop = 999999, 300);
        }
      }
    }, mod = ctrl3.moderation();
    const vnodes = [
      (0, import_snabbdom16.h)("ol.mchat__messages.chat-v-" + ctrl3.data.domVersion, {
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
              (e) => report2(ctrl3, e.target.parentNode)
            );
            scrollCb(vnode);
          },
          postpatch: (_, vnode) => scrollCb(vnode)
        }
      }, selectLines(ctrl3).map((line) => renderLine(ctrl3, line))),
      renderInput(ctrl3)
    ];
    const presets = presetView(ctrl3.preset);
    if (presets) vnodes.push(presets);
    return vnodes;
  }
  function renderInput(ctrl3) {
    if (!ctrl3.vm.writeable) return;
    if (ctrl3.data.loginRequired && !ctrl3.data.userId || ctrl3.data.restricted)
      return (0, import_snabbdom16.h)("input.mchat__say", {
        attrs: {
          placeholder: ctrl3.trans("loginToChat"),
          disabled: true
        }
      });
    let placeholder;
    if (ctrl3.vm.timeout) placeholder = ctrl3.trans("youHaveBeenTimedOut");
    else if (ctrl3.opts.blind) placeholder = "Chat";
    else placeholder = ctrl3.trans.noarg(ctrl3.vm.placeholderKey);
    return (0, import_snabbdom16.h)("input.mchat__say", {
      attrs: {
        placeholder,
        autocomplete: "off",
        maxlength: 140,
        disabled: ctrl3.vm.timeout || !ctrl3.vm.writeable
      },
      hook: {
        insert(vnode) {
          setupHooks(ctrl3, vnode.elm);
        }
      }
    });
  }
  var mouchListener;
  var setupHooks = (ctrl3, chatEl) => {
    chatEl.addEventListener(
      "keypress",
      (e) => setTimeout(() => {
        const el2 = e.target, txt = el2.value, pub = ctrl3.opts.public;
        if (e.which == 10 || e.which == 13) {
          if (txt === "") $(".keyboard-move input").focus();
          else {
            report(txt);
            if (pub && hasTeamUrl(txt)) alert("Please don't advertise teams in the chat.");
            else ctrl3.post(txt);
            el2.value = "";
            if (!pub) el2.classList.remove("whisper");
          }
        } else {
          el2.removeAttribute("placeholder");
          if (!pub) el2.classList.toggle("whisper", !!txt.match(whisperRegex));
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
  function selectLines(ctrl3) {
    let prev2, ls = [];
    ctrl3.data.lines.forEach((line) => {
      if (!line.d && (!prev2 || !sameLines(prev2, line)) && (!line.r || ctrl3.opts.kobold) && !skip(line.t)) ls.push(line);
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
      return (0, import_snabbdom16.h)("t", {
        lidraughtsChat: t,
        hook: {
          create: hook,
          update: hook
        }
      });
    }
    return (0, import_snabbdom16.h)("t", t);
  }
  function report2(ctrl3, line) {
    const userA = line.querySelector("a.user-link");
    const text = line.querySelector("t").innerText;
    if (userA && confirm(`Report "${text}" to moderators?`)) flag(
      ctrl3.data.resourceId,
      userA.href.split("/")[4],
      text
    );
  }
  function renderLine(ctrl3, line) {
    const textNode = renderText(line.t, ctrl3.opts.parseMoves);
    if (line.u === "lidraughts") return (0, import_snabbdom16.h)("li.system", textNode);
    if (line.c) return (0, import_snabbdom16.h)("li", [
      (0, import_snabbdom16.h)("span.color", "[" + line.c + "]"),
      textNode
    ]);
    const displayName = line.n || line.u;
    const userNode = (0, import_snabbdom16.thunk)("a", displayName, userLink, [displayName, line.title, line.u]);
    return (0, import_snabbdom16.h)("li", {}, ctrl3.moderation() ? [
      line.u ? lineAction(line.u) : null,
      userNode,
      textNode
    ] : [
      ctrl3.data.userId && line.u && ctrl3.data.userId != line.u ? (0, import_snabbdom16.h)("i.flag", {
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
  function view_default(ctrl3) {
    const mod = ctrl3.moderation();
    return (0, import_snabbdom17.h)("section.mchat" + (ctrl3.opts.alwaysEnabled ? "" : ".mchat-optional"), {
      class: {
        "mchat-mod": !!mod
      },
      hook: {
        destroy: ctrl3.destroy
      }
    }, moderationView(mod) || normalView(ctrl3));
  }
  function renderPalantir(ctrl3) {
    const p = ctrl3.palantir;
    if (!p.enabled()) return;
    return p.instance ? p.instance.render(import_snabbdom17.h) : (0, import_snabbdom17.h)("div.mchat__tab.palantir.palantir-slot", {
      attrs: {
        "data-icon": "\uE020",
        title: "Voice chat"
      },
      hook: bind2("click", () => {
        if (!p.loaded) {
          p.loaded = true;
          const li5 = window.lidraughts;
          li5.loadScript("javascripts/vendor/peerjs.min.js").then(() => {
            li5.loadScript(li5.compiledScript("palantir")).then(() => {
              p.instance = window.Palantir.palantir({
                uid: ctrl3.data.userId,
                redraw: ctrl3.redraw
              });
              ctrl3.redraw();
            });
          });
        }
      })
    });
  }
  function normalView(ctrl3) {
    const active = ctrl3.vm.tab;
    return [
      (0, import_snabbdom17.h)("div.mchat__tabs.nb_" + ctrl3.allTabs.length, [
        ...ctrl3.allTabs.map((t) => renderTab(ctrl3, t, active)),
        renderPalantir(ctrl3)
      ]),
      (0, import_snabbdom17.h)(
        "div.mchat__content." + active,
        active === "note" && ctrl3.note ? [noteView(ctrl3.note)] : ctrl3.plugin && active === ctrl3.plugin.tab.key ? [ctrl3.plugin.view()] : discussion_default(ctrl3)
      )
    ];
  }
  function renderTab(ctrl3, tab, active) {
    return (0, import_snabbdom17.h)("div.mchat__tab." + tab, {
      class: { "mchat__tab-active": tab === active },
      hook: bind2("click", () => ctrl3.setTab(tab))
    }, tabName(ctrl3, tab));
  }
  function tabName(ctrl3, tab) {
    if (tab === "discussion") return [
      (0, import_snabbdom17.h)("span", ctrl3.data.name),
      ctrl3.opts.alwaysEnabled ? void 0 : (0, import_snabbdom17.h)("input", {
        attrs: {
          type: "checkbox",
          title: ctrl3.trans.noarg("toggleTheChat"),
          checked: ctrl3.vm.enabled
        },
        hook: bind2("change", (e) => {
          ctrl3.setEnabled(e.target.checked);
        })
      })
    ];
    if (tab === "note") return [(0, import_snabbdom17.h)("span", ctrl3.trans.noarg("notes"))];
    if (ctrl3.plugin && tab === ctrl3.plugin.tab.key) return [(0, import_snabbdom17.h)("span", ctrl3.plugin.tab.name)];
    return [];
  }

  // ../lidraughts/ui/chat/src/main.ts
  var import_class = __toESM(require_class());
  var import_attributes = __toESM(require_attributes());
  function LidraughtsChat(element, opts) {
    const patch = (0, import_snabbdom18.init)([import_class.default, import_attributes.default]);
    let vnode, ctrl3;
    function redraw() {
      vnode = patch(vnode, view_default(ctrl3));
    }
    ctrl3 = ctrl_default(opts, redraw);
    const blueprint = view_default(ctrl3);
    element.innerHTML = "";
    vnode = patch(element, blueprint);
    return ctrl3;
  }

  // ../lidraughts/ui/round/src/tourStanding.ts
  var import_snabbdom19 = __toESM(require_snabbdom());
  init_util2();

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

  // ../lidraughts/ui/round/src/main.ts
  function app(opts) {
    const patch = (0, import_snabbdom20.init)([import_class2.default, import_attributes2.default]);
    let vnode, ctrl3;
    function redraw() {
      vnode = patch(vnode, main(ctrl3));
    }
    ctrl3 = new RoundController(opts, redraw);
    const blueprint = main(ctrl3);
    opts.element.innerHTML = "";
    vnode = patch(opts.element, blueprint);
    window.addEventListener("resize", redraw);
    ctrl3.isPlaying() && menuHover();
    return {
      ctrl: ctrl3,
      socketReceive: ctrl3.socket.receive,
      moveOn: ctrl3.moveOn,
      trans: ctrl3.trans,
      redraw: ctrl3.redraw,
      draughtsResult: ctrl3.data.pref.draughtsResult
    };
  }
  window.LidraughtsChat = main_exports;
  window.Draughtsground = Draughtsground;

  // entry.ts
  window.$ = import_jquery.default;
  window.jQuery = import_jquery.default;
  import_jquery.default.fn.watchers = function() {
    return this;
  };
  import_jquery.default.fn.powerTip = function() {
    return this;
  };
  var lid = window.lidraughts = window.lidraughts || {};
  var FrisianWorker = class {
    constructor(url) {
      __publicField(this, "worker", null);
      __publicField(this, "ready");
      __publicField(this, "nextId", 0);
      __publicField(this, "waiting", {});
      this.ready = new Promise((resolve) => {
        this.worker = new Worker(url);
        this.worker.onmessage = (e) => {
          const m = e.data;
          if (m.type === "ready") {
            resolve();
            return;
          }
          if (m.type === "error") return;
          const cb = this.waiting[m.id];
          if (cb) {
            delete this.waiting[m.id];
            cb(m.result);
          }
        };
      });
    }
    ask(moves, ms, fen, depth, book) {
      return this.ready.then(() => new Promise((resolve) => {
        const id = ++this.nextId;
        this.waiting[id] = resolve;
        const msg = { id, moves, ms, book: !!book, depth: depth || 0 };
        if (fen) msg.fen = fen;
        this.worker.postMessage(msg);
      }));
    }
  };
  var START_FEN = "W:W31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50:B1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20:H0:F1";
  var pad22 = (n) => String(n).length < 2 ? "0" + n : String(n);
  var sanOf = (n) => {
    const cap = n.indexOf("x") >= 0, p = n.split(cap ? "x" : "-");
    return cap ? p.join("x") : p[0] + "-" + p[p.length - 1];
  };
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
  function canonFen(text) {
    const parts = text.replace(/\s+/g, "").split(":");
    const turn = parts[0].toUpperCase();
    const w = [], b = [];
    for (const part of parts.slice(1)) {
      const c = part.charAt(0).toUpperCase();
      if (c !== "W" && c !== "B") continue;
      for (const tok of part.slice(1).split(",").filter(Boolean)) {
        const king = tok.charAt(0).toUpperCase() === "K", body = king ? tok.slice(1) : tok;
        const m = /^(\d+)(?:-(\d+))?$/.exec(body);
        if (!m) throw new Error("bad FEN");
        for (let q = +m[1]; q <= (m[2] ? +m[2] : +m[1]); q++) (c === "W" ? w : b).push([q, king]);
      }
    }
    const side = (l) => l.sort((x, y) => x[0] - y[0]).map((e) => (e[1] ? "K" : "") + e[0]).join(",");
    return turn + ":W" + side(w) + ":B" + side(b) + ":H0:F1";
  }
  function destsOf(legal) {
    const byFrom = {};
    let maxCaps = 0;
    for (const m of legal) {
      (byFrom[m.from] = byFrom[m.from] || []).push(m.to);
      maxCaps = Math.max(maxCaps, (m.caps || []).length);
    }
    const dests = Object.keys(byFrom).map((f) => pad22(f) + Array.from(new Set(byFrom[+f])).map(pad22).join("")).join(" ");
    return { dests, destsUci: legal.filter((m) => (m.caps || []).length > 0).map((m) => pad22(m.from) + pad22(m.to)), captLen: maxCaps };
  }
  var colorOfTurn = (t) => t === "w" ? "white" : "black";
  var other = (c) => c === "white" ? "black" : "white";
  var range = (a, b) => {
    const r = [];
    for (let i = a; i <= b; i++) r.push(i);
    return r.join(",");
  };
  var VARIANTS = {
    "10": { id: "10", label: "Frisian 10x10", boardKey: "100", size: [10, 10], worker: "engine/worker.js", startFen: START_FEN, book: true, analysis: true },
    "12": {
      id: "12",
      label: "Frisian 12x12",
      boardKey: "144",
      size: [12, 12],
      worker: "engine12v2/worker.js",
      startFen: "W:W" + range(43, 72) + ":B" + range(1, 30) + ":H0:F1",
      book: false,
      analysis: true
    },
    "8": {
      id: "8",
      label: "Frisian 8x8",
      boardKey: "64",
      size: [8, 8],
      worker: "../analysis/engines/frisian8/worker.js",
      startFen: "W:W" + range(21, 32) + ":B" + range(1, 12) + ":H0:F1",
      book: false,
      analysis: true,
      engineName: "8x8 engine",
      note: "Frisian rules on an 8x8 board: 12 men a side (3 rows), the same capture and king rules as the 10x10 game. The engine searches with a material and advancement evaluation only, no neural net, and has no opening book."
    },
    "malay": {
      id: "malay",
      label: "Malay Draughts",
      boardKey: "100",
      size: [10, 10],
      worker: "../analysis/engines/malay-v2/worker.js",
      startFen: START_FEN,
      book: false,
      analysis: true,
      engineName: "Malay engine",
      note: "Frisian draughts with the Malay rules: no piece captures an adjacent piece, kings also move along rows and columns, a side with pieces but no legal move wins, and 50 moves without a capture or a man move are a draw. The engine uses the Frisian net with a fitted blockade term."
    }
  };
  var DEFAULTS = { variant: "10", depth: 10, seconds: 5, color: "white", clockMinutes: 0, clockInc: 0, book: true, randomBook: false };
  function loadSettings() {
    try {
      return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem("play.settings") || "{}"));
    } catch (e) {
      return Object.assign({}, DEFAULTS);
    }
  }
  function saveSettings(s) {
    try {
      localStorage.setItem("play.settings", JSON.stringify(s));
    } catch (e) {
    }
  }
  var STATUS = {
    started: { id: 20, name: "started" },
    aborted: { id: 25, name: "aborted" },
    mate: { id: 30, name: "mate" },
    resign: { id: 31, name: "resign" },
    stalemate: { id: 32, name: "stalemate" },
    draw: { id: 34, name: "draw" },
    outoftime: { id: 35, name: "outoftime" }
  };
  var bookLines = null;
  async function randomBookFen() {
    if (!bookLines) {
      const t = await fetch("book.txt").then((r) => r.text());
      bookLines = t.split("\n").map((l) => l.trim()).filter(Boolean);
    }
    return canonFen(bookLines[Math.floor(Math.random() * bookLines.length)]);
  }
  var LocalGame = class {
    constructor(s) {
      __publicField(this, "s", s);
      __publicField(this, "v");
      __publicField(this, "rules");
      __publicField(this, "engine");
      __publicField(this, "id", Math.random().toString(36).slice(2, 10));
      __publicField(this, "playerId", Math.random().toString(36).slice(2, 6));
      __publicField(this, "startFen", null);
      // null: the standard start
      __publicField(this, "plyBase", 0);
      __publicField(this, "moves", []);
      // notation list from the start
      __publicField(this, "steps", []);
      __publicField(this, "pos", null);
      // engine's view of the current position
      __publicField(this, "color", "white");
      __publicField(this, "status", STATUS.started);
      __publicField(this, "winner");
      __publicField(this, "clock", null);
      __publicField(this, "thinking", false);
      __publicField(this, "api", null);
      __publicField(this, "offeredDrawAtPly", -99);
      // Messages from the round UI (what the Lidraughts socket would carry)
      __publicField(this, "send", (t, d, _o) => {
        if (t === "move" && d && d.u) this.onUserMove(d.u);
        else if (t === "resign") this.end(STATUS.resign, other(this.color));
        else if (t === "abort") this.end(STATUS.aborted);
        else if (t === "flag") this.onFlag(d);
        else if (t === "draw-yes") this.onDrawOffer();
        else if (t === "takeback-yes") this.onTakeback();
        else if (t === "rematch-yes") this.onRematch();
      });
      this.v = VARIANTS[s.variant] || VARIANTS["10"];
      window.lidraughtsPlayVariant = this.v.id;
      this.rules = new FrisianWorker(this.v.worker);
      this.engine = new FrisianWorker(this.v.worker);
      this.color = s.color === "random" ? Math.random() < 0.5 ? "white" : "black" : s.color;
    }
    async init() {
      if (this.s.randomBook && this.v.book) {
        const fen = await randomBookFen();
        this.startFen = fen === START_FEN ? null : fen;
      }
      this.plyBase = this.startFen && this.startFen.charAt(0) === "B" ? 1 : 0;
      this.pos = await this.rules.ask([], 0, this.startFen);
      this.steps = [{ ply: this.plyBase, fen: this.startFen || this.v.startFen, san: "", uci: "" }];
      if (this.s.clockMinutes > 0) this.clock = { white: this.s.clockMinutes * 60, black: this.s.clockMinutes * 60, last: 0, running: false };
    }
    get ply() {
      return this.plyBase + this.moves.length;
    }
    get turnColor() {
      return colorOfTurn(this.pos.turn);
    }
    playing() {
      return this.status.id === STATUS.started.id;
    }
    snapshot() {
      const d = destsOf(this.playing() && this.turnColor === this.color ? this.pos.legal : []);
      const speed = this.s.clockMinutes === 0 ? "correspondence" : this.s.clockMinutes + this.s.clockInc * 40 < 8 ? "blitz" : this.s.clockMinutes + this.s.clockInc * 40 < 25 ? "rapid" : "classical";
      const data = {
        game: {
          id: this.id,
          status: this.status,
          player: this.turnColor,
          turns: this.ply,
          startedAtTurn: this.plyBase,
          source: "friend",
          speed,
          perf: "frisian",
          rated: false,
          winner: this.winner,
          initialFen: this.startFen || void 0,
          variant: { key: "frisian", name: this.v.label, short: "Frisian", gameType: 40, board: { key: this.v.boardKey, name: this.v.size[0] + "x" + this.v.size[1], size: this.v.size } }
        },
        player: {
          id: this.playerId,
          color: this.color,
          name: "You",
          version: 0,
          onGame: true,
          isGone: false,
          ai: null,
          user: void 0,
          offeringDraw: false,
          proposingTakeback: false
        },
        opponent: {
          color: other(this.color),
          name: "Frisian engine",
          version: 0,
          onGame: true,
          isGone: false,
          ai: this.s.depth,
          offeringDraw: false,
          proposingTakeback: false
        },
        takebackable: true,
        moretimeable: false,
        userAnalysis: false,
        steps: this.steps.map((s) => Object.assign({}, s)),
        possibleMoves: this.playing() && this.turnColor === this.color ? d.dests : void 0,
        captureLength: d.captLen || void 0,
        pref: {
          animationDuration: 250,
          blindfold: false,
          clockBar: true,
          clockSound: false,
          clockTenths: 1,
          confirmResign: true,
          coords: 1,
          coordSystem: 0,
          destination: true,
          enablePremove: true,
          highlight: true,
          is3d: false,
          keyboardMove: false,
          moveEvent: 2,
          replay: 2,
          draughtsResult: false,
          showCaptured: true,
          showKingMoves: true,
          submitMove: false,
          resizeHandle: 1,
          fullCapture: true
        },
        url: { socket: "", round: "/local/round" }
      };
      if (this.playing() && this.turnColor === this.color) data.destsUci = d.destsUci;
      if (this.clock) data.clock = {
        running: this.clock.running,
        initial: this.s.clockMinutes * 60,
        increment: this.s.clockInc,
        white: this.clock.white,
        black: this.clock.black,
        emerg: 30,
        moretime: 0
      };
      return data;
    }
    deliver(t, d) {
      if (this.api) this.api.socketReceive(t, d);
    }
    // clock bookkeeping for the move just made by `mover`
    tick(mover) {
      if (!this.clock) return void 0;
      const now = Date.now();
      if (this.clock.running) {
        this.clock[mover] = Math.max(0, this.clock[mover] - (now - this.clock.last) / 1e3);
        this.clock[mover] += this.s.clockInc;
      } else if (this.ply >= 2) this.clock.running = true;
      this.clock.last = now;
      return { white: this.clock.white, black: this.clock.black, lag: 1 };
    }
    // Apply a move in notation `n` by the side to move; returns the ApiMove for the UI.
    async applyMove(m, mover) {
      this.moves.push(m.n);
      this.pos = await this.rules.ask(this.moves, 0, this.startFen);
      const fen = fenOf(this.pos.board, this.pos.turn, this.moves.length);
      const uci = pad22(m.from) + pad22(m.to);
      const clock = this.tick(mover);
      this.steps.push({ ply: this.ply, fen, san: sanOf(m.n), uci });
      const next2 = this.turnColor;
      let over = false;
      if (this.pos.over || !this.pos.legal || !this.pos.legal.length) {
        over = true;
        this.status = STATUS.mate;
        this.winner = mover;
        if (/draw/i.test(String(this.pos.result || "")) || this.pos.result === "d" || this.pos.result === "D") {
          this.status = STATUS.draw;
          this.winner = void 0;
        }
      }
      const d = destsOf(!over && next2 === this.color ? this.pos.legal : []);
      const o = {
        ply: this.ply,
        uci,
        san: sanOf(m.n),
        fen,
        dests: !over && next2 === this.color ? d.dests : void 0,
        destsUci: d.destsUci,
        captLen: d.captLen || void 0,
        clock,
        status: over ? this.status : void 0,
        winner: this.winner,
        check: false,
        threefold: false,
        wDraw: false,
        bDraw: false,
        isMove: true
      };
      this.deliver("move", o);
      if (over) this.finish();
    }
    finish() {
      if (this.clock) this.clock.running = false;
      this.deliver("endData", {
        winner: this.winner,
        status: this.status,
        boosted: false,
        clock: this.clock ? { wc: Math.round(this.clock.white * 100), bc: Math.round(this.clock.black * 100) } : void 0
      });
    }
    end(status3, winner) {
      if (!this.playing()) return;
      this.status = status3;
      this.winner = winner;
      this.finish();
    }
    async engineTurn() {
      if (!this.playing() || this.turnColor === this.color || this.thinking) return;
      this.thinking = true;
      const me = other(this.color);
      let ms = this.s.seconds * 1e3;
      if (this.clock) ms = Math.max(300, Math.min(ms, this.clock[me] * 1e3 / 15));
      const r = await this.engine.ask(this.moves, ms, this.startFen, this.s.depth, this.s.book && this.v.book);
      this.thinking = false;
      if (!this.playing() || this.turnColor === this.color) return;
      if (!r || r.error || !r.engine) {
        this.end(STATUS.mate, this.color);
        return;
      }
      const m = this.pos.legal.find((x) => x.n === r.engine) || this.pos.legal[0];
      await this.applyMove(m, me);
    }
    async onUserMove(u) {
      if (!this.playing() || this.turnColor !== this.color || this.thinking) return;
      const from = parseInt(u.slice(0, 2), 10), to = parseInt(u.slice(2, 4), 10);
      const cand = this.pos.legal.filter((m) => m.from === from && m.to === to);
      if (!cand.length) {
        this.deliver("reload", void 0);
        return;
      }
      await this.applyMove(cand[0], this.color);
      this.engineTurn();
    }
    onFlag(color) {
      if (!this.clock || !this.playing()) return;
      const left = this.clock[color] - (this.clock.running && this.turnColor === color ? (Date.now() - this.clock.last) / 1e3 : 0);
      if (left <= 0.5) this.end(STATUS.outoftime, other(color));
    }
    async onDrawOffer() {
      if (!this.playing()) return;
      this.offeredDrawAtPly = this.ply;
      const probe = await this.engine.ask(this.moves, 1e3, this.startFen, 8, false);
      const sc = probe && !probe.error ? (probe.turn === "w" ? 1 : -1) * probe.score / 100 : 0;
      const engineView = this.color === "white" ? -sc : sc;
      if (this.ply >= 30 && engineView <= 0.25) this.end(STATUS.draw);
      else this.deliver("drawOffer", void 0);
    }
    async onTakeback() {
      if (!this.playing() || this.thinking || this.moves.length < 1) return;
      const toMove = (n) => (this.plyBase + n) % 2 === 0 ? "white" : "black";
      do {
        this.moves.pop();
        this.steps.pop();
      } while (this.moves.length && toMove(this.moves.length) !== this.color);
      this.pos = await this.rules.ask(this.moves, 0, this.startFen);
      if (this.clock) this.clock.last = Date.now();
      this.deliver("reload", void 0);
      if (this.turnColor !== this.color) this.engineTurn();
    }
    onRematch() {
      const s = Object.assign({}, this.s, { color: other(this.color) });
      try {
        sessionStorage.setItem("play.autostart", JSON.stringify(s));
      } catch (e) {
      }
      this.deliver("rematchTaken", "next");
      setTimeout(() => location.reload(), 300);
    }
  };
  var current = null;
  var origAjax = import_jquery.default.ajax;
  import_jquery.default.ajax = function(a, b) {
    const o = typeof a === "string" ? Object.assign({}, b, { url: a }) : a;
    if (o && o.url === "/local/round" && current) {
      const dfd = import_jquery.default.Deferred();
      const data = current.snapshot();
      setTimeout(() => {
        if (o.success) o.success(data);
        dfd.resolve(data);
      }, 0);
      return dfd.promise();
    }
    return origAjax.apply(this, arguments);
  };
  function el(sel) {
    return document.querySelector(sel);
  }
  async function startGame(s) {
    saveSettings(s);
    const g = new LocalGame(s);
    current = g;
    window.lidraughtsGame = g;
    await g.init();
    document.body.classList.add("playing");
    el("#setup").style.display = "none";
    el("#round-main").style.display = "";
    const data = g.snapshot();
    const li5 = window.lidraughts;
    li5.socket.getVersion = () => 0;
    const element = el(".round__app");
    const api = app({
      data,
      userId: void 0,
      socketSend: g.send,
      onChange: () => {
      },
      element,
      crosstableEl: document.createElement("div"),
      i18n: window.lidraughtsI18n,
      chat: void 0
    });
    g.api = api;
    window.lidraughtsRound = api;
    el("#game-info").innerHTML = '<div class="header"><span class="setup">' + g.v.label + ' \xB7 casual</span></div><div class="infos">Opponent: ' + (g.v.engineName || "Frisian engine") + ', search depth ' + s.depth + " (up to " + s.seconds + " s per move)<br>" + (s.clockMinutes ? "Clock: " + s.clockMinutes + "+" + s.clockInc : "No clock") + (g.startFen ? "<br>Opening: random book position" : "") + "</div>";
    setTimeout(() => g.engineTurn(), 700);
  }
  function buildSetup(s) {
    const box = el("#setup");
    const depths = [5, 8, 10, 12, 15, 20];
    const sel = (id, opts, cur2) => '<select id="' + id + '">' + opts.map((o) => '<option value="' + o[0] + '"' + (o[0] === cur2 ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select>";
    box.innerHTML = '<h2>Play with the computer</h2><div class="form3"><div class="form-group"><label class="form-label">Game</label><div class="color-submits" id="variants">' + Object.keys(VARIANTS).map((k) => '<button type="button" class="button' + (k === s.variant ? " active" : "") + '" data-variant="' + k + '">' + VARIANTS[k].label + "</button>").join("") + '</div><p id="variant-note" style="margin:8px 0 0;opacity:.8"></p></div><div class="form-group"><label class="form-label">Strength (search depth)</label><div class="levels" id="levels">' + depths.map((d) => '<button type="button" class="button' + (d === s.depth ? " active" : "") + '" data-depth="' + d + '">' + d + "</button>").join("") + '</div></div><div class="form-group"><label class="form-label" for="seconds">Maximum thinking time per move</label>' + sel("seconds", [["2", "2 seconds"], ["5", "5 seconds"], ["10", "10 seconds"], ["30", "30 seconds"]], String(s.seconds)) + '</div><div class="form-group"><label class="form-label" for="clock">Time control</label>' + sel("clock", [["0+0", "Unlimited"], ["3+2", "3+2"], ["5+3", "5+3"], ["10+5", "10+5"], ["15+10", "15+10"], ["30+0", "30+0"]], s.clockMinutes + "+" + s.clockInc) + '</div><div class="form-group"><label class="form-label">Play as</label><div class="color-submits" id="colors">' + ["white", "random", "black"].map((c) => '<button type="button" class="button' + (c === s.color ? " active" : "") + '" data-color="' + c + '">' + c[0].toUpperCase() + c.slice(1) + "</button>").join("") + '</div></div><div class="form-group"><label><input type="checkbox" id="book"' + (s.book ? " checked" : "") + `> Use the engine's opening book</label></div><div class="form-group"><label><input type="checkbox" id="randombook"` + (s.randomBook ? " checked" : "") + '> Play from a random book position</label></div><div class="form-actions"><button id="start" type="button" class="button button-green">Play</button></div></div>';
    const cur = Object.assign({}, s);
    box.querySelectorAll("#levels button").forEach((b) => b.onclick = () => {
      cur.depth = +b.dataset.depth;
      box.querySelectorAll("#levels button").forEach((x) => x.classList.toggle("active", x === b));
    });
    box.querySelectorAll("#colors button").forEach((b) => b.onclick = () => {
      cur.color = b.dataset.color;
      box.querySelectorAll("#colors button").forEach((x) => x.classList.toggle("active", x === b));
    });
    const syncVariant = () => {
      const v = VARIANTS[cur.variant];
      el("#variant-note").textContent = v.note || "";
      ["#book", "#randombook"].forEach((sel2) => {
        const lab = el(sel2).closest(".form-group");
        lab.style.display = v.book ? "" : "none";
      });
    };
    box.querySelectorAll("#variants button").forEach((b) => b.onclick = () => {
      cur.variant = b.dataset.variant;
      box.querySelectorAll("#variants button").forEach((x) => x.classList.toggle("active", x === b));
      syncVariant();
    });
    syncVariant();
    el("#start").onclick = () => {
      cur.seconds = +el("#seconds").value;
      const [m, i] = el("#clock").value.split("+").map(Number);
      cur.clockMinutes = m;
      cur.clockInc = i;
      cur.book = el("#book").checked;
      cur.randomBook = el("#randombook").checked;
      startGame(cur);
    };
  }
  function boot() {
    let auto = null;
    try {
      const t = sessionStorage.getItem("play.autostart");
      if (t) {
        auto = JSON.parse(t);
        sessionStorage.removeItem("play.autostart");
      }
    } catch (e) {
    }
    buildSetup(auto || loadSettings());
    el("#round-main").style.display = "none";
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="/?hook_like"], a[href="/"]');
      if (a) {
        e.preventDefault();
        location.reload();
      }
      const an = current && e.target.closest('a[href^="/' + current.id + '"]');
      if (an && current) {
        e.preventDefault();
        let pdn = '[GameType "40"]\n' + (current.v.id === "malay" ? '[Variant "Malay"]\n' : current.v.id === "8" ? '[Variant "8x8"]\n' : "");
        if (current.startFen) pdn += '[FEN "' + current.startFen + '"]\n';
        pdn += "\n";
        current.moves.forEach((m, i) => {
          pdn += (i % 2 === (current.plyBase ? 1 : 0) ? ((i + current.plyBase) / 2 + 1 | 0) + ". " : "") + m + " ";
        });
        const url = "../analysis/" + (current.v.id === "12" ? "?variant=12" : current.v.id === "malay" ? "?variant=malay" : current.v.id === "8" ? "?variant=8" : "") + "#pdn=" + encodeURIComponent(pdn);
        let w = null;
        try {
          w = window.open(url, "_blank");
        } catch (err) {
          w = null;
        }
        if (!w) location.href = url;
      }
    });
    if (auto) startGame(auto);
  }
  window.lidraughtsPlay = { boot };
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
