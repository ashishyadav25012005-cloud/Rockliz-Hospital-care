function Ag(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var Kr = { exports: {} }, tt = {};
var jh;
function Dg() {
  if (jh) return tt;
  jh = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), f = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), g = /* @__PURE__ */ Symbol.for("react.consumer"), O = /* @__PURE__ */ Symbol.for("react.context"), A = /* @__PURE__ */ Symbol.for("react.forward_ref"), R = /* @__PURE__ */ Symbol.for("react.suspense"), U = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), H = /* @__PURE__ */ Symbol.for("react.view_transition"), j = Symbol.iterator;
  function V(E) {
    return E === null || typeof E != "object" ? null : (E = j && E[j] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var w = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, x = Object.assign, $ = {};
  function F(E, B, Z) {
    this.props = E, this.context = B, this.refs = $, this.updater = Z || w;
  }
  F.prototype.isReactComponent = {}, F.prototype.setState = function(E, B) {
    if (typeof E != "object" && typeof E != "function" && E != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, E, B, "setState");
  }, F.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function at() {
  }
  at.prototype = F.prototype;
  function Ct(E, B, Z) {
    this.props = E, this.context = B, this.refs = $, this.updater = Z || w;
  }
  var Tt = Ct.prototype = new at();
  Tt.constructor = Ct, x(Tt, F.prototype), Tt.isPureReactComponent = !0;
  var Ut = Array.isArray;
  function I() {
  }
  var ut = { H: null, A: null, T: null, S: null }, ee = Object.prototype.hasOwnProperty;
  function le(E, B, Z) {
    var K = Z.ref;
    return {
      $$typeof: c,
      type: E,
      key: B,
      ref: K !== void 0 ? K : null,
      props: Z
    };
  }
  function re(E, B) {
    return le(E.type, B, E.props);
  }
  function ne(E) {
    return typeof E == "object" && E !== null && E.$$typeof === c;
  }
  function Le(E) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(Z) {
      return B[Z];
    });
  }
  var $e = /\/+/g;
  function Bt(E, B) {
    return typeof E == "object" && E !== null && E.key != null ? Le("" + E.key) : B.toString(36);
  }
  function Y(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (typeof E.status == "string" ? E.then(I, I) : (E.status = "pending", E.then(
          function(B) {
            E.status === "pending" && (E.status = "fulfilled", E.value = B);
          },
          function(B) {
            E.status === "pending" && (E.status = "rejected", E.reason = B);
          }
        )), E.status) {
          case "fulfilled":
            return E.value;
          case "rejected":
            throw E.reason;
        }
    }
    throw E;
  }
  function W(E, B, Z, K, st) {
    var mt = typeof E;
    (mt === "undefined" || mt === "boolean") && (E = null);
    var ht = !1;
    if (E === null) ht = !0;
    else
      switch (mt) {
        case "bigint":
        case "string":
        case "number":
          ht = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case c:
            case o:
              ht = !0;
              break;
            case _:
              return ht = E._init, W(
                ht(E._payload),
                B,
                Z,
                K,
                st
              );
          }
      }
    if (ht)
      return st = st(E), ht = K === "" ? "." + Bt(E, 0) : K, Ut(st) ? (Z = "", ht != null && (Z = ht.replace($e, "$&/") + "/"), W(st, B, Z, "", function(ol) {
        return ol;
      })) : st != null && (ne(st) && (st = re(
        st,
        Z + (st.key == null || E && E.key === st.key ? "" : ("" + st.key).replace(
          $e,
          "$&/"
        ) + "/") + ht
      )), B.push(st)), 1;
    ht = 0;
    var X = K === "" ? "." : K + ":";
    if (Ut(E))
      for (var P = 0; P < E.length; P++)
        K = E[P], mt = X + Bt(K, P), ht += W(
          K,
          B,
          Z,
          mt,
          st
        );
    else if (P = V(E), typeof P == "function")
      for (E = P.call(E), P = 0; !(K = E.next()).done; )
        K = K.value, mt = X + Bt(K, P++), ht += W(
          K,
          B,
          Z,
          mt,
          st
        );
    else if (mt === "object") {
      if (typeof E.then == "function")
        return W(
          Y(E),
          B,
          Z,
          K,
          st
        );
      throw B = String(E), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ht;
  }
  function k(E, B, Z) {
    if (E == null) return E;
    var K = [], st = 0;
    return W(E, K, "", "", function(mt) {
      return B.call(Z, mt, st++);
    }), K;
  }
  function Nt(E) {
    if (E._status === -1) {
      var B = E._result, Z = B();
      Z.then(
        function(K) {
          (E._status === 0 || E._status === -1) && (E._status = 1, E._result = K, Z.status === void 0 && (Z.status = "fulfilled", Z.value = K));
        },
        function(K) {
          (E._status === 0 || E._status === -1) && (E._status = 2, E._result = K, Z.status === void 0 && (Z.status = "rejected", Z.reason = K));
        }
      ), E._status === -1 && (E._status = 0, E._result = Z);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var yt = typeof reportError == "function" ? reportError : function(E) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof E == "object" && E !== null && typeof E.message == "string" ? String(E.message) : String(E),
        error: E
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", E);
      return;
    }
    console.error(E);
  };
  function we(E) {
    var B = ut.T, Z = {};
    Z.types = B !== null ? B.types : null, ut.T = Z;
    try {
      var K = E(), st = ut.S;
      st !== null && st(Z, K), typeof K == "object" && K !== null && typeof K.then == "function" && K.then(I, yt);
    } catch (mt) {
      yt(mt);
    } finally {
      B !== null && Z.types !== null && (B.types = Z.types), ut.T = B;
    }
  }
  function rl(E) {
    var B = ut.T;
    if (B !== null) {
      var Z = B.types;
      Z === null ? B.types = [E] : Z.indexOf(E) === -1 && Z.push(E);
    } else we(rl.bind(null, E));
  }
  var aa = {
    map: k,
    forEach: function(E, B, Z) {
      k(
        E,
        function() {
          B.apply(this, arguments);
        },
        Z
      );
    },
    count: function(E) {
      var B = 0;
      return k(E, function() {
        B++;
      }), B;
    },
    toArray: function(E) {
      return k(E, function(B) {
        return B;
      }) || [];
    },
    only: function(E) {
      if (!ne(E))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return E;
    }
  };
  return tt.Activity = v, tt.Children = aa, tt.Component = F, tt.Fragment = s, tt.Profiler = d, tt.PureComponent = Ct, tt.StrictMode = f, tt.Suspense = R, tt.ViewTransition = H, tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ut, tt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(E) {
      return ut.H.useMemoCache(E);
    }
  }, tt.addTransitionType = rl, tt.cache = function(E) {
    return function() {
      return E.apply(null, arguments);
    };
  }, tt.cacheSignal = function() {
    return null;
  }, tt.cloneElement = function(E, B, Z) {
    if (E == null)
      throw Error(
        "The argument must be a React element, but you passed " + E + "."
      );
    var K = x({}, E.props), st = E.key;
    if (B != null)
      for (mt in B.key !== void 0 && (st = "" + B.key), B)
        !ee.call(B, mt) || mt === "key" || mt === "__self" || mt === "__source" || mt === "ref" && B.ref === void 0 || (K[mt] = B[mt]);
    var mt = arguments.length - 2;
    if (mt === 1) K.children = Z;
    else if (1 < mt) {
      for (var ht = Array(mt), X = 0; X < mt; X++)
        ht[X] = arguments[X + 2];
      K.children = ht;
    }
    return le(E.type, st, K);
  }, tt.createContext = function(E) {
    return E = {
      $$typeof: O,
      _currentValue: E,
      _currentValue2: E,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, E.Provider = E, E.Consumer = {
      $$typeof: g,
      _context: E
    }, E;
  }, tt.createElement = function(E, B, Z) {
    var K, st = {}, mt = null;
    if (B != null)
      for (K in B.key !== void 0 && (mt = "" + B.key), B)
        ee.call(B, K) && K !== "key" && K !== "__self" && K !== "__source" && (st[K] = B[K]);
    var ht = arguments.length - 2;
    if (ht === 1) st.children = Z;
    else if (1 < ht) {
      for (var X = Array(ht), P = 0; P < ht; P++)
        X[P] = arguments[P + 2];
      st.children = X;
    }
    if (E && E.defaultProps)
      for (K in ht = E.defaultProps, ht)
        st[K] === void 0 && (st[K] = ht[K]);
    return le(E, mt, st);
  }, tt.createRef = function() {
    return { current: null };
  }, tt.forwardRef = function(E) {
    return { $$typeof: A, render: E };
  }, tt.isValidElement = ne, tt.lazy = function(E) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: E },
      _init: Nt
    };
  }, tt.memo = function(E, B) {
    return {
      $$typeof: U,
      type: E,
      compare: B === void 0 ? null : B
    };
  }, tt.startTransition = we, tt.unstable_useCacheRefresh = function() {
    return ut.H.useCacheRefresh();
  }, tt.use = function(E) {
    return ut.H.use(E);
  }, tt.useActionState = function(E, B, Z) {
    return ut.H.useActionState(E, B, Z);
  }, tt.useCallback = function(E, B) {
    return ut.H.useCallback(E, B);
  }, tt.useContext = function(E) {
    return ut.H.useContext(E);
  }, tt.useDebugValue = function() {
  }, tt.useDeferredValue = function(E, B) {
    return ut.H.useDeferredValue(E, B);
  }, tt.useEffect = function(E, B) {
    return ut.H.useEffect(E, B);
  }, tt.useEffectEvent = function(E) {
    return ut.H.useEffectEvent(E);
  }, tt.useId = function() {
    return ut.H.useId();
  }, tt.useImperativeHandle = function(E, B, Z) {
    return ut.H.useImperativeHandle(E, B, Z);
  }, tt.useInsertionEffect = function(E, B) {
    return ut.H.useInsertionEffect(E, B);
  }, tt.useLayoutEffect = function(E, B) {
    return ut.H.useLayoutEffect(E, B);
  }, tt.useMemo = function(E, B) {
    return ut.H.useMemo(E, B);
  }, tt.useOptimistic = function(E, B) {
    return ut.H.useOptimistic(E, B);
  }, tt.useReducer = function(E, B, Z) {
    return ut.H.useReducer(E, B, Z);
  }, tt.useRef = function(E) {
    return ut.H.useRef(E);
  }, tt.useState = function(E) {
    return ut.H.useState(E);
  }, tt.useSyncExternalStore = function(E, B, Z) {
    return ut.H.useSyncExternalStore(
      E,
      B,
      Z
    );
  }, tt.useTransition = function() {
    return ut.H.useTransition();
  }, tt.version = "19.3.1", tt;
}
var Xh;
function uo() {
  return Xh || (Xh = 1, Kr.exports = Dg()), Kr.exports;
}
var C = uo();
const h = /* @__PURE__ */ Ag(C);
var Jr = { exports: {} }, pu = {}, $r = { exports: {} }, Fr = {};
var Qh;
function Mg() {
  return Qh || (Qh = 1, (function(c) {
    function o(Y, W) {
      var k = Y.length;
      Y.push(W);
      t: for (; 0 < k; ) {
        var Nt = k - 1 >>> 1, yt = Y[Nt];
        if (0 < d(yt, W))
          Y[Nt] = W, Y[k] = yt, k = Nt;
        else break t;
      }
    }
    function s(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function f(Y) {
      if (Y.length === 0) return null;
      var W = Y[0], k = Y.pop();
      if (k !== W) {
        Y[0] = k;
        t: for (var Nt = 0, yt = Y.length, we = yt >>> 1; Nt < we; ) {
          var rl = 2 * (Nt + 1) - 1, aa = Y[rl], E = rl + 1, B = Y[E];
          if (0 > d(aa, k))
            E < yt && 0 > d(B, aa) ? (Y[Nt] = B, Y[E] = k, Nt = E) : (Y[Nt] = aa, Y[rl] = k, Nt = rl);
          else if (E < yt && 0 > d(B, k))
            Y[Nt] = B, Y[E] = k, Nt = E;
          else break t;
        }
      }
      return W;
    }
    function d(Y, W) {
      var k = Y.sortIndex - W.sortIndex;
      return k !== 0 ? k : Y.id - W.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var g = performance;
      c.unstable_now = function() {
        return g.now();
      };
    } else {
      var O = Date, A = O.now();
      c.unstable_now = function() {
        return O.now() - A;
      };
    }
    var R = [], U = [], _ = 1, v = null, H = 3, j = !1, V = !1, w = !1, x = !1, $ = typeof setTimeout == "function" ? setTimeout : null, F = typeof clearTimeout == "function" ? clearTimeout : null, at = typeof setImmediate < "u" ? setImmediate : null;
    function Ct(Y) {
      for (var W = s(U); W !== null; ) {
        if (W.callback === null) f(U);
        else if (W.startTime <= Y)
          f(U), W.sortIndex = W.expirationTime, o(R, W);
        else break;
        W = s(U);
      }
    }
    function Tt(Y) {
      if (w = !1, Ct(Y), !V)
        if (s(R) !== null)
          V = !0, Ut || (Ut = !0, ne());
        else {
          var W = s(U);
          W !== null && Bt(Tt, W.startTime - Y);
        }
    }
    var Ut = !1, I = -1, ut = 5, ee = -1;
    function le() {
      return x ? !0 : !(c.unstable_now() - ee < ut);
    }
    function re() {
      if (x = !1, Ut) {
        var Y = c.unstable_now();
        ee = Y;
        var W = !0;
        try {
          t: {
            V = !1, w && (w = !1, F(I), I = -1), j = !0;
            var k = H;
            try {
              e: {
                for (Ct(Y), v = s(R); v !== null && !(v.expirationTime > Y && le()); ) {
                  var Nt = v.callback;
                  if (typeof Nt == "function") {
                    v.callback = null, H = v.priorityLevel;
                    var yt = Nt(
                      v.expirationTime <= Y
                    );
                    if (Y = c.unstable_now(), typeof yt == "function") {
                      v.callback = yt, Ct(Y), W = !0;
                      break e;
                    }
                    v === s(R) && f(R), Ct(Y);
                  } else f(R);
                  v = s(R);
                }
                if (v !== null) W = !0;
                else {
                  var we = s(U);
                  we !== null && Bt(
                    Tt,
                    we.startTime - Y
                  ), W = !1;
                }
              }
              break t;
            } finally {
              v = null, H = k, j = !1;
            }
            W = void 0;
          }
        } finally {
          W ? ne() : Ut = !1;
        }
      }
    }
    var ne;
    if (typeof at == "function")
      ne = function() {
        at(re);
      };
    else if (typeof MessageChannel < "u") {
      var Le = new MessageChannel(), $e = Le.port2;
      Le.port1.onmessage = re, ne = function() {
        $e.postMessage(null);
      };
    } else
      ne = function() {
        $(re, 0);
      };
    function Bt(Y, W) {
      I = $(function() {
        Y(c.unstable_now());
      }, W);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, c.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ut = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return H;
    }, c.unstable_next = function(Y) {
      switch (H) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = H;
      }
      var k = H;
      H = W;
      try {
        return Y();
      } finally {
        H = k;
      }
    }, c.unstable_requestPaint = function() {
      x = !0;
    }, c.unstable_runWithPriority = function(Y, W) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var k = H;
      H = Y;
      try {
        return W();
      } finally {
        H = k;
      }
    }, c.unstable_scheduleCallback = function(Y, W, k) {
      var Nt = c.unstable_now();
      switch (typeof k == "object" && k !== null ? (k = k.delay, k = typeof k == "number" && 0 < k ? Nt + k : Nt) : k = Nt, Y) {
        case 1:
          var yt = -1;
          break;
        case 2:
          yt = 250;
          break;
        case 5:
          yt = 1073741823;
          break;
        case 4:
          yt = 1e4;
          break;
        default:
          yt = 5e3;
      }
      return yt = k + yt, Y = {
        id: _++,
        callback: W,
        priorityLevel: Y,
        startTime: k,
        expirationTime: yt,
        sortIndex: -1
      }, k > Nt ? (Y.sortIndex = k, o(U, Y), s(R) === null && Y === s(U) && (w ? (F(I), I = -1) : w = !0, Bt(Tt, k - Nt))) : (Y.sortIndex = yt, o(R, Y), V || j || (V = !0, Ut || (Ut = !0, ne()))), Y;
    }, c.unstable_shouldYield = le, c.unstable_wrapCallback = function(Y) {
      var W = H;
      return function() {
        var k = H;
        H = W;
        try {
          return Y.apply(this, arguments);
        } finally {
          H = k;
        }
      };
    };
  })(Fr)), Fr;
}
var Vh;
function Ug() {
  return Vh || (Vh = 1, $r.exports = Mg()), $r.exports;
}
var Wr = { exports: {} }, te = {};
var Zh;
function Hg() {
  if (Zh) return te;
  Zh = 1;
  var c = uo();
  function o(_) {
    var v = "https://react.dev/errors/" + _;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var H = 2; H < arguments.length; H++)
        v += "&args[]=" + encodeURIComponent(arguments[H]);
    }
    return "Minified React error #" + _ + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var f = {
    d: {
      f: s,
      r: function() {
        throw Error(o(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, d = /* @__PURE__ */ Symbol.for("react.portal"), g = /* @__PURE__ */ Symbol.for("react.recoverable"), O = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function A(_, v, H) {
    var j = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: j == null ? null : j === O ? O : "" + j,
      children: _,
      containerInfo: v,
      implementation: H
    };
  }
  var R = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function U(_, v) {
    if (_ === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return te.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, te.browser = function(_) {
    return { $$typeof: g, _reason: _ };
  }, te.createPortal = function(_, v) {
    var H = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(o(299));
    return A(_, v, null, H);
  }, te.flushSync = function(_) {
    var v = R.T, H = f.p;
    try {
      if (R.T = null, f.p = 2, _) return _();
    } finally {
      R.T = v, f.p = H, f.d.f();
    }
  }, te.preconnect = function(_, v) {
    typeof _ == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, f.d.C(_, v));
  }, te.prefetchDNS = function(_) {
    typeof _ == "string" && f.d.D(_);
  }, te.preinit = function(_, v) {
    if (typeof _ == "string" && v && typeof v.as == "string") {
      var H = v.as, j = U(H, v.crossOrigin), V = typeof v.integrity == "string" ? v.integrity : void 0, w = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      H === "style" ? f.d.S(
        _,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: j,
          integrity: V,
          fetchPriority: w
        }
      ) : H === "script" && f.d.X(_, {
        crossOrigin: j,
        integrity: V,
        fetchPriority: w,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, te.preinitModule = function(_, v) {
    if (typeof _ == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var H = U(
            v.as,
            v.crossOrigin
          );
          f.d.M(_, {
            crossOrigin: H,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && f.d.M(_);
  }, te.preload = function(_, v) {
    if (typeof _ == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var H = v.as, j = U(H, v.crossOrigin);
      f.d.L(_, H, {
        crossOrigin: j,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, te.preloadModule = function(_, v) {
    if (typeof _ == "string")
      if (v) {
        var H = U(v.as, v.crossOrigin);
        f.d.m(_, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: H,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else f.d.m(_);
  }, te.requestFormReset = function(_) {
    f.d.r(_);
  }, te.unstable_batchedUpdates = function(_, v) {
    return _(v);
  }, te.useFormState = function(_, v, H) {
    return R.H.useFormState(_, v, H);
  }, te.useFormStatus = function() {
    return R.H.useHostTransitionStatus();
  }, te.version = "19.3.1", te;
}
var Kh;
function xg() {
  if (Kh) return Wr.exports;
  Kh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (o) {
        console.error(o);
      }
  }
  return c(), Wr.exports = Hg(), Wr.exports;
}
var Jh;
function Bg() {
  if (Jh) return pu;
  Jh = 1;
  var c = Ug(), o = uo(), s = xg();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function g(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function O(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function A(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function R(t) {
    if (g(t) !== t)
      throw Error(f(188));
  }
  function U(t) {
    var e = t.alternate;
    if (!e) {
      if (e = g(t), e === null) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return R(n), t;
          if (u === a) return R(n), e;
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, r = n.child; r; ) {
          if (r === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (r === a) {
            i = !0, a = n, l = u;
            break;
          }
          r = r.sibling;
        }
        if (!i) {
          for (r = u.child; r; ) {
            if (r === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (r === a) {
              i = !0, a = u, l = n;
              break;
            }
            r = r.sibling;
          }
          if (!i) throw Error(f(189));
        }
      }
      if (l.alternate !== a) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
  }
  function _(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = _(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function v(t, e, l, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && v(
        t.child,
        e,
        l,
        a,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function H(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function j(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function V(t) {
    var e = [null, null], l = H(t);
    return l === null || w(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function w(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && w(
        t,
        e,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function x(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var $ = null, F = null;
  function at(t, e, l) {
    return t === l ? !0 : t === e ? ($ = t, !0) : !1;
  }
  function Ct(t, e, l) {
    return t === l ? (F = t, !1) : t === e ? (F !== null && ($ = t), !0) : !1;
  }
  function Tt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Ut(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var u = e; u; u = l(u)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var I = Object.assign, ut = /* @__PURE__ */ Symbol.for("react.element"), ee = /* @__PURE__ */ Symbol.for("react.transitional.element"), le = /* @__PURE__ */ Symbol.for("react.portal"), re = /* @__PURE__ */ Symbol.for("react.fragment"), ne = /* @__PURE__ */ Symbol.for("react.strict_mode"), Le = /* @__PURE__ */ Symbol.for("react.profiler"), $e = /* @__PURE__ */ Symbol.for("react.consumer"), Bt = /* @__PURE__ */ Symbol.for("react.context"), Y = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), k = /* @__PURE__ */ Symbol.for("react.suspense_list"), Nt = /* @__PURE__ */ Symbol.for("react.memo"), yt = /* @__PURE__ */ Symbol.for("react.lazy"), we = /* @__PURE__ */ Symbol.for("react.activity"), rl = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), aa = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), E = /* @__PURE__ */ Symbol.for("react.view_transition"), B = /* @__PURE__ */ Symbol.for("react.recoverable"), Z = Symbol.iterator;
  function K(t) {
    return t === null || typeof t != "object" ? null : (t = Z && t[Z] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var st = /* @__PURE__ */ Symbol.for("react.client.reference");
  function mt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === st ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case re:
        return "Fragment";
      case Le:
        return "Profiler";
      case ne:
        return "StrictMode";
      case W:
        return "Suspense";
      case k:
        return "SuspenseList";
      case we:
        return "Activity";
      case E:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case le:
          return "Portal";
        case Bt:
          return t.displayName || "Context";
        case $e:
          return (t._context.displayName || "Context") + ".Consumer";
        case Y:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Nt:
          return e = t.displayName || null, e !== null ? e : mt(t.type) || "Memo";
        case yt:
          e = t._payload, t = t._init;
          try {
            return mt(t(e));
          } catch {
          }
      }
    return null;
  }
  var ht = Array.isArray, X = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, P = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ol = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, oc = [], Da = -1;
  function Fe(t) {
    return { current: t };
  }
  function Jt(t) {
    0 > Da || (t.current = oc[Da], oc[Da] = null, Da--);
  }
  function zt(t, e) {
    Da++, oc[Da] = t.current, t.current = e;
  }
  var We = Fe(null), zn = Fe(null), Cl = Fe(null), Ou = Fe(null);
  function zu(t, e) {
    switch (zt(Cl, e), zt(zn, t), zt(We, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Wd(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Wd(e), t = kd(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Jt(We), zt(We, t);
  }
  function Ma() {
    Jt(We), Jt(zn), Jt(Cl);
  }
  function sc(t) {
    var e = t.memoizedState;
    e !== null && (pn._currentValue = e.memoizedState, zt(Ou, t)), e = We.current;
    var l = kd(e, t.type);
    e !== l && (zt(zn, t), zt(We, l));
  }
  function Ru(t) {
    zn.current === t && (Jt(We), Jt(zn)), Ou.current === t && (Jt(Ou), pn._currentValue = ol);
  }
  var mc, go;
  function Al(t) {
    if (mc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        mc = e && e[1] || "", go = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + mc + t + go;
  }
  var dc = !1;
  function hc(t, e) {
    if (!t || dc) return "";
    dc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var M = function() {
                throw Error();
              };
              if (Object.defineProperty(M.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(M, []);
                } catch (q) {
                  var p = q;
                }
                Reflect.construct(t, [], M);
              } else {
                try {
                  M.call();
                } catch (q) {
                  p = q;
                }
                M = !1;
                try {
                  var N = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), M = !0, new t();
                } finally {
                  M && (N !== void 0 ? Object.defineProperty(t.prototype, "props", N) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (q) {
                p = q;
              }
              (M = t()) && typeof M.catch == "function" && M.catch(function() {
              });
            }
          } catch (q) {
            if (q && p && typeof q.stack == "string")
              return [q.stack, p.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), i = u[0], r = u[1];
      if (i && r) {
        var m = i.split(`
`), b = r.split(`
`);
        for (n = a = 0; a < m.length && !m[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < b.length && !b[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === m.length || n === b.length)
          for (a = m.length - 1, n = b.length - 1; 1 <= a && 0 <= n && m[a] !== b[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (m[a] !== b[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || m[a] !== b[n]) {
                  var z = `
` + m[a].replace(" at new ", " at ");
                  return t.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", t.displayName)), z;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      dc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Al(l) : "";
  }
  function Hv(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Al(t.type);
      case 16:
        return Al("Lazy");
      case 13:
        return t.child !== e && e !== null ? Al("Suspense Fallback") : Al("Suspense");
      case 19:
        return Al("SuspenseList");
      case 0:
      case 15:
        return hc(t.type, !1);
      case 11:
        return hc(t.type.render, !1);
      case 1:
        return hc(t.type, !0);
      case 31:
        return Al("Activity");
      case 30:
        return Al("ViewTransition");
      default:
        return "";
    }
  }
  function Eo(t) {
    try {
      var e = "", l = null;
      do
        e += Hv(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var vc = Object.prototype.hasOwnProperty, yc = c.unstable_scheduleCallback, gc = c.unstable_cancelCallback, xv = c.unstable_shouldYield, Bv = c.unstable_requestPaint, ye = c.unstable_now, Yv = c.unstable_getCurrentPriorityLevel, po = c.unstable_ImmediatePriority, So = c.unstable_UserBlockingPriority, _u = c.unstable_NormalPriority, qv = c.unstable_LowPriority, bo = c.unstable_IdlePriority, Lv = c.log, wv = c.unstable_setDisableYieldValue, Rn = null, ge = null;
  function Dl(t) {
    if (typeof Lv == "function" && wv(t), ge && typeof ge.setStrictMode == "function")
      try {
        ge.setStrictMode(Rn, t);
      } catch {
      }
  }
  var Ee = Math.clz32 ? Math.clz32 : Xv, Gv = Math.log, jv = Math.LN2;
  function Xv(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Gv(t) / jv | 0) | 0;
  }
  var Cu = 256, Au = 262144, Du = 4194304;
  function na(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Mu(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var r = a & 134217727;
    return r !== 0 ? (a = r & ~u, a !== 0 ? n = na(a) : (i &= r, i !== 0 ? n = na(i) : l || (l = r & ~t, l !== 0 && (n = na(l))))) : (r = a & ~u, r !== 0 ? n = na(r) : i !== 0 ? n = na(i) : l || (l = a & ~t, l !== 0 && (n = na(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function _n(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function To(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Ee(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function Qv(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function No() {
    var t = Du;
    return Du <<= 1, (Du & 62914560) === 0 && (Du = 4194304), t;
  }
  function Ec(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Cn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Vv(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var r = t.entanglements, m = t.expirationTimes, b = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var z = 31 - Ee(l), M = 1 << z;
      r[z] = 0, m[z] = -1;
      var p = b[z];
      if (p !== null)
        for (b[z] = null, z = 0; z < p.length; z++) {
          var N = p[z];
          N !== null && (N.lane &= -536870913);
        }
      l &= ~M;
    }
    a !== 0 && Oo(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function Oo(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ee(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function zo(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Ee(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function Ro(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : pc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function pc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Sc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function _o() {
    var t = P.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : xh(t.type));
  }
  function Co(t, e) {
    var l = P.p;
    try {
      return P.p = t, e();
    } finally {
      P.p = l;
    }
  }
  var sl = Math.random().toString(36).slice(2), $t = "__reactFiber$" + sl, oe = "__reactProps$" + sl, Ua = "__reactContainer$" + sl, Ao = "__reactEvents$" + sl, Zv = "__reactListeners$" + sl, Kv = "__reactHandles$" + sl, Do = "__reactResources$" + sl, An = "__reactMarker$" + sl, Uu = "__reactLoad$" + sl;
  function Hu(t) {
    delete t[$t], delete t[oe], delete t[Zv], delete t[Kv];
  }
  function ua(t) {
    var e;
    if (e = t[$t]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ua] || l[$t]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = hh(t); t !== null; ) {
            if (l = t[$t]) return l;
            t = hh(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Ha(t) {
    if (t = t[$t] || t[Ua]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Dn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function xa(t) {
    var e = t[Do];
    return e || (e = t[Do] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Qt(t) {
    t[An] = !0;
  }
  function Mo(t) {
    t[Uu] = void 0;
  }
  var Uo = /* @__PURE__ */ new Set(), Ho = {};
  function ia(t, e) {
    Ba(t, e), Ba(t + "Capture", e);
  }
  function Ba(t, e) {
    for (Ho[t] = e, t = 0; t < e.length; t++)
      Uo.add(e[t]);
  }
  var Jv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), xo = {}, Bo = {};
  function $v(t) {
    return vc.call(Bo, t) ? !0 : vc.call(xo, t) ? !1 : Jv.test(t) ? Bo[t] = !0 : (xo[t] = !0, !1);
  }
  var dt = !1;
  function Yo() {
    var t = dt;
    return dt = !1, t;
  }
  function xu(t, e, l) {
    if ($v(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Bu(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function ml(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, a);
    }
  }
  function pe(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function qo(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Fv(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          l = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(i) {
          l = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function bc(t) {
    if (!t._valueTracker) {
      var e = qo(t) ? "checked" : "value";
      t._valueTracker = Fv(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Lo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = qo(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var Wv = /[\n"\\]/g;
  function Ce(t) {
    return t.replace(
      Wv,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Tc(t, e, l, a, n, u, i, r) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + pe(e)) : t.value !== "" + pe(e) && (t.value = "" + pe(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? Nc(t, pe(t.value)) : Nc(t, pe(e)) : l != null ? Nc(t, pe(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? t.name = "" + pe(r) : t.removeAttribute("name");
  }
  function wo(t, e, l, a, n, u, i, r) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        bc(t);
        return;
      }
      l = l != null ? "" + pe(l) : "", e = e != null ? "" + pe(e) : l, r || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = r ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), bc(t);
  }
  function Nc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ya(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + pe(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Go(t, e, l) {
    if (e != null && (e = "" + pe(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + pe(l) : "";
  }
  function jo(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (ht(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = pe(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), bc(t);
  }
  function qa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var kv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Xo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || kv.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Qo(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", dt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Xo(t, n, a), dt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Xo(t, u, e[u]);
  }
  function Oc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Iv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Pv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Yu(t) {
    return Pv.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ke() {
  }
  var zc = null;
  function Rc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var La = null, wa = null;
  function Vo(t) {
    var e = Ha(t);
    if (e && (t = e.stateNode)) {
      var l = t[oe] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Tc(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Ce(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[oe] || null;
                if (!n) throw Error(f(90));
                Tc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && Lo(a);
          }
          break t;
        case "textarea":
          Go(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ya(t, !!l.multiple, e, !1);
      }
    }
  }
  var _c = !1;
  function Zo(t, e, l) {
    if (_c) return t(e, l);
    _c = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (_c = !1, (La !== null || wa !== null) && (Yi(), La && (e = La, t = wa, wa = La = null, Vo(e), t)))
        for (e = 0; e < t.length; e++) Vo(t[e]);
    }
  }
  function Mn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[oe] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        f(231, e, typeof l)
      );
    return l;
  }
  var dl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Cc = !1;
  if (dl)
    try {
      var Un = {};
      Object.defineProperty(Un, "passive", {
        get: function() {
          Cc = !0;
        }
      }), window.addEventListener("test", Un, Un), window.removeEventListener("test", Un, Un);
    } catch {
      Cc = !1;
    }
  var Ml = null, Ac = null, qu = null;
  function Ko() {
    if (qu) return qu;
    var t, e = Ac, l = e.length, a, n = "value" in Ml ? Ml.value : Ml.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return qu = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Lu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function wu() {
    return !0;
  }
  function Jo() {
    return !1;
  }
  function ue(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var r in t)
        t.hasOwnProperty(r) && (l = t[r], this[r] = l ? l(u) : u[r]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? wu : Jo, this.isPropagationStopped = Jo, this;
    }
    return I(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = wu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = wu);
      },
      persist: function() {
      },
      isPersistent: wu
    }), e;
  }
  var Ul = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Gu = ue(Ul), Hn = I({}, Ul, { view: 0, detail: 0 }), t0 = ue(Hn), Dc, Mc, xn, ju = I({}, Hn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Hc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== xn && (xn && t.type === "mousemove" ? (Dc = t.screenX - xn.screenX, Mc = t.screenY - xn.screenY) : Mc = Dc = 0, xn = t), Dc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Mc;
    }
  }), $o = ue(ju), e0 = I({}, ju, { dataTransfer: 0 }), l0 = ue(e0), a0 = I({}, Hn, { relatedTarget: 0 }), Uc = ue(a0), n0 = I({}, Ul, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), u0 = ue(n0), i0 = I({}, Ul, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), c0 = ue(i0), f0 = I({}, Ul, { data: 0 }), Fo = ue(f0), r0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, o0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, s0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function m0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = s0[t]) ? !!e[t] : !1;
  }
  function Hc() {
    return m0;
  }
  var d0 = I({}, Hn, {
    key: function(t) {
      if (t.key) {
        var e = r0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Lu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? o0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Hc,
    charCode: function(t) {
      return t.type === "keypress" ? Lu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Lu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), h0 = ue(d0), v0 = I({}, ju, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Wo = ue(v0), y0 = I({}, Ul, { submitter: 0 }), g0 = ue(y0), E0 = I({}, Hn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Hc
  }), p0 = ue(E0), S0 = I({}, Ul, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), b0 = ue(S0), T0 = I({}, ju, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), N0 = ue(T0), O0 = I({}, Ul, {
    newState: 0,
    oldState: 0,
    source: 0
  }), z0 = ue(O0), R0 = [9, 13, 27, 32], xc = dl && "CompositionEvent" in window, Bn = null;
  dl && "documentMode" in document && (Bn = document.documentMode);
  var _0 = dl && "TextEvent" in window && !Bn, ko = dl && (!xc || Bn && 8 < Bn && 11 >= Bn), Io = " ", Po = !1;
  function ts(t, e) {
    switch (t) {
      case "keyup":
        return R0.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function es(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ga = !1;
  function C0(t, e) {
    switch (t) {
      case "compositionend":
        return es(e);
      case "keypress":
        return e.which !== 32 ? null : (Po = !0, Io);
      case "textInput":
        return t = e.data, t === Io && Po ? null : t;
      default:
        return null;
    }
  }
  function A0(t, e) {
    if (Ga)
      return t === "compositionend" || !xc && ts(t, e) ? (t = Ko(), qu = Ac = Ml = null, Ga = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return ko && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var D0 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function ls(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!D0[t.type] : e === "textarea";
  }
  function as(t, e, l, a) {
    La ? wa ? wa.push(a) : wa = [a] : La = a, e = Xi(e, "onChange"), 0 < e.length && (l = new Gu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Yn = null, qn = null;
  function M0(t) {
    Vd(t, 0);
  }
  function Xu(t) {
    var e = Dn(t);
    if (Lo(e)) return t;
  }
  function ns(t, e) {
    if (t === "change") return e;
  }
  var us = !1;
  if (dl) {
    var Bc;
    if (dl) {
      var Yc = "oninput" in document;
      if (!Yc) {
        var is = document.createElement("div");
        is.setAttribute("oninput", "return;"), Yc = typeof is.oninput == "function";
      }
      Bc = Yc;
    } else Bc = !1;
    us = Bc && (!document.documentMode || 9 < document.documentMode);
  }
  function cs() {
    Yn && (Yn.detachEvent("onpropertychange", fs), qn = Yn = null);
  }
  function fs(t) {
    if (t.propertyName === "value" && Xu(qn)) {
      var e = [];
      as(
        e,
        qn,
        t,
        Rc(t)
      ), Zo(M0, e);
    }
  }
  function U0(t, e, l) {
    t === "focusin" ? (cs(), Yn = e, qn = l, Yn.attachEvent("onpropertychange", fs)) : t === "focusout" && cs();
  }
  function H0(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Xu(qn);
  }
  function x0(t, e) {
    if (t === "click") return Xu(e);
  }
  function B0(t, e) {
    if (t === "input" || t === "change")
      return Xu(e);
  }
  function Y0(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Se = typeof Object.is == "function" ? Object.is : Y0;
  function Ln(t, e) {
    if (Se(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!vc.call(e, n) || !Se(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function qc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function rs(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function os(t, e) {
    var l = rs(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = rs(l);
    }
  }
  function ss(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? ss(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function ms(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = qc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = qc(t.document);
    }
    return e;
  }
  function Lc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var q0 = dl && "documentMode" in document && 11 >= document.documentMode, ja = null, wc = null, wn = null, Gc = !1;
  function ds(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Gc || ja == null || ja !== qc(a) || (a = ja, "selectionStart" in a && Lc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), wn && Ln(wn, a) || (wn = a, a = Xi(wc, "onSelect"), 0 < a.length && (e = new Gu(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = ja)));
  }
  function ca(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Xa = {
    animationend: ca("Animation", "AnimationEnd"),
    animationiteration: ca("Animation", "AnimationIteration"),
    animationstart: ca("Animation", "AnimationStart"),
    transitionrun: ca("Transition", "TransitionRun"),
    transitionstart: ca("Transition", "TransitionStart"),
    transitioncancel: ca("Transition", "TransitionCancel"),
    transitionend: ca("Transition", "TransitionEnd")
  }, jc = {}, hs = {};
  dl && (hs = document.createElement("div").style, "AnimationEvent" in window || (delete Xa.animationend.animation, delete Xa.animationiteration.animation, delete Xa.animationstart.animation), "TransitionEvent" in window || delete Xa.transitionend.transition);
  function fa(t) {
    if (jc[t]) return jc[t];
    if (!Xa[t]) return t;
    var e = Xa[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in hs)
        return jc[t] = e[l];
    return t;
  }
  var vs = fa("animationend"), ys = fa("animationiteration"), gs = fa("animationstart"), L0 = fa("transitionrun"), w0 = fa("transitionstart"), G0 = fa("transitioncancel"), Es = fa("transitionend"), ps = /* @__PURE__ */ new Map(), Xc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Xc.push("scrollEnd");
  function Ge(t, e) {
    ps.set(t, e), ia(e, [t]);
  }
  var j0 = 0;
  function hl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ve.identifierPrefix;
    var l = j0++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function Ss(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = rn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = t[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function vl(t, e) {
    return t = Ss(t), e = Ss(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Qu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Ae = [], Qa = 0, Qc = 0;
  function Vu() {
    for (var t = Qa, e = Qc = Qa = 0; e < t; ) {
      var l = Ae[e];
      Ae[e++] = null;
      var a = Ae[e];
      Ae[e++] = null;
      var n = Ae[e];
      Ae[e++] = null;
      var u = Ae[e];
      if (Ae[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && bs(l, n, u);
    }
  }
  function Zu(t, e, l, a) {
    Ae[Qa++] = t, Ae[Qa++] = e, Ae[Qa++] = l, Ae[Qa++] = a, Qc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Vc(t, e, l, a) {
    return Zu(t, e, l, a), Ku(t);
  }
  function ra(t, e) {
    return Zu(t, null, null, e), Ku(t);
  }
  function bs(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - Ee(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Ku(t) {
    if (50 < cu)
      throw cu = 0, Bi = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Va = {};
  function X0(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function se(t, e, l, a) {
    return new X0(t, e, l, a);
  }
  function Zc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function yl(t, e) {
    var l = t.alternate;
    return l === null ? (l = se(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function Ts(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Ju(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Zc(a) && (i = 1);
    else if (typeof a == "string")
      i = yg(
        t,
        l,
        We.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case we:
          return t = se(31, l, e, n), t.elementType = we, t.lanes = u, t;
        case re:
          return oa(l.children, n, u, e);
        case ne:
          i = 8, n |= 24;
          break;
        case Le:
          return t = se(12, l, e, n | 2), t.elementType = Le, t.lanes = u, t;
        case W:
          return t = se(13, l, e, n), t.elementType = W, t.lanes = u, t;
        case k:
          return t = se(19, l, e, n), t.elementType = k, t.lanes = u, t;
        case rl:
        case E:
          return t = n | 32, t = se(30, l, e, t), t.elementType = E, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Bt:
                i = 10;
                break t;
              case $e:
                i = 9;
                break t;
              case Y:
                i = 11;
                break t;
              case Nt:
                i = 14;
                break t;
              case yt:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = se(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function oa(t, e, l, a) {
    return t = se(7, t, a, e), t.lanes = l, t;
  }
  function Kc(t, e, l) {
    return t = se(6, t, null, e), t.lanes = l, t;
  }
  function Ns(t) {
    var e = se(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Jc(t, e, l) {
    return e = se(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var Os = /* @__PURE__ */ new WeakMap();
  function De(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Os.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Eo(e)
      }, Os.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Eo(e)
    };
  }
  var Za = [], Ka = 0, $u = null, Gn = 0, Me = [], Ue = 0, Hl = null, Ie = 1, Pe = "";
  function gl(t, e) {
    Za[Ka++] = Gn, Za[Ka++] = $u, $u = t, Gn = e;
  }
  function zs(t, e, l) {
    Me[Ue++] = Ie, Me[Ue++] = Pe, Me[Ue++] = Hl, Hl = t;
    var a = Ie;
    t = Pe;
    var n = 32 - Ee(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - Ee(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Ie = 1 << 32 - Ee(e) + n | l << n | a, Pe = u + t;
    } else
      Ie = 1 << u | l << n | a, Pe = t;
  }
  function Fu(t) {
    t.return !== null && (gl(t, 1), zs(t, 1, 0));
  }
  function $c(t) {
    for (; t === $u; )
      $u = Za[--Ka], Za[Ka] = null, Gn = Za[--Ka], Za[Ka] = null;
    for (; t === Hl; )
      Hl = Me[--Ue], Me[Ue] = null, Pe = Me[--Ue], Me[Ue] = null, Ie = Me[--Ue], Me[Ue] = null;
  }
  function Rs(t, e) {
    Me[Ue++] = Ie, Me[Ue++] = Pe, Me[Ue++] = Hl, Ie = e.id, Pe = e.overflow, Hl = t;
  }
  var Vt = null, Rt = null, nt = !1, xl = null, He = !1, Fc = Error(f(519));
  function Bl(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw jn(De(e, t)), Fc;
  }
  function _s(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[$t] = t, e[oe] = a, l) {
      case "dialog":
        ct("cancel", e), ct("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ct("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ru.length; l++)
          ct(ru[l], e);
        break;
      case "source":
        ct("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ct("error", e), ct("load", e);
        break;
      case "details":
        ct("toggle", e);
        break;
      case "input":
        ct("invalid", e), wo(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        ct("invalid", e);
        break;
      case "textarea":
        ct("invalid", e), jo(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || $d(e.textContent, l) ? (a.popover != null && (ct("beforetoggle", e), ct("toggle", e)), a.onScroll != null && ct("scroll", e), a.onScrollEnd != null && ct("scrollend", e), a.onClick != null && (e.onclick = ke), e = !0) : e = !1, e || Bl(t, !0);
  }
  function Wu(t) {
    for (Vt = t.return; Vt; )
      switch (Vt.tag) {
        case 5:
        case 31:
        case 13:
          He = !1;
          return;
        case 27:
        case 3:
          He = !0;
          return;
        default:
          Vt = Vt.return;
      }
  }
  function Ja(t) {
    if (t !== Vt) return !1;
    if (!nt) return Wu(t), nt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Rr(t.type, t.memoizedProps)), l = !l), l && Rt && Bl(t), Wu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Rt = dh(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Rt = dh(t);
    } else
      e === 27 ? (e = Rt, kl(t.type) ? (t = Br, Br = null, Rt = t) : Rt = e) : Rt = Vt ? Be(t.stateNode.nextSibling) : null;
    return !0;
  }
  function sa() {
    Rt = Vt = null, nt = !1;
  }
  function Wc() {
    var t = xl;
    return t !== null && (he === null ? he = t : he.push.apply(
      he,
      t
    ), xl = null), t;
  }
  function jn(t) {
    xl === null ? xl = [t] : xl.push(t);
  }
  var kc = Fe(null), ma = null, El = null;
  function Yl(t, e, l) {
    zt(kc, e._currentValue), e._currentValue = l;
  }
  function pl(t) {
    t._currentValue = kc.current, Jt(kc);
  }
  function ku(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Ic(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var r = u;
          u = n;
          for (var m = 0; m < e.length; m++)
            if (r.context === e[m]) {
              u.lanes |= l, r = u.alternate, r !== null && (r.lanes |= l), ku(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = r.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(f(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), ku(i, l, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, i = n.alternate, i !== null && (i.lanes |= l), ku(
          n.return,
          l,
          t
        ), i = n.child, i = i !== null ? i.sibling : null) : i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function da(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(f(387));
        if (i = i.memoizedProps, i !== null) {
          var r = n.type;
          Se(n.pendingProps.value, i.value) || (t !== null ? t.push(r) : t = [r]);
        }
      } else if (n === Ou.current) {
        if (i = n.alternate, i === null) throw Error(f(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(pn) : t = [pn]);
      }
      n = n.return;
    }
    return t !== null && Ic(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Iu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Se(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ha(t) {
    ma = t, El = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Ft(t) {
    return Cs(ma, t);
  }
  function Pu(t, e) {
    return ma === null && ha(t), Cs(t, e);
  }
  function Cs(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, El === null) {
      if (t === null) throw Error(f(308));
      El = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else El = El.next = e;
    return l;
  }
  var Q0 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, V0 = c.unstable_scheduleCallback, Z0 = c.unstable_NormalPriority, qt = {
    $$typeof: Bt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Pc() {
    return {
      controller: new Q0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Xn(t) {
    t.refCount--, t.refCount === 0 && V0(Z0, function() {
      t.controller.abort();
    });
  }
  function As(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Qn = null;
  function K0(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Vn = null, tf = 0, va = 0, $a = null;
  function J0(t, e) {
    if (Vn === null) {
      var l = Vn = [];
      tf = 0, va = gr(), $a = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return tf++, e.then(Ds, Ds), e;
  }
  function Ds() {
    if (--tf === 0 && (Qn = null, Vn !== null)) {
      $a !== null && ($a.status = "fulfilled");
      var t = Vn;
      Vn = null, va = 0, $a = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function $0(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var Ms = X.S;
  X.S = function(t, e) {
    if (Nd = ye(), typeof e == "object" && e !== null && typeof e.then == "function" && J0(t, e), Qn !== null)
      for (var l = dn; l !== null; )
        As(l, Qn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = dn; a !== null; )
        As(a, l), a = a.next;
      if (va !== 0) {
        a = Qn, a === null && (a = Qn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    Ms !== null && Ms(t, e);
  };
  var ya = Fe(null);
  function ef() {
    var t = ya.current;
    return t !== null ? t : Ot.pooledCache;
  }
  function ti(t, e) {
    e === null ? zt(ya, ya.current) : zt(ya, e.pool);
  }
  function Us() {
    var t = ef();
    return t === null ? null : { parent: qt._currentValue, pool: t };
  }
  var Fa = Error(f(460)), lf = Error(f(474)), ei = Error(f(542)), li = { then: function() {
  } };
  function Hs(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function xs(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(ke, ke), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Ys(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ke, ke);
        else {
          if (t = Ot, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Ys(t), t;
        }
        throw Ea = e, Fa;
    }
  }
  function ga(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ea = l, Fa) : l;
    }
  }
  var Ea = null;
  function Bs() {
    if (Ea === null) throw Error(f(459));
    var t = Ea;
    return Ea = null, t;
  }
  function Ys(t) {
    if (t === Fa || t === ei)
      throw Error(f(483));
  }
  var Wa = null, Zn = 0;
  function ai(t) {
    var e = Zn;
    return Zn += 1, Wa === null && (Wa = []), xs(Wa, t, e);
  }
  function ql(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function ni(t, e) {
    throw e.$$typeof === ut ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function qs(t) {
    function e(S, y) {
      if (t) {
        var T = S.deletions;
        T === null ? (S.deletions = [y], S.flags |= 16) : T.push(y);
      }
    }
    function l(S, y) {
      if (!t) return null;
      for (; y !== null; )
        e(S, y), y = y.sibling;
      return null;
    }
    function a(S) {
      for (var y = /* @__PURE__ */ new Map(); S !== null; )
        S.key === null ? y.set(S.index, S) : y.set(S.key, S), S = S.sibling;
      return y;
    }
    function n(S, y) {
      return S = yl(S, y), S.index = 0, S.sibling = null, S;
    }
    function u(S, y, T) {
      return S.index = T, t ? (T = S.alternate, T !== null ? (T = T.index, T < y ? (S.flags |= 2, y) : T) : (S.flags |= 134217730, y)) : (S.flags |= 1048576, y);
    }
    function i(S) {
      return t && S.alternate === null && (S.flags |= 134217730), S;
    }
    function r(S, y, T, D) {
      return y === null || y.tag !== 6 ? (y = Kc(T, S.mode, D), y.return = S, y) : (y = n(y, T), y.return = S, y);
    }
    function m(S, y, T, D) {
      var L = T.type;
      return L === re ? (S = z(
        S,
        y,
        T.props.children,
        D,
        T.key
      ), ql(S, T), S) : y !== null && (y.elementType === L || typeof L == "object" && L !== null && L.$$typeof === yt && ga(L) === y.type) ? (y = n(y, T.props), ql(y, T), y.return = S, y) : (y = Ju(
        T.type,
        T.key,
        T.props,
        null,
        S.mode,
        D
      ), ql(y, T), y.return = S, y);
    }
    function b(S, y, T, D) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== T.containerInfo || y.stateNode.implementation !== T.implementation ? (y = Jc(T, S.mode, D), y.return = S, y) : (y = n(y, T.children || []), y.return = S, y);
    }
    function z(S, y, T, D, L) {
      return y === null || y.tag !== 7 ? (y = oa(
        T,
        S.mode,
        D,
        L
      ), y.return = S, y) : (y = n(y, T), y.return = S, y);
    }
    function M(S, y, T) {
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return y = Kc(
          "" + y,
          S.mode,
          T
        ), y.return = S, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case ee:
            return T = Ju(
              y.type,
              y.key,
              y.props,
              null,
              S.mode,
              T
            ), ql(T, y), T.return = S, T;
          case le:
            return y = Jc(
              y,
              S.mode,
              T
            ), y.return = S, y;
          case yt:
            return y = ga(y), M(S, y, T);
        }
        if (ht(y) || K(y))
          return y = oa(
            y,
            S.mode,
            T,
            null
          ), y.return = S, y;
        if (typeof y.then == "function")
          return M(S, ai(y), T);
        if (y.$$typeof === Bt)
          return M(
            S,
            Pu(S, y),
            T
          );
        ni(S, y);
      }
      return null;
    }
    function p(S, y, T, D) {
      var L = y !== null ? y.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return L !== null ? null : r(S, y, "" + T, D);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case ee:
            return T.key === L ? m(S, y, T, D) : null;
          case le:
            return T.key === L ? b(S, y, T, D) : null;
          case yt:
            return T = ga(T), p(S, y, T, D);
        }
        if (ht(T) || K(T))
          return L !== null ? null : z(S, y, T, D, null);
        if (typeof T.then == "function")
          return p(
            S,
            y,
            ai(T),
            D
          );
        if (T.$$typeof === Bt)
          return p(
            S,
            y,
            Pu(S, T),
            D
          );
        ni(S, T);
      }
      return null;
    }
    function N(S, y, T, D, L) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return S = S.get(T) || null, r(y, S, "" + D, L);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case ee:
            return S = S.get(
              D.key === null ? T : D.key
            ) || null, m(y, S, D, L);
          case le:
            return S = S.get(
              D.key === null ? T : D.key
            ) || null, b(y, S, D, L);
          case yt:
            return D = ga(D), N(
              S,
              y,
              T,
              D,
              L
            );
        }
        if (ht(D) || K(D))
          return S = S.get(T) || null, z(y, S, D, L, null);
        if (typeof D.then == "function")
          return N(
            S,
            y,
            T,
            ai(D),
            L
          );
        if (D.$$typeof === Bt)
          return N(
            S,
            y,
            T,
            Pu(y, D),
            L
          );
        ni(y, D);
      }
      return null;
    }
    function q(S, y, T, D) {
      for (var L = null, rt = null, Q = y, J = y = 0, Gt = null; Q !== null && J < T.length; J++) {
        Q.index > J ? (Gt = Q, Q = null) : Gt = Q.sibling;
        var ot = p(
          S,
          Q,
          T[J],
          D
        );
        if (ot === null) {
          Q === null && (Q = Gt);
          break;
        }
        t && Q && ot.alternate === null && e(S, Q), y = u(ot, y, J), rt === null ? L = ot : rt.sibling = ot, rt = ot, Q = Gt;
      }
      if (J === T.length)
        return l(S, Q), nt && gl(S, J), L;
      if (Q === null) {
        for (; J < T.length; J++)
          Q = M(S, T[J], D), Q !== null && (y = u(
            Q,
            y,
            J
          ), rt === null ? L = Q : rt.sibling = Q, rt = Q);
        return nt && gl(S, J), L;
      }
      for (Q = a(Q); J < T.length; J++)
        Gt = N(
          Q,
          S,
          J,
          T[J],
          D
        ), Gt !== null && (t && (ot = Gt.alternate, ot !== null && Q.delete(ot.key === null ? J : ot.key)), y = u(
          Gt,
          y,
          J
        ), rt === null ? L = Gt : rt.sibling = Gt, rt = Gt);
      return t && Q.forEach(function(la) {
        return e(S, la);
      }), nt && gl(S, J), L;
    }
    function G(S, y, T, D) {
      if (T == null) throw Error(f(151));
      for (var L = null, rt = null, Q = y, J = y = 0, Gt = null, ot = T.next(); Q !== null && !ot.done; J++, ot = T.next()) {
        Q.index > J ? (Gt = Q, Q = null) : Gt = Q.sibling;
        var la = p(S, Q, ot.value, D);
        if (la === null) {
          Q === null && (Q = Gt);
          break;
        }
        t && Q && la.alternate === null && e(S, Q), y = u(la, y, J), rt === null ? L = la : rt.sibling = la, rt = la, Q = Gt;
      }
      if (ot.done)
        return l(S, Q), nt && gl(S, J), L;
      if (Q === null) {
        for (; !ot.done; J++, ot = T.next())
          ot = M(S, ot.value, D), ot !== null && (y = u(ot, y, J), rt === null ? L = ot : rt.sibling = ot, rt = ot);
        return nt && gl(S, J), L;
      }
      for (Q = a(Q); !ot.done; J++, ot = T.next())
        ot = N(Q, S, J, ot.value, D), ot !== null && (t && (Gt = ot.alternate, Gt !== null && Q.delete(
          Gt.key === null ? J : Gt.key
        )), y = u(ot, y, J), rt === null ? L = ot : rt.sibling = ot, rt = ot);
      return t && Q.forEach(function(Cg) {
        return e(S, Cg);
      }), nt && gl(S, J), L;
    }
    function lt(S, y, T, D) {
      if (typeof T == "object" && T !== null && T.type === re && T.key === null && T.props.ref === void 0 && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case ee:
            t: {
              for (var L = T.key; y !== null; ) {
                if (y.key === L) {
                  if (L = T.type, L === re) {
                    if (y.tag === 7) {
                      l(
                        S,
                        y.sibling
                      ), D = n(
                        y,
                        T.props.children
                      ), ql(D, T), D.return = S, S = D;
                      break t;
                    }
                  } else if (y.elementType === L || typeof L == "object" && L !== null && L.$$typeof === yt && ga(L) === y.type) {
                    l(
                      S,
                      y.sibling
                    ), D = n(y, T.props), ql(D, T), D.return = S, S = D;
                    break t;
                  }
                  l(S, y);
                  break;
                } else e(S, y);
                y = y.sibling;
              }
              T.type === re ? (D = oa(
                T.props.children,
                S.mode,
                D,
                T.key
              ), ql(D, T), D.return = S, S = D) : (D = Ju(
                T.type,
                T.key,
                T.props,
                null,
                S.mode,
                D
              ), ql(D, T), D.return = S, S = D);
            }
            return i(S);
          case le:
            t: {
              for (L = T.key; y !== null; ) {
                if (y.key === L)
                  if (y.tag === 4 && y.stateNode.containerInfo === T.containerInfo && y.stateNode.implementation === T.implementation) {
                    l(
                      S,
                      y.sibling
                    ), D = n(y, T.children || []), D.return = S, S = D;
                    break t;
                  } else {
                    l(S, y);
                    break;
                  }
                else e(S, y);
                y = y.sibling;
              }
              D = Jc(T, S.mode, D), D.return = S, S = D;
            }
            return i(S);
          case yt:
            return T = ga(T), lt(
              S,
              y,
              T,
              D
            );
        }
        if (ht(T))
          return q(
            S,
            y,
            T,
            D
          );
        if (K(T)) {
          if (L = K(T), typeof L != "function") throw Error(f(150));
          return T = L.call(T), G(
            S,
            y,
            T,
            D
          );
        }
        if (typeof T.then == "function")
          return lt(
            S,
            y,
            ai(T),
            D
          );
        if (T.$$typeof === Bt)
          return lt(
            S,
            y,
            Pu(S, T),
            D
          );
        ni(S, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, y !== null && y.tag === 6 ? (l(S, y.sibling), D = n(y, T), D.return = S, S = D) : (l(S, y), D = Kc(T, S.mode, D), D.return = S, S = D), i(S)) : l(S, y);
    }
    return function(S, y, T, D) {
      try {
        Zn = 0;
        var L = lt(
          S,
          y,
          T,
          D
        );
        return Wa = null, L;
      } catch (Q) {
        if (Q === Fa || Q === ei) throw Q;
        var rt = se(29, Q, null, S.mode);
        return rt.lanes = D, rt.return = S, rt;
      }
    };
  }
  var pa = qs(!0), Ls = qs(!1), Ll = !1;
  function af(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function nf(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function wl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Gl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (vt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Ku(t), bs(t, null, l), e;
    }
    return Zu(t, a, e, l), Ku(t);
  }
  function Kn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, zo(t, l);
    }
  }
  function uf(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var cf = !1;
  function Jn() {
    if (cf) {
      var t = $a;
      if (t !== null) throw t;
    }
  }
  function $n(t, e, l, a) {
    cf = !1;
    var n = t.updateQueue;
    Ll = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var m = r, b = m.next;
      m.next = null, i === null ? u = b : i.next = b, i = m;
      var z = t.alternate;
      z !== null && (z = z.updateQueue, r = z.lastBaseUpdate, r !== i && (r === null ? z.firstBaseUpdate = b : r.next = b, z.lastBaseUpdate = m));
    }
    if (u !== null) {
      var M = n.baseState;
      i = 0, z = b = m = null, r = u;
      do {
        var p = r.lane & -536870913, N = p !== r.lane;
        if (N ? (ft & p) === p : (a & p) === p) {
          p !== 0 && p === va && (cf = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          t: {
            var q = t, G = r;
            p = e;
            var lt = l;
            switch (G.tag) {
              case 1:
                if (q = G.payload, typeof q == "function") {
                  M = q.call(lt, M, p);
                  break t;
                }
                M = q;
                break t;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = G.payload, p = typeof q == "function" ? q.call(lt, M, p) : q, p == null) break t;
                M = I({}, M, p);
                break t;
              case 2:
                Ll = !0;
            }
          }
          p = r.callback, p !== null && (t.flags |= 64, N && (t.flags |= 8192), N = n.callbacks, N === null ? n.callbacks = [p] : N.push(p));
        } else
          N = {
            lane: p,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, z === null ? (b = z = N, m = M) : z = z.next = N, i |= p;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          N = r, r = N.next, N.next = null, n.lastBaseUpdate = N, n.shared.pending = null;
        }
      } while (!0);
      z === null && (m = M), n.baseState = m, n.firstBaseUpdate = b, n.lastBaseUpdate = z, u === null && (n.shared.lanes = 0), Jl |= i, t.lanes = i, t.memoizedState = M;
    }
  }
  function ws(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function Gs(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        ws(l[t], e);
  }
  var jl = Fe(null), ui = Fe(0);
  function js(t, e) {
    t = Ol, zt(ui, t), zt(jl, e), Ol = t | e.baseLanes;
  }
  function ff() {
    zt(ui, Ol), zt(jl, jl.current);
  }
  function rf() {
    Ol = ui.current, Jt(jl), Jt(ui);
  }
  var Wt = Fe(null), ae = null;
  function Xl(t) {
    var e = t.alternate;
    zt(kt, kt.current & 1), zt(Wt, t), ae === null && (e === null || jl.current !== null || e.memoizedState !== null) && (ae = t);
  }
  function of(t) {
    zt(kt, kt.current), zt(Wt, t), ae === null && (ae = t);
  }
  function Xs(t) {
    t.tag === 22 ? (zt(kt, kt.current), zt(Wt, t), ae === null && (ae = t)) : Ql();
  }
  function Ql() {
    zt(kt, kt.current), zt(Wt, Wt.current);
  }
  function be(t) {
    Jt(Wt), ae === t && (ae = null), Jt(kt);
  }
  var kt = Fe(0);
  function Fn(t, e) {
    zt(Wt, Wt.current), zt(kt, e);
  }
  function sf(t) {
    Jt(kt), Jt(Wt), ae === t && (ae = null);
  }
  function ii(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Hr(l) || xr(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Sl = 0, et = null, bt = null, Lt = null, ci = !1, ka = !1, Sa = !1, fi = 0, Wn = 0, Ia = null, F0 = 0;
  function Ht() {
    throw Error(f(321));
  }
  function mf(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Se(t[l], e[l])) return !1;
    return !0;
  }
  function df(t, e, l, a, n, u) {
    return Sl = u, et = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, X.H = t === null || t.memoizedState === null ? zm : Rm, Sa = !1, u = l(a, n), Sa = !1, ka && (u = Vs(
      e,
      l,
      a,
      n
    )), Qs(t), u;
  }
  function Qs(t) {
    X.H = vi;
    var e = bt !== null && bt.next !== null;
    if (Sl = 0, Lt = bt = et = null, ci = !1, Wn = 0, Ia = null, e) throw Error(f(300));
    t === null || wt || (t = t.dependencies, t !== null && Iu(t) && (wt = !0));
  }
  function Vs(t, e, l, a) {
    et = t;
    var n = 0;
    do {
      if (ka && (Ia = null), Wn = 0, ka = !1, 25 <= n) throw Error(f(301));
      if (n += 1, Lt = bt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      X.H = ay, u = e(l, a);
    } while (ka);
    return u;
  }
  function W0() {
    var t = X.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? kn(e) : e, t = t.useState()[0], (bt !== null ? bt.memoizedState : null) !== t && (et.flags |= 1024), e;
  }
  function hf() {
    var t = fi !== 0;
    return fi = 0, t;
  }
  function vf(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function yf(t) {
    if (ci) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ci = !1;
    }
    Sl = 0, Lt = bt = et = null, ka = !1, Wn = fi = 0, Ia = null;
  }
  function ie() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Lt === null ? et.memoizedState = Lt = t : Lt = Lt.next = t, Lt;
  }
  function Yt() {
    if (bt === null) {
      var t = et.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = bt.next;
    var e = Lt === null ? et.memoizedState : Lt.next;
    if (e !== null)
      Lt = e, bt = t;
    else {
      if (t === null)
        throw et.alternate === null ? Error(f(467)) : Error(f(310));
      bt = t, t = {
        memoizedState: bt.memoizedState,
        baseState: bt.baseState,
        baseQueue: bt.baseQueue,
        queue: bt.queue,
        next: null
      }, Lt === null ? et.memoizedState = Lt = t : Lt = Lt.next = t;
    }
    return Lt;
  }
  function ri() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function kn(t) {
    var e = Wn;
    return Wn += 1, Ia === null && (Ia = []), t = xs(Ia, t, e), e = et, (Lt === null ? e.memoizedState : Lt.next) === null && (e = e.alternate, X.H = e === null || e.memoizedState === null ? zm : Rm), t;
  }
  function oi(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return kn(t);
      if (t.$$typeof === B) return;
      if (t.$$typeof === Bt) return Ft(t);
    }
    throw Error(f(438, String(t)));
  }
  function gf(t) {
    var e = null, l = et.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = et.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = ri(), et.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = aa;
    return e.index++, l;
  }
  function bl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function si(t) {
    var e = Yt();
    return Ef(e, bt, t);
  }
  function Ef(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var r = i = null, m = null, b = e, z = !1;
      do {
        var M = b.lane & -536870913;
        if (M !== b.lane ? (ft & M) === M : (Sl & M) === M) {
          var p = b.revertLane;
          if (p === 0)
            m !== null && (m = m.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), M === va && (z = !0);
          else if ((Sl & p) === p) {
            b = b.next, p === va && (z = !0);
            continue;
          } else
            M = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }, m === null ? (r = m = M, i = u) : m = m.next = M, et.lanes |= p, Jl |= p;
          M = b.action, Sa && l(u, M), u = b.hasEagerState ? b.eagerState : l(u, M);
        } else
          p = {
            lane: M,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, m === null ? (r = m = p, i = u) : m = m.next = p, et.lanes |= M, Jl |= M;
        b = b.next;
      } while (b !== null && b !== e);
      if (m === null ? i = u : m.next = r, !Se(u, t.memoizedState) && (wt = !0, z && (l = $a, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = m, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function pf(t) {
    var e = Yt(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      Se(u, e.memoizedState) || (wt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Zs(t, e, l) {
    var a = et, n = Yt(), u = nt;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var i = !Se(
      (bt || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, wt = !0), n = n.queue, Tf($s.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Lt !== null && (Lt.memoizedState.tag & 1) !== 0, Pa(
      t ? 9 : 8,
      { destroy: void 0 },
      Js.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Ot === null) throw Error(f(349));
      u || (Sl & 127) !== 0 || Ks(a, e, l);
    }
    return l;
  }
  function Ks(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = et.updateQueue, e === null ? (e = ri(), et.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Js(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Fs(e) && Ws(t);
  }
  function $s(t, e, l) {
    return l(function() {
      Fs(e) && Ws(t);
    });
  }
  function Fs(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Se(t, l);
    } catch {
      return !0;
    }
  }
  function Ws(t) {
    var e = ra(t, 2);
    e !== null && ve(e, t, 2);
  }
  function Sf(t) {
    var e = ie();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Sa) {
        Dl(!0);
        try {
          l();
        } finally {
          Dl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: bl,
      lastRenderedState: t
    }, e;
  }
  function ks(t, e, l, a) {
    return t.baseState = l, Ef(
      t,
      bt,
      typeof a == "function" ? a : bl
    );
  }
  function k0(t, e, l, a, n) {
    if (hi(t)) throw Error(f(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          u.listeners.push(i);
        }
      };
      X.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Is(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Is(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = X.T, i = {};
      i.types = u !== null ? u.types : null, X.T = i;
      try {
        var r = l(n, a), m = X.S;
        m !== null && m(i, r), Ps(t, e, r);
      } catch (b) {
        bf(t, e, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), X.T = u;
      }
    } else
      try {
        u = l(n, a), Ps(t, e, u);
      } catch (b) {
        bf(t, e, b);
      }
  }
  function Ps(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        tm(t, e, a);
      },
      function(a) {
        return bf(t, e, a);
      }
    ) : tm(t, e, l);
  }
  function tm(t, e, l) {
    e.status = "fulfilled", e.value = l, em(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Is(t, l)));
  }
  function bf(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, em(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function em(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function lm(t, e) {
    return e;
  }
  function am(t, e) {
    if (nt) {
      var l = Ot.formState;
      if (l !== null) {
        t: {
          var a = et;
          if (nt) {
            if (Rt) {
              e: {
                for (var n = Rt, u = He; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Be(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Rt = Be(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Bl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = ie(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: lm,
      lastRenderedState: e
    }, l.queue = a, l = Tm.bind(
      null,
      et,
      a
    ), a.dispatch = l, a = Sf(!1), u = _f.bind(
      null,
      et,
      !1,
      a.queue
    ), a = ie(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = k0.bind(
      null,
      et,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function nm(t) {
    var e = Yt();
    return um(e, bt, t);
  }
  function um(t, e, l) {
    if (e = Ef(
      t,
      e,
      lm
    )[0], t = si(bl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = kn(e);
      } catch (i) {
        throw i === Fa ? ei : i;
      }
    else a = e;
    e = Yt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (et.flags |= 2048, Pa(
      9,
      { destroy: void 0 },
      I0.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function I0(t, e) {
    t.action = e;
  }
  function im(t) {
    var e = Yt(), l = bt;
    if (l !== null)
      return um(e, l, t);
    Yt(), e = e.memoizedState, l = Yt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Pa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = et.updateQueue, e === null && (e = ri(), et.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function cm() {
    return Yt().memoizedState;
  }
  function mi(t, e, l, a) {
    var n = ie();
    et.flags |= t, n.memoizedState = Pa(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function di(t, e, l, a) {
    var n = Yt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    bt !== null && a !== null && mf(a, bt.memoizedState.deps) ? n.memoizedState = Pa(e, u, l, a) : (et.flags |= t, n.memoizedState = Pa(
      1 | e,
      u,
      l,
      a
    ));
  }
  function fm(t, e) {
    mi(8390656, 8, t, e);
  }
  function Tf(t, e) {
    di(2048, 8, t, e);
  }
  function P0(t) {
    et.flags |= 4;
    var e = et.updateQueue;
    if (e === null)
      e = ri(), et.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function rm(t) {
    var e = Yt().memoizedState;
    return P0({ ref: e, nextImpl: t }), function() {
      if ((vt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function om(t, e) {
    return di(4, 2, t, e);
  }
  function sm(t, e) {
    return di(4, 4, t, e);
  }
  function mm(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function dm(t, e, l) {
    l = l != null ? l.concat([t]) : null, di(4, 4, mm.bind(null, e, t), l);
  }
  function Nf() {
  }
  function hm(t, e) {
    var l = Yt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && mf(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function vm(t, e) {
    var l = Yt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && mf(e, a[1]))
      return a[0];
    if (a = t(), Sa) {
      Dl(!0);
      try {
        t();
      } finally {
        Dl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function Of(t, e, l) {
    return l === void 0 || (Sl & 1073741824) !== 0 && (ft & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = zd(), et.lanes |= t, Jl |= t, l);
  }
  function ym(t, e, l, a) {
    return Se(l, e) ? l : jl.current !== null ? (t = Of(t, l, a), Se(t, e) || (wt = !0), t) : (Sl & 106) === 0 || (Sl & 1073741824) !== 0 && (ft & 261930) === 0 ? (wt = !0, t.memoizedState = l) : (t = zd(), et.lanes |= t, Jl |= t, e);
  }
  function gm(t, e, l, a, n) {
    var u = P.p;
    P.p = u !== 0 && 8 > u ? u : 8;
    var i = X.T, r = {};
    r.types = i !== null ? i.types : null, X.T = r, _f(t, !1, e, l);
    try {
      var m = n(), b = X.S;
      if (b !== null && b(r, m), m !== null && typeof m == "object" && typeof m.then == "function") {
        var z = $0(
          m,
          a
        );
        In(
          t,
          e,
          z,
          ze(t)
        );
      } else
        In(
          t,
          e,
          a,
          ze(t)
        );
    } catch (M) {
      In(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: M },
        ze()
      );
    } finally {
      P.p = u, i !== null && r.types !== null && (i.types = r.types), X.T = i;
    }
  }
  function ty() {
  }
  function zf(t, e, l, a) {
    if (t.tag !== 5) throw Error(f(476));
    var n = Em(t).queue;
    gm(
      t,
      n,
      e,
      ol,
      l === null ? ty : function() {
        return pm(t), l(a);
      }
    );
  }
  function Em(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ol,
      baseState: ol,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: bl,
        lastRenderedState: ol
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: bl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function pm(t) {
    var e = Em(t);
    e.next === null && (e = t.alternate.memoizedState), In(
      t,
      e.next.queue,
      {},
      ze()
    );
  }
  function Rf() {
    return Ft(pn);
  }
  function Sm() {
    return Yt().memoizedState;
  }
  function bm() {
    return Yt().memoizedState;
  }
  function ey(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = ze();
          t = wl(l);
          var a = Gl(e, t, l);
          a !== null && (ve(a, e, l), Kn(a, e, l)), e = { cache: Pc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function ly(t, e, l) {
    var a = ze();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, hi(t) ? Nm(e, l) : (l = Vc(t, e, l, a), l !== null && (ve(l, t, a), Om(l, e, a)));
  }
  function Tm(t, e, l) {
    var a = ze();
    In(t, e, l, a);
  }
  function In(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (hi(t)) Nm(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, r = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = r, Se(r, i))
            return Zu(t, e, n, 0), Ot === null && Vu(), !1;
        } catch {
        }
      if (l = Vc(t, e, n, a), l !== null)
        return ve(l, t, a), Om(l, e, a), !0;
    }
    return !1;
  }
  function _f(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: gr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, hi(t)) {
      if (e) throw Error(f(479));
    } else
      e = Vc(
        t,
        l,
        a,
        2
      ), e !== null && ve(e, t, 2);
  }
  function hi(t) {
    var e = t.alternate;
    return t === et || e !== null && e === et;
  }
  function Nm(t, e) {
    ka = ci = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function Om(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, zo(t, l);
    }
  }
  var vi = {
    readContext: Ft,
    use: oi,
    useCallback: Ht,
    useContext: Ht,
    useEffect: Ht,
    useImperativeHandle: Ht,
    useLayoutEffect: Ht,
    useInsertionEffect: Ht,
    useMemo: Ht,
    useReducer: Ht,
    useRef: Ht,
    useState: Ht,
    useDebugValue: Ht,
    useDeferredValue: Ht,
    useTransition: Ht,
    useSyncExternalStore: Ht,
    useId: Ht,
    useHostTransitionStatus: Ht,
    useFormState: Ht,
    useActionState: Ht,
    useOptimistic: Ht,
    useMemoCache: Ht,
    useCacheRefresh: Ht,
    useEffectEvent: Ht
  }, zm = {
    readContext: Ft,
    use: oi,
    useCallback: function(t, e) {
      return ie().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Ft,
    useEffect: fm,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, mi(
        4194308,
        4,
        mm.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return mi(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      mi(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = ie();
      e = e === void 0 ? null : e;
      var a = t();
      if (Sa) {
        Dl(!0);
        try {
          t();
        } finally {
          Dl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ie();
      if (l !== void 0) {
        var n = l(e);
        if (Sa) {
          Dl(!0);
          try {
            l(e);
          } finally {
            Dl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = ly.bind(
        null,
        et,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ie();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Sf(t);
      var e = t.queue, l = Tm.bind(null, et, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Nf,
    useDeferredValue: function(t, e) {
      var l = ie();
      return Of(l, t, e);
    },
    useTransition: function() {
      var t = Sf(!1);
      return t = gm.bind(
        null,
        et,
        t.queue,
        !0,
        !1
      ), ie().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = et, n = ie();
      if (nt) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Ot === null)
          throw Error(f(349));
        (ft & 127) !== 0 || Ks(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, fm($s.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Pa(
        9,
        { destroy: void 0 },
        Js.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = ie(), e = Ot.identifierPrefix;
      if (nt) {
        var l = Pe, a = Ie;
        l = (a & ~(1 << 32 - Ee(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = fi++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = F0++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Rf,
    useFormState: am,
    useActionState: am,
    useOptimistic: function(t) {
      var e = ie();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = _f.bind(
        null,
        et,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: gf,
    useCacheRefresh: function() {
      return ie().memoizedState = ey.bind(
        null,
        et
      );
    },
    useEffectEvent: function(t) {
      var e = ie(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((vt & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Rm = {
    readContext: Ft,
    use: oi,
    useCallback: hm,
    useContext: Ft,
    useEffect: Tf,
    useImperativeHandle: dm,
    useInsertionEffect: om,
    useLayoutEffect: sm,
    useMemo: vm,
    useReducer: si,
    useRef: cm,
    useState: function() {
      return si(bl);
    },
    useDebugValue: Nf,
    useDeferredValue: function(t, e) {
      var l = Yt();
      return ym(
        l,
        bt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = si(bl)[0], e = Yt().memoizedState;
      return [
        typeof t == "boolean" ? t : kn(t),
        e
      ];
    },
    useSyncExternalStore: Zs,
    useId: Sm,
    useHostTransitionStatus: Rf,
    useFormState: nm,
    useActionState: nm,
    useOptimistic: function(t, e) {
      var l = Yt();
      return ks(l, bt, t, e);
    },
    useMemoCache: gf,
    useCacheRefresh: bm,
    useEffectEvent: rm
  }, ay = {
    readContext: Ft,
    use: oi,
    useCallback: hm,
    useContext: Ft,
    useEffect: Tf,
    useImperativeHandle: dm,
    useInsertionEffect: om,
    useLayoutEffect: sm,
    useMemo: vm,
    useReducer: pf,
    useRef: cm,
    useState: function() {
      return pf(bl);
    },
    useDebugValue: Nf,
    useDeferredValue: function(t, e) {
      var l = Yt();
      return bt === null ? Of(l, t, e) : ym(
        l,
        bt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = pf(bl)[0], e = Yt().memoizedState;
      return [
        typeof t == "boolean" ? t : kn(t),
        e
      ];
    },
    useSyncExternalStore: Zs,
    useId: Sm,
    useHostTransitionStatus: Rf,
    useFormState: im,
    useActionState: im,
    useOptimistic: function(t, e) {
      var l = Yt();
      return bt !== null ? ks(l, bt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: gf,
    useCacheRefresh: bm,
    useEffectEvent: rm
  };
  function Cf(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : I({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Af = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = ze(), n = wl(a);
      n.payload = e, l != null && (n.callback = l), e = Gl(t, n, a), e !== null && (ve(e, t, a), Kn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = ze(), n = wl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Gl(t, n, a), e !== null && (ve(e, t, a), Kn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = ze(), a = wl(l);
      a.tag = 2, e != null && (a.callback = e), e = Gl(t, a, l), e !== null && (ve(e, t, l), Kn(e, t, l));
    }
  };
  function _m(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Ln(l, a) || !Ln(n, u) : !0;
  }
  function Cm(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Af.enqueueReplaceState(e, e.state, null);
  }
  function ba(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = I({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function Am(t) {
    Qu(t);
  }
  function Dm(t) {
    console.error(t);
  }
  function Mm(t) {
    Qu(t);
  }
  function yi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Um(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Df(t, e, l) {
    return l = wl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      yi(t, e);
    }, l;
  }
  function Hm(t) {
    return t = wl(t), t.tag = 3, t;
  }
  function xm(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        Um(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      Um(e, l, a), typeof n != "function" && ($l === null ? $l = /* @__PURE__ */ new Set([this]) : $l.add(this));
      var r = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function ny(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && da(
        e,
        l,
        n,
        !0
      ), l = Wt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ae === null ? qi() : l.alternate === null && xt === 0 && (xt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === li ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), hr(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === li ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), hr(t, a, n)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return hr(t, a, n), qi(), !1;
    }
    if (nt)
      return e = Wt.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Fc && (t = Error(f(422), { cause: a }), jn(De(t, l)))) : (a !== Fc && (e = Error(f(423), {
        cause: a
      }), jn(
        De(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = De(a, l), n = Df(
        t.stateNode,
        a,
        n
      ), uf(t, n), xt !== 4 && (xt = 2)), !1;
    var u = Error(f(520), { cause: a });
    if (u = De(u, l), iu === null ? iu = [u] : iu.push(u), xt !== 4 && (xt = 2), e === null) return !0;
    a = De(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Df(l.stateNode, a, t), uf(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && ($l === null || !$l.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Hm(n), xm(
              n,
              t,
              l,
              a
            ), uf(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Mf = Error(f(461)), wt = !1;
  function jt(t, e, l, a) {
    e.child = t === null ? Ls(e, null, l, a) : pa(
      e,
      t.child,
      l,
      a
    );
  }
  function Bm(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var r in a)
        r !== "ref" && (i[r] = a[r]);
    } else i = a;
    return ha(e), a = df(
      t,
      e,
      l,
      i,
      u,
      n
    ), r = hf(), t !== null && !wt ? (vf(t, e, n), Tl(t, e, n)) : (nt && r && Fu(e), e.flags |= 1, jt(t, e, a, n), e.child);
  }
  function Ym(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Zc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, qm(
        t,
        e,
        u,
        a,
        n
      )) : (t = Ju(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !wf(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Ln, l(i, a) && t.ref === e.ref)
        return Tl(t, e, n);
    }
    return e.flags |= 1, t = yl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function qm(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Ln(u, a) && t.ref === e.ref)
        if (wt = !1, e.pendingProps = a = u, wf(t, n))
          (t.flags & 131072) !== 0 && (wt = !0);
        else
          return e.lanes = t.lanes, Tl(t, e, n);
    }
    return Uf(
      t,
      e,
      l,
      a,
      n
    );
  }
  function Lm(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return wm(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && ti(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? js(e, u) : ff(), Xs(e);
      else
        return a = e.lanes = 536870912, wm(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (ti(e, u.cachePool), js(e, u), Ql(), e.memoizedState = null) : (t !== null && ti(e, null), ff(), Ql());
    return jt(t, e, n, l), e.child;
  }
  function Pn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function wm(t, e, l, a, n) {
    var u = ef();
    return u = u === null ? null : { parent: qt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && ti(e, null), ff(), Xs(e), t !== null && da(t, e, a, !0), e.childLanes = n, null;
  }
  function gi(t, e) {
    return e = Ei(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Gm(t, e, l) {
    return pa(e, t.child, null, l), t = gi(e, e.pendingProps), t.flags |= 2, be(e), e.memoizedState = null, t;
  }
  function uy(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (nt) {
        if (a.mode === "hidden")
          return t = gi(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Pn(null, t);
        if (of(e), (t = Rt) ? (t = mh(
          t,
          He
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Hl !== null ? { id: Ie, overflow: Pe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Ns(t), l.return = e, e.child = l, Vt = e, Rt = null)) : t = null, t === null) throw Bl(e);
        return e.lanes = 536870912, null;
      }
      return gi(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (of(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Gm(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (wt || da(t, e, l, !1), n = (l & t.childLanes) !== 0, wt || n) {
        if (jl.current === null) {
          if (a = Ot, a !== null && (i = Ro(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, ra(t, i), ve(a, t, i), Mf;
          qi();
        }
        e = Gm(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Rt = Be(i.nextSibling), Vt = e, nt = !0, xl = null, He = !1, t !== null && Rs(e, t), e = gi(e, a), e.flags |= 134221824;
      return e;
    }
    return t = yl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function tn(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Uf(t, e, l, a, n) {
    return ha(e), l = df(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = hf(), t !== null && !wt ? (vf(t, e, n), Tl(t, e, n)) : (nt && a && Fu(e), e.flags |= 1, jt(t, e, l, n), e.child);
  }
  function jm(t, e, l, a, n, u) {
    return ha(e), e.updateQueue = null, l = Vs(
      e,
      a,
      l,
      n
    ), Qs(t), a = hf(), t !== null && !wt ? (vf(t, e, u), Tl(t, e, u)) : (nt && a && Fu(e), e.flags |= 1, jt(t, e, l, u), e.child);
  }
  function Xm(t, e, l, a, n) {
    if (ha(e), e.stateNode === null) {
      var u = Va, i = l.contextType;
      typeof i == "object" && i !== null && (u = Ft(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Af, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, af(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? Ft(i) : Va, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (Cf(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && Af.enqueueReplaceState(u, u.state, null), $n(e, a, u, n), Jn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var r = e.memoizedProps, m = ba(l, r);
      u.props = m;
      var b = u.context, z = l.contextType;
      i = Va, typeof z == "object" && z !== null && (i = Ft(z));
      var M = l.getDerivedStateFromProps;
      z = typeof M == "function" || typeof u.getSnapshotBeforeUpdate == "function", r = e.pendingProps !== r, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (r || b !== i) && Cm(
        e,
        u,
        a,
        i
      ), Ll = !1;
      var p = e.memoizedState;
      u.state = p, $n(e, a, u, n), Jn(), b = e.memoizedState, r || p !== b || Ll ? (typeof M == "function" && (Cf(
        e,
        l,
        M,
        a
      ), b = e.memoizedState), (m = Ll || _m(
        e,
        l,
        m,
        a,
        p,
        b,
        i
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = b), u.props = a, u.state = b, u.context = i, a = m) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, nf(t, e), i = e.memoizedProps, z = ba(l, i), u.props = z, M = e.pendingProps, p = u.context, b = l.contextType, m = Va, typeof b == "object" && b !== null && (m = Ft(b)), r = l.getDerivedStateFromProps, (b = typeof r == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== M || p !== m) && Cm(
        e,
        u,
        a,
        m
      ), Ll = !1, p = e.memoizedState, u.state = p, $n(e, a, u, n), Jn();
      var N = e.memoizedState;
      i !== M || p !== N || Ll || t !== null && t.dependencies !== null && Iu(t.dependencies) ? (typeof r == "function" && (Cf(
        e,
        l,
        r,
        a
      ), N = e.memoizedState), (z = Ll || _m(
        e,
        l,
        z,
        a,
        p,
        N,
        m
      ) || t !== null && t.dependencies !== null && Iu(t.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, N, m), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        N,
        m
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = N), u.props = a, u.state = N, u.context = m, a = z) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && p === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, tn(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = pa(
      e,
      t.child,
      null,
      n
    ), e.child = pa(
      e,
      null,
      l,
      n
    )) : jt(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = Tl(
      t,
      e,
      n
    ), t;
  }
  function Qm(t, e, l, a) {
    return sa(), e.flags |= 256, jt(t, e, l, a), e.child;
  }
  var Hf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function xf(t) {
    return { baseLanes: t, cachePool: Us() };
  }
  function Bf(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Oe), t;
  }
  function Vm(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (kt.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (nt) {
        if (n ? Xl(e) : Ql(), (t = Rt) ? (t = mh(
          t,
          He
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Hl !== null ? { id: Ie, overflow: Pe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Ns(t), l.return = e, e.child = l, Vt = e, Rt = null)) : t = null, t === null) throw Bl(e);
        return xr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Ql(), n = e.mode, u = Ei(
        { mode: "hidden", children: u },
        n
      ), a = oa(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = xf(l), a.childLanes = Bf(
        t,
        i,
        l
      ), e.memoizedState = Hf, Pn(null, a)) : (Xl(e), Yf(e, u));
    }
    var r = t.memoizedState;
    if (r !== null) {
      var m = r.dehydrated;
      if (m !== null)
        return iy(
          t,
          e,
          u,
          i,
          a,
          m,
          r,
          l
        );
    }
    return n ? (Ql(), n = a.fallback, u = e.mode, r = t.child, m = r.sibling, a = yl(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 1206910976, m !== null ? n = yl(m, n) : (n = oa(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Pn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = xf(l) : (u = n.cachePool, u !== null ? (r = qt._currentValue, u = u.parent !== r ? { parent: r, pool: r } : u) : u = Us(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Bf(
      t,
      i,
      l
    ), e.memoizedState = Hf, Pn(t.child, a)) : (Xl(e), l = t.child, t = l.sibling, l = yl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Yf(t, e) {
    return e = Ei(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Ei(t, e) {
    return t = se(22, t, null, e), t.lanes = 0, t;
  }
  function pi(t, e, l) {
    return pa(e, t.child, null, l), t = Yf(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function iy(t, e, l, a, n, u, i, r) {
    if (l)
      return e.flags & 256 ? (Xl(e), e.flags &= -257, pi(
        t,
        e,
        r
      )) : e.memoizedState !== null ? (Ql(), e.child = t.child, e.flags |= 128, null) : (Ql(), u = n.fallback, i = e.mode, n = Ei(
        { mode: "visible", children: n.children },
        i
      ), u = oa(
        u,
        i,
        r,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, pa(e, t.child, null, r), n = e.child, n.memoizedState = xf(r), n.childLanes = Bf(
        t,
        a,
        r
      ), e.memoizedState = Hf, Pn(null, n));
    if (Xl(e), xr(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var m = a.dgst;
      return a = m, a !== "" && (n = Error(f(419)), n.stack = "", n.digest = a, jn({ value: n, source: null, stack: null })), pi(
        t,
        e,
        r
      );
    }
    if (wt || da(t, e, r, !1), a = (r & t.childLanes) !== 0, wt || a) {
      if (jl.current !== null)
        return pi(
          t,
          e,
          r
        );
      if (a = Ot, a !== null && (n = Ro(
        a,
        r
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, ra(t, n), ve(a, t, n), Mf;
      return Hr(u) || qi(), pi(
        t,
        e,
        r
      );
    }
    return Hr(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Rt = Be(u.nextSibling), Vt = e, nt = !0, xl = null, He = !1, t !== null && Rs(e, t), e = Yf(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Zm(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), ku(t.return, e, l);
  }
  function Km(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && ii(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Si(t, e, l, a, n, u) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = e, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n, i.treeForkCount = u);
  }
  function qf(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Lf(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = kt.current;
    if (e.flags & 128)
      return Fn(e, i), null;
    var r = (i & 2) !== 0;
    if (r ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Fn(e, i), n === "backwards" && t !== null ? (qf(t), jt(t, e, a, l), qf(t)) : jt(t, e, a, l), a = nt ? Gn : 0, !r && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Zm(t, l, e);
        else if (t.tag === 19)
          Zm(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        l = Km(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, qf(e)), Si(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && ii(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        Si(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Si(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Km(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), Si(
          e,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return e.child;
  }
  function Jm(t, e, l) {
    var a = e.pendingProps;
    return Yl(e, e.type, a.value), jt(t, e, a.children, l), e.child;
  }
  function Tl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Jl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (da(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(f(153));
    if (e.child !== null) {
      for (t = e.child, l = yl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = yl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function wf(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Iu(t)));
  }
  function cy(t, e, l) {
    switch (e.tag) {
      case 3:
        zu(e, e.stateNode.containerInfo), Yl(e, qt, t.memoizedState.cache), sa();
        break;
      case 27:
      case 5:
        sc(e);
        break;
      case 4:
        zu(e, e.stateNode.containerInfo);
        break;
      case 10:
        Yl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, of(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Xl(e), e.flags |= 128, null;
          a = da(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Vm(t, e, l) : (Xl(e), t = Tl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Xl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Lf(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (da(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Lf(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Fn(e, kt.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Lm(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Yl(e, qt, t.memoizedState.cache);
    }
    return Tl(t, e, l);
  }
  function $m(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        wt = !0;
      else {
        if (!wf(t, l) && (e.flags & 128) === 0)
          return wt = !1, cy(
            t,
            e,
            l
          );
        wt = (t.flags & 131072) !== 0;
      }
    else
      wt = !1, nt && (e.flags & 1048576) !== 0 && zs(e, Gn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ga(e.elementType), e.type = t, typeof t == "function")
            Zc(t) ? (a = ba(t, a), e.tag = 1, e = Xm(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Uf(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === Y) {
                e.tag = 11, e = Bm(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === Nt) {
                e.tag = 14, e = Ym(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === Bt) {
                e.tag = 10, e.type = t, e = Jm(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = mt(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return Uf(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = ba(
          a,
          e.pendingProps
        ), Xm(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (zu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, nf(t, e), $n(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, Yl(e, qt, a), a !== u.cache && Ic(
            e,
            [qt],
            l,
            !0
          ), Jn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Qm(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = De(
                Error(f(424)),
                e
              ), jn(n), e = Qm(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Rt = Be(t.firstChild), Vt = e, nt = !0, xl = null, He = !0, l = Ls(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (sa(), a === n) {
              e = Tl(
                t,
                e,
                l
              );
              break t;
            }
            jt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return tn(t, e), t === null ? (l = ph(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : nt || (e.stateNode = Id(
          e.type,
          e.pendingProps,
          Cl.current,
          e
        )) : e.memoizedState = ph(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return sc(e), t === null && nt && (a = e.stateNode = vh(
          e.type,
          e.pendingProps,
          Cl.current
        ), Vt = e, He = !0, n = Rt, kl(e.type) ? (Br = n, Rt = Be(a.firstChild)) : Rt = n), jt(
          t,
          e,
          e.pendingProps.children,
          l
        ), tn(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && nt && ((n = a = Rt) && (a = eg(
          a,
          e.type,
          e.pendingProps,
          He
        ), a !== null ? (e.stateNode = a, Vt = e, Rt = Be(a.firstChild), He = !1, n = !0) : n = !1), n || Bl(e)), sc(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, Rr(n, u) ? a = null : i !== null && Rr(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = df(
          t,
          e,
          W0,
          null,
          null,
          l
        ), pn._currentValue = n), tn(t, e), jt(t, e, a, l), e.child;
      case 6:
        return t === null && nt && ((t = l = Rt) && (l = lg(
          l,
          e.pendingProps,
          He
        ), l !== null ? (e.stateNode = l, Vt = e, Rt = null, t = !0) : t = !1), t || Bl(e)), null;
      case 13:
        return Vm(t, e, l);
      case 4:
        return zu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = pa(
          e,
          null,
          a,
          l
        ) : jt(t, e, a, l), e.child;
      case 11:
        return Bm(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, tn(t, e), jt(t, e, a, l), e.child;
      case 8:
        return jt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return jt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Jm(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, ha(e), n = Ft(n), a = a(n), e.flags |= 1, jt(t, e, a, l), e.child;
      case 14:
        return Ym(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return qm(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Lf(t, e, l);
      case 31:
        return uy(t, e, l);
      case 22:
        return Lm(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ha(e), a = Ft(qt), t === null ? (n = ef(), n === null && (n = Ot, u = Pc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, af(e), Yl(e, qt, n)) : ((t.lanes & l) !== 0 && (nf(t, e), $n(e, null, null, l), Jn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Yl(e, qt, a)) : (a = u.cache, Yl(e, qt, a), a !== n.cache && Ic(
          e,
          [qt],
          l,
          !0
        ))), jt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : nt && Fu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : tn(t, e), jt(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Nl(t) {
    t.flags |= 4;
  }
  function Gf(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? Nh(e, a) : Nh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Ad()) t.flags |= 8192;
        else
          throw Ea = li, lf;
    } else t.flags &= -16777217;
  }
  function Fm(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Oh(e))
      if (Ad()) t.flags |= 8192;
      else
        throw Ea = li, lf;
  }
  function bi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? No() : 536870912, t.lanes |= e, un |= e);
  }
  function tu(t, e) {
    if (!nt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function _t(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function fy(t, e, l) {
    var a = e.pendingProps;
    switch ($c(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return _t(e), null;
      case 1:
        return _t(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), pl(qt), Ma(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ja(e) ? Nl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Wc())), _t(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (Nl(e), u !== null ? (_t(e), Fm(e, u)) : (_t(e), Gf(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (Nl(e), _t(e), Fm(e, u)) : (_t(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Nl(e), _t(e), Gf(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (Ru(e), l = Cl.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Nl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return _t(e), e.subtreeFlags &= -33554433, null;
          }
          t = We.current, Ja(e) ? _s(e) : (t = vh(n, a, l), e.stateNode = t, Nl(e));
        }
        return _t(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Ru(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Nl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return _t(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = We.current, Ja(e))
            _s(e);
          else {
            var i = su(
              Cl.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? i.createElement(n, { is: a.is }) : i.createElement(n);
                }
            }
            u[$t] = e, u[oe] = a;
            t: for (i = e.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === e) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === e)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            e.stateNode = u;
            t: switch (Pt(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Nl(e);
          }
        }
        return _t(e), e.subtreeFlags &= -33554433, Gf(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Nl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = Cl.current, Ja(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = Vt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[$t] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || $d(t.nodeValue, l)), t || Bl(e, !0);
          } else
            t = su(t).createTextNode(
              a
            ), t[$t] = e, e.stateNode = t;
        }
        return _t(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Ja(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[$t] = e;
            } else
              sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            _t(e), t = !1;
          } else
            l = Wc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (be(e), e) : (be(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return _t(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Ja(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
              n[$t] = e;
            } else
              sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            _t(e), n = !1;
          } else
            n = Wc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (be(e), e) : (be(e), null);
        }
        return be(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), bi(e, e.updateQueue), _t(e), null);
      case 4:
        return Ma(), t === null && br(e.stateNode.containerInfo), e.flags |= 67108864, _t(e), null;
      case 10:
        return pl(e.type), _t(e), null;
      case 19:
        if (sf(e), a = e.memoizedState, a === null) return _t(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) tu(a, !1);
          else {
            if (xt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = ii(t), u !== null) {
                  for (e.flags |= 128, tu(a, !1), t = u.updateQueue, e.updateQueue = t, bi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    Ts(l, t), l = l.sibling;
                  return Fn(
                    e,
                    kt.current & 1 | 2
                  ), nt && gl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && ye() > Hi && (e.flags |= 128, n = !0, tu(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = ii(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, bi(e, t), tu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !nt)
                return _t(e), null;
            } else
              2 * ye() - a.renderingStartTime > Hi && l !== 536870912 && (e.flags |= 128, n = !0, tu(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = ye(), t.sibling = null, u = kt.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || nt ? Fn(e, u) : (l = u, zt(Wt, e), zt(kt, l), ae === null && (ae = e)), nt && gl(e, a.treeForkCount), t;
        }
        return _t(e), null;
      case 22:
      case 23:
        return be(e), rf(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (_t(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : _t(e), l = e.updateQueue, l !== null && bi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && Jt(ya), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), pl(qt), _t(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, _t(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function ry(t, e) {
    switch ($c(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return pl(qt), Ma(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Ru(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (be(e), e.alternate === null)
            throw Error(f(340));
          sa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (be(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          sa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return sf(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ma(), null;
      case 10:
        return pl(e.type), null;
      case 22:
      case 23:
        return be(e), rf(), t !== null && Jt(ya), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return pl(qt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Wm(t, e) {
    switch ($c(e), e.tag) {
      case 3:
        pl(qt), Ma();
        break;
      case 26:
      case 27:
      case 5:
        Ru(e);
        break;
      case 4:
        Ma();
        break;
      case 31:
        e.memoizedState !== null && be(e);
        break;
      case 13:
        be(e);
        break;
      case 19:
        sf(e);
        break;
      case 10:
        pl(e.type);
        break;
      case 22:
      case 23:
        be(e), rf(), t !== null && Jt(ya);
        break;
      case 24:
        pl(qt);
    }
  }
  function eu(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (r) {
      pt(e, e.return, r);
    }
  }
  function Vl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, r = i.destroy;
            if (r !== void 0) {
              i.destroy = void 0, n = e;
              var m = l, b = r;
              try {
                b();
              } catch (z) {
                pt(
                  n,
                  m,
                  z
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (z) {
      pt(e, e.return, z);
    }
  }
  function km(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Gs(e, l);
      } catch (a) {
        pt(t, t.return, a);
      }
    }
  }
  function Im(t, e, l) {
    l.props = ba(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      pt(t, e, a);
    }
  }
  function tl(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, u = hl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = uh(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Re(t);
              v(
                t.child,
                !1,
                Py,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (r) {
      pt(t, e, r);
    }
  }
  function It(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          pt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          pt(t, e, n);
        }
      else l.current = null;
  }
  function Ti(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        sh(
          t.stateNode,
          e[l]
        );
  }
  function Pm(t) {
    for (var e = t.return; e !== null && (Xf(e) && sh(t.stateNode, e.stateNode), !jf(e)); )
      e = e.return;
  }
  function lu(t) {
    for (var e = t.return; e !== null && (Xf(e) && tg(t.stateNode, e.stateNode), !jf(e)); )
      e = e.return;
  }
  function jf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Xf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Qf(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      pt(t, t.return, n);
    }
  }
  function Vf(t, e, l) {
    try {
      var a = t.stateNode;
      By(a, t.type, l, e), a[oe] = e;
    } catch (n) {
      pt(t, t.return, n);
    }
  }
  function td(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && kl(t.type) || t.tag === 4;
  }
  function Zf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || td(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && kl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Kf(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = ke)), Ti(t, a), dt = !0;
    else if (n !== 4 && (n === 27 && (Ti(t, a), a = null, kl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Kf(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Kf(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Ni(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), Ti(t, a), dt = !0;
    else if (n !== 4 && (n === 27 && (Ti(t, a), a = null, kl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Ni(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Ni(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function ed(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      Pt(e, a, l), e[$t] = t, e[oe] = l;
    } catch (u) {
      pt(t, t.return, u);
    }
  }
  var Oi = !1, Te = null;
  function ld(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Oi = !0);
  }
  var el = null;
  function ad() {
    var t = el;
    return el = null, t;
  }
  var me = 0;
  function en(t, e, l, a, n) {
    return me = 0, nd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function nd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var r = Ar(i);
          a.push(r), r.view && (u = !0);
        } else
          u || Ar(i).view && (u = !0);
        Oi = !0, ah(
          i,
          me === 0 ? e : e + "_" + me,
          l
        ), me++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || nd(
        t.child,
        e,
        l,
        a,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function ll(t, e) {
    for (; t !== null; )
      t.tag === 5 ? nh(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ll(
        t.child,
        e
      )), t = t.sibling;
  }
  function zi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (zi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
          var l = e.name;
          e = vl(e.default, e.share), e !== "none" && (en(
            t,
            l,
            e,
            null,
            !1
          ) || ll(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Jf(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = hl(a, l), u = vl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? en(t, n, u, null, !1) ? (zi(t), l.paired || e || on(t, a.onEnter)) : ll(t.child, !1) : zi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Jf(t, e), t = t.sibling;
    else zi(t);
  }
  function $f(t) {
    if (Te !== null && Te.size !== 0) {
      var e = Te;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = vl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (en(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, on(t, l.onShare)) : ll(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            $f(t);
          }
          t = t.sibling;
        }
    }
  }
  function Ff(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = hl(e, t.stateNode), a = Te !== null ? Te.get(l) : void 0, n = vl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (en(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Te.delete(l), on(t, e.onShare)) : on(t, e.onExit) : ll(t.child, !1)), Te !== null && $f(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ff(t), t = t.sibling;
    else
      Te !== null && $f(t);
  }
  function ud(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = hl(e, t.stateNode);
        e = vl(e.default, e.update), t.flags &= -5, e !== "none" && en(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && ud(t);
      t = t.sibling;
    }
  }
  function Wf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ll(t.child, !1));
          }
          Wf(t);
        }
        t = t.sibling;
      }
  }
  function Ri(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ll(t.child, !1), Wf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ri(t), t = t.sibling;
    else Wf(t);
  }
  function id(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ll(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && id(t), t = t.sibling;
  }
  function kf(t, e, l, a, n, u, i) {
    for (var r = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (u !== null && me < u.length) {
          var b = u[me], z = Ar(m);
          (b.view || z.view) && (r = !0);
          var M;
          if (M = (t.flags & 4) === 0)
            if (z.clip) M = !0;
            else {
              M = b.rect;
              var p = z.rect;
              M = M.y !== p.y || M.x !== p.x || M.height !== p.height || M.width !== p.width;
            }
          M && (t.flags |= 4), z.abs ? z = !b.abs : (b = b.rect, z = z.rect, z = b.height !== z.height || b.width !== z.width), z && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && ah(
          m,
          me === 0 ? l : l + "_" + me,
          n
        ), r && (t.flags & 4) !== 0 || (el === null && (el = []), el.push(
          m,
          me === 0 ? a : a + "_" + me,
          e.memoizedProps
        )), me++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : kf(
        t,
        e.child,
        l,
        a,
        n,
        u,
        i
      ) && (r = !0));
      e = e.sibling;
    }
    return r;
  }
  function cd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = hl(l, a), u = vl(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var r = t.child;
        me = 0, n = kf(
          a,
          r,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && on(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && cd(t);
      t = t.sibling;
    }
  }
  var Zt = !1, gt = !1, al = !1, If = !1, fd = typeof WeakSet == "function" ? WeakSet : Set, Kt = null, nl = !1, au = !1, _i = !1, Pf = !1;
  function oy(t, e, l) {
    if (t = t.containerInfo, Or = Sn, t = ms(t), Lc(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break t;
            }
            var r = 0, m = -1, b = -1, z = 0, M = 0, p = t, N = null;
            e: for (; ; ) {
              for (var q; p !== a || u !== 0 && p.nodeType !== 3 || (m = r + u), p !== i || n !== 0 && p.nodeType !== 3 || (b = r + n), p.nodeType === 3 && (r += p.nodeValue.length), (q = p.firstChild) !== null; )
                N = p, p = q;
              for (; ; ) {
                if (p === t) break e;
                if (N === a && ++z === u && (m = r), N === i && ++M === n && (b = r), (q = p.nextSibling) !== null) break;
                p = N, N = p.parentNode;
              }
              p = q;
            }
            a = m === -1 || b === -1 ? null : { start: m, end: b };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (zr = { focusedElem: t, selectionRange: a }, Sn = !1, l = (l & 335544064) === l, Kt = e, e = l ? 9270 : 1024; Kt !== null; ) {
      if (t = Kt, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Ff(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && ld(t), Ci(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Ff(a), Ci(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && ld(t), Ci(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Kt = a) : (l && ud(t), Ci(l));
      }
    }
    Te = null;
  }
  function Ci(t) {
    for (; Kt !== null; ) {
      var e = Kt, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var i = ba(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (r) {
              pt(e, e.return, r);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              Ur(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ur(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && a !== null && (l = hl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = vl(n.default, n.update), n !== "none" && en(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(f(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, Kt = a;
        break;
      }
      Kt = e.return;
    }
  }
  function rd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ul(t, l), a & 4 && eu(5, l);
        break;
      case 1:
        if (ul(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              pt(l, l.return, i);
            }
          else {
            var n = ba(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              pt(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && km(l), a & 512 && tl(l, l.return);
        break;
      case 3:
        if (ul(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            Gs(t, e);
          } catch (i) {
            pt(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && ed(l);
      case 26:
      case 5:
        ul(t, l), e === null && a & 4 && Qf(l), a & 512 && tl(l, l.return);
        break;
      case 12:
        ul(t, l);
        break;
      case 31:
        ul(t, l), a & 4 && dd(t, l);
        break;
      case 13:
        ul(t, l), a & 4 && hd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Ty.bind(
          null,
          l
        ), ag(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Zt, !a) {
          var u = e !== null && e.memoizedState !== null || gt;
          e = Zt, n = gt, Zt = a, (gt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Qe(
            t,
            l,
            a
          )) : ul(t, l), Zt = e, gt = n;
        }
        break;
      case 30:
        ul(t, l), a & 512 && tl(l, l.return);
        break;
      case 7:
        a & 512 && tl(l, l.return);
      default:
        ul(t, l);
    }
  }
  function tr(t, e) {
    for (t = t.child; t !== null; )
      od(t, e), t = t.sibling;
  }
  function od(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (m) {
          pt(t, t.return, m);
        }
        er(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, dt = !0;
        } catch (m) {
          pt(t, t.return, m);
        }
        break;
      case 18:
        try {
          var r = t.stateNode;
          e ? lh(r, !0) : lh(t.stateNode, !1);
        } catch (m) {
          pt(t, t.return, m);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && tr(t, e);
        break;
      default:
        tr(t, e);
    }
  }
  function er(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              od(l, a);
              break t;
            case 22:
              l.memoizedState === null && er(l, a);
              break t;
            default:
              er(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function sd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, sd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Hu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Dt = null, de = !1;
  function je(t, e, l) {
    for (l = l.child; l !== null; )
      md(t, e, l), l = l.sibling;
  }
  function md(t, e, l) {
    if (ge && typeof ge.onCommitFiberUnmount == "function")
      try {
        ge.onCommitFiberUnmount(Rn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        gt || It(l, e), je(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !gt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        gt || It(l, e), lu(l);
        var a = Dt, n = de;
        kl(l.type) && (Dt = l.stateNode, de = !1), je(
          t,
          e,
          l
        ), yh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Dt = a, de = n;
        break;
      case 5:
        gt || It(l, e), lu(l);
      case 6:
        if (l.tag === 6 && lu(l), a = Dt, n = de, Dt = null, je(
          t,
          e,
          l
        ), Dt = a, de = n, Dt !== null)
          if (de)
            try {
              (Dt.nodeType === 9 ? Dt.body : Dt.nodeName === "HTML" ? Dt.ownerDocument.body : Dt).removeChild(l.stateNode), dt = !0;
            } catch (u) {
              pt(
                l,
                e,
                u
              );
            }
          else
            try {
              Dt.removeChild(l.stateNode), dt = !0;
            } catch (u) {
              pt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Dt !== null && (de ? (t = Dt, eh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), bn(t)) : eh(Dt, l.stateNode));
        break;
      case 4:
        a = Dt, n = de, Dt = l.stateNode.containerInfo, de = !0, je(
          t,
          e,
          l
        ), Dt = a, de = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Vl(2, l, e), gt || Vl(4, l, e), je(
          t,
          e,
          l
        );
        break;
      case 1:
        gt || (It(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Im(
          l,
          e,
          a
        )), je(
          t,
          e,
          l
        );
        break;
      case 21:
        je(
          t,
          e,
          l
        );
        break;
      case 22:
        gt = (a = gt) || l.memoizedState !== null, je(
          t,
          e,
          l
        ), gt = a;
        break;
      case 30:
        It(l, e), je(
          t,
          e,
          l
        );
        break;
      case 7:
        gt || It(l, e), je(
          t,
          e,
          l
        );
        break;
      default:
        je(
          t,
          e,
          l
        );
    }
  }
  function dd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        bn(t);
      } catch (l) {
        pt(e, e.return, l);
      }
    }
  }
  function hd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        bn(t);
      } catch (l) {
        pt(e, e.return, l);
      }
  }
  function sy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new fd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new fd()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Ai(t, e) {
    var l = sy(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Ny.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function ce(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, r = e, m = r;
        t: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (kl(m.type)) {
                Dt = m.stateNode, de = !1;
                break t;
              }
              break;
            case 5:
              Dt = m.stateNode, de = !1;
              break t;
            case 3:
            case 4:
              Dt = m.stateNode.containerInfo, de = !0;
              break t;
          }
          m = m.return;
        }
        if (Dt === null) throw Error(f(160));
        md(i, r, u), Dt = null, de = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        vd(e, t, l), e = e.sibling;
  }
  var Xe = null;
  function vd(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        ce(e, t, l), fe(t), n & 4 && (Vl(3, t, t.return), eu(3, t), Vl(5, t, t.return));
        break;
      case 1:
        ce(e, t, l), fe(t), n & 512 && (gt || a === null || It(a, a.return)), n & 64 && Zt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Xe, ce(e, t, l), fe(t), n & 512 && (gt || a === null || It(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (Zt)
                  t.stateNode = Id(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[An] || a[$t] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), Pt(a, e, l), a[$t] = t, Qt(a), e = a;
                        break t;
                      case "link":
                        if (u = Th(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), Pt(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = Th(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), Pt(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    a[$t] = t, Qt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                Zt || wr(u, t.type, t.stateNode);
            else
              t.stateNode = bh(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || gt || e.parentNode.removeChild(e)) : n.count--, l === null ? Zt || wr(u, t.type, t.stateNode) : bh(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Vf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ce(e, t, l), fe(t), n & 512 && (gt || a === null || It(a, a.return)), a !== null && n & 4 && Vf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = al, al = !1, ce(e, t, l), al = u, fe(t), n & 512 && (gt || a === null || It(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            qa(e, ""), dt = !0;
          } catch (z) {
            pt(t, t.return, z);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Vf(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (If = !0);
        break;
      case 6:
        if (ce(e, t, l), fe(t), n & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, dt = !0;
          } catch (z) {
            pt(t, t.return, z);
          }
        }
        break;
      case 3:
        if (dt = !1, Vi = null, u = Xe, Xe = mu(e.containerInfo), ce(e, t, l), Xe = u, fe(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            bn(e.containerInfo);
          } catch (z) {
            pt(t, t.return, z);
          }
        If && (If = !1, yd(t)), dt = !1;
        break;
      case 4:
        n = al, al = Zt, a = Yo(), u = Xe, Xe = mu(
          t.stateNode.containerInfo
        ), ce(e, t, l), fe(t), Xe = u, dt && au && (_i = !0), dt = a, al = n;
        break;
      case 12:
        ce(e, t, l), fe(t);
        break;
      case 31:
        ce(e, t, l), fe(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ai(t, e)));
        break;
      case 13:
        ce(e, t, l), fe(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ui = ye()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ai(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var r = Zt, m = gt, b = al;
        Zt = r || u, al = b || u, gt = m || i, ce(e, t, l), gt = m, al = b, Zt = r, fe(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || Zt || gt || (e = i || gt, l = Zt, a = gt, Zt = u || Zt, gt = e, Zl(t, 2), Zt = l, gt = a), !u && al || tr(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ai(t, l))));
        break;
      case 19:
        ce(e, t, l), fe(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ai(t, e)));
        break;
      case 30:
        n & 512 && (gt || a === null || It(a, a.return)), n = Yo(), u = au, i = (l & 335544064) === l, r = t.memoizedProps, au = i && vl(
          r.default,
          r.update
        ) !== "none", ce(e, t, l), fe(t), i && a !== null && dt && (t.flags |= 4), au = u, dt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (gt || a === null || It(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ce(e, t, l), fe(t);
    }
  }
  function fe(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (td(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Xf(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (jf(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var r = l.stateNode, m = Zf(t);
            Ni(
              t,
              m,
              r,
              i
            );
            break;
          case 5:
            var b = l.stateNode;
            l.flags & 32 && (qa(b, ""), l.flags &= -33);
            var z = Zf(t);
            Ni(
              t,
              z,
              b,
              i
            );
            break;
          case 3:
          case 4:
            var M = l.stateNode.containerInfo, p = Zf(t);
            Kf(
              t,
              p,
              M,
              i
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (N) {
        pt(t, t.return, N);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function yd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        yd(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Sn = !0, e.reset(), Sn = !1), t = t.sibling;
      }
  }
  function ln(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        gd(e, t), e = e.sibling;
    else cd(e);
  }
  function gd(t, e) {
    var l = t.alternate;
    if (l === null) Jf(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Pf = nl = !1, ad(), ln(e, t), !nl && !_i) {
            if (t = el, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                nh(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Pf = !0;
          }
          el = null;
          break;
        case 5:
          ln(e, t);
          break;
        case 4:
          a = nl, nl = !1, ln(e, t), nl && (_i = !0), nl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Jf(t, !1) : ln(e, t));
          break;
        case 30:
          a = nl, n = ad(), nl = !1, ln(e, t), nl && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = hl(u, i), i = hl(l.memoizedProps, i);
          var r = vl(u.default, u.update);
          r === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, me = 0, e = kf(
            t,
            l,
            e,
            i,
            r,
            u,
            !0
          ), me !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (on(
            t,
            t.memoizedProps.onUpdate
          ), el = n) : n !== null && (n.push.apply(n, el), el = n), nl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          ln(e, t);
      }
  }
  function ul(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        rd(t, e.alternate, e), e = e.sibling;
  }
  function Zl(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Vl(4, l, l.return), Zl(
            l,
            a
          );
          break;
        case 1:
          It(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Im(
            l,
            l.return,
            n
          ), Zl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && yh(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          It(l, l.return), l.tag !== 5 && l.tag !== 27 || lu(l), Zl(
            l,
            a
          );
          break;
        case 6:
          lu(l);
          break;
        case 26:
          It(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || gt || n.parentNode.removeChild(n), Zl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Zl(
            l,
            a
          );
          break;
        case 30:
          It(l, l.return), Zl(
            l,
            a
          );
          break;
        case 7:
          It(l, l.return);
        default:
          Zl(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Qe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, r = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Qe(
            n,
            u,
            l
          ), eu(4, u);
          break;
        case 1:
          if (Qe(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (z) {
              pt(a, a.return, z);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var m = a.stateNode;
            try {
              var b = n.shared.hiddenCallbacks;
              if (b !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < b.length; n++)
                  ws(b[n], m);
            } catch (z) {
              pt(a, a.return, z);
            }
          }
          r && i & 64 && km(u), tl(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && ed(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Pm(u), Qe(
            n,
            u,
            l
          ), r && a === null && i & 4 && Qf(u), tl(u, u.return);
          break;
        case 6:
          Pm(u);
          break;
        case 26:
          m = u.stateNode, u.memoizedState !== null || m === null || Zt || wr(
            mu(m.ownerDocument),
            u.type,
            m
          ), Qe(
            n,
            u,
            l
          ), r && a === null && i & 4 && Qf(u), tl(u, u.return);
          break;
        case 12:
          Qe(
            n,
            u,
            l
          );
          break;
        case 31:
          Qe(
            n,
            u,
            l
          ), r && i & 4 && dd(n, u);
          break;
        case 13:
          Qe(
            n,
            u,
            l
          ), r && i & 4 && hd(n, u);
          break;
        case 22:
          u.memoizedState === null && Qe(
            n,
            u,
            l
          ), tl(u, u.return);
          break;
        case 30:
          Qe(
            n,
            u,
            l
          ), tl(u, u.return);
          break;
        case 7:
          tl(u, u.return);
        default:
          Qe(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function lr(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Xn(l));
  }
  function ar(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Xn(t));
  }
  function xe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Ed(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && id(e);
  }
  function Ed(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && Ri(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        xe(
          t,
          e,
          l,
          a
        ), u & 2048 && eu(9, e);
        break;
      case 1:
        xe(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        xe(
          t,
          e,
          l,
          a
        ), n && Pf && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Xn(u)));
        break;
      case 12:
        if (u & 2048) {
          xe(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var i = e.memoizedProps, r = i.id, m = i.onPostCommit;
            typeof m == "function" && m(
              r,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (b) {
            pt(e, e.return, b);
          }
        } else
          xe(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        xe(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        xe(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = e.stateNode, r = e.alternate, e.memoizedState !== null ? (n && r !== null && r.memoizedState === null && Ri(r), i._visibility & 2 ? xe(
          t,
          e,
          l,
          a
        ) : nu(
          t,
          e
        )) : (n && r !== null && r.memoizedState !== null && Ri(e), i._visibility & 2 ? xe(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, an(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && lr(r, e);
        break;
      case 24:
        xe(
          t,
          e,
          l,
          a
        ), u & 2048 && ar(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (ll(u.child, !0), ll(e.child, !0))), xe(
          t,
          e,
          l,
          a
        );
        break;
      default:
        xe(
          t,
          e,
          l,
          a
        );
    }
  }
  function an(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, r = l, m = a, b = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          an(
            u,
            i,
            r,
            m,
            n
          ), eu(8, i);
          break;
        case 23:
          break;
        case 22:
          var z = i.stateNode;
          i.memoizedState !== null ? z._visibility & 2 ? an(
            u,
            i,
            r,
            m,
            n
          ) : nu(
            u,
            i
          ) : (z._visibility |= 2, an(
            u,
            i,
            r,
            m,
            n
          )), n && b & 2048 && lr(
            i.alternate,
            i
          );
          break;
        case 24:
          an(
            u,
            i,
            r,
            m,
            n
          ), n && b & 2048 && ar(i.alternate, i);
          break;
        default:
          an(
            u,
            i,
            r,
            m,
            n
          );
      }
      e = e.sibling;
    }
  }
  function nu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            nu(l, a), n & 2048 && lr(
              a.alternate,
              a
            );
            break;
          case 24:
            nu(l, a), n & 2048 && ar(a.alternate, a);
            break;
          default:
            nu(l, a);
        }
        e = e.sibling;
      }
  }
  var Ta = 8192;
  function Na(t, e, l) {
    if (t.subtreeFlags & Ta)
      for (t = t.child; t !== null; )
        pd(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function pd(t, e, l) {
    switch (t.tag) {
      case 26:
        Na(
          t,
          e,
          l
        ), t.flags & Ta && (t.memoizedState !== null ? gg(
          l,
          Xe,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Rh(l, t)));
        break;
      case 5:
        Na(
          t,
          e,
          l
        ), t.flags & Ta && (t = t.stateNode, (e & 335544128) === e && Rh(l, t));
        break;
      case 3:
      case 4:
        var a = Xe;
        Xe = mu(t.stateNode.containerInfo), Na(
          t,
          e,
          l
        ), Xe = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ta, Ta = 16777216, Na(
          t,
          e,
          l
        ), Ta = a) : Na(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Ta) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Te === null && (Te = /* @__PURE__ */ new Map()), Te.set(a, n);
        }
        Na(
          t,
          e,
          l
        );
        break;
      default:
        Na(
          t,
          e,
          l
        );
    }
  }
  function Sd(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function uu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Kt = a, Td(
            a,
            t
          );
        }
      Sd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        bd(t), t = t.sibling;
  }
  function bd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        uu(t), t.flags & 2048 && Vl(9, t, t.return);
        break;
      case 3:
        uu(t);
        break;
      case 12:
        uu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Di(t)) : uu(t);
        break;
      default:
        uu(t);
    }
  }
  function Di(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Kt = a, Td(
            a,
            t
          );
        }
      Sd(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Vl(8, e, e.return), Di(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Di(e));
          break;
        default:
          Di(e);
      }
      t = t.sibling;
    }
  }
  function Td(t, e) {
    for (; Kt !== null; ) {
      var l = Kt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Vl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Xn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Kt = a;
      else
        t: for (l = t; Kt !== null; ) {
          a = Kt;
          var n = a.sibling, u = a.return;
          if (sd(a), a === l) {
            Kt = null;
            break t;
          }
          if (n !== null) {
            n.return = u, Kt = n;
            break t;
          }
          Kt = u;
        }
    }
  }
  var my = {
    getCacheForType: function(t) {
      var e = Ft(qt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Ft(qt).controller.signal;
    }
  }, dy = typeof WeakMap == "function" ? WeakMap : Map, vt = 0, Ot = null, it = null, ft = 0, Et = 0, Ne = null, Kl = !1, nn = !1, nr = !1, Ol = 0, xt = 0, Jl = 0, Oa = 0, Mi = 0, Oe = 0, un = 0, iu = null, he = null, ur = !1, Ui = 0, Nd = 0, Hi = 1 / 0, xi = null, $l = null, Mt = 0, Ve = null, za = null, il = 0, ir = 0, cr = null, Od = null, cn = null, fn = null, rn = null, cu = 0, Bi = null;
  function ze() {
    return (vt & 2) !== 0 && ft !== 0 ? ft & -ft : X.T !== null ? gr() : _o();
  }
  function zd() {
    if (Oe === 0)
      if ((ft & 536870912) === 0 || nt) {
        var t = Au;
        Au <<= 1, (Au & 3932160) === 0 && (Au = 262144), Oe = t;
      } else Oe = 536870912;
    return t = Wt.current, t !== null && (t.flags |= 32), Oe;
  }
  function on(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = uh(
        hl(t.memoizedProps, l)
      )), fn === null && (fn = []), fn.push(e.bind(null, a));
    }
  }
  function ve(t, e, l) {
    (t === Ot && (Et === 2 || Et === 9) || t.cancelPendingCommit !== null) && (sn(t, 0), Fl(
      t,
      ft,
      Oe,
      !1
    )), Cn(t, l), ((vt & 2) === 0 || t !== Ot) && (t === Ot && ((vt & 2) === 0 && (Oa |= l), xt === 4 && Fl(
      t,
      ft,
      Oe,
      !1
    )), cl(t));
  }
  function Rd(t, e, l) {
    if ((vt & 6) !== 0) throw Error(f(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || _n(t, e), n = a ? yy(t, e) : rr(t, e, !0), u = a;
    do {
      if (n === 0) {
        nn && !a && Fl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !hy(l)) {
          n = rr(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            e = i;
            t: {
              var r = t;
              n = iu;
              var m = r.current.memoizedState.isDehydrated;
              if (m && (sn(r, i).flags |= 256), i = rr(
                r,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (nr && !m) {
                  r.errorRecoveryDisabledLanes |= u, Oa |= u, n = 4;
                  break t;
                }
                u = he, he = n, u !== null && (he === null ? he = u : he.push.apply(
                  he,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          sn(t, 0), Fl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Fl(
                a,
                e,
                Oe,
                !Kl
              );
              break t;
            case 2:
              he = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (n = Ui + 300 - ye(), 10 < n)) {
            if (Fl(
              a,
              e,
              Oe,
              !Kl
            ), Mu(a, 0, !0) !== 0) break t;
            il = e, a.timeoutHandle = Cr(
              _d.bind(
                null,
                a,
                l,
                he,
                xi,
                ur,
                e,
                Oe,
                Oa,
                un,
                Kl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          _d(
            a,
            l,
            he,
            xi,
            ur,
            e,
            Oe,
            Oa,
            un,
            Kl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    cl(t);
  }
  function _d(t, e, l, a, n, u, i, r, m, b, z, M, p, N) {
    t.timeoutHandle = -1;
    var q = e.subtreeFlags, G = (u & 335544064) === u;
    if (M = null, (G || q & 8192 || (q & 16785408) === 16785408) && (M = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ke
    }, Te = null, pd(
      e,
      u,
      M
    ), G && (q = M, G = t.containerInfo, G = (G.nodeType === 9 ? G : G.ownerDocument).__reactViewTransition, G != null && (q.count++, q.waitingForViewTransition = !0, q = vu.bind(q), G.finished.then(q, q))), q = (u & 62914560) === u ? Ui - ye() : (u & 4194048) === u ? Nd - ye() : 0, q = Eg(
      M,
      q
    ), q !== null)) {
      il = u, t.cancelPendingCommit = q(
        Bd.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          i,
          r,
          m,
          b,
          z,
          M,
          null,
          p,
          N
        )
      ), Fl(t, u, i, !b);
      return;
    }
    Bd(
      t,
      e,
      u,
      l,
      a,
      n,
      i,
      r,
      m,
      b,
      z,
      M
    );
  }
  function hy(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Se(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function Fl(t, e, l, a) {
    e = To(t, e), e &= ~Mi, e &= ~Oa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - Ee(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && Oo(t, l, e);
  }
  function Yi() {
    return (vt & 6) === 0 ? (fu(0), !1) : !0;
  }
  function fr() {
    if (it !== null) {
      if (Et === 0)
        var t = it.return;
      else
        t = it, El = ma = null, yf(t), Wa = null, Zn = 0, t = it;
      for (; t !== null; )
        Wm(t.alternate, t), t = t.return;
      it = null;
    }
  }
  function sn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, Ly(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), il = 0, fr(), Ot = t, it = l = yl(t.current, null), ft = e, Et = 0, Ne = null, Kl = !1, nn = _n(t, e), nr = !1, un = Oe = Mi = Oa = Jl = xt = 0, he = iu = null, ur = !1, Ol = To(t, e), Vu(), l;
  }
  function Cd(t, e) {
    et = null, X.H = vi, e === Fa || e === ei ? (e = Bs(), Et = 3) : e === lf ? (e = Bs(), Et = 4) : Et = e === Mf ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ne = e, it === null && (xt = 1, yi(
      t,
      De(e, t.current)
    ));
  }
  function Ad() {
    var t = Wt.current;
    return t === null ? !0 : (ft & 4194048) === ft ? ae === null : (ft & 62914560) === ft || (ft & 536870912) !== 0 ? t === ae : !1;
  }
  function Dd() {
    var t = X.H;
    return X.H = vi, t === null ? vi : t;
  }
  function Md() {
    var t = X.A;
    return X.A = my, t;
  }
  function qi() {
    xt = 4, Kl || (ft & 4194048) !== ft && Wt.current !== null || (nn = !0), (Jl & 134217727) === 0 && (Oa & 134217727) === 0 || Ot === null || Fl(
      Ot,
      ft,
      Oe,
      !1
    );
  }
  function rr(t, e, l) {
    var a = vt;
    vt |= 2;
    var n = Dd(), u = Md();
    (Ot !== t || ft !== e) && (xi = null, sn(t, e)), e = !1;
    var i = xt;
    t: do
      try {
        if (Et !== 0 && it !== null) {
          var r = it, m = Ne;
          switch (Et) {
            case 8:
              fr(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Wt.current === null && (e = !0);
              var b = Et;
              if (Et = 0, Ne = null, mn(t, r, m, b), l && nn) {
                i = 0;
                break t;
              }
              break;
            default:
              b = Et, Et = 0, Ne = null, mn(t, r, m, b);
          }
        }
        vy(), i = xt;
        break;
      } catch (z) {
        Cd(t, z);
      }
    while (!0);
    return e && t.shellSuspendCounter++, El = ma = null, vt = a, X.H = n, X.A = u, it === null && (Ot = null, ft = 0, Vu()), i;
  }
  function vy() {
    for (; it !== null; ) Ud(it);
  }
  function yy(t, e) {
    var l = vt;
    vt |= 2;
    var a = Dd(), n = Md();
    Ot !== t || ft !== e ? (xi = null, Hi = ye() + 500, sn(t, e)) : nn = _n(
      t,
      e
    );
    t: do
      try {
        if (Et !== 0 && it !== null) {
          e = it;
          var u = Ne;
          e: switch (Et) {
            case 1:
              Et = 0, Ne = null, mn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Hs(u)) {
                Et = 0, Ne = null, Hd(e);
                break;
              }
              e = function() {
                Et !== 2 && Et !== 9 || Ot !== t || (Et = 7), cl(t);
              }, u.then(e, e);
              break t;
            case 3:
              Et = 7;
              break t;
            case 4:
              Et = 5;
              break t;
            case 7:
              Hs(u) ? (Et = 0, Ne = null, Hd(e)) : (Et = 0, Ne = null, mn(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (it.tag) {
                case 26:
                  i = it.memoizedState;
                case 5:
                case 27:
                  var r = it;
                  if (i ? Oh(i) : r.stateNode.complete) {
                    Et = 0, Ne = null;
                    var m = r.sibling;
                    if (m !== null) it = m;
                    else {
                      var b = r.return;
                      b !== null ? (it = b, Li(b)) : it = null;
                    }
                    break e;
                  }
              }
              Et = 0, Ne = null, mn(t, e, u, 5);
              break;
            case 6:
              Et = 0, Ne = null, mn(t, e, u, 6);
              break;
            case 8:
              fr(), xt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        gy();
        break;
      } catch (z) {
        Cd(t, z);
      }
    while (!0);
    return El = ma = null, X.H = a, X.A = n, vt = l, it !== null ? 0 : (Ot = null, ft = 0, Vu(), xt);
  }
  function gy() {
    for (; it !== null && !xv(); )
      Ud(it);
  }
  function Ud(t) {
    var e = $m(t.alternate, t, Ol);
    t.memoizedProps = t.pendingProps, e === null ? Li(t) : it = e;
  }
  function Hd(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = jm(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ft
        );
        break;
      case 11:
        e = jm(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ft
        );
        break;
      case 5:
        yf(e);
        var a = e;
        a === Vt && (nt ? (Wu(a), a.tag === 5 && a.stateNode != null && (Rt = a.stateNode)) : (Wu(a), nt = !0));
      default:
        Wm(l, e), e = it = Ts(e, Ol), e = $m(l, e, Ol);
    }
    t.memoizedProps = t.pendingProps, e === null ? Li(t) : it = e;
  }
  function mn(t, e, l, a) {
    El = ma = null, yf(e), Wa = null, Zn = 0;
    var n = e.return;
    try {
      if (ny(
        t,
        n,
        e,
        l,
        ft
      )) {
        xt = 1, yi(
          t,
          De(l, t.current)
        ), it = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw it = n, u;
      xt = 1, yi(
        t,
        De(l, t.current)
      ), it = null;
      return;
    }
    e.flags & 32768 ? (nt || a === 1 ? t = !0 : nn || (ft & 536870912) !== 0 ? t = !1 : (Kl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Wt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), xd(e, t)) : Li(e);
  }
  function Li(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        xd(
          e,
          Kl
        );
        return;
      }
      t = e.return;
      var l = fy(
        e.alternate,
        e,
        Ol
      );
      if (l !== null) {
        it = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        it = e;
        return;
      }
      it = e = t;
    } while (e !== null);
    xt === 0 && (xt = 5);
  }
  function xd(t, e) {
    do {
      var l = ry(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, it = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        it = t;
        return;
      }
      it = t = l;
    } while (t !== null);
    xt = 6, it = null;
  }
  function Bd(t, e, l, a, n, u, i, r, m, b, z, M) {
    t.cancelPendingCommit = null;
    do
      wi();
    while (Mt !== 0);
    if ((vt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === Ot && (it = Ot = null, ft = 0), za = e, Ve = t, il = l, cr = n, Od = a, Ey(
        t,
        e,
        l,
        i,
        r,
        m,
        M
      );
    }
  }
  function Ey(t, e, l, a, n, u, i) {
    var r = e.lanes | e.childLanes;
    if (ir = r, r |= Qc, Vv(
      t,
      l,
      r,
      a,
      n,
      u
    ), fn = null, (l & 335544064) === l ? (rn = K0(t), a = 10262) : (rn = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Oy(_u, function() {
      return dr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Oi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = X.T, X.T = null, n = P.p, P.p = 2, u = vt, vt |= 4;
      try {
        oy(t, e, l);
      } finally {
        vt = u, P.p = n, X.T = a;
      }
    }
    Mt = 1, Oi ? cn = Vy(
      i,
      t.containerInfo,
      rn,
      or,
      sr,
      Sy,
      mr,
      dr,
      py
    ) : (or(), sr(), mr());
  }
  function py(t) {
    if (Mt !== 0) {
      var e = Ve.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Sy() {
    Mt === 3 && (Mt = 0, gd(za, Ve), Mt = 4);
  }
  function or() {
    if (Mt === 1) {
      Mt = 0;
      var t = Ve, e = za, l = il, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = X.T, X.T = null;
        var n = P.p;
        P.p = 2;
        var u = vt;
        vt |= 4;
        try {
          au = _i = !1, vd(e, t, l), l = zr;
          var i = ms(t.containerInfo), r = l.focusedElem, m = l.selectionRange;
          if (i !== r && r && r.ownerDocument && ss(
            r.ownerDocument.documentElement,
            r
          )) {
            if (m !== null && Lc(r)) {
              var b = m.start, z = m.end;
              if (z === void 0 && (z = b), "selectionStart" in r)
                r.selectionStart = b, r.selectionEnd = Math.min(
                  z,
                  r.value.length
                );
              else {
                var M = r.ownerDocument || document, p = M && M.defaultView || window;
                if (p.getSelection) {
                  var N = p.getSelection(), q = r.textContent.length, G = Math.min(m.start, q), lt = m.end === void 0 ? G : Math.min(m.end, q);
                  !N.extend && G > lt && (i = lt, lt = G, G = i);
                  var S = os(
                    r,
                    G
                  ), y = os(
                    r,
                    lt
                  );
                  if (S && y && (N.rangeCount !== 1 || N.anchorNode !== S.node || N.anchorOffset !== S.offset || N.focusNode !== y.node || N.focusOffset !== y.offset)) {
                    var T = M.createRange();
                    T.setStart(S.node, S.offset), N.removeAllRanges(), G > lt ? (N.addRange(T), N.extend(y.node, y.offset)) : (T.setEnd(y.node, y.offset), N.addRange(T));
                  }
                }
              }
            }
            for (M = [], N = r; N = N.parentNode; )
              N.nodeType === 1 && M.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < M.length; r++) {
              var D = M[r];
              D.element.scrollLeft = D.left, D.element.scrollTop = D.top;
            }
          }
          Sn = !!Or, zr = Or = null;
        } finally {
          vt = u, P.p = n, X.T = a;
        }
      }
      t.current = e, Mt = 2;
    }
  }
  function sr() {
    if (Mt === 2) {
      Mt = 0;
      var t = Ve, e = za, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = X.T, X.T = null;
        var a = P.p;
        P.p = 2;
        var n = vt;
        vt |= 4;
        try {
          rd(t, e.alternate, e);
        } finally {
          vt = n, P.p = a, X.T = l;
        }
      }
      Mt = 3;
    }
  }
  function mr() {
    if (Mt === 4 || Mt === 3) {
      Mt = 0;
      var t = cn;
      cn = null, Bv();
      var e = Ve, l = za, a = il, n = Od, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Mt = 5 : (Mt = 0, za = Ve = null, Yd(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && ($l = null), Sc(a), l = l.stateNode, ge && typeof ge.onCommitFiberRoot == "function")
        try {
          ge.onCommitFiberRoot(
            Rn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = X.T, u = P.p, P.p = 2, X.T = null;
        try {
          for (var i = e.onRecoverableError, r = 0; r < n.length; r++) {
            var m = n[r];
            i(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          X.T = l, P.p = u;
        }
      }
      if (n = fn, i = rn, rn = null, n !== null && (fn = null, i === null && (i = []), t !== null))
        for (m = 0; m < n.length; m++)
          l = (0, n[m])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (il & 3) !== 0 && wi(), cl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Bi ? cu++ : (cu = 0, Bi = e) : (cu = 0, Bi = null), fu(0);
    }
  }
  function Yd(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Xn(e)));
  }
  function wi() {
    return cn !== null && (cn.skipTransition(), cn = null), or(), sr(), mr(), dr();
  }
  function dr() {
    if (Mt !== 5) return !1;
    var t = Ve, e = ir;
    ir = 0;
    var l = Sc(il), a = X.T, n = P.p;
    try {
      P.p = 32 > l ? 32 : l, X.T = null, l = cr, cr = null;
      var u = Ve, i = il;
      if (Mt = 0, za = Ve = null, il = 0, (vt & 6) !== 0) throw Error(f(331));
      var r = vt;
      if (vt |= 4, bd(u.current), Ed(
        u,
        u.current,
        i,
        l
      ), vt = r, fu(0, !1), ge && typeof ge.onPostCommitFiberRoot == "function")
        try {
          ge.onPostCommitFiberRoot(Rn, u);
        } catch {
        }
      return !0;
    } finally {
      P.p = n, X.T = a, Yd(t, e);
    }
  }
  function qd(t, e, l) {
    e = De(l, e), e = Df(t.stateNode, e, 2), t = Gl(t, e, 2), t !== null && (Cn(t, 2), cl(t));
  }
  function pt(t, e, l) {
    if (t.tag === 3)
      qd(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          qd(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && ($l === null || !$l.has(a))) {
            t = De(l, t), l = Hm(2), a = Gl(e, l, 2), a !== null && (xm(
              l,
              a,
              e,
              t
            ), Cn(a, 2), cl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function hr(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new dy();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (nr = !0, n.add(l), t = by.bind(null, t, e, l), e.then(t, t));
  }
  function by(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ot === t && (ft & l) === l && ((xt === 4 || xt === 3 && (ft & 62914560) === ft && 300 > ye() - Ui) && (vt & 2) === 0 ? sn(t, 0) : Mi |= l, un === ft && (un = 0)), cl(t);
  }
  function Ld(t, e) {
    e === 0 && (e = No()), t = ra(t, e), t !== null && (Cn(t, e), cl(t));
  }
  function Ty(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Ld(t, l);
  }
  function Ny(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    a !== null && a.delete(e), Ld(t, l);
  }
  function Oy(t, e) {
    return yc(t, e);
  }
  var dn = null, hn = null, vr = !1, Gi = !1, yr = !1, Wl = 0;
  function cl(t) {
    t !== hn && t.next === null && (hn === null ? dn = hn = t : hn = hn.next = t), Gi = !0, vr || (vr = !0, Ry());
  }
  function fu(t, e) {
    if (!yr && Gi) {
      yr = !0;
      do
        for (var l = !1, a = dn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, r = a.pingedLanes;
              u = (1 << 31 - Ee(42 | t) + 1) - 1, u &= n & ~(i & ~r), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Xd(a, u));
          } else
            u = ft, u = Mu(
              a,
              a === Ot ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || _n(a, u) || (l = !0, Xd(a, u));
          a = a.next;
        }
      while (l);
      yr = !1;
    }
  }
  function zy() {
    wd();
  }
  function wd() {
    Gi = vr = !1;
    var t = 0;
    Wl !== 0 && qy() && (t = Wl);
    for (var e = ye(), l = null, a = dn; a !== null; ) {
      var n = a.next, u = Gd(a, e);
      u === 0 ? (a.next = null, l === null ? dn = n : l.next = n, n === null && (hn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Gi = !0)), a = n;
    }
    Mt !== 0 && Mt !== 5 || fu(t), Wl !== 0 && (Wl = 0);
  }
  function Gd(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - Ee(u), r = 1 << i, m = n[i];
      m === -1 ? ((r & l) === 0 || (r & a) !== 0) && (n[i] = Qv(r, e)) : m <= e && (t.expiredLanes |= r), u &= ~r;
    }
    if (e = Ot, l = ft, l = Mu(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Et === 2 || Et === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && gc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || _n(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && gc(a), Sc(l)) {
        case 2:
        case 8:
          l = So;
          break;
        case 32:
          l = _u;
          break;
        case 268435456:
          l = bo;
          break;
        default:
          l = _u;
      }
      return a = jd.bind(null, t), l = yc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && gc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function jd(t, e) {
    if (Mt !== 0 && Mt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (wi() && t.callbackNode !== l)
      return null;
    var a = ft;
    return a = Mu(
      t,
      t === Ot ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Rd(t, a, e), Gd(t, ye()), t.callbackNode != null && t.callbackNode === l ? jd.bind(null, t) : null);
  }
  function Xd(t, e) {
    if (wi()) return null;
    Rd(t, e, !0);
  }
  function Ry() {
    wy(function() {
      (vt & 6) !== 0 ? yc(
        po,
        zy
      ) : wd();
    });
  }
  function gr() {
    if (Wl === 0) {
      var t = va;
      t === 0 && (t = Cu, Cu <<= 1, (Cu & 261888) === 0 && (Cu = 256)), Wl = t;
    }
    return Wl;
  }
  function Qd(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Yu(t);
  }
  function _y(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Qd(
        (n[oe] || null).action
      ), i = a.submitter;
      i && (e = (e = i[oe] || null) ? Qd(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var r = new Gu(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Wl !== 0) {
                  var m = new FormData(n, i);
                  zf(
                    l,
                    {
                      pending: !0,
                      data: m,
                      method: n.method,
                      action: u
                    },
                    null,
                    m
                  );
                }
              } else
                typeof u == "function" && (r.preventDefault(), m = new FormData(n, i), zf(
                  l,
                  {
                    pending: !0,
                    data: m,
                    method: n.method,
                    action: u
                  },
                  u,
                  m
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Er = 0; Er < Xc.length; Er++) {
    var pr = Xc[Er], Cy = pr.toLowerCase(), Ay = pr[0].toUpperCase() + pr.slice(1);
    Ge(
      Cy,
      "on" + Ay
    );
  }
  Ge(vs, "onAnimationEnd"), Ge(ys, "onAnimationIteration"), Ge(gs, "onAnimationStart"), Ge("dblclick", "onDoubleClick"), Ge("focusin", "onFocus"), Ge("focusout", "onBlur"), Ge(L0, "onTransitionRun"), Ge(w0, "onTransitionStart"), Ge(G0, "onTransitionCancel"), Ge(Es, "onTransitionEnd"), Ba("onMouseEnter", ["mouseout", "mouseover"]), Ba("onMouseLeave", ["mouseout", "mouseover"]), Ba("onPointerEnter", ["pointerout", "pointerover"]), Ba("onPointerLeave", ["pointerout", "pointerover"]), ia(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ia(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ia("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ia(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ia(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ia(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ru = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Dy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ru)
  );
  function Vd(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var r = a[i], m = r.instance, b = r.currentTarget;
            if (r = r.listener, m !== u && n.isPropagationStopped())
              break t;
            u = r, n.currentTarget = b;
            try {
              u(n);
            } catch (z) {
              Qu(z);
            }
            n.currentTarget = null, u = m;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (r = a[i], m = r.instance, b = r.currentTarget, r = r.listener, m !== u && n.isPropagationStopped())
              break t;
            u = r, n.currentTarget = b;
            try {
              u(n);
            } catch (z) {
              Qu(z);
            }
            n.currentTarget = null, u = m;
          }
      }
    }
  }
  function ct(t, e) {
    var l = e[Ao];
    l === void 0 && (l = e[Ao] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (Zd(e, t, 2, !1), l.add(a));
  }
  function Sr(t, e, l) {
    var a = 0;
    e && (a |= 4), Zd(
      l,
      t,
      a,
      e
    );
  }
  var ji = "_reactListening" + Math.random().toString(36).slice(2);
  function br(t) {
    if (!t[ji]) {
      t[ji] = !0, Uo.forEach(function(l) {
        l !== "selectionchange" && (Dy.has(l) || Sr(l, !1, t), Sr(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[ji] || (e[ji] = !0, Sr("selectionchange", !1, e));
    }
  }
  function Zd(t, e, l, a) {
    switch (xh(e)) {
      case 2:
        var n = Tg;
        break;
      case 8:
        n = Ng;
        break;
      default:
        n = jr;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !Cc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function Tr(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var r = a.stateNode.containerInfo;
          if (r === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var m = i.tag;
              if ((m === 3 || m === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; r !== null; ) {
            if (i = ua(r), i === null) return;
            if (m = i.tag, m === 5 || m === 6 || m === 26 || m === 27) {
              a = u = i;
              continue t;
            }
            r = r.parentNode;
          }
        }
        a = a.return;
      }
    Zo(function() {
      var b = u, z = Rc(l), M = [];
      t: {
        var p = ps.get(t);
        if (p !== void 0) {
          var N = Gu, q = t;
          switch (t) {
            case "keypress":
              if (Lu(l) === 0) break t;
            case "keydown":
            case "keyup":
              N = h0;
              break;
            case "focusin":
              q = "focus", N = Uc;
              break;
            case "focusout":
              q = "blur", N = Uc;
              break;
            case "beforeblur":
            case "afterblur":
              N = Uc;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              N = $o;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = l0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = p0;
              break;
            case vs:
            case ys:
            case gs:
              N = u0;
              break;
            case Es:
              N = b0;
              break;
            case "scroll":
            case "scrollend":
              N = t0;
              break;
            case "wheel":
              N = N0;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = c0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = Wo;
              break;
            case "submit":
              N = g0;
              break;
            case "toggle":
            case "beforetoggle":
              N = z0;
          }
          var G = (e & 4) !== 0, lt = !G && (t === "scroll" || t === "scrollend"), S = G ? p !== null ? p + "Capture" : null : p;
          G = [];
          for (var y = b, T; y !== null; ) {
            var D = y;
            if (T = D.stateNode, D = D.tag, D !== 5 && D !== 26 && D !== 27 || T === null || S === null || (D = Mn(y, S), D != null && G.push(
              ou(y, D, T)
            )), lt) break;
            y = y.return;
          }
          0 < G.length && (p = new N(
            p,
            q,
            null,
            l,
            z
          ), M.push({ event: p, listeners: G }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (N = t === "mouseover" || t === "pointerover", p = t === "mouseout" || t === "pointerout", N && l !== zc && (q = l.relatedTarget || l.fromElement) && (ua(q) || q[Ua]))
            break t;
          (p || N) && (q = z.window === z ? z : (N = z.ownerDocument) ? N.defaultView || N.parentWindow : window, p ? (N = l.relatedTarget || l.toElement, p = b, N = N ? ua(N) : null, N !== null && (lt = g(N), G = N.tag, N !== lt || G !== 5 && G !== 27 && G !== 6) && (N = null)) : (p = null, N = b), p !== N && (G = $o, D = "onMouseLeave", S = "onMouseEnter", y = "mouse", (t === "pointerout" || t === "pointerover") && (G = Wo, D = "onPointerLeave", S = "onPointerEnter", y = "pointer"), lt = p == null ? q : Dn(p), T = N == null ? q : Dn(N), q = new G(
            D,
            y + "leave",
            p,
            l,
            z
          ), q.target = lt, q.relatedTarget = T, D = null, ua(z) === b && (G = new G(
            S,
            y + "enter",
            N,
            l,
            z
          ), G.target = T, G.relatedTarget = lt, D = G), lt = D, G = p && N ? Ut(
            p,
            N,
            My
          ) : null, p !== null && Kd(
            M,
            q,
            p,
            G,
            !1
          ), N !== null && lt !== null && Kd(
            M,
            lt,
            N,
            G,
            !0
          )));
        }
        t: {
          if (p = b ? Dn(b) : window, N = p.nodeName && p.nodeName.toLowerCase(), N === "select" || N === "input" && p.type === "file")
            var L = ns;
          else if (ls(p))
            if (us)
              L = B0;
            else {
              L = H0;
              var rt = U0;
            }
          else
            N = p.nodeName, !N || N.toLowerCase() !== "input" || p.type !== "checkbox" && p.type !== "radio" ? b && Oc(b.elementType) && (L = ns) : L = x0;
          if (L && (L = L(t, b))) {
            as(
              M,
              L,
              l,
              z
            );
            break t;
          }
          rt && rt(t, p, b);
        }
        switch (rt = b ? Dn(b) : window, t) {
          case "focusin":
            (ls(rt) || rt.contentEditable === "true") && (ja = rt, wc = b, wn = null);
            break;
          case "focusout":
            wn = wc = ja = null;
            break;
          case "mousedown":
            Gc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Gc = !1, ds(M, l, z);
            break;
          case "selectionchange":
            if (q0) break;
          case "keydown":
          case "keyup":
            ds(M, l, z);
        }
        var Q;
        if (xc)
          t: {
            switch (t) {
              case "compositionstart":
                var J = "onCompositionStart";
                break t;
              case "compositionend":
                J = "onCompositionEnd";
                break t;
              case "compositionupdate":
                J = "onCompositionUpdate";
                break t;
            }
            J = void 0;
          }
        else
          Ga ? ts(t, l) && (J = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (J = "onCompositionStart");
        J && (ko && l.locale !== "ko" && (Ga || J !== "onCompositionStart" ? J === "onCompositionEnd" && Ga && (Q = Ko()) : (Ml = z, Ac = "value" in Ml ? Ml.value : Ml.textContent, Ga = !0)), rt = Xi(b, J), 0 < rt.length && (J = new Fo(
          J,
          t,
          null,
          l,
          z
        ), M.push({ event: J, listeners: rt }), Q ? J.data = Q : (Q = es(l), Q !== null && (J.data = Q)))), (Q = _0 ? C0(t, l) : A0(t, l)) && (J = Xi(b, "onBeforeInput"), 0 < J.length && (rt = new Fo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          z
        ), M.push({
          event: rt,
          listeners: J
        }), rt.data = Q)), _y(
          M,
          t,
          b,
          l,
          z
        );
      }
      Vd(M, e);
    });
  }
  function ou(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Xi(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Mn(t, l), n != null && a.unshift(
        ou(t, n, u)
      ), n = Mn(t, e), n != null && a.push(
        ou(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function My(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Kd(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var r = l, m = r.alternate, b = r.stateNode;
      if (r = r.tag, m !== null && m === a) break;
      r !== 5 && r !== 26 && r !== 27 || b === null || (m = b, n ? (b = Mn(l, u), b != null && i.unshift(
        ou(l, b, m)
      )) : n || (b = Mn(l, u), b != null && i.push(
        ou(l, b, m)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var Uy = /\r\n?/g, Hy = /\u0000|\uFFFD/g;
  function Jd(t) {
    return (typeof t == "string" ? t : "" + t).replace(Uy, `
`).replace(Hy, "");
  }
  function $d(t, e) {
    return e = Jd(e), Jd(t) === e;
  }
  function St(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || qa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && qa(t, "" + a);
        else return;
        break;
      case "className":
        Bu(t, "class", a);
        break;
      case "tabIndex":
        Bu(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Bu(t, l, a);
        break;
      case "style":
        Qo(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Bu(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Yu(a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (e !== "input" && St(t, e, "name", n.name, n, null), St(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), St(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), St(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (St(t, e, "encType", n.encType, n, null), St(t, e, "method", n.method, n, null), St(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Yu(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = ke);
        return;
      case "onScroll":
        a != null && ct("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ct("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Yu(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        ct("beforetoggle", t), ct("toggle", t), xu(t, "popover", a);
        break;
      case "xlinkActuate":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ml(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ml(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ml(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ml(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        xu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Iv.get(l) || l, xu(t, l, a);
        else return;
    }
    dt = !0;
  }
  function Nr(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        Qo(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") qa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          qa(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ct("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ct("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = ke);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Ho.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[oe] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            dt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : xu(t, l, a);
          }
        return;
    }
    dt = !0;
  }
  function Pt(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        ct("error", t), ct("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var i = l[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  St(t, e, u, i, l, null);
              }
          }
        n && St(t, e, "srcSet", l.srcSet, l, null), a && St(t, e, "src", l.src, l, null);
        return;
      case "input":
        ct("invalid", t);
        var r = u = i = n = null, m = null, b = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var z = l[a];
            if (z != null)
              switch (a) {
                case "name":
                  n = z;
                  break;
                case "type":
                  i = z;
                  break;
                case "checked":
                  m = z;
                  break;
                case "defaultChecked":
                  b = z;
                  break;
                case "value":
                  u = z;
                  break;
                case "defaultValue":
                  r = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(f(137, e));
                  break;
                default:
                  St(t, e, a, z, l, null);
              }
          }
        wo(
          t,
          u,
          r,
          m,
          b,
          i,
          n,
          !1
        );
        return;
      case "select":
        ct("invalid", t), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (r = l[n], r != null))
            switch (n) {
              case "value":
                u = r;
                break;
              case "defaultValue":
                i = r;
                break;
              case "multiple":
                a = r;
              default:
                St(t, e, n, r, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? Ya(t, !!a, e, !1) : l != null && Ya(t, !!a, l, !0);
        return;
      case "textarea":
        ct("invalid", t), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (r = l[i], r != null))
            switch (i) {
              case "value":
                a = r;
                break;
              case "defaultValue":
                n = r;
                break;
              case "children":
                u = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(f(91));
                break;
              default:
                St(t, e, i, r, l, null);
            }
        jo(t, a, n, u);
        return;
      case "option":
        for (m in l)
          l.hasOwnProperty(m) && (a = l[m], a != null) && (m === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : St(t, e, m, a, l, null));
        return;
      case "dialog":
        ct("beforetoggle", t), ct("toggle", t), ct("cancel", t), ct("close", t);
        break;
      case "iframe":
      case "object":
        ct("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ru.length; a++)
          ct(ru[a], t);
        break;
      case "image":
        ct("error", t), ct("load", t);
        break;
      case "details":
        ct("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ct("error", t), ct("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (b in l)
          if (l.hasOwnProperty(b) && (a = l[b], a != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                St(t, e, b, a, l, null);
            }
        return;
      default:
        if (Oc(e)) {
          for (z in l)
            l.hasOwnProperty(z) && (a = l[z], a !== void 0 && Nr(
              t,
              e,
              z,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (r in l)
      l.hasOwnProperty(r) && (a = l[r], a != null && St(t, e, r, a, l, null));
  }
  var xy = {};
  function By(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, u = null, i = null, r = null, m = null, b = null, z = null;
        for (N in l) {
          var M = l[N];
          if (l.hasOwnProperty(N) && M != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = M;
              default:
                a.hasOwnProperty(N) || St(t, e, N, null, a, M);
            }
        }
        for (var p in a) {
          var N = a[p];
          if (M = l[p], a.hasOwnProperty(p) && (N != null || M != null))
            switch (p) {
              case "type":
                N !== M && (dt = !0), u = N;
                break;
              case "name":
                N !== M && (dt = !0), n = N;
                break;
              case "checked":
                N !== M && (dt = !0), b = N;
                break;
              case "defaultChecked":
                N !== M && (dt = !0), z = N;
                break;
              case "value":
                N !== M && (dt = !0), i = N;
                break;
              case "defaultValue":
                N !== M && (dt = !0), r = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(f(137, e));
                break;
              default:
                N !== M && St(
                  t,
                  e,
                  p,
                  N,
                  a,
                  M
                );
            }
        }
        Tc(
          t,
          i,
          r,
          m,
          b,
          z,
          u,
          n
        );
        return;
      case "select":
        N = i = r = p = null;
        for (u in l)
          if (m = l[u], l.hasOwnProperty(u) && m != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                N = m;
              default:
                a.hasOwnProperty(u) || St(
                  t,
                  e,
                  u,
                  null,
                  a,
                  m
                );
            }
        for (n in a)
          if (u = a[n], m = l[n], a.hasOwnProperty(n) && (u != null || m != null))
            switch (n) {
              case "value":
                u !== m && (dt = !0), p = u;
                break;
              case "defaultValue":
                u !== m && (dt = !0), r = u;
                break;
              case "multiple":
                u !== m && (dt = !0), i = u;
              default:
                u !== m && St(
                  t,
                  e,
                  n,
                  u,
                  a,
                  m
                );
            }
        e = r, l = i, a = N, p != null ? Ya(t, !!l, p, !1) : !!a != !!l && (e != null ? Ya(t, !!l, e, !0) : Ya(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        N = p = null;
        for (r in l)
          if (n = l[r], l.hasOwnProperty(r) && n != null && !a.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                St(t, e, r, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (dt = !0), p = n;
                break;
              case "defaultValue":
                n !== u && (dt = !0), N = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && St(t, e, i, n, a, u);
            }
        Go(t, p, N);
        return;
      case "option":
        for (var q in l)
          p = l[q], l.hasOwnProperty(q) && p != null && !a.hasOwnProperty(q) && (q === "selected" ? t.selected = !1 : St(
            t,
            e,
            q,
            null,
            a,
            p
          ));
        for (m in a)
          p = a[m], N = l[m], a.hasOwnProperty(m) && p !== N && (p != null || N != null) && (m === "selected" ? (p !== N && (dt = !0), t.selected = p && typeof p != "function" && typeof p != "symbol") : St(
            t,
            e,
            m,
            p,
            a,
            N
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var G in l)
          p = l[G], l.hasOwnProperty(G) && p != null && !a.hasOwnProperty(G) && St(t, e, G, null, a, p);
        for (b in a)
          if (p = a[b], N = l[b], a.hasOwnProperty(b) && p !== N && (p != null || N != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(f(137, e));
                break;
              default:
                St(
                  t,
                  e,
                  b,
                  p,
                  a,
                  N
                );
            }
        return;
      default:
        if (Oc(e)) {
          for (var lt in l)
            p = l[lt], l.hasOwnProperty(lt) && p !== void 0 && !a.hasOwnProperty(lt) && Nr(
              t,
              e,
              lt,
              void 0,
              a,
              p
            );
          for (z in a)
            p = a[z], N = l[z], !a.hasOwnProperty(z) || p === N || p === void 0 && N === void 0 || Nr(
              t,
              e,
              z,
              p,
              a,
              N
            );
          return;
        }
    }
    for (var S in l)
      p = l[S], l.hasOwnProperty(S) && p != null && !a.hasOwnProperty(S) && St(t, e, S, null, a, p);
    for (M in a)
      p = a[M], N = l[M], !a.hasOwnProperty(M) || p === N || p == null && N == null || St(t, e, M, p, a, N);
  }
  function Fd(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Yy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, r = n.duration;
        if (u && r && Fd(i)) {
          for (i = 0, r = n.responseEnd, a += 1; a < l.length; a++) {
            var m = l[a], b = m.startTime;
            if (b > r) break;
            var z = m.transferSize, M = m.initiatorType;
            z && Fd(M) && (m = m.responseEnd, i += z * (m < r ? 1 : (r - b) / (m - b)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Or = null, zr = null;
  function su(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Wd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function kd(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Id(t, e, l, a) {
    return l = su(
      l
    ).createElement(t), l[$t] = a, l[oe] = e, Pt(l, t, e), Qt(l), l;
  }
  function Rr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var _r = null;
  function qy() {
    var t = window.event;
    return t && t.type === "popstate" ? t === _r ? !1 : (_r = t, !0) : (_r = null, !1);
  }
  var Cr = typeof setTimeout == "function" ? setTimeout : void 0, Ly = typeof clearTimeout == "function" ? clearTimeout : void 0, Pd = typeof Promise == "function" ? Promise : void 0, th = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Cr, wy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Pd < "u" ? function(t) {
    return Pd.resolve(null).then(t).catch(Gy);
  } : Cr;
  function Gy(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function kl(t) {
    return t === "head";
  }
  function eh(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), bn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Yr(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Yr(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, r = u.nodeName;
            u[An] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Yr(t.ownerDocument.body);
      l = n;
    } while (l);
    bn(e);
  }
  function lh(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function ah(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function nh(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function jy(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Ar(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return jy(e, l, t);
  }
  function Xy(t) {
    return t.documentElement.clientHeight;
  }
  function Qy(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Vy(t, e, l, a, n, u, i, r, m) {
    var b = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var z = b.startViewTransition({
        update: function() {
          var p = b.defaultView, N = p.navigation && p.navigation.transition, q = b.fonts.status;
          a();
          var G = [];
          if (q === "loaded" && (Xy(b), b.fonts.status === "loading" && G.push(b.fonts.ready)), q = G.length, t !== null)
            for (var lt = t.suspenseyImages, S = 0, y = 0; y < lt.length; y++) {
              var T = lt[y];
              if (!T.complete) {
                var D = T.getBoundingClientRect();
                if (0 < D.bottom && 0 < D.right && D.top < p.innerHeight && D.left < p.innerWidth) {
                  if (S += zh(T), S > Zi) {
                    G.length = q;
                    break;
                  }
                  T = new Promise(
                    Qy.bind(T)
                  ), G.push(T);
                }
              }
            }
          if (0 < G.length)
            return p = Promise.race([
              Promise.all(G),
              new Promise(function(L) {
                return setTimeout(L, 500);
              })
            ]).then(n, n), (N ? Promise.allSettled([N.finished, p]) : p).then(u, u);
          if (n(), N)
            return N.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      b.__reactViewTransition = z;
      var M = [];
      return z.ready.then(
        function() {
          for (var p = b.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < p.length; N++) {
            var q = p[N], G = q.effect, lt = G.pseudoElement;
            if (lt != null && lt.startsWith("::view-transition")) {
              M.push(q), q = G.getKeyframes();
              for (var S = lt = void 0, y = !0, T = 0; T < q.length; T++) {
                var D = q[T], L = D.width;
                if (lt === void 0) lt = L;
                else if (lt !== L) {
                  y = !1;
                  break;
                }
                if (L = D.height, S === void 0) S = L;
                else if (S !== L) {
                  y = !1;
                  break;
                }
                delete D.width, delete D.height, D.transform === "none" && delete D.transform;
              }
              y && lt !== void 0 && S !== void 0 && (G.setKeyframes(q), y = getComputedStyle(
                G.target,
                G.pseudoElement
              ), y.width !== lt || y.height !== S) && (y = q[0], y.width = lt, y.height = S, y = q[q.length - 1], y.width = lt, y.height = S, G.setKeyframes(q));
            }
          }
          i();
        },
        function(p) {
          b.__reactViewTransition === z && (b.__reactViewTransition = null);
          try {
            typeof p == "object" && p !== null && p.name === "InvalidStateError" && (p.message === "View transition was skipped because document visibility state is hidden." || p.message === "Skipping view transition because document visibility state has become hidden." || p.message === "Skipping view transition because viewport size changed." || p.message === "Transition was aborted because of invalid state") && (p = null), p !== null && m(p);
          } finally {
            a(), n(), i();
          }
        }
      ), z.finished.finally(function() {
        for (var p = 0; p < M.length; p++)
          M[p].cancel();
        b.__reactViewTransition === z && (b.__reactViewTransition = null), r();
      }), z;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function Ra(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Ra.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : I({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Ra.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Ra.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function uh(t) {
    return {
      name: t,
      group: new Ra("group", t),
      imagePair: new Ra("image-pair", t),
      old: new Ra("old", t),
      new: new Ra("new", t)
    };
  }
  function Re(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Re.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (ch(u, t, e, l) === -1) {
        var i = this, r = e;
        l != null && typeof l != "boolean" && l.once === !0 && (r = function(m) {
          i.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, m) : e.handleEvent(m);
        }), a !== null && (n = i.removeEventListener.bind(
          i,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = vn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: r,
          cleanup: n
        }), v(
          this._fragmentFiber.child,
          !1,
          Zy,
          t,
          r,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Zy(t, e, l, a) {
    return x(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Re.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = ch(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = vn(n.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        Ky,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function Ky(t, e, l, a) {
    return x(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function vn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function ih(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function ch(t, e, l, a) {
    if (t.length === 0) return -1;
    a = ih(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && ih(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Re.prototype.dispatchEvent = function(t) {
    var e = H(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = x(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            vn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            vn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Re.prototype.focus = function(t) {
    v(
      this._fragmentFiber.child,
      !0,
      fh,
      t,
      void 0,
      void 0
    );
  };
  function fh(t, e) {
    return t.tag === 6 ? !1 : (t = x(t), ng(t, e));
  }
  Re.prototype.focusLast = function(t) {
    var e = [];
    v(
      this._fragmentFiber.child,
      !0,
      Dr,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !fh(e[l], t); l--) ;
  };
  function Dr(t, e) {
    return e.push(t), !1;
  }
  Re.prototype.blur = function() {
    var t = H(
      this._fragmentFiber
    );
    t !== null && (t = x(t), t = su(t).activeElement, t !== null && v(
      this._fragmentFiber.child,
      !1,
      Jy,
      t,
      void 0,
      void 0
    ));
  };
  function Jy(t, e) {
    return t.tag === 6 ? !1 : (t = x(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Re.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), v(
      this._fragmentFiber.child,
      !1,
      $y,
      t,
      void 0,
      void 0
    );
  };
  function $y(t, e) {
    return t.tag === 6 || (t = x(t), e.observe(t)), !1;
  }
  Re.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), v(
        this._fragmentFiber.child,
        !1,
        Fy,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Ze.length; l++) {
        var a = Ze[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ze[e++] = a;
      }
      Ze.length = e;
    }
  };
  function Fy(t, e) {
    return t.tag === 6 || (t = x(t), e.unobserve(t)), !1;
  }
  var Ze = [], Mr = !1;
  function Wy(t, e, l) {
    Ze.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Mr || (Mr = !0, ug(function() {
      Mr = !1;
      var a = Ze;
      Ze = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Re.prototype.getClientRects = function() {
    var t = [];
    return v(
      this._fragmentFiber.child,
      !1,
      ky,
      t,
      void 0,
      void 0
    ), t;
  };
  function ky(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = x(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Re.prototype.getRootNode = function(t) {
    var e = H(
      this._fragmentFiber
    );
    return e === null ? this : x(e).getRootNode(t);
  }, Re.prototype.compareDocumentPosition = function(t) {
    var e = H(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    v(
      this._fragmentFiber.child,
      !1,
      Dr,
      l,
      void 0,
      void 0
    );
    var a = x(e);
    if (l.length === 0) {
      if (l = a, j(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(t);
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = V(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = x(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = x(l[0]), n = x(l[l.length - 1]);
    var u = j(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), r = n.compareDocumentPosition(t), m = i & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || m || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Iy(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Iy(t, e, l, a, n) {
    var u = ua(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = e, e = H(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = Ut(
      l,
      u,
      Tt
    ), e === null ? e = !1 : (v(
      e,
      !0,
      at,
      u,
      l
    ), u = $, $ = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = Ut(
      a,
      u,
      Tt
    ), e === null ? e = !1 : (v(
      e,
      !0,
      Ct,
      u,
      a
    ), u = $, F = $ = null, e = u !== null)), e) : !1;
  }
  function rh(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Re.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    v(
      this._fragmentFiber.child,
      !1,
      Dr,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = V(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || H(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = x(a), rh(t, l);
        return;
      }
      if (a = x(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = x(n), rh(n, l)) : x(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Py(t, e) {
    return t = x(t), oh(t, e), !1;
  }
  function oh(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function sh(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          vn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, r = 0; r < Ze.length; r++) {
        var m = Ze[r];
        (m.fragmentInstance !== e || m.observer !== u || m.instance !== t) && (Ze[i++] = m);
      }
      Ze.length = i, u.observe(t);
    }), oh(t, e));
  }
  function tg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          vn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? Wy(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Ur(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ur(l), Hu(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function eg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[An])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Be(t.nextSibling), t === null) break;
    }
    return null;
  }
  function lg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Be(t.nextSibling), t === null)) return null;
    return t;
  }
  function mh(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Be(t.nextSibling), t === null)) return null;
    return t;
  }
  function Hr(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function xr(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function ag(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Be(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Br = null;
  function dh(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Be(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function hh(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function ng(t, e) {
    function l() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function ug(t) {
    th(function() {
      th(function(e) {
        return t(e);
      });
    });
  }
  function vh(t, e, l) {
    switch (e = su(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function yh(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && St(t, e, a, null, xy, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ke && (t.onclick = null), Hu(t);
  }
  function Yr(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Hu(t);
  }
  var Ye = /* @__PURE__ */ new Map(), gh = /* @__PURE__ */ new Set();
  function mu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var zl = P.d;
  P.d = {
    f: ig,
    r: cg,
    D: fg,
    C: rg,
    L: og,
    m: sg,
    X: dg,
    S: mg,
    M: hg
  };
  function ig() {
    var t = zl.f(), e = Yi();
    return t || e;
  }
  function cg(t) {
    var e = Ha(t);
    e !== null && e.tag === 5 && e.type === "form" ? pm(e) : zl.r(t);
  }
  var yn = typeof document > "u" ? null : document;
  function Eh(t, e, l) {
    var a = yn;
    if (a && typeof e == "string" && e) {
      var n = Ce(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), gh.has(n) || (gh.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), Pt(e, "link", t), Qt(e), a.head.appendChild(e)));
    }
  }
  function fg(t) {
    zl.D(t), Eh("dns-prefetch", t, null);
  }
  function rg(t, e) {
    zl.C(t, e), Eh("preconnect", t, e);
  }
  function og(t, e, l) {
    zl.L(t, e, l);
    var a = yn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Ce(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Ce(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Ce(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Ce(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = gn(t);
          break;
        case "script":
          u = En(t);
      }
      if (!(Ye.has(u) || (t = I(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ye.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(du(u)) || e === "script" && a.querySelector(hu(u))))) {
        var i = a.createElement("link");
        Pt(i, "link", t), e === "style" && (i[Uu] = !0, i.onload = i.onerror = function() {
          Mo(i);
        }), Qt(i), a.head.appendChild(i);
      }
    }
  }
  function sg(t, e) {
    zl.m(t, e);
    var l = yn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Ce(a) + '"][href="' + Ce(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = En(t);
      }
      if (!Ye.has(u) && (t = I({ rel: "modulepreload", href: t }, e), Ye.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(hu(u)))
              return;
        }
        a = l.createElement("link"), Pt(a, "link", t), Qt(a), l.head.appendChild(a);
      }
    }
  }
  function mg(t, e, l) {
    zl.S(t, e, l);
    var a = yn;
    if (a && t) {
      var n = xa(a).hoistableStyles, u = gn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var r = { loading: 0, preload: null };
        if (i = a.querySelector(
          du(u)
        ))
          r.loading = 5;
        else {
          t = I(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ye.get(u)) && qr(t, l);
          var m = i = a.createElement("link");
          Qt(m), Pt(m, "link", t), m._p = new Promise(function(b, z) {
            m.onload = b, m.onerror = z;
          }), m.addEventListener("load", function() {
            r.loading |= 1;
          }), m.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, Qi(i, e, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: r
        }, n.set(u, i);
      }
    }
  }
  function dg(t, e) {
    zl.X(t, e);
    var l = yn;
    if (l && t) {
      var a = xa(l).hoistableScripts, n = En(t), u = a.get(n);
      u || (u = l.querySelector(hu(n)), u || (t = I({ src: t, async: !0 }, e), (e = Ye.get(n)) && Lr(t, e), u = l.createElement("script"), Qt(u), Pt(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function hg(t, e) {
    zl.M(t, e);
    var l = yn;
    if (l && t) {
      var a = xa(l).hoistableScripts, n = En(t), u = a.get(n);
      u || (u = l.querySelector(hu(n)), u || (t = I({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && Lr(t, e), u = l.createElement("script"), Qt(u), Pt(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function ph(t, e, l, a) {
    var n = (n = Cl.current) ? mu(n) : null;
    if (!n) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = gn(l.href), e = xa(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = gn(l.href);
          var u = xa(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            du(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Ye.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ye.set(t, u)), vg(
            n,
            t,
            u,
            i.state
          ))), e && a === null)
            throw Error(f(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = En(l), e = xa(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, t));
    }
  }
  function gn(t) {
    return 'href="' + Ce(t) + '"';
  }
  function du(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Sh(t) {
    return I({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function vg(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Uu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Uu] = !0, e.onload = e.onerror = Mo.bind(null, e), Pt(e, "link", l), Qt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function En(t) {
    return '[src="' + Ce(t) + '"]';
  }
  function hu(t) {
    return "script[async]" + t;
  }
  function bh(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Ce(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Qt(a), a;
          var n = I({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Qt(a), Pt(a, "style", n), Qi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = gn(l.href);
          var u = t.querySelector(
            du(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Qt(u), u;
          a = Sh(l), (n = Ye.get(n)) && qr(a, n), u = (t.ownerDocument || t).createElement("link"), Qt(u);
          var i = u;
          return i._p = new Promise(function(r, m) {
            i.onload = r, i.onerror = m;
          }), Pt(u, "link", a), e.state.loading |= 4, Qi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = En(l.src), (n = t.querySelector(
            hu(u)
          )) ? (e.instance = n, Qt(n), n) : (a = l, (n = Ye.get(u)) && (a = I({}, l), Lr(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Qt(n), Pt(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Qi(a, l.precedence, t));
    return e.instance;
  }
  function Qi(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var r = a[i];
      if (r.dataset.precedence === e) u = r;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function qr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Lr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Vi = null;
  function Th(t, e, l) {
    if (Vi === null) {
      var a = /* @__PURE__ */ new Map(), n = Vi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Vi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[An] || u[$t] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var r = a.get(i);
        r ? r.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function wr(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function yg(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function Nh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Oh(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function zh(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Rh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += zh(e), t.suspenseyImages.push(e)), t = pg.bind(t), e.decode().then(t, t));
  }
  function gg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = gn(a.href), u = e.querySelector(
          du(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = vu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Qt(u);
          return;
        }
        u = e.ownerDocument || e, a = Sh(a), (n = Ye.get(n)) && qr(a, n), u = u.createElement("link"), Qt(u);
        var i = u;
        i._p = new Promise(function(r, m) {
          i.onload = r, i.onerror = m;
        }), Pt(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = vu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Zi = 0;
  function Eg(t, e) {
    return t.stylesheets && t.count === 0 && Ji(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Ji(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Zi === 0 && (Zi = 62500 * Yy());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Ji(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Zi ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function _h(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Ji(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function vu() {
    this.count--, _h(this);
  }
  function pg() {
    this.imgCount--, _h(this);
  }
  var Ki = null;
  function Ji(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ki = /* @__PURE__ */ new Map(), e.forEach(Sg, t), Ki = null, vu.call(t));
  }
  function Sg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Ki.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ki.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = vu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var pn = {
    $$typeof: Bt,
    Provider: null,
    Consumer: null,
    _currentValue: ol,
    _currentValue2: ol,
    _threadCount: 0
  };
  function bg(t, e, l, a, n, u, i, r, m) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ec(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ec(0), this.hiddenUpdates = Ec(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = m, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ch(t, e, l, a, n, u, i, r, m, b, z, M) {
    return t = new bg(
      t,
      e,
      l,
      i,
      m,
      b,
      z,
      M,
      r
    ), e = 1, u === !0 && (e |= 24), u = se(3, null, null, e), t.current = u, u.stateNode = t, e = Pc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, af(u), t;
  }
  function Ah(t) {
    return t ? (t = Va, t) : Va;
  }
  function Dh(t, e, l, a, n, u) {
    n = Ah(n), a.context === null ? a.context = n : a.pendingContext = n, a = wl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Gl(t, a, e), l !== null && (ve(l, t, e), Kn(l, t, e));
  }
  function Mh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Gr(t, e) {
    Mh(t, e), (t = t.alternate) && Mh(t, e);
  }
  function Uh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ra(t, 67108864);
      e !== null && ve(e, t, 67108864), Gr(t, 67108864);
    }
  }
  function Hh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ze();
      e = pc(e);
      var l = ra(t, e);
      l !== null && ve(l, t, e), Gr(t, e);
    }
  }
  var Sn = !0;
  function Tg(t, e, l, a) {
    var n = X.T;
    X.T = null;
    var u = P.p;
    try {
      P.p = 2, jr(t, e, l, a);
    } finally {
      P.p = u, X.T = n;
    }
  }
  function Ng(t, e, l, a) {
    var n = X.T;
    X.T = null;
    var u = P.p;
    try {
      P.p = 8, jr(t, e, l, a);
    } finally {
      P.p = u, X.T = n;
    }
  }
  function jr(t, e, l, a) {
    if (Sn) {
      var n = Xr(a);
      if (n === null)
        Tr(
          t,
          e,
          a,
          $i,
          l
        ), Bh(t, a);
      else if (zg(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (Bh(t, a), e & 4 && -1 < Og.indexOf(t)) {
        for (; n !== null; ) {
          var u = Ha(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = na(u.pendingLanes);
                  if (i !== 0) {
                    var r = u;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; i; ) {
                      var m = 1 << 31 - Ee(i);
                      r.entanglements[1] |= m, i &= ~m;
                    }
                    cl(u), (vt & 6) === 0 && (Hi = ye() + 500, fu(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = ra(u, 2), r !== null && ve(r, u, 2), Yi(), Gr(u, 2);
            }
          if (u = Xr(a), u === null && Tr(
            t,
            e,
            a,
            $i,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        Tr(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Xr(t) {
    return t = Rc(t), Qr(t);
  }
  var $i = null;
  function Qr(t) {
    if ($i = null, t = ua(t), t !== null) {
      var e = g(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = O(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = A(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return $i = t, null;
  }
  function xh(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Yv()) {
          case po:
            return 2;
          case So:
            return 8;
          case _u:
          case qv:
            return 32;
          case bo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Vr = !1, Il = null, Pl = null, ta = null, yu = /* @__PURE__ */ new Map(), gu = /* @__PURE__ */ new Map(), ea = [], Og = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Bh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Il = null;
        break;
      case "dragenter":
      case "dragleave":
        Pl = null;
        break;
      case "mouseover":
      case "mouseout":
        ta = null;
        break;
      case "pointerover":
      case "pointerout":
        yu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        gu.delete(e.pointerId);
    }
  }
  function Eu(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = Ha(e), e !== null && Uh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function zg(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Il = Eu(
          Il,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Pl = Eu(
          Pl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ta = Eu(
          ta,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return yu.set(
          u,
          Eu(
            yu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, gu.set(
          u,
          Eu(
            gu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Yh(t) {
    var e = ua(t.target);
    if (e !== null) {
      var l = g(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = O(l), e !== null) {
            t.blockedOn = e, Co(t.priority, function() {
              Hh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = A(l), e !== null) {
            t.blockedOn = e, Co(t.priority, function() {
              Hh(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Fi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Xr(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        zc = a, l.target.dispatchEvent(a), zc = null;
      } else
        return e = Ha(l), e !== null && Uh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function qh(t, e, l) {
    Fi(t) && l.delete(e);
  }
  function Rg() {
    Vr = !1, Il !== null && Fi(Il) && (Il = null), Pl !== null && Fi(Pl) && (Pl = null), ta !== null && Fi(ta) && (ta = null), yu.forEach(qh), gu.forEach(qh);
  }
  function Wi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Vr || (Vr = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      Rg
    )));
  }
  var ki = null;
  function Lh(t) {
    ki !== t && (ki = t, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        ki === t && (ki = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Qr(a || l) === null)
              continue;
            break;
          }
          var u = Ha(l);
          u !== null && (t.splice(e, 3), e -= 3, zf(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function bn(t) {
    function e(m) {
      return Wi(m, t);
    }
    Il !== null && Wi(Il, t), Pl !== null && Wi(Pl, t), ta !== null && Wi(ta, t), yu.forEach(e), gu.forEach(e);
    for (var l = 0; l < ea.length; l++) {
      var a = ea[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ea.length && (l = ea[0], l.blockedOn === null); )
      Yh(l), l.blockedOn === null && ea.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[oe] || null;
        if (typeof u == "function")
          i || Lh(l);
        else if (i) {
          var r = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[oe] || null)
              r = i.formAction;
            else if (Qr(n) !== null) continue;
          } else r = i.action;
          typeof r == "function" ? l[a + 1] = r : (l.splice(a, 3), a -= 3), Lh(l);
        }
      }
  }
  function wh() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function Zr(t) {
    this._internalRoot = t;
  }
  Ii.prototype.render = Zr.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, a = ze();
    Dh(l, a, t, e, null, null);
  }, Ii.prototype.unmount = Zr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Dh(t.current, 2, null, t, null, null), Yi(), e[Ua] = null;
    }
  };
  function Ii(t) {
    this._internalRoot = t;
  }
  Ii.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = _o();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < ea.length && e !== 0 && e < ea[l].priority; l++) ;
      ea.splice(l, 0, t), l === 0 && Yh(t);
    }
  };
  var Gh = o.version;
  if (Gh !== "19.3.1")
    throw Error(
      f(
        527,
        Gh,
        "19.3.1"
      )
    );
  P.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = U(e), t = t !== null ? _(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var _g = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: X,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Pi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Pi.isDisabled && Pi.supportsFiber)
      try {
        Rn = Pi.inject(
          _g
        ), ge = Pi;
      } catch {
      }
  }
  return pu.createRoot = function(t, e) {
    if (!d(t)) throw Error(f(299));
    var l = !1, a = "", n = Am, u = Dm, i = Mm;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = Ch(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      i,
      wh
    ), t[Ua] = e.current, br(t), new Zr(e);
  }, pu.hydrateRoot = function(t, e, l) {
    if (!d(t)) throw Error(f(299));
    var a = !1, n = "", u = Am, i = Dm, r = Mm, m = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (r = l.onRecoverableError), l.formState !== void 0 && (m = l.formState)), e = Ch(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      m,
      u,
      i,
      r,
      wh
    ), e.context = Ah(null), l = e.current, a = ze(), a = pc(a), n = wl(a), n.callback = null, Gl(l, n, a), l = a, e.current.lanes = l, Cn(e, l), cl(e), t[Ua] = e.current, br(t), new Ii(e);
  }, pu.version = "19.3.1", pu;
}
var $h;
function Yg() {
  if ($h) return Jr.exports;
  $h = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (o) {
        console.error(o);
      }
  }
  return c(), Jr.exports = Bg(), Jr.exports;
}
var qg = Yg();
var uc = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, nv = /^[\\/]{2}/;
function Lg(c, o) {
  return o + c.replace(/\\/g, "/");
}
var Fh = "popstate";
function Wh(c) {
  return typeof c == "object" && c != null && "pathname" in c && "search" in c && "hash" in c && "state" in c && "key" in c;
}
function wg(c = {}) {
  function o(d, g) {
    let {
      pathname: O = "/",
      search: A = "",
      hash: R = ""
    } = Aa(d.location.hash.substring(1));
    return !O.startsWith("/") && !O.startsWith(".") && (O = "/" + O), eo(
      "",
      { pathname: O, search: A, hash: R },
      // state defaults to `null` because `window.history.state` does
      g.state && g.state.usr || null,
      g.state && g.state.key || "default"
    );
  }
  function s(d, g) {
    let O = d.document.querySelector("base"), A = "";
    if (O && O.getAttribute("href")) {
      let R = d.location.href, U = R.indexOf("#");
      A = U === -1 ? R : R.slice(0, U);
    }
    return A + "#" + (typeof g == "string" ? g : _a(g));
  }
  function f(d, g) {
    qe(
      d.pathname.charAt(0) === "/",
      `relative pathnames are not supported in hash history.push(${JSON.stringify(
        g
      )})`
    );
  }
  return jg(
    o,
    s,
    f,
    c
  );
}
function At(c, o) {
  if (c === !1 || c === null || typeof c > "u")
    throw new Error(o);
}
function qe(c, o) {
  if (!c) {
    typeof console < "u" && console.warn(o);
    try {
      throw new Error(o);
    } catch {
    }
  }
}
function Gg() {
  return Math.random().toString(36).substring(2, 10);
}
function kh(c, o) {
  return {
    usr: c.state,
    key: c.key,
    idx: o,
    masked: c.mask ? {
      pathname: c.pathname,
      search: c.search,
      hash: c.hash
    } : void 0
  };
}
function eo(c, o, s = null, f, d) {
  return {
    pathname: typeof c == "string" ? c : c.pathname,
    search: "",
    hash: "",
    ...typeof o == "string" ? Aa(o) : o,
    state: s,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: o && o.key || f || Gg(),
    mask: d
  };
}
function _a({
  pathname: c = "/",
  search: o = "",
  hash: s = ""
}) {
  return o && o !== "?" && (c += o.charAt(0) === "?" ? o : "?" + o), s && s !== "#" && (c += s.charAt(0) === "#" ? s : "#" + s), c;
}
function Aa(c) {
  let o = {};
  if (c) {
    let s = c.indexOf("#");
    s >= 0 && (o.hash = c.substring(s), c = c.substring(0, s));
    let f = c.indexOf("?");
    f >= 0 && (o.search = c.substring(f), c = c.substring(0, f)), c && (o.pathname = c);
  }
  return o;
}
function jg(c, o, s, f = {}) {
  let { window: d = document.defaultView, v5Compat: g = !1 } = f, O = d.history, A = "POP", R = null, U = _();
  U == null && (U = 0, O.replaceState({ ...O.state, idx: U }, ""));
  function _() {
    return (O.state || { idx: null }).idx;
  }
  function v() {
    A = "POP";
    let x = _(), $ = x == null ? null : x - U;
    U = x, R && R({ action: A, location: w.location, delta: $ });
  }
  function H(x, $) {
    A = "PUSH";
    let F = Wh(x) ? x : eo(w.location, x, $);
    s && s(F, x), U = _() + 1;
    let at = kh(F, U), Ct = w.createHref(F.mask || F);
    try {
      O.pushState(at, "", Ct);
    } catch (Tt) {
      if (Tt instanceof DOMException && Tt.name === "DataCloneError")
        throw Tt;
      d.location.assign(Ct);
    }
    g && R && R({ action: A, location: w.location, delta: 1 });
  }
  function j(x, $) {
    A = "REPLACE";
    let F = Wh(x) ? x : eo(w.location, x, $);
    s && s(F, x), U = _();
    let at = kh(F, U), Ct = w.createHref(F.mask || F);
    O.replaceState(at, "", Ct), g && R && R({ action: A, location: w.location, delta: 0 });
  }
  function V(x) {
    return Xg(d, x);
  }
  let w = {
    get action() {
      return A;
    },
    get location() {
      return c(d, O);
    },
    listen(x) {
      if (R)
        throw new Error("A history only accepts one active listener");
      return d.addEventListener(Fh, v), R = x, () => {
        d.removeEventListener(Fh, v), R = null;
      };
    },
    createHref(x) {
      return o(d, x);
    },
    createURL: V,
    encodeLocation(x) {
      let $ = V(x);
      return {
        pathname: $.pathname,
        search: $.search,
        hash: $.hash
      };
    },
    push: H,
    replace: j,
    go(x) {
      return O.go(x);
    }
  };
  return w;
}
function Xg(c, o, s = !1) {
  let f = "http://localhost";
  c && (f = c.location.origin !== "null" ? c.location.origin : c.location.href), At(f, "No window.location.(origin|href) available to create URL");
  let d = typeof o == "string" ? o : _a(o);
  return d = d.replace(/ $/, "%20"), !s && nv.test(d) && (d = f + d), new URL(d, f);
}
var lo = new URL("http://localhost");
function io(c) {
  if (c.createURL)
    return c.createURL("/");
  try {
    return new URL(c.createHref("/"), lo);
  } catch {
    return lo;
  }
}
function kr(c, o) {
  return c.origin === o.origin && (c.origin !== "null" || c.protocol === o.protocol && c.host === o.host);
}
var Qg = /^\/\/[^\\/]/;
function Ih(c) {
  return Qg.test(c.replace(/[\t\n\r]/g, ""));
}
function uv(c, o) {
  if (c.startsWith("//"))
    return Ih(c);
  let s = o.protocol.toLowerCase();
  if (!c.toLowerCase().startsWith(s))
    return !1;
  let f = c.slice(s.length);
  return o.host === "" || f.startsWith("//") && Ih(f);
}
function iv(c) {
  let o = c.replace(/[\t\n\r]/g, ""), s = 0;
  for (; o.charCodeAt(s) <= 32; ) s++;
  if (o = o.slice(s), !uc.test(o)) return;
  let f;
  try {
    f = new URL(c, lo);
  } catch {
    return;
  }
  if (!uv(c, f))
    throw new Error("External navigation is not allowed");
}
function co(c, o, s, f) {
  let d = null;
  try {
    d = c == null ? null : new URL(c, s);
  } catch {
  }
  let g = new URL(o, s), O = d != null && !kr(d, s), A = !kr(g, s);
  if (f === "reject") {
    if (O || A)
      throw new Error("External navigation is not allowed");
  } else if (A && (d == null || !uv(c, d) || !kr(d, g)))
    throw new Error("External navigation is not allowed");
}
function cv(c, o, s = "/") {
  return Vg(c, o, s, !1);
}
function Vg(c, o, s, f, d) {
  let g = typeof o == "string" ? Aa(o) : o, O = _l(g.pathname || "/", s);
  if (O == null)
    return null;
  let A = Zg(c), R = null, U = a1(O);
  for (let _ = 0; R == null && _ < A.length; ++_)
    R = e1(
      A[_],
      U,
      f
    );
  return R;
}
function Zg(c) {
  let o = fv(c);
  return Kg(o), o;
}
function fv(c, o = [], s = [], f = "", d = !1) {
  let g = (O, A, R = d, U) => {
    let _ = {
      relativePath: U === void 0 ? O.path || "" : U,
      caseSensitive: O.caseSensitive === !0,
      childrenIndex: A,
      route: O
    };
    if (_.relativePath.startsWith("/")) {
      if (!_.relativePath.startsWith(f) && R)
        return;
      At(
        _.relativePath.startsWith(f),
        `Absolute route path "${_.relativePath}" nested under path "${f}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), _.relativePath = _.relativePath.slice(f.length);
    }
    let v = Ke([f, _.relativePath]), H = s.concat(_);
    O.children && O.children.length > 0 && (At(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      O.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${v}".`
    ), fv(
      O.children,
      o,
      H,
      v,
      R
    )), !(O.path == null && !O.index) && o.push({
      path: v,
      score: Pg(v, O.index),
      routesMeta: H.map((j, V) => {
        let [w, x] = sv(
          j.relativePath,
          j.caseSensitive,
          V === H.length - 1
        );
        return {
          ...j,
          matcher: w,
          compiledParams: x
        };
      })
    });
  };
  return c.forEach((O, A) => {
    if (l1(O, s), O.path === "" || !O.path?.includes("?"))
      g(O, A);
    else
      for (let R of rv(O.path))
        g(O, A, !0, R);
  }), o;
}
function rv(c) {
  let o = c.split("/");
  if (o.length === 0) return [];
  let [s, ...f] = o, d = s.endsWith("?"), g = s.replace(/\?$/, "");
  if (f.length === 0)
    return d ? [g, ""] : [g];
  let O = rv(f.join("/")), A = [];
  return A.push(
    ...O.map(
      (R) => R === "" ? g : [g, R].join("/")
    )
  ), d && A.push(...O), A.map(
    (R) => c.startsWith("/") && R === "" ? "/" : R
  );
}
function Kg(c) {
  c.sort(
    (o, s) => o.score !== s.score ? s.score - o.score : t1(
      o.routesMeta.map((f) => f.childrenIndex),
      s.routesMeta.map((f) => f.childrenIndex)
    )
  );
}
var Jg = /^:[\w-]+$/, $g = 3, Fg = 2, Wg = 1, kg = 10, Ig = -2, Ph = (c) => c === "*";
function Pg(c, o) {
  let s = c.split("/"), f = s.length;
  return s.some(Ph) && (f += Ig), o && (f += Fg), s.filter((d) => !Ph(d)).reduce(
    (d, g) => d + (Jg.test(g) ? $g : g === "" ? Wg : kg),
    f
  );
}
function t1(c, o) {
  return c.length === o.length && c.slice(0, -1).every((f, d) => f === o[d]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    c[c.length - 1] - o[o.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function e1(c, o, s = !1) {
  let { routesMeta: f } = c, d = {}, g = "/", O = [];
  for (let A = 0; A < f.length; ++A) {
    let R = f[A], U = A === f.length - 1, _ = g === "/" ? o : o.slice(g.length) || "/", v = {
      path: R.relativePath,
      caseSensitive: R.caseSensitive,
      end: U
    }, H = (
      // Use precomputed matcher if it exists
      R.matcher && R.compiledParams ? ov(
        v,
        _,
        R.matcher,
        R.compiledParams
      ) : nc(v, _)
    ), j = R.route;
    if (!H && U && s && !f[f.length - 1].route.index && (H = nc(
      {
        path: R.relativePath,
        caseSensitive: R.caseSensitive,
        end: !1
      },
      _
    )), !H)
      return null;
    Object.assign(d, H.params), O.push({
      // TODO: Can this as be avoided?
      params: d,
      pathname: Ke([g, H.pathname]),
      pathnameBase: i1(
        Ke([g, H.pathnameBase])
      ),
      route: j
    }), H.pathnameBase !== "/" && (g = Ke([g, H.pathnameBase]));
  }
  return O;
}
var ac = 12;
function l1(c, o) {
  let s = ao(c.path);
  for (let f of o)
    s += ao(f.route.path);
  At(
    s <= ac,
    `Route path ${JSON.stringify(c.path)} exceeds the limit of ${ac} optional segments, counting its parent routes.`
  );
}
function ao(c) {
  return c ? c.split("?").length - 1 : 0;
}
function nc(c, o) {
  typeof c == "string" && (c = { path: c, caseSensitive: !1, end: !0 });
  let { path: s } = c;
  if (ao(s) > ac)
    throw new Error(
      `Path pattern ${JSON.stringify(s)} exceeds the limit of ${ac} optional segments.`
    );
  let [f, d] = sv(
    s,
    c.caseSensitive,
    c.end
  );
  return ov(c, o, f, d);
}
function ov(c, o, s, f) {
  let d = o.match(s);
  if (!d) return null;
  let g = d[0], O = Tn(g, 1), A = d.slice(1);
  return {
    params: f.reduce(
      (U, { paramName: _, isOptional: v }, H) => {
        if (_ === "*") {
          let V = A[H] || "";
          O = Tn(
            g.slice(0, g.length - V.length),
            1
          );
        }
        const j = A[H];
        return v && !j ? U[_] = void 0 : U[_] = (j || "").replace(/%2F/g, "/"), U;
      },
      {}
    ),
    pathname: g,
    pathnameBase: O,
    pattern: c
  };
}
function sv(c, o = !1, s = !0) {
  qe(
    c === "*" || !c.endsWith("*") || c.endsWith("/*"),
    `Route path "${c}" will be treated as if it were "${c.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${c.replace(/\*$/, "/*")}".`
  );
  let f = [], d = "^" + c.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (O, A, R, U, _) => {
      if (f.push({ paramName: A, isOptional: R != null }), R) {
        let v = _.charAt(U + O.length);
        return v && v !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return c.endsWith("*") ? (f.push({ paramName: "*" }), d += c === "*" || c === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : s ? d += "\\/*$" : c !== "" && c !== "/" && (d += "(?:(?=\\/|$))"), [new RegExp(d, o ? void 0 : "i"), f];
}
function a1(c) {
  try {
    return c.split("/").map((o) => decodeURIComponent(o).replace(/\//g, "%2F")).join("/");
  } catch (o) {
    return qe(
      !1,
      `The URL path "${c}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`
    ), c;
  }
}
function _l(c, o) {
  if (o === "/") return c;
  if (!c.toLowerCase().startsWith(o.toLowerCase()))
    return null;
  let s = o.endsWith("/") ? o.length - 1 : o.length, f = c.charAt(s);
  return f && f !== "/" ? null : c.slice(s) || "/";
}
function n1(c, o = "/") {
  let {
    pathname: s,
    search: f = "",
    hash: d = ""
  } = typeof c == "string" ? Aa(c) : c, g;
  return s ? (s = mv(s), s.startsWith("/") || s.startsWith("\\") ? g = tv(s.substring(1), "/") : g = tv(s, o)) : g = o, {
    pathname: g,
    search: c1(f),
    hash: f1(d)
  };
}
function tv(c, o) {
  let s = Tn(o).split("/");
  return c.split("/").forEach((d) => {
    d === ".." ? s.length > 1 && s.pop() : d !== "." && s.push(d);
  }), s.length > 1 ? s.join("/") : "/";
}
function Ir(c, o, s, f) {
  return `Cannot include a '${c}' character in a manually specified \`to.${o}\` field [${JSON.stringify(
    f
  )}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function u1(c) {
  return c.filter(
    (o, s) => s === 0 || o.route.path && o.route.path.length > 0
  );
}
function fo(c) {
  let o = u1(c);
  return o.map(
    (s, f) => f === o.length - 1 ? s.pathname : s.pathnameBase
  );
}
function ic(c, o, s, f = !1) {
  let d;
  typeof c == "string" ? d = Aa(c) : (d = { ...c }, At(
    !d.pathname || !d.pathname.includes("?"),
    Ir("?", "pathname", "search", d)
  ), At(
    !d.pathname || !d.pathname.includes("#"),
    Ir("#", "pathname", "hash", d)
  ), At(
    !d.search || !d.search.includes("#"),
    Ir("#", "search", "hash", d)
  ));
  let g = c === "" || d.pathname === "", O = g ? "/" : d.pathname, A;
  if (O == null)
    A = s;
  else {
    let v = o.length - 1;
    if (!f && O.startsWith("..")) {
      let H = O.split("/");
      for (; H[0] === ".."; )
        H.shift(), v -= 1;
      d.pathname = H.join("/");
    }
    A = v >= 0 ? o[v] : "/";
  }
  let R = n1(d, A), U = O && O !== "/" && O.endsWith("/"), _ = (g || O === ".") && s.endsWith("/");
  return !R.pathname.endsWith("/") && (U || _) && (R.pathname += "/"), R;
}
var mv = (c) => c.replace(/[\\/]{2,}/g, "/"), Ke = (c) => mv(c.join("/"));
function Tn(c, o = 0) {
  let s = c.length;
  for (; s > o && c.charCodeAt(s - 1) === 47; )
    s--;
  return s === c.length ? c : c.slice(0, s);
}
var i1 = (c) => Tn(c).replace(/^\/*/, "/"), c1 = (c) => !c || c === "?" ? "" : c.startsWith("?") ? c : "?" + c, f1 = (c) => !c || c === "#" ? "" : c.startsWith("#") ? c : "#" + c, r1 = class {
  constructor(c, o, s, f = !1) {
    this.status = c, this.statusText = o || "", this.internal = f, s instanceof Error ? (this.data = s.toString(), this.error = s) : this.data = s;
  }
};
function o1(c) {
  return c != null && typeof c.status == "number" && typeof c.statusText == "string" && typeof c.internal == "boolean" && "data" in c;
}
function s1(c) {
  let o = c.map((s) => s.route.path).filter(Boolean);
  return Ke(o) || "/";
}
var dv = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function hv(c, o) {
  let s = c;
  if (typeof s != "string" || !uc.test(s))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: s
    };
  let f = s, d = !1;
  if (dv)
    try {
      let g = new URL(window.location.href), O = nv.test(s) ? new URL(Lg(s, g.protocol)) : new URL(s), A = _l(O.pathname, o);
      O.origin === g.origin && A != null ? s = A + O.search + O.hash : d = !0;
    } catch {
      qe(
        !1,
        `<Link to="${s}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: f,
    isExternal: d,
    to: s
  };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var vv = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  vv
);
var m1 = [
  "GET",
  ...vv
];
new Set(m1);
var d1 = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function h1(c) {
  try {
    return d1.includes(new URL(c).protocol);
  } catch {
    return !1;
  }
}
var Nn = C.createContext(null);
Nn.displayName = "DataRouter";
var cc = C.createContext(null);
cc.displayName = "DataRouterState";
var yv = C.createContext(!1);
function v1() {
  return C.useContext(yv);
}
var gv = C.createContext({
  isTransitioning: !1
});
gv.displayName = "ViewTransition";
var y1 = C.createContext(
  /* @__PURE__ */ new Map()
);
y1.displayName = "Fetchers";
var g1 = C.createContext(null);
g1.displayName = "Await";
var _e = C.createContext(
  null
);
_e.displayName = "Navigation";
var Tu = C.createContext(
  null
);
Tu.displayName = "Location";
var fl = C.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
fl.displayName = "Route";
var ro = C.createContext(null);
ro.displayName = "RouteError";
var Ev = "REACT_ROUTER_ERROR", E1 = "REDIRECT", p1 = "ROUTE_ERROR_RESPONSE";
function S1(c) {
  if (c.startsWith(`${Ev}:${E1}:{`))
    try {
      let o = JSON.parse(c.slice(28));
      if (typeof o == "object" && o && typeof o.status == "number" && typeof o.statusText == "string" && typeof o.location == "string" && typeof o.reloadDocument == "boolean" && typeof o.replace == "boolean")
        return o;
    } catch {
    }
}
function b1(c) {
  if (c.startsWith(
    `${Ev}:${p1}:{`
  ))
    try {
      let o = JSON.parse(c.slice(40));
      if (typeof o == "object" && o && typeof o.status == "number" && typeof o.statusText == "string")
        return new r1(
          o.status,
          o.statusText,
          o.data
        );
    } catch {
    }
}
function T1(c, { relative: o } = {}) {
  At(
    On(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: s, navigator: f } = C.useContext(_e), { hash: d, pathname: g, search: O } = Nu(c, { relative: o }), A = g;
  return s !== "/" && (A = g === "/" ? s : Ke([s, g])), f.createHref({ pathname: A, search: O, hash: d });
}
function On() {
  return C.useContext(Tu) != null;
}
function Je() {
  return At(
    On(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), C.useContext(Tu).location;
}
var pv = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Sv(c) {
  C.useContext(_e).static || C.useLayoutEffect(c);
}
function bv() {
  let { isDataRoute: c } = C.useContext(fl);
  return c ? B1() : N1();
}
function N1() {
  At(
    On(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let c = C.useContext(Nn), { basename: o, navigator: s } = C.useContext(_e), { matches: f } = C.useContext(fl), { pathname: d } = Je(), g = JSON.stringify(fo(f)), O = C.useRef(!1);
  return Sv(() => {
    O.current = !0;
  }), C.useCallback(
    (R, U = {}) => {
      if (qe(O.current, pv), !O.current) return;
      if (typeof R == "number") {
        s.go(R);
        return;
      }
      let _ = ic(
        R,
        JSON.parse(g),
        d,
        U.relative === "path"
      );
      c == null && o !== "/" && (_.pathname = _.pathname === "/" ? o : Ke([o, _.pathname])), co(
        typeof R == "string" ? R : _a(R),
        s.createHref(_),
        io(s),
        "reject"
      ), (U.replace ? s.replace : s.push)(
        _,
        U.state,
        U
      );
    },
    [
      o,
      s,
      g,
      d,
      c
    ]
  );
}
C.createContext(null);
function Nu(c, { relative: o } = {}) {
  let { matches: s } = C.useContext(fl), { pathname: f } = Je(), d = JSON.stringify(fo(s));
  return C.useMemo(
    () => ic(
      c,
      JSON.parse(d),
      f,
      o === "path"
    ),
    [c, d, f, o]
  );
}
function O1(c, o) {
  return Tv(c, o);
}
function Tv(c, o, s) {
  At(
    On(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: f } = C.useContext(_e), { matches: d } = C.useContext(fl), g = d[d.length - 1], O = g ? g.params : {}, A = g ? g.pathname : "/", R = g ? g.pathnameBase : "/", U = g && g.route;
  {
    let x = U && U.path || "";
    Ov(
      A,
      !U || x.endsWith("*") || x.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${A}" (under <Route path="${x}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${x}"> to <Route path="${x === "/" ? "*" : `${x}/*`}">.`
    );
  }
  let _ = Je(), v;
  if (o) {
    let x = typeof o == "string" ? Aa(o) : o;
    At(
      R === "/" || x.pathname?.startsWith(R),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${R}" but pathname "${x.pathname}" was given in the \`location\` prop.`
    ), v = x;
  } else
    v = _;
  let H = v.pathname || "/", j = H;
  if (R !== "/") {
    let x = R.replace(/^\//, "").split("/");
    j = "/" + H.replace(/^\//, "").split("/").slice(x.length).join("/");
  }
  let V = s && s.state.matches.length ? (
    // If we're in a data router, use the matches we've already identified but ensure
    // we have the latest route instances from the manifest in case elements have changed
    s.state.matches.map(
      (x) => Object.assign(x, {
        route: s.manifest[x.route.id] || x.route
      })
    )
  ) : cv(c, { pathname: j });
  qe(
    U || V != null,
    `No routes matched location "${v.pathname}${v.search}${v.hash}" `
  ), qe(
    V == null || V[V.length - 1].route.element !== void 0 || V[V.length - 1].route.Component !== void 0 || V[V.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${v.pathname}${v.search}${v.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let w = A1(
    V && V.map(
      (x) => Object.assign({}, x, {
        params: Object.assign({}, O, x.params),
        pathname: Ke([
          R,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          f.encodeLocation ? f.encodeLocation(
            x.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : x.pathname
        ]),
        pathnameBase: x.pathnameBase === "/" ? R : Ke([
          R,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          f.encodeLocation ? f.encodeLocation(
            x.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : x.pathnameBase
        ])
      })
    ),
    d,
    s
  );
  return o && w ? /* @__PURE__ */ C.createElement(
    Tu.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          mask: void 0,
          ...v
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    w
  ) : w;
}
function z1() {
  let c = x1(), o = o1(c) ? `${c.status} ${c.statusText}` : c instanceof Error ? c.message : JSON.stringify(c), s = c instanceof Error ? c.stack : null, f = "rgba(200,200,200, 0.5)", d = { padding: "0.5rem", backgroundColor: f }, g = { padding: "2px 4px", backgroundColor: f }, O = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    c
  ), O = /* @__PURE__ */ C.createElement(C.Fragment, null, /* @__PURE__ */ C.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ C.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ C.createElement("code", { style: g }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ C.createElement("code", { style: g }, "errorElement"), " prop on your route.")), /* @__PURE__ */ C.createElement(C.Fragment, null, /* @__PURE__ */ C.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ C.createElement("h3", { style: { fontStyle: "italic" } }, o), s ? /* @__PURE__ */ C.createElement("pre", { style: d }, s) : null, O);
}
var R1 = /* @__PURE__ */ C.createElement(z1, null), Nv = class extends C.Component {
  constructor(c) {
    super(c), this.state = {
      location: c.location,
      revalidation: c.revalidation,
      error: c.error
    };
  }
  static getDerivedStateFromError(c) {
    return { error: c };
  }
  static getDerivedStateFromProps(c, o) {
    return o.location !== c.location || o.revalidation !== "idle" && c.revalidation === "idle" ? {
      error: c.error,
      location: c.location,
      revalidation: c.revalidation
    } : {
      error: c.error !== void 0 ? c.error : o.error,
      location: o.location,
      revalidation: c.revalidation || o.revalidation
    };
  }
  componentDidCatch(c, o) {
    this.props.onError ? this.props.onError(c, o) : console.error(
      "React Router caught the following error during render",
      c
    );
  }
  render() {
    let c = this.state.error;
    if (this.context && typeof c == "object" && c && "digest" in c && typeof c.digest == "string") {
      const s = b1(c.digest);
      s && (c = s);
    }
    let o = c !== void 0 ? /* @__PURE__ */ C.createElement(fl.Provider, { value: this.props.routeContext }, /* @__PURE__ */ C.createElement(
      ro.Provider,
      {
        value: c,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ C.createElement(_1, { error: c }, o) : o;
  }
};
Nv.contextType = yv;
var Pr = /* @__PURE__ */ new WeakMap();
function _1({
  children: c,
  error: o
}) {
  let { basename: s, navigator: f } = C.useContext(_e);
  if (typeof o == "object" && o && "digest" in o && typeof o.digest == "string") {
    let d = S1(o.digest);
    if (d) {
      let g = Pr.get(o);
      if (g) throw g;
      let O = hv(d.location, s), A = O.absoluteURL || O.to;
      if (co(
        d.location,
        A,
        io(f),
        "allow-explicit"
      ), h1(A))
        throw new Error("Invalid redirect location");
      if (dv && !Pr.get(o))
        if (O.isExternal || d.reloadDocument)
          window.location.href = A;
        else {
          const R = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(O.to, {
              replace: d.replace
            })
          );
          throw Pr.set(o, R), R;
        }
      return /* @__PURE__ */ C.createElement("meta", { httpEquiv: "refresh", content: `0;url=${A}` });
    }
  }
  return c;
}
function C1({ routeContext: c, match: o, children: s }) {
  let f = C.useContext(Nn);
  return f && f.static && f.staticContext && (o.route.errorElement || o.route.ErrorBoundary) && (f.staticContext._deepestRenderedBoundaryId = o.route.id), /* @__PURE__ */ C.createElement(fl.Provider, { value: c }, s);
}
function A1(c, o = [], s) {
  let f = s?.state;
  if (c == null) {
    if (!f)
      return null;
    if (f.errors)
      c = f.matches;
    else if (o.length === 0 && !f.initialized && f.matches.length > 0)
      c = f.matches;
    else
      return null;
  }
  let d = c, g = f?.errors;
  if (g != null) {
    let _ = d.findIndex(
      (v) => v.route.id && g?.[v.route.id] !== void 0
    );
    At(
      _ >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        g
      ).join(",")}`
    ), d = d.slice(
      0,
      Math.min(d.length, _ + 1)
    );
  }
  let O = !1, A = -1;
  if (s && f) {
    O = f.renderFallback;
    for (let _ = 0; _ < d.length; _++) {
      let v = d[_];
      if ((v.route.HydrateFallback || v.route.hydrateFallbackElement) && (A = _), v.route.id) {
        let { loaderData: H, errors: j } = f, V = v.route.loader && !H.hasOwnProperty(v.route.id) && (!j || j[v.route.id] === void 0);
        if (v.route.lazy || V) {
          s.isStatic && (O = !0), A >= 0 ? d = d.slice(0, A + 1) : d = [d[0]];
          break;
        }
      }
    }
  }
  let R = s?.onError, U = f && R ? (_, v) => {
    R(_, {
      location: f.location,
      params: f.matches?.[0]?.params ?? {},
      pattern: s1(f.matches),
      errorInfo: v
    });
  } : void 0;
  return d.reduceRight(
    (_, v, H) => {
      let j, V = !1, w = null, x = null;
      f && (j = g && v.route.id ? g[v.route.id] : void 0, w = v.route.errorElement || R1, O && (A < 0 && H === 0 ? (Ov(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), V = !0, x = null) : A === H && (V = !0, x = v.route.hydrateFallbackElement || null)));
      let $ = o.concat(d.slice(0, H + 1)), F = () => {
        let at;
        return j ? at = w : V ? at = x : v.route.Component ? at = /* @__PURE__ */ C.createElement(v.route.Component, null) : v.route.element ? at = v.route.element : at = _, /* @__PURE__ */ C.createElement(
          C1,
          {
            match: v,
            routeContext: {
              outlet: _,
              matches: $,
              isDataRoute: f != null
            },
            children: at
          }
        );
      };
      return f && (v.route.ErrorBoundary || v.route.errorElement || H === 0) ? /* @__PURE__ */ C.createElement(
        Nv,
        {
          location: f.location,
          revalidation: f.revalidation,
          component: w,
          error: j,
          children: F(),
          routeContext: { outlet: null, matches: $, isDataRoute: !0 },
          onError: U
        }
      ) : F();
    },
    null
  );
}
function oo(c) {
  return `${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function D1(c) {
  let o = C.useContext(Nn);
  return At(o, oo(c)), o;
}
function M1(c) {
  let o = C.useContext(cc);
  return At(o, oo(c)), o;
}
function U1(c) {
  let o = C.useContext(fl);
  return At(o, oo(c)), o;
}
function so(c) {
  let o = U1(c), s = o.matches[o.matches.length - 1];
  return At(
    s.route.id,
    `${c} can only be used on routes that contain a unique "id"`
  ), s.route.id;
}
function H1() {
  return so(
    "useRouteId"
    /* UseRouteId */
  );
}
function x1() {
  let c = C.useContext(ro), o = M1(
    "useRouteError"
    /* UseRouteError */
  ), s = so(
    "useRouteError"
    /* UseRouteError */
  );
  return c !== void 0 ? c : o.errors?.[s];
}
function B1() {
  let { router: c } = D1(
    "useNavigate"
    /* UseNavigateStable */
  ), o = so(
    "useNavigate"
    /* UseNavigateStable */
  ), s = C.useRef(!1);
  return Sv(() => {
    s.current = !0;
  }), C.useCallback(
    async (d, g = {}) => {
      qe(s.current, pv), s.current && (typeof d == "number" ? await c.navigate(d) : await c.navigate(d, { fromRouteId: o, ...g }));
    },
    [c, o]
  );
}
var ev = {};
function Ov(c, o, s) {
  !o && !ev[c] && (ev[c] = !0, qe(!1, s));
}
C.memo(Y1);
function Y1({
  routes: c,
  manifest: o,
  future: s,
  state: f,
  isStatic: d,
  onError: g
}) {
  return Tv(c, void 0, {
    manifest: o,
    state: f,
    isStatic: d,
    onError: g
  });
}
function lv({
  to: c,
  replace: o,
  state: s,
  relative: f
}) {
  At(
    On(),
    // TODO: This error is probably because they somehow have 2 versions of
    // the router loaded. We can help them understand how to avoid that.
    "<Navigate> may be used only in the context of a <Router> component."
  );
  let { static: d, navigator: g } = C.useContext(_e);
  qe(
    !d,
    "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change."
  );
  let { matches: O } = C.useContext(fl), { pathname: A } = Je(), R = bv(), U = ic(
    c,
    fo(O),
    A,
    f === "path"
  );
  co(
    typeof c == "string" ? c : _a(c),
    g.createHref(U),
    io(g),
    "reject"
  );
  let _ = JSON.stringify(U);
  return C.useEffect(() => {
    R(JSON.parse(_), { replace: o, state: s, relative: f });
  }, [R, _, f, o, s]), null;
}
function Rl(c) {
  At(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function q1({
  basename: c = "/",
  children: o = null,
  location: s,
  navigationType: f = "POP",
  navigator: d,
  static: g = !1,
  useTransitions: O
}) {
  At(
    !On(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let A = c.replace(/^\/*/, "/"), R = C.useMemo(
    () => ({
      basename: A,
      navigator: d,
      static: g,
      useTransitions: O,
      future: {}
    }),
    [A, d, g, O]
  );
  typeof s == "string" && (s = Aa(s));
  let {
    pathname: U = "/",
    search: _ = "",
    hash: v = "",
    state: H = null,
    key: j = "default",
    mask: V
  } = s, w = C.useMemo(() => {
    let x = _l(U, A);
    return x == null ? null : {
      location: {
        pathname: x,
        search: _,
        hash: v,
        state: H,
        key: j,
        mask: V
      },
      navigationType: f
    };
  }, [A, U, _, v, H, j, f, V]);
  return qe(
    w != null,
    `<Router basename="${A}"> is not able to match the URL "${U}${_}${v}" because it does not start with the basename, so the <Router> won't render anything.`
  ), w == null ? null : /* @__PURE__ */ C.createElement(_e.Provider, { value: R }, /* @__PURE__ */ C.createElement(Tu.Provider, { children: o, value: w }));
}
function L1({
  children: c,
  location: o
}) {
  return O1(no(c), o);
}
function no(c, o = []) {
  let s = [];
  return C.Children.forEach(c, (f, d) => {
    if (!C.isValidElement(f))
      return;
    let g = [...o, d];
    if (f.type === C.Fragment) {
      s.push.apply(
        s,
        no(f.props.children, g)
      );
      return;
    }
    At(
      f.type === Rl,
      `[${typeof f.type == "string" ? f.type : f.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), At(
      !f.props.index || !f.props.children,
      "An index route cannot have child routes."
    );
    let O = {
      id: f.props.id || g.join("-"),
      caseSensitive: f.props.caseSensitive,
      element: f.props.element,
      Component: f.props.Component,
      index: f.props.index,
      path: f.props.path,
      middleware: f.props.middleware,
      loader: f.props.loader,
      action: f.props.action,
      hydrateFallbackElement: f.props.hydrateFallbackElement,
      HydrateFallback: f.props.HydrateFallback,
      errorElement: f.props.errorElement,
      ErrorBoundary: f.props.ErrorBoundary,
      hasErrorBoundary: f.props.hasErrorBoundary === !0 || f.props.ErrorBoundary != null || f.props.errorElement != null,
      shouldRevalidate: f.props.shouldRevalidate,
      handle: f.props.handle,
      lazy: f.props.lazy
    };
    f.props.children && (O.children = no(
      f.props.children,
      g
    )), s.push(O);
  }), s;
}
var ec = "get", lc = "application/x-www-form-urlencoded";
function fc(c) {
  return typeof HTMLElement < "u" && c instanceof HTMLElement;
}
function w1(c) {
  return fc(c) && c.tagName.toLowerCase() === "button";
}
function G1(c) {
  return fc(c) && c.tagName.toLowerCase() === "form";
}
function j1(c) {
  return fc(c) && c.tagName.toLowerCase() === "input";
}
function X1(c) {
  return !!(c.metaKey || c.altKey || c.ctrlKey || c.shiftKey);
}
function Q1(c, o) {
  return c.button === 0 && // Ignore everything but left clicks
  (!o || o === "_self") && // Let browser handle "target=_blank" etc.
  !X1(c);
}
var tc = null;
function V1() {
  if (tc === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), tc = !1;
    } catch {
      tc = !0;
    }
  return tc;
}
var Z1 = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function to(c) {
  return c != null && !Z1.has(c) ? (qe(
    !1,
    `"${c}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${lc}"`
  ), null) : c;
}
function K1(c, o) {
  let s, f, d, g, O;
  if (G1(c)) {
    let A = c.getAttribute("action");
    f = A ? _l(A, o) : null, s = c.getAttribute("method") || ec, d = to(c.getAttribute("enctype")) || lc, g = new FormData(c);
  } else if (w1(c) || j1(c) && (c.type === "submit" || c.type === "image")) {
    let A = c.form;
    if (A == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let R = c.getAttribute("formaction") || A.getAttribute("action");
    if (f = R ? _l(R, o) : null, s = c.getAttribute("formmethod") || A.getAttribute("method") || ec, d = to(c.getAttribute("formenctype")) || to(A.getAttribute("enctype")) || lc, g = new FormData(A, c), !V1()) {
      let { name: U, type: _, value: v } = c;
      if (_ === "image") {
        let H = U ? `${U}.` : "";
        g.append(`${H}x`, "0"), g.append(`${H}y`, "0");
      } else U && g.append(U, v);
    }
  } else {
    if (fc(c))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    s = ec, f = null, d = lc, O = c;
  }
  return g && d === "text/plain" && (O = g, g = void 0), { action: f, method: s.toLowerCase(), encType: d, formData: g, body: O };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function mo(c, o) {
  if (c === !1 || c === null || typeof c > "u")
    throw new Error(o);
}
function zv(c, o, s, f) {
  let d = typeof c == "string" ? new URL(
    c,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : c;
  return s ? d.pathname.endsWith("/") ? d.pathname = `${d.pathname}_.${f}` : d.pathname = `${d.pathname}.${f}` : d.pathname === "/" ? d.pathname = `_root.${f}` : o && _l(d.pathname, o) === "/" ? d.pathname = `${Tn(o)}/_root.${f}` : d.pathname = `${Tn(d.pathname)}.${f}`, d;
}
async function J1(c, o) {
  if (c.id in o)
    return o[c.id];
  try {
    let s = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      c.module
    );
    return o[c.id] = s, s;
  } catch (s) {
    return console.error(
      `Error loading route module \`${c.module}\`, reloading page...`
    ), console.error(s), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function $1(c) {
  return c == null ? !1 : c.href == null ? c.rel === "preload" && typeof c.imageSrcSet == "string" && typeof c.imageSizes == "string" : typeof c.rel == "string" && typeof c.href == "string";
}
async function F1(c, o, s) {
  let f = await Promise.all(
    c.map(async (d) => {
      let g = o.routes[d.route.id];
      if (g) {
        let O = await J1(g, s);
        return O.links ? O.links() : [];
      }
      return [];
    })
  );
  return P1(
    f.flat(1).filter($1).filter((d) => d.rel === "stylesheet" || d.rel === "preload").map(
      (d) => d.rel === "stylesheet" ? { ...d, rel: "prefetch", as: "style" } : { ...d, rel: "prefetch" }
    )
  );
}
function av(c, o, s, f, d, g) {
  let O = (R, U) => s[U] ? R.route.id !== s[U].route.id : !0, A = (R, U) => (
    // param change, /users/123 -> /users/456
    s[U].pathname !== R.pathname || // splat param changed, which is not present in match.path
    // e.g. /files/images/avatar.jpg -> files/finances.xls
    s[U].route.path?.endsWith("*") && s[U].params["*"] !== R.params["*"]
  );
  return g === "assets" ? o.filter(
    (R, U) => O(R, U) || A(R, U)
  ) : g === "data" ? o.filter((R, U) => {
    let _ = f.routes[R.route.id];
    if (!_ || !_.hasLoader)
      return !1;
    if (O(R, U) || A(R, U))
      return !0;
    if (R.route.shouldRevalidate) {
      let v = R.route.shouldRevalidate({
        currentUrl: new URL(
          d.pathname + d.search + d.hash,
          window.origin
        ),
        currentParams: s[0]?.params || {},
        nextUrl: new URL(c, window.origin),
        nextParams: R.params,
        defaultShouldRevalidate: !0
      });
      if (typeof v == "boolean")
        return v;
    }
    return !0;
  }) : [];
}
function W1(c, o, { includeHydrateFallback: s } = {}) {
  return k1(
    c.map((f) => {
      let d = o.routes[f.route.id];
      if (!d) return [];
      let g = [d.module];
      return d.clientActionModule && (g = g.concat(d.clientActionModule)), d.clientLoaderModule && (g = g.concat(d.clientLoaderModule)), s && d.hydrateFallbackModule && (g = g.concat(d.hydrateFallbackModule)), d.imports && (g = g.concat(d.imports)), g;
    }).flat(1)
  );
}
function k1(c) {
  return [...new Set(c)];
}
function I1(c) {
  let o = {}, s = Object.keys(c).sort();
  for (let f of s)
    o[f] = c[f];
  return o;
}
function P1(c, o) {
  let s = /* @__PURE__ */ new Set();
  return new Set(o), c.reduce((f, d) => {
    let g = JSON.stringify(I1(d));
    return s.has(g) || (s.add(g), f.push({ key: g, link: d })), f;
  }, []);
}
function ho() {
  let c = C.useContext(Nn);
  return mo(
    c,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), c;
}
function tE() {
  let c = C.useContext(cc);
  return mo(
    c,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), c;
}
var vo = C.createContext(void 0);
vo.displayName = "FrameworkContext";
function rc() {
  let c = C.useContext(vo);
  return mo(
    c,
    "You must render this element inside a <HydratedRouter> element"
  ), c;
}
function eE(c, o) {
  let s = C.useContext(vo), [f, d] = C.useState(!1), [g, O] = C.useState(!1), { onFocus: A, onBlur: R, onMouseEnter: U, onMouseLeave: _, onTouchStart: v } = o, H = C.useRef(null);
  C.useEffect(() => {
    if (c === "render" && O(!0), c === "viewport") {
      let w = ($) => {
        $.forEach((F) => {
          O(F.isIntersecting);
        });
      }, x = new IntersectionObserver(w, { threshold: 0.5 });
      return H.current && x.observe(H.current), () => {
        x.disconnect();
      };
    }
  }, [c]), C.useEffect(() => {
    if (f) {
      let w = setTimeout(() => {
        O(!0);
      }, 100);
      return () => {
        clearTimeout(w);
      };
    }
  }, [f]);
  let j = () => {
    d(!0);
  }, V = () => {
    d(!1), O(!1);
  };
  return s ? c !== "intent" ? [g, H, {}] : [
    g,
    H,
    {
      onFocus: Su(A, j),
      onBlur: Su(R, V),
      onMouseEnter: Su(U, j),
      onMouseLeave: Su(_, V),
      onTouchStart: Su(v, j)
    }
  ] : [!1, H, {}];
}
function Su(c, o) {
  return (s) => {
    c && c(s), s.defaultPrevented || o(s);
  };
}
function lE({ page: c, ...o }) {
  let s = v1(), { nonce: f } = rc(), { router: d } = ho(), g = C.useMemo(
    () => cv(d.routes, c, d.basename),
    [d.routes, c, d.basename]
  );
  return g ? (o.nonce == null && f && (o = { ...o, nonce: f }), s ? /* @__PURE__ */ C.createElement(nE, { page: c, matches: g, ...o }) : /* @__PURE__ */ C.createElement(uE, { page: c, matches: g, ...o })) : null;
}
function aE(c) {
  let { manifest: o, routeModules: s } = rc(), [f, d] = C.useState([]);
  return C.useEffect(() => {
    let g = !1;
    return F1(c, o, s).then(
      (O) => {
        g || d(O);
      }
    ), () => {
      g = !0;
    };
  }, [c, o, s]), f;
}
function nE({
  page: c,
  matches: o,
  ...s
}) {
  let f = Je(), { future: d } = rc(), { basename: g } = ho(), O = C.useMemo(() => {
    if (c === f.pathname + f.search + f.hash)
      return [];
    let A = zv(
      c,
      g,
      d.v8_trailingSlashAwareDataRequests,
      "rsc"
    ), R = !1, U = [];
    for (let _ of o)
      typeof _.route.shouldRevalidate == "function" ? R = !0 : U.push(_.route.id);
    return R && U.length > 0 && A.searchParams.set("_routes", U.join(",")), [A.pathname + A.search];
  }, [
    g,
    d.v8_trailingSlashAwareDataRequests,
    c,
    f,
    o
  ]);
  return /* @__PURE__ */ C.createElement(C.Fragment, null, O.map((A) => /* @__PURE__ */ C.createElement("link", { key: A, rel: "prefetch", as: "fetch", href: A, ...s })));
}
function uE({
  page: c,
  matches: o,
  ...s
}) {
  let f = Je(), { future: d, manifest: g, routeModules: O } = rc(), { basename: A } = ho(), { loaderData: R, matches: U } = tE(), _ = C.useMemo(
    () => av(
      c,
      o,
      U,
      g,
      f,
      "data"
    ),
    [c, o, U, g, f]
  ), v = C.useMemo(
    () => av(
      c,
      o,
      U,
      g,
      f,
      "assets"
    ),
    [c, o, U, g, f]
  ), H = C.useMemo(() => {
    if (c === f.pathname + f.search + f.hash)
      return [];
    let w = /* @__PURE__ */ new Set(), x = !1;
    if (o.forEach((F) => {
      let at = g.routes[F.route.id];
      !at || !at.hasLoader || (!_.some((Ct) => Ct.route.id === F.route.id) && F.route.id in R && O[F.route.id]?.shouldRevalidate || at.hasClientLoader ? x = !0 : w.add(F.route.id));
    }), w.size === 0)
      return [];
    let $ = zv(
      c,
      A,
      d.v8_trailingSlashAwareDataRequests,
      "data"
    );
    return x && w.size > 0 && $.searchParams.set(
      "_routes",
      o.filter((F) => w.has(F.route.id)).map((F) => F.route.id).join(",")
    ), [$.pathname + $.search];
  }, [
    A,
    d.v8_trailingSlashAwareDataRequests,
    R,
    f,
    g,
    _,
    o,
    c,
    O
  ]), j = C.useMemo(
    () => W1(v, g),
    [v, g]
  ), V = aE(v);
  return /* @__PURE__ */ C.createElement(C.Fragment, null, H.map((w) => /* @__PURE__ */ C.createElement("link", { key: w, rel: "prefetch", as: "fetch", href: w, ...s })), j.map((w) => /* @__PURE__ */ C.createElement("link", { key: w, rel: "modulepreload", href: w, ...s })), V.map(({ key: w, link: x }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ C.createElement(
      "link",
      {
        key: w,
        nonce: s.nonce,
        ...x,
        crossOrigin: x.crossOrigin ?? s.crossOrigin
      }
    )
  )));
}
function iE(...c) {
  return (o) => {
    c.forEach((s) => {
      typeof s == "function" ? s(o) : s != null && (s.current = o);
    });
  };
}
var cE = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  cE && (window.__reactRouterVersion = // @ts-expect-error
  "7.18.8");
} catch {
}
function fE({
  basename: c,
  children: o,
  useTransitions: s,
  window: f
}) {
  let d = C.useRef();
  d.current == null && (d.current = wg({ window: f, v5Compat: !0 }));
  let g = d.current, [O, A] = C.useState({
    action: g.action,
    location: g.location
  }), R = C.useCallback(
    (U) => {
      s === !1 ? A(U) : C.startTransition(() => A(U));
    },
    [s]
  );
  return C.useLayoutEffect(() => g.listen(R), [g, R]), /* @__PURE__ */ C.createElement(
    q1,
    {
      basename: c,
      children: o,
      location: O.location,
      navigationType: O.action,
      navigator: g,
      useTransitions: s
    }
  );
}
var Xt = C.forwardRef(
  function({
    onClick: o,
    discover: s = "render",
    prefetch: f = "none",
    relative: d,
    reloadDocument: g,
    replace: O,
    mask: A,
    state: R,
    target: U,
    to: _,
    preventScrollReset: v,
    viewTransition: H,
    defaultShouldRevalidate: j,
    ...V
  }, w) {
    let { basename: x, navigator: $, useTransitions: F } = C.useContext(_e), at = typeof _ == "string" && uc.test(_), Ct = hv(_, x);
    _ = Ct.to;
    let Tt = T1(_, { relative: d }), Ut = Je(), I = null;
    if (A) {
      let Y = ic(
        A,
        [],
        Ut.mask ? Ut.mask.pathname : "/",
        !0
      );
      x !== "/" && (Y.pathname = Y.pathname === "/" ? x : Ke([x, Y.pathname])), I = $.createHref(Y);
    }
    let [ut, ee, le] = eE(
      f,
      V
    ), re = sE(_, {
      replace: O,
      mask: A,
      state: R,
      target: U,
      preventScrollReset: v,
      relative: d,
      viewTransition: H,
      defaultShouldRevalidate: j,
      useTransitions: F
    });
    function ne(Y) {
      o && o(Y), Y.defaultPrevented || re(Y);
    }
    let Le = !(Ct.isExternal || g), $e = (Le ? I : void 0) || Ct.absoluteURL || Tt;
    iv($e);
    let Bt = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ C.createElement(
        "a",
        {
          ...V,
          ...le,
          href: $e,
          onClick: Le ? ne : o,
          ref: iE(w, ee),
          target: U,
          "data-discover": !at && s === "render" ? "true" : void 0
        }
      )
    );
    return ut && !at ? /* @__PURE__ */ C.createElement(C.Fragment, null, Bt, /* @__PURE__ */ C.createElement(lE, { page: Tt })) : Bt;
  }
);
Xt.displayName = "Link";
var Rv = C.forwardRef(
  function({
    "aria-current": o = "page",
    caseSensitive: s = !1,
    className: f = "",
    end: d = !1,
    style: g,
    to: O,
    viewTransition: A,
    children: R,
    ...U
  }, _) {
    let v = Nu(O, { relative: U.relative }), H = Je(), j = C.useContext(cc), { navigator: V, basename: w } = C.useContext(_e), x = j != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    yE(v) && A === !0, $ = V.encodeLocation ? V.encodeLocation(v).pathname : v.pathname, F = H.pathname, at = j && j.navigation && j.navigation.location ? j.navigation.location.pathname : null;
    s || (F = F.toLowerCase(), at = at ? at.toLowerCase() : null, $ = $.toLowerCase()), at && w && (at = _l(at, w) || at);
    const Ct = $ !== "/" && $.endsWith("/") ? $.length - 1 : $.length;
    let Tt = F === $ || !d && F.startsWith($) && F.charAt(Ct) === "/", Ut = at != null && (at === $ || !d && at.startsWith($) && at.charAt($.length) === "/"), I = {
      isActive: Tt,
      isPending: Ut,
      isTransitioning: x
    }, ut = Tt ? o : void 0, ee;
    typeof f == "function" ? ee = f(I) : ee = [
      f,
      Tt ? "active" : null,
      Ut ? "pending" : null,
      x ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let le = typeof g == "function" ? g(I) : g;
    return /* @__PURE__ */ C.createElement(
      Xt,
      {
        ...U,
        "aria-current": ut,
        className: ee,
        ref: _,
        style: le,
        to: O,
        viewTransition: A
      },
      typeof R == "function" ? R(I) : R
    );
  }
);
Rv.displayName = "NavLink";
var rE = C.forwardRef(
  ({
    discover: c = "render",
    fetcherKey: o,
    navigate: s,
    reloadDocument: f,
    replace: d,
    state: g,
    method: O = ec,
    action: A,
    onSubmit: R,
    relative: U,
    preventScrollReset: _,
    viewTransition: v,
    defaultShouldRevalidate: H,
    ...j
  }, V) => {
    let { useTransitions: w } = C.useContext(_e), x = hE(), $ = vE(A, { relative: U }), F = O.toLowerCase() === "get" ? "get" : "post", at = typeof A == "string" && uc.test(A), Ct = (Tt) => {
      if (R && R(Tt), Tt.defaultPrevented) return;
      Tt.preventDefault();
      let Ut = Tt.nativeEvent.submitter, I = Ut?.getAttribute("formmethod") || O, ut = () => x(Ut || Tt.currentTarget, {
        fetcherKey: o,
        method: I,
        navigate: s,
        replace: d,
        state: g,
        relative: U,
        preventScrollReset: _,
        viewTransition: v,
        defaultShouldRevalidate: H
      });
      w && s !== !1 ? C.startTransition(() => ut()) : ut();
    };
    return /* @__PURE__ */ C.createElement(
      "form",
      {
        ref: V,
        method: F,
        action: $,
        onSubmit: f ? R : Ct,
        ...j,
        "data-discover": !at && c === "render" ? "true" : void 0
      }
    );
  }
);
rE.displayName = "Form";
function oE(c) {
  return `${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function _v(c) {
  let o = C.useContext(Nn);
  return At(o, oE(c)), o;
}
function sE(c, {
  target: o,
  replace: s,
  mask: f,
  state: d,
  preventScrollReset: g,
  relative: O,
  viewTransition: A,
  defaultShouldRevalidate: R,
  useTransitions: U
} = {}) {
  let _ = bv(), v = Je(), H = Nu(c, { relative: O });
  return C.useCallback(
    (j) => {
      if (Q1(j, o)) {
        j.preventDefault();
        let V = s !== void 0 ? s : _a(v) === _a(H), w = () => _(c, {
          replace: V,
          mask: f,
          state: d,
          preventScrollReset: g,
          relative: O,
          viewTransition: A,
          defaultShouldRevalidate: R
        });
        U ? C.startTransition(() => w()) : w();
      }
    },
    [
      v,
      _,
      H,
      s,
      f,
      d,
      o,
      c,
      g,
      O,
      A,
      R,
      U
    ]
  );
}
var mE = 0, dE = () => `__${String(++mE)}__`;
function hE() {
  let { router: c } = _v(
    "useSubmit"
    /* UseSubmit */
  ), { basename: o } = C.useContext(_e), s = H1(), f = c.fetch, d = c.navigate;
  return C.useCallback(
    async (g, O = {}) => {
      let { action: A, method: R, encType: U, formData: _, body: v } = K1(
        g,
        o
      );
      if (O.navigate === !1) {
        let H = O.fetcherKey || dE();
        await f(H, s, O.action || A, {
          defaultShouldRevalidate: O.defaultShouldRevalidate,
          preventScrollReset: O.preventScrollReset,
          formData: _,
          body: v,
          formMethod: O.method || R,
          formEncType: O.encType || U,
          flushSync: O.flushSync
        });
      } else
        await d(O.action || A, {
          defaultShouldRevalidate: O.defaultShouldRevalidate,
          preventScrollReset: O.preventScrollReset,
          formData: _,
          body: v,
          formMethod: O.method || R,
          formEncType: O.encType || U,
          replace: O.replace,
          state: O.state,
          fromRouteId: s,
          flushSync: O.flushSync,
          viewTransition: O.viewTransition
        });
    },
    [f, d, o, s]
  );
}
function vE(c, { relative: o } = {}) {
  let { basename: s } = C.useContext(_e), f = C.useContext(fl);
  At(f, "useFormAction must be used inside a RouteContext");
  let [d] = f.matches.slice(-1), g = { ...Nu(c || ".", { relative: o }) }, O = Je();
  if (c == null) {
    g.search = O.search;
    let R = new URLSearchParams(g.search), U = R.getAll("index");
    if (U.some((v) => v === "")) {
      R.delete("index"), U.filter((H) => H).forEach((H) => R.append("index", H));
      let v = R.toString();
      g.search = v ? `?${v}` : "";
    }
  }
  (!c || c === ".") && d.route.index && (g.search = g.search ? g.search.replace(/^\?/, "?index&") : "?index"), s !== "/" && (g.pathname = g.pathname === "/" ? s : Ke([s, g.pathname]));
  let A = _a(g);
  return iv(A), A;
}
function yE(c, { relative: o } = {}) {
  let s = C.useContext(gv);
  At(
    s != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: f } = _v(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), d = Nu(c, { relative: o });
  if (!s.isTransitioning)
    return !1;
  let g = _l(s.currentLocation.pathname, f) || s.currentLocation.pathname, O = _l(s.nextLocation.pathname, f) || s.nextLocation.pathname;
  return nc(d.pathname, O) != null || nc(d.pathname, g) != null;
}
const yo = [
  { label: "Home", path: "/home" },
  { label: "Services", path: "/services" },
  { label: "Doctors", path: "/doctors" },
  { label: "Packages", path: "/packages" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" }
], Cv = [
  { icon: "bi-heart-pulse", title: "Cardiology", text: "Heart health checkups and cardiac care from a team that puts your wellbeing first." },
  { icon: "bi-activity", title: "Diagnostics", text: "Diagnostic and laboratory services to help you make informed healthcare decisions." },
  { icon: "bi-capsule", title: "Pharmacy", text: "Convenient access to prescribed medicines and friendly support when you need it." },
  { icon: "bi-person-wheelchair", title: "Emergency Care", text: "Patient support and emergency assistance when every moment matters." },
  { icon: "bi-clipboard2-pulse", title: "Health Checkup", text: "Routine health screening options designed to help you stay on top of your health." },
  { icon: "bi-hospital", title: "General Medicine", text: "General consultations and thoughtful medical care for you and your family." }
], Av = [
  { name: "Dr. Narendra Rai", specialty: "Pediatrics", experience: "14+ Years Experience", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80" },
  { name: "Dr. Utkarsh Singh", specialty: "Dentistry", experience: "7+ Years Experience", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=700&q=80" },
  { name: "Dr. Archit Dhawan", specialty: "General Medicine", experience: "5+ Years Experience", image: "https://images.unsplash.com/photo-1618498082410-b4aa22193b38?auto=format&fit=crop&w=700&q=80" }
], gE = [
  { name: "Basic Health Package", price: "₹ 2,500", items: ["Basic blood tests", "General health consultation"], image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80" },
  { name: "Complete Health Package", price: "₹ 3,500", items: ["Blood and urine tests", "Health consultation"], image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80" },
  { name: "Premium Health Package", price: "₹ 7,200", items: ["Selected diagnostic tests", "Doctor consultation"], image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80" }
], bu = [
  {
    video: "videos/hospital.mp4",
    eyebrow: "WELCOME TO ROCKLIZ",
    firstLine: "Advanced Healthcare",
    secondLine: "With Human Touch",
    text: "Your health is our priority. We care for you and your family with modern facilities and patient-focused healthcare.",
    action: "Explore Services",
    path: "/services"
  },
  {
    video: "videos/hospital2.mp4",
    eyebrow: "QUALITY HEALTHCARE",
    firstLine: "Care That Makes",
    secondLine: "You Feel Better",
    text: "Modern facilities and patient-focused healthcare services for you and your family.",
    action: "Meet Our Doctors",
    path: "/doctors"
  },
  {
    video: "videos/hospital3.mp4",
    eyebrow: "YOUR HEALTH MATTERS",
    firstLine: "Better Care For",
    secondLine: "A Better Tomorrow",
    text: "Making healthcare easier, safer and more accessible.",
    action: "View Packages",
    path: "/packages"
  }
];
function Ca({ eyebrow: c, title: o, text: s, level: f = "h1" }) {
  const d = f;
  return /* @__PURE__ */ h.createElement("div", { className: "page-heading" }, /* @__PURE__ */ h.createElement("span", { className: "eyebrow" }, c), /* @__PURE__ */ h.createElement(d, null, o), s && /* @__PURE__ */ h.createElement("p", null, s));
}
function EE() {
  const [c, o] = C.useState(!1), s = window.ROCKLIZ_USER;
  return /* @__PURE__ */ h.createElement("header", { className: "site-header" }, /* @__PURE__ */ h.createElement("div", { className: "header-inner" }, /* @__PURE__ */ h.createElement(Xt, { className: "brand", to: "/home", onClick: () => o(!1) }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-heart-pulse-fill", "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("span", null, "Rockliz ", /* @__PURE__ */ h.createElement("strong", null, "Hospital Care"))), /* @__PURE__ */ h.createElement(
    "button",
    {
      className: "menu-toggle",
      type: "button",
      "aria-label": c ? "Close navigation menu" : "Open navigation menu",
      "aria-expanded": c,
      onClick: () => o(!c)
    },
    /* @__PURE__ */ h.createElement("i", { className: `bi ${c ? "bi-x-lg" : "bi-list"}`, "aria-hidden": "true" })
  ), /* @__PURE__ */ h.createElement("nav", { className: `main-nav${c ? " is-open" : ""}`, "aria-label": "Main navigation" }, yo.map((f) => /* @__PURE__ */ h.createElement(
    Rv,
    {
      key: f.path,
      to: f.path,
      className: ({ isActive: d }) => `nav-link${d ? " active" : ""}`,
      onClick: () => o(!1)
    },
    f.label
  )), s ? /* @__PURE__ */ h.createElement("div", { className: "account-actions" }, /* @__PURE__ */ h.createElement("a", { className: "login-button", href: "logout.php" }, "Logout")) : /* @__PURE__ */ h.createElement("a", { className: "login-button", href: "login.php" }, "Login"))));
}
function pE() {
  return /* @__PURE__ */ h.createElement("footer", { className: "site-footer" }, /* @__PURE__ */ h.createElement("div", { className: "footer-grid" }, /* @__PURE__ */ h.createElement("div", { className: "footer-about" }, /* @__PURE__ */ h.createElement(Xt, { className: "footer-brand", to: "/home" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-heart-pulse-fill", "aria-hidden": "true" }), " Rockliz Hospital Care"), /* @__PURE__ */ h.createElement("p", null, "Your health is our priority. We aim to provide a comfortable and patient-friendly healthcare experience.")), /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("h2", null, "Quick Links"), yo.slice(0, 5).map((c) => /* @__PURE__ */ h.createElement(Xt, { key: c.path, to: c.path }, c.label))), /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("h2", null, "Our Services"), /* @__PURE__ */ h.createElement(Xt, { to: "/services" }, "Cardiology"), /* @__PURE__ */ h.createElement(Xt, { to: "/services" }, "Diagnostics"), /* @__PURE__ */ h.createElement(Xt, { to: "/services" }, "Pharmacy"), /* @__PURE__ */ h.createElement(Xt, { to: "/packages" }, "Health Packages")), /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("h2", null, "Contact Information"), /* @__PURE__ */ h.createElement("p", null, /* @__PURE__ */ h.createElement("i", { className: "bi bi-geo-alt-fill", "aria-hidden": "true" }), " Prayagraj, Uttar Pradesh, India"), /* @__PURE__ */ h.createElement("a", { href: "tel:+919876543210" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-telephone-fill", "aria-hidden": "true" }), " +91 98765 43210"), /* @__PURE__ */ h.createElement("a", { href: "mailto:info@rocklizmedicalcare.com" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-envelope-fill", "aria-hidden": "true" }), " info@rocklizmedicalcare.com"), /* @__PURE__ */ h.createElement("p", null, /* @__PURE__ */ h.createElement("i", { className: "bi bi-clock-fill", "aria-hidden": "true" }), " Monday - Saturday: 9 AM - 8 PM"))), /* @__PURE__ */ h.createElement("div", { className: "footer-bottom" }, /* @__PURE__ */ h.createElement("span", null, "© ", (/* @__PURE__ */ new Date()).getFullYear(), " Rockliz Hospital Care. All Rights Reserved."), /* @__PURE__ */ h.createElement("span", null, "Designed with ", /* @__PURE__ */ h.createElement("i", { className: "bi bi-heart-fill", "aria-label": "love" }), " for better care.")));
}
function Dv({ title: c = "Your Health Deserves The Best Care", text: o = "Contact our team for information and assistance." }) {
  return /* @__PURE__ */ h.createElement("section", { className: "cta-panel" }, /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("span", { className: "eyebrow" }, "WE ARE HERE TO HELP"), /* @__PURE__ */ h.createElement("h2", null, c), /* @__PURE__ */ h.createElement("p", null, o)), /* @__PURE__ */ h.createElement("a", { className: "button button-light", href: "tel:+919876543210" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-telephone-fill", "aria-hidden": "true" }), " Call Now"));
}
function SE() {
  const [c, o] = C.useState(0), s = bu[c];
  C.useEffect(() => {
    const d = window.setInterval(() => {
      o((g) => (g + 1) % bu.length);
    }, 6e3);
    return () => window.clearInterval(d);
  }, []);
  const f = (d) => {
    o((d + bu.length) % bu.length);
  };
  return /* @__PURE__ */ h.createElement(h.Fragment, null, /* @__PURE__ */ h.createElement("section", { className: "hero" }, /* @__PURE__ */ h.createElement("video", { key: s.video, className: "hero-video", autoPlay: !0, muted: !0, loop: !0, playsInline: !0, "aria-hidden": "true" }, /* @__PURE__ */ h.createElement("source", { src: s.video, type: "video/mp4" })), /* @__PURE__ */ h.createElement("div", { className: "hero-shade" }), /* @__PURE__ */ h.createElement("div", { className: "hero-content", "aria-live": "polite" }, /* @__PURE__ */ h.createElement("span", { className: "eyebrow" }, s.eyebrow), /* @__PURE__ */ h.createElement("h1", null, s.firstLine, /* @__PURE__ */ h.createElement("br", null), s.secondLine), /* @__PURE__ */ h.createElement("p", null, s.text), /* @__PURE__ */ h.createElement("div", { className: "button-row" }, /* @__PURE__ */ h.createElement(Xt, { className: "button button-primary", to: s.path }, s.action, " ", /* @__PURE__ */ h.createElement("i", { className: "bi bi-arrow-right", "aria-hidden": "true" })), /* @__PURE__ */ h.createElement(Xt, { className: "button button-outline", to: "/contact" }, "Contact Us"))), /* @__PURE__ */ h.createElement("div", { className: "hero-note" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-shield-check", "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("span", null, "Care you can trust, every day")), /* @__PURE__ */ h.createElement("div", { className: "hero-arrows", "aria-label": "Hero video controls" }, /* @__PURE__ */ h.createElement("button", { type: "button", className: "hero-arrow", "aria-label": "Previous slide", onClick: () => f(c - 1) }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-chevron-left", "aria-hidden": "true" })), /* @__PURE__ */ h.createElement("button", { type: "button", className: "hero-arrow", "aria-label": "Next slide", onClick: () => f(c + 1) }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-chevron-right", "aria-hidden": "true" }))), /* @__PURE__ */ h.createElement("div", { className: "hero-indicators", "aria-label": "Hero video slides" }, bu.map((d, g) => /* @__PURE__ */ h.createElement(
    "button",
    {
      key: d.video,
      type: "button",
      className: `hero-indicator${g === c ? " active" : ""}`,
      "aria-label": `Show slide ${g + 1}`,
      "aria-current": g === c ? "true" : void 0,
      onClick: () => f(g)
    }
  )))), /* @__PURE__ */ h.createElement("section", { className: "highlights content-width", "aria-label": "Hospital information" }, /* @__PURE__ */ h.createElement("article", null, /* @__PURE__ */ h.createElement("i", { className: "bi bi-clock-history", "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("h2", null, "Open Hours"), /* @__PURE__ */ h.createElement("p", null, "Mon - Sat: 9 AM - 8 PM"))), /* @__PURE__ */ h.createElement("article", null, /* @__PURE__ */ h.createElement("i", { className: "bi bi-telephone", "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("h2", null, "Call Us"), /* @__PURE__ */ h.createElement("a", { href: "tel:+919876543210" }, "+91 98765 43210"))), /* @__PURE__ */ h.createElement("article", null, /* @__PURE__ */ h.createElement("i", { className: "bi bi-geo-alt", "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("h2", null, "Our Location"), /* @__PURE__ */ h.createElement("p", null, "Prayagraj, Uttar Pradesh")))), /* @__PURE__ */ h.createElement("section", { className: "section content-width" }, /* @__PURE__ */ h.createElement(Ca, { level: "h2", eyebrow: "OUR SERVICES", title: "Healthcare Services For Everyone", text: "Quality and patient-friendly healthcare services for you and your family." }), /* @__PURE__ */ h.createElement("div", { className: "card-grid" }, Cv.slice(0, 3).map((d) => /* @__PURE__ */ h.createElement(Mv, { key: d.title, service: d }))), /* @__PURE__ */ h.createElement("div", { className: "center-action" }, /* @__PURE__ */ h.createElement(Xt, { className: "text-link", to: "/services" }, "View all services ", /* @__PURE__ */ h.createElement("i", { className: "bi bi-arrow-right", "aria-hidden": "true" })))), /* @__PURE__ */ h.createElement("section", { className: "intro-band" }, /* @__PURE__ */ h.createElement("div", { className: "content-width intro-content" }, /* @__PURE__ */ h.createElement("div", { className: "intro-image", role: "img", "aria-label": "Hospital care team" }), /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("span", { className: "eyebrow" }, "ABOUT ROCKLIZ"), /* @__PURE__ */ h.createElement("h2", null, "Here for your health and wellbeing"), /* @__PURE__ */ h.createElement("p", null, "Rockliz Hospital Care aims to provide a comfortable and patient-friendly healthcare experience, supported by modern facilities and a friendly team."), /* @__PURE__ */ h.createElement(Xt, { className: "text-link", to: "/about" }, "Learn more about us ", /* @__PURE__ */ h.createElement("i", { className: "bi bi-arrow-right", "aria-hidden": "true" }))))), /* @__PURE__ */ h.createElement("section", { className: "section content-width" }, /* @__PURE__ */ h.createElement(Ca, { level: "h2", eyebrow: "DOCTORS", title: "Meet Our Medical Professionals", text: "Healthcare professionals who support your wellbeing." }), /* @__PURE__ */ h.createElement("div", { className: "card-grid" }, Av.map((d) => /* @__PURE__ */ h.createElement(Uv, { key: d.name, doctor: d }))), /* @__PURE__ */ h.createElement("div", { className: "center-action" }, /* @__PURE__ */ h.createElement(Xt, { className: "text-link", to: "/doctors" }, "Meet our doctors ", /* @__PURE__ */ h.createElement("i", { className: "bi bi-arrow-right", "aria-hidden": "true" })))), /* @__PURE__ */ h.createElement("div", { className: "content-width section-cta" }, /* @__PURE__ */ h.createElement(Dv, null)));
}
function Mv({ service: c }) {
  return /* @__PURE__ */ h.createElement("article", { className: "service-card" }, /* @__PURE__ */ h.createElement("div", { className: "card-icon" }, /* @__PURE__ */ h.createElement("i", { className: `bi ${c.icon}`, "aria-hidden": "true" })), /* @__PURE__ */ h.createElement("h2", null, c.title), /* @__PURE__ */ h.createElement("p", null, c.text), /* @__PURE__ */ h.createElement(Xt, { className: "text-link", to: "/contact" }, "Know more ", /* @__PURE__ */ h.createElement("i", { className: "bi bi-arrow-right", "aria-hidden": "true" })));
}
function bE() {
  return /* @__PURE__ */ h.createElement("div", { className: "page content-width" }, /* @__PURE__ */ h.createElement(Ca, { eyebrow: "OUR SERVICES", title: "Healthcare Services For Everyone", text: "Explore our patient-friendly services and get in touch with our team to learn more." }), /* @__PURE__ */ h.createElement("div", { className: "card-grid" }, Cv.map((c) => /* @__PURE__ */ h.createElement(Mv, { key: c.title, service: c }))), /* @__PURE__ */ h.createElement("section", { className: "feature-strip" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-heart-pulse-fill", "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("div", null, /* @__PURE__ */ h.createElement("h2", null, "Care focused on you"), /* @__PURE__ */ h.createElement("p", null, "Our team is here to help you find the right care and answer your questions.")), /* @__PURE__ */ h.createElement(Xt, { className: "button button-primary", to: "/contact" }, "Contact our team")));
}
function Uv({ doctor: c }) {
  return /* @__PURE__ */ h.createElement("article", { className: "doctor-card" }, /* @__PURE__ */ h.createElement("img", { src: c.image, alt: c.name, loading: "lazy" }), /* @__PURE__ */ h.createElement("div", { className: "doctor-info" }, /* @__PURE__ */ h.createElement("span", { className: "eyebrow" }, "MEDICAL PROFESSIONAL"), /* @__PURE__ */ h.createElement("h2", null, c.name), /* @__PURE__ */ h.createElement("p", null, c.specialty), /* @__PURE__ */ h.createElement("span", { className: "experience" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-award", "aria-hidden": "true" }), " ", c.experience), /* @__PURE__ */ h.createElement(Xt, { className: "button button-primary", to: "/contact" }, "Book appointment")));
}
function TE() {
  return /* @__PURE__ */ h.createElement("div", { className: "page content-width" }, /* @__PURE__ */ h.createElement(Ca, { eyebrow: "OUR DOCTORS", title: "Meet Our Medical Professionals", text: "Get to know the healthcare professionals who support your wellbeing." }), /* @__PURE__ */ h.createElement("div", { className: "card-grid" }, Av.map((c) => /* @__PURE__ */ h.createElement(Uv, { key: c.name, doctor: c }))), /* @__PURE__ */ h.createElement("div", { className: "notice" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-info-circle", "aria-hidden": "true" }), " Please contact the hospital to confirm doctor availability and appointment timings."));
}
function NE({ item: c }) {
  return /* @__PURE__ */ h.createElement("article", { className: "package-card" }, /* @__PURE__ */ h.createElement("img", { src: c.image, alt: "", loading: "lazy" }), /* @__PURE__ */ h.createElement("div", { className: "package-info" }, /* @__PURE__ */ h.createElement("span", { className: "eyebrow" }, "HEALTH CHECKUP"), /* @__PURE__ */ h.createElement("h2", null, c.name), /* @__PURE__ */ h.createElement("p", { className: "package-price" }, c.price), /* @__PURE__ */ h.createElement("ul", null, c.items.map((o) => /* @__PURE__ */ h.createElement("li", { key: o }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-check-circle-fill", "aria-hidden": "true" }), o))), /* @__PURE__ */ h.createElement(Xt, { className: "button button-primary", to: "/contact" }, "Ask about this package")));
}
function OE() {
  return /* @__PURE__ */ h.createElement("div", { className: "page content-width" }, /* @__PURE__ */ h.createElement(Ca, { eyebrow: "HEALTH PACKAGES", title: "Choose Your Health Checkup", text: "Explore our sample health checkup packages. Contact us to confirm current availability and pricing." }), /* @__PURE__ */ h.createElement("div", { className: "card-grid package-grid" }, gE.map((c) => /* @__PURE__ */ h.createElement(NE, { key: c.name, item: c }))), /* @__PURE__ */ h.createElement("p", { className: "disclaimer" }, "Prices and inclusions shown are samples. Please contact the hospital to confirm actual availability and price."));
}
function zE() {
  const c = [
    ["bi-heart-pulse", "Patient-focused care", "We aim to make every patient feel comfortable and supported."],
    ["bi-hospital", "Modern facilities", "A clean and comfortable healthcare environment for our community."],
    ["bi-people", "Friendly support team", "Clear communication and patient-friendly assistance at every step."]
  ];
  return /* @__PURE__ */ h.createElement("div", { className: "page content-width" }, /* @__PURE__ */ h.createElement(Ca, { eyebrow: "ABOUT ROCKLIZ", title: "Here for your health and wellbeing", text: "We aim to make quality healthcare feel more comfortable, accessible, and personal." }), /* @__PURE__ */ h.createElement("section", { className: "about-feature" }, /* @__PURE__ */ h.createElement("div", { className: "about-photo", role: "img", "aria-label": "A welcoming hospital environment" }), /* @__PURE__ */ h.createElement("div", { className: "about-copy" }, /* @__PURE__ */ h.createElement("span", { className: "eyebrow" }, "OUR COMMITMENT"), /* @__PURE__ */ h.createElement("h2", null, "Care that puts people first"), /* @__PURE__ */ h.createElement("p", null, "Rockliz Hospital Care aims to provide a comfortable and patient-friendly healthcare experience. We bring together a supportive team, modern facilities, and a focus on your wellbeing."), /* @__PURE__ */ h.createElement("p", null, "Whether you are visiting for a routine checkup or need help finding the right service, our team is here to guide you."), /* @__PURE__ */ h.createElement(Xt, { className: "button button-primary", to: "/contact" }, "Talk to our team"))), /* @__PURE__ */ h.createElement("div", { className: "values-grid" }, c.map(([o, s, f]) => /* @__PURE__ */ h.createElement("article", { className: "value-card", key: s }, /* @__PURE__ */ h.createElement("i", { className: `bi ${o}`, "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("h2", null, s), /* @__PURE__ */ h.createElement("p", null, f)))), /* @__PURE__ */ h.createElement("section", { className: "experience-panel" }, /* @__PURE__ */ h.createElement("strong", null, "24/7"), /* @__PURE__ */ h.createElement("span", null, "Patient support", /* @__PURE__ */ h.createElement("br", null), "when you need it")));
}
function RE() {
  return /* @__PURE__ */ h.createElement("div", { className: "page content-width" }, /* @__PURE__ */ h.createElement(Ca, { eyebrow: "CONTACT US", title: "We're here to help", text: "Reach out to our team for information, appointments, or help choosing a service." }), /* @__PURE__ */ h.createElement("div", { className: "contact-grid" }, /* @__PURE__ */ h.createElement("article", { className: "contact-card" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-telephone-fill", "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("h2", null, "Call our team"), /* @__PURE__ */ h.createElement("p", null, "Speak with us for assistance and appointment information."), /* @__PURE__ */ h.createElement("a", { className: "text-link", href: "tel:+919876543210" }, "+91 98765 43210")), /* @__PURE__ */ h.createElement("article", { className: "contact-card" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-envelope-fill", "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("h2", null, "Email us"), /* @__PURE__ */ h.createElement("p", null, "Send your questions and our team will be glad to help."), /* @__PURE__ */ h.createElement("a", { className: "text-link", href: "mailto:info@rocklizmedicalcare.com" }, "info@rocklizmedicalcare.com")), /* @__PURE__ */ h.createElement("article", { className: "contact-card" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-geo-alt-fill", "aria-hidden": "true" }), /* @__PURE__ */ h.createElement("h2", null, "Visit us"), /* @__PURE__ */ h.createElement("p", null, "Prayagraj, Uttar Pradesh, India"), /* @__PURE__ */ h.createElement("span", { className: "text-muted" }, "Monday - Saturday: 9 AM - 8 PM"))), /* @__PURE__ */ h.createElement("div", { className: "map-frame" }, /* @__PURE__ */ h.createElement("iframe", { src: "https://www.google.com/maps?output=embed", title: "Map showing Prayagraj", loading: "lazy", referrerPolicy: "no-referrer-when-downgrade", allowFullScreen: !0 })), /* @__PURE__ */ h.createElement(Dv, { title: "Need help choosing a service?", text: "Call our team and we will be happy to point you in the right direction." }));
}
function _E() {
  const [c, o] = C.useState(!1);
  return C.useEffect(() => {
    const s = () => o(window.scrollY > 300);
    return window.addEventListener("scroll", s, { passive: !0 }), s(), () => window.removeEventListener("scroll", s);
  }, []), c ? /* @__PURE__ */ h.createElement("button", { className: "back-to-top", type: "button", "aria-label": "Back to top", onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-arrow-up", "aria-hidden": "true" })) : null;
}
function CE() {
  const { pathname: c } = Je();
  return C.useEffect(() => {
    window.scrollTo(0, 0);
    const o = yo.find((s) => s.path === c)?.label ?? "Home";
    document.title = `${o} | Rockliz Hospital Care`;
  }, [c]), null;
}
function AE() {
  return /* @__PURE__ */ h.createElement(fE, null, /* @__PURE__ */ h.createElement(CE, null), /* @__PURE__ */ h.createElement(EE, null), /* @__PURE__ */ h.createElement("main", null, /* @__PURE__ */ h.createElement(L1, null, /* @__PURE__ */ h.createElement(Rl, { path: "/", element: /* @__PURE__ */ h.createElement(lv, { to: "/home", replace: !0 }) }), /* @__PURE__ */ h.createElement(Rl, { path: "/home", element: /* @__PURE__ */ h.createElement(SE, null) }), /* @__PURE__ */ h.createElement(Rl, { path: "/services", element: /* @__PURE__ */ h.createElement(bE, null) }), /* @__PURE__ */ h.createElement(Rl, { path: "/doctors", element: /* @__PURE__ */ h.createElement(TE, null) }), /* @__PURE__ */ h.createElement(Rl, { path: "/packages", element: /* @__PURE__ */ h.createElement(OE, null) }), /* @__PURE__ */ h.createElement(Rl, { path: "/about", element: /* @__PURE__ */ h.createElement(zE, null) }), /* @__PURE__ */ h.createElement(Rl, { path: "/contact", element: /* @__PURE__ */ h.createElement(RE, null) }), /* @__PURE__ */ h.createElement(Rl, { path: "*", element: /* @__PURE__ */ h.createElement(lv, { to: "/home", replace: !0 }) }))), /* @__PURE__ */ h.createElement(pE, null), /* @__PURE__ */ h.createElement("a", { className: "whatsapp-float", href: "https://wa.me/919876543210", target: "_blank", rel: "noopener noreferrer", "aria-label": "Chat on WhatsApp" }, /* @__PURE__ */ h.createElement("i", { className: "bi bi-whatsapp", "aria-hidden": "true" })), /* @__PURE__ */ h.createElement(_E, null));
}
qg.createRoot(document.getElementById("root")).render(/* @__PURE__ */ h.createElement(AE, null));
