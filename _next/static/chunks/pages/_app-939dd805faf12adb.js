(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [888], {
        3454: function(e, t, n) {
            "use strict";
            var r, o;
            e.exports = (null == (r = n.g.process) ? void 0 : r.env) && "object" == typeof(null == (o = n.g.process) ? void 0 : o.env) ? n.g.process : n(7663)
        },
        1118: function(e, t, n) {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/_app", function() {
                return n(4577)
            }])
        },
        5928: function(e, t, n) {
            "use strict";
            n.d(t, {
                mx: function() {
                    return o
                },
                ni: function() {
                    return i
                }
            });
            var r = n(4480);
            let o = (0, r.cn)({
                key: "burgerState",
                default: !1
            });
            (0, r.cn)({
                key: "newsItemsState",
                default: []
            });
            let i = (0, r.cn)({
                key: "clubNavigationState",
                default: 0
            })
        },
        4577: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function() {
                    return m
                }
            });
            var r, o = n(5893),
                i = n(4480),
                a = n(1163),
                s = n(5928),
                l = n(7294),
                u = () => {
                    let [e, t] = (0, i.FV)(s.mx), n = (0, a.useRouter)();
                    (0, l.useEffect)(() => {
                        n.events.on("routeChangeStart", () => t(!1)), n.events.on("routeChangeError", () => t(!1)), n.events.on("routeChangeComplete", () => t(!1))
                    }, []), (0, l.useEffect)(() => {
                        e ? window.addEventListener("scroll", r) : window.removeEventListener("scroll", r)
                    }, [e]);
                    let r = (0, l.useCallback)(() => {
                        t(!1)
                    });
                    return null
                };
            n(7952);
            var c = n(508),
                d = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,
                f = (r = Object.create(null), function(e) {
                    return void 0 === r[e] && (r[e] = d.test(e) || 111 === e.charCodeAt(0) && 110 === e.charCodeAt(1) && 91 > e.charCodeAt(2)), r[e]
                }),
                h = n(2729);

            function p() {
                let e = (0, h._)(["\n  :root {\n    --primary: #f2f2f2;\n    --primary-dark: #bfbfbf;\n    --secondary: #5f5f5f;\n    --secondary-dark: #2c2c2c;\n    --secondary-light: #858585;\n    --primary-blue: #19253f;\n    --primary-red: #51141d;\n    --primary-yellow: #eac23a;\n    --secondary-blue: #283B65;\n    --secondary-red: #9D2638;\n    --secondary-yellow: #ffde3f;\n    --primary-blue-visible: rgba(25, 37, 63, 1);\n    --primary-blue-invisible: rgba(25, 37, 63, 0);\n    --primary-red-visible: rgba(81, 20, 29, 1);\n    --primary-red-invisible: rgba(81, 20, 29, 0);\n    --primary-yellow-visible: rgba(234, 192, 58, 1);\n    --primary-yellow-invisible: rgba(234, 192, 58, 0);\n    --light-blue: #bfdbfe;\n    --light-red: #fecaca;\n    --light-yellow: #fef08a;\n    --black: #000000;\n    --white: #ffffff;\n    --black-visible: rgba(0, 0, 0, 1);\n    --black-invisible: rgba(0, 0, 0, 0);\n    --white-visible: rgba(255, 255, 255, 1);\n    --white-invisible: rgba(255, 255, 255, 0);\n    --error: #bb2525;\n    --success: #4ade80;\n  }\n\n  \n"]);
                return p = function() {
                    return e
                }, e
            }
            let v = (0, c.vJ)(p());
            var m = e => {
                let {
                    Component: t,
                    pageProps: n
                } = e;
                return (0, o.jsx)(o.Fragment, {
                    children: (0, o.jsx)(c.LC, {
                        shouldForwardProp: e => f(e),
                        children: (0, o.jsxs)(i.Wh, {
                            children: [(0, o.jsx)(t, { ...n
                            }), (0, o.jsx)(u, {}), (0, o.jsx)(v, {})]
                        })
                    })
                })
            }
        },
        7952: function() {},
        7663: function(e) {
            ! function() {
                var t = {
                        229: function(e) {
                            var t, n, r, o = e.exports = {};

                            function i() {
                                throw Error("setTimeout has not been defined")
                            }

                            function a() {
                                throw Error("clearTimeout has not been defined")
                            }

                            function s(e) {
                                if (t === setTimeout) return setTimeout(e, 0);
                                if ((t === i || !t) && setTimeout) return t = setTimeout, setTimeout(e, 0);
                                try {
                                    return t(e, 0)
                                } catch (n) {
                                    try {
                                        return t.call(null, e, 0)
                                    } catch (n) {
                                        return t.call(this, e, 0)
                                    }
                                }
                            }! function() {
                                try {
                                    t = "function" == typeof setTimeout ? setTimeout : i
                                } catch (e) {
                                    t = i
                                }
                                try {
                                    n = "function" == typeof clearTimeout ? clearTimeout : a
                                } catch (e) {
                                    n = a
                                }
                            }();
                            var l = [],
                                u = !1,
                                c = -1;

                            function d() {
                                u && r && (u = !1, r.length ? l = r.concat(l) : c = -1, l.length && f())
                            }

                            function f() {
                                if (!u) {
                                    var e = s(d);
                                    u = !0;
                                    for (var t = l.length; t;) {
                                        for (r = l, l = []; ++c < t;) r && r[c].run();
                                        c = -1, t = l.length
                                    }
                                    r = null, u = !1,
                                        function(e) {
                                            if (n === clearTimeout) return clearTimeout(e);
                                            if ((n === a || !n) && clearTimeout) return n = clearTimeout, clearTimeout(e);
                                            try {
                                                n(e)
                                            } catch (t) {
                                                try {
                                                    return n.call(null, e)
                                                } catch (t) {
                                                    return n.call(this, e)
                                                }
                                            }
                                        }(e)
                                }
                            }

                            function h(e, t) {
                                this.fun = e, this.array = t
                            }

                            function p() {}
                            o.nextTick = function(e) {
                                var t = Array(arguments.length - 1);
                                if (arguments.length > 1)
                                    for (var n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
                                l.push(new h(e, t)), 1 !== l.length || u || s(f)
                            }, h.prototype.run = function() {
                                this.fun.apply(null, this.array)
                            }, o.title = "browser", o.browser = !0, o.env = {}, o.argv = [], o.version = "", o.versions = {}, o.on = p, o.addListener = p, o.once = p, o.off = p, o.removeListener = p, o.removeAllListeners = p, o.emit = p, o.prependListener = p, o.prependOnceListener = p, o.listeners = function(e) {
                                return []
                            }, o.binding = function(e) {
                                throw Error("process.binding is not supported")
                            }, o.cwd = function() {
                                return "/"
                            }, o.chdir = function(e) {
                                throw Error("process.chdir is not supported")
                            }, o.umask = function() {
                                return 0
                            }
                        }
                    },
                    n = {};

                function r(e) {
                    var o = n[e];
                    if (void 0 !== o) return o.exports;
                    var i = n[e] = {
                            exports: {}
                        },
                        a = !0;
                    try {
                        t[e](i, i.exports, r), a = !1
                    } finally {
                        a && delete n[e]
                    }
                    return i.exports
                }
                r.ab = "//";
                var o = r(229);
                e.exports = o
            }()
        },
        1163: function(e, t, n) {
            e.exports = n(6885)
        },
        4480: function(e, t, n) {
            "use strict";
            let r;
            n.d(t, {
                FV: function() {
                    return iI
                },
                Wh: function() {
                    return iC
                },
                cn: function() {
                    return iL
                }
            });
            var o, i, a, s, l = n(7294),
                u = n(3935),
                c = n(3454),
                d = function(e) {
                    let t = Error(e);
                    if (void 0 === t.stack) try {
                        throw t
                    } catch (e) {}
                    return t
                },
                f = function(e) {
                    return !!e && "function" == typeof e.then
                },
                h = function(e, t) {
                    if (null != e) return e;
                    throw d(null != t ? t : "Got unexpected null or undefined")
                };

            function p(e, t, n) {
                return t in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            class v {
                getValue() {
                    throw d("BaseLoadable")
                }
                toPromise() {
                    throw d("BaseLoadable")
                }
                valueMaybe() {
                    throw d("BaseLoadable")
                }
                valueOrThrow() {
                    throw d(`Loadable expected value, but in "${this.state}" state`)
                }
                promiseMaybe() {
                    throw d("BaseLoadable")
                }
                promiseOrThrow() {
                    throw d(`Loadable expected promise, but in "${this.state}" state`)
                }
                errorMaybe() {
                    throw d("BaseLoadable")
                }
                errorOrThrow() {
                    throw d(`Loadable expected error, but in "${this.state}" state`)
                }
                is(e) {
                    return e.state === this.state && e.contents === this.contents
                }
                map(e) {
                    throw d("BaseLoadable")
                }
            }
            class m extends v {
                constructor(e) {
                    super(), p(this, "state", "hasValue"), p(this, "contents", void 0), this.contents = e
                }
                getValue() {
                    return this.contents
                }
                toPromise() {
                    return Promise.resolve(this.contents)
                }
                valueMaybe() {
                    return this.contents
                }
                valueOrThrow() {
                    return this.contents
                }
                promiseMaybe() {}
                errorMaybe() {}
                map(e) {
                    try {
                        let t = e(this.contents);
                        return f(t) ? b(t) : T(t) ? t : S(t)
                    } catch (t) {
                        return f(t) ? b(t.next(() => this.map(e))) : _(t)
                    }
                }
            }
            class y extends v {
                constructor(e) {
                    super(), p(this, "state", "hasError"), p(this, "contents", void 0), this.contents = e
                }
                getValue() {
                    throw this.contents
                }
                toPromise() {
                    return Promise.reject(this.contents)
                }
                valueMaybe() {}
                promiseMaybe() {}
                errorMaybe() {
                    return this.contents
                }
                errorOrThrow() {
                    return this.contents
                }
                map(e) {
                    return this
                }
            }
            class g extends v {
                constructor(e) {
                    super(), p(this, "state", "loading"), p(this, "contents", void 0), this.contents = e
                }
                getValue() {
                    throw this.contents
                }
                toPromise() {
                    return this.contents
                }
                valueMaybe() {}
                promiseMaybe() {
                    return this.contents
                }
                promiseOrThrow() {
                    return this.contents
                }
                errorMaybe() {}
                map(e) {
                    return b(this.contents.then(t => {
                        let n = e(t);
                        if (T(n)) switch (n.state) {
                            case "hasValue":
                            case "loading":
                                return n.contents;
                            case "hasError":
                                throw n.contents
                        }
                        return n
                    }).catch(t => {
                        if (f(t)) return t.then(() => this.map(e).contents);
                        throw t
                    }))
                }
            }

            function S(e) {
                return Object.freeze(new m(e))
            }

            function _(e) {
                return Object.freeze(new y(e))
            }

            function b(e) {
                return Object.freeze(new g(e))
            }

            function w() {
                return Object.freeze(new g(new Promise(() => {})))
            }

            function R(e) {
                let t = Array.isArray(e) ? e : Object.getOwnPropertyNames(e).map(t => e[t]),
                    n = t.map(e => T(e) ? e : f(e) ? b(e) : S(e)),
                    r = n.every(e => "hasValue" === e.state) ? S(n.map(e => e.contents)) : n.some(e => "hasError" === e.state) ? _(h(n.find(e => "hasError" === e.state), "Invalid loadable passed to loadableAll").contents) : b(Promise.all(n.map(e => e.contents)));
                return Array.isArray(e) ? r : r.map(t => Object.getOwnPropertyNames(e).reduce((e, n, r) => ({ ...e,
                    [n]: t[r]
                }), {}))
            }

            function T(e) {
                return e instanceof v
            }
            var A = {
                    loadableWithValue: S,
                    loadableWithError: _,
                    loadableWithPromise: b,
                    loadableLoading: w,
                    loadableAll: R,
                    isLoadable: T,
                    RecoilLoadable: { of: e => f(e) ? b(e) : T(e) ? e : S(e),
                        error: e => _(e),
                        loading: () => w(),
                        all: R,
                        isLoadable: T
                    }
                },
                E = Object.freeze({
                    __proto__: null,
                    loadableWithValue: A.loadableWithValue,
                    loadableWithError: A.loadableWithError,
                    loadableWithPromise: A.loadableWithPromise,
                    loadableLoading: A.loadableLoading,
                    loadableAll: A.loadableAll,
                    isLoadable: A.isLoadable,
                    RecoilLoadable: A.RecoilLoadable
                });
            let k = {
                RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED: !0,
                RECOIL_GKS_ENABLED: new Set(["recoil_hamt_2020", "recoil_sync_external_store", "recoil_suppress_rerender_in_callback", "recoil_memory_managament_2020"])
            };

            function N(e) {
                return k.RECOIL_GKS_ENABLED.has(e)
            }
            void 0 !== c && (null == c ? void 0 : c.env) != null && (function(e, t) {
                var n, r;
                let o = null === (n = c.env[e]) || void 0 === n ? void 0 : null === (r = n.toLowerCase()) || void 0 === r ? void 0 : r.trim();
                if (null != o && "" !== o) {
                    if (!["true", "false"].includes(o)) throw d(`process.env.${e} value must be 'true', 'false', or empty: ${o}`);
                    t("true" === o)
                }
            }("RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED", e => {
                k.RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED = e
            }), function(e, t) {
                var n;
                let r = null === (n = c.env[e]) || void 0 === n ? void 0 : n.trim();
                null != r && "" !== r && t(r.split(/\s*,\s*|\s+/))
            }("RECOIL_GKS_ENABLED", e => {
                e.forEach(e => {
                    k.RECOIL_GKS_ENABLED.add(e)
                })
            })), N.setPass = e => {
                k.RECOIL_GKS_ENABLED.add(e)
            }, N.setFail = e => {
                k.RECOIL_GKS_ENABLED.delete(e)
            }, N.clear = () => {
                k.RECOIL_GKS_ENABLED.clear()
            };
            var C = function(e, t, {
                error: n
            } = {}) {
                return null
            };
            let L = null !== (i = l.createMutableSource) && void 0 !== i ? i : l.unstable_createMutableSource,
                I = null !== (a = l.useMutableSource) && void 0 !== a ? a : l.unstable_useMutableSource,
                x = null !== (s = l.useSyncExternalStore) && void 0 !== s ? s : l.unstable_useSyncExternalStore,
                V = !1;
            var M = {
                createMutableSource: L,
                useMutableSource: I,
                useSyncExternalStore: x,
                currentRendererSupportsUseSyncExternalStore: function() {
                    var e;
                    let {
                        ReactCurrentDispatcher: t,
                        ReactCurrentOwner: n
                    } = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, r = null !== (e = null == t ? void 0 : t.current) && void 0 !== e ? e : n.currentDispatcher, o = null != r.useSyncExternalStore;
                    return !x || o || V || (V = !0, C("A React renderer without React 18+ API support is being used with React 18+.")), o
                },
                reactMode: function() {
                    return N("recoil_transition_support") ? {
                        mode: "TRANSITION_SUPPORT",
                        early: !0,
                        concurrent: !0
                    } : N("recoil_sync_external_store") && null != x ? {
                        mode: "SYNC_EXTERNAL_STORE",
                        early: !0,
                        concurrent: !1
                    } : N("recoil_mutable_source") && null != I && "undefined" != typeof window && !window.$disableRecoilValueMutableSource_TEMP_HACK_DO_NOT_USE ? N("recoil_suppress_rerender_in_callback") ? {
                        mode: "MUTABLE_SOURCE",
                        early: !0,
                        concurrent: !0
                    } : {
                        mode: "MUTABLE_SOURCE",
                        early: !1,
                        concurrent: !1
                    } : N("recoil_suppress_rerender_in_callback") ? {
                        mode: "LEGACY",
                        early: !0,
                        concurrent: !1
                    } : {
                        mode: "LEGACY",
                        early: !1,
                        concurrent: !1
                    }
                },
                isFastRefreshEnabled: function() {
                    return !1
                }
            };
            class O {
                constructor(e) {
                    p(this, "key", void 0), this.key = e
                }
                toJSON() {
                    return {
                        key: this.key
                    }
                }
            }
            class P extends O {}
            class D extends O {}
            var U = {
                    AbstractRecoilValue: O,
                    RecoilState: P,
                    RecoilValueReadOnly: D,
                    isRecoilValue: function(e) {
                        return e instanceof P || e instanceof D
                    }
                },
                B = Object.freeze({
                    __proto__: null,
                    AbstractRecoilValue: U.AbstractRecoilValue,
                    RecoilState: U.RecoilState,
                    RecoilValueReadOnly: U.RecoilValueReadOnly,
                    isRecoilValue: U.isRecoilValue
                }),
                z = function(e, ...t) {},
                F = function(e, t) {
                    return function*() {
                        let n = 0;
                        for (let r of e) yield t(r, n++)
                    }()
                };
            let {
                isFastRefreshEnabled: $
            } = M;
            class j {}
            let G = new j,
                W = new Map,
                H = new Map;
            class q extends Error {}
            let K = new Map;

            function Y(e) {
                return K.get(e)
            }
            var Z = {
                    nodes: W,
                    recoilValues: H,
                    registerNode: function(e) {
                        k.RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED && function(e) {
                            if (W.has(e)) {
                                let t = `Duplicate atom key "${e}". This is a FATAL ERROR in
      production. But it is safe to ignore this warning if it occurred because of
      hot module replacement.`;
                                console.warn(t)
                            }
                        }(e.key), W.set(e.key, e);
                        let t = null == e.set ? new B.RecoilValueReadOnly(e.key) : new B.RecoilState(e.key);
                        return H.set(e.key, t), t
                    },
                    getNode: function(e) {
                        let t = W.get(e);
                        if (null == t) throw new q(`Missing definition for RecoilValue: "${e}""`);
                        return t
                    },
                    getNodeMaybe: function(e) {
                        return W.get(e)
                    },
                    deleteNodeConfigIfPossible: function(e) {
                        var t, n;
                        if (!N("recoil_memory_managament_2020")) return;
                        let r = W.get(e);
                        null != r && null !== (t = r.shouldDeleteConfigOnRelease) && void 0 !== t && t.call(r) && (W.delete(e), null === (n = Y(e)) || void 0 === n || n(), K.delete(e))
                    },
                    setConfigDeletionHandler: function(e, t) {
                        N("recoil_memory_managament_2020") && (void 0 === t ? K.delete(e) : K.set(e, t))
                    },
                    getConfigDeletionHandler: Y,
                    recoilValuesForKeys: function(e) {
                        return F(e, e => h(H.get(e)))
                    },
                    NodeMissingError: q,
                    DefaultValue: j,
                    DEFAULT_VALUE: G
                },
                X = {
                    enqueueExecution: function(e, t) {
                        t()
                    }
                },
                J = (function(e) {
                    var t = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                            return typeof e
                        } : function(e) {
                            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                        },
                        n = {},
                        r = {},
                        o = function(e) {
                            return function() {
                                return e
                            }
                        },
                        i = n.hash = function(e) {
                            var n = void 0 === e ? "undefined" : t(e);
                            if ("number" === n) return e;
                            "string" !== n && (e += "");
                            for (var r = 0, o = 0, i = e.length; o < i; ++o) r = (r << 5) - r + e.charCodeAt(o) | 0;
                            return r
                        },
                        a = function(e, t) {
                            return t >>> e & 31
                        },
                        s = function(e) {
                            return 1 << e
                        },
                        l = function(e, t) {
                            var n;
                            return n = e & t - 1, n -= n >> 1 & 1431655765, n = (n = (858993459 & n) + (n >> 2 & 858993459)) + (n >> 4) & 252645135, n += n >> 8, 127 & (n += n >> 16)
                        },
                        u = function(e, t, n, r) {
                            var o = r;
                            if (!e) {
                                var i = r.length;
                                o = Array(i);
                                for (var a = 0; a < i; ++a) o[a] = r[a]
                            }
                            return o[t] = n, o
                        },
                        c = function(e, t, n) {
                            var r = n.length - 1,
                                o = 0,
                                i = 0,
                                a = n;
                            if (e) o = i = t;
                            else
                                for (a = Array(r); o < t;) a[i++] = n[o++];
                            for (++o; o <= r;) a[i++] = n[o++];
                            return e && (a.length = r), a
                        },
                        d = function(e, t, n, r) {
                            var o = r.length;
                            if (e) {
                                for (var i = o; i >= t;) r[i--] = r[i];
                                return r[t] = n, r
                            }
                            for (var a = 0, s = 0, l = Array(o + 1); a < t;) l[s++] = r[a++];
                            for (l[t] = n; a < o;) l[++s] = r[a++];
                            return l
                        },
                        f = {
                            __hamt_isEmpty: !0
                        },
                        h = function(e) {
                            return e === f || e && e.__hamt_isEmpty
                        },
                        p = function(e, t, n, r) {
                            return {
                                type: 1,
                                edit: e,
                                hash: t,
                                key: n,
                                value: r,
                                _modify: R
                            }
                        },
                        v = function(e, t, n) {
                            return {
                                type: 2,
                                edit: e,
                                hash: t,
                                children: n,
                                _modify: T
                            }
                        },
                        m = function(e, t, n) {
                            return {
                                type: 3,
                                edit: e,
                                mask: t,
                                children: n,
                                _modify: A
                            }
                        },
                        y = function(e, t, n) {
                            return {
                                type: 4,
                                edit: e,
                                size: t,
                                children: n,
                                _modify: E
                            }
                        },
                        g = function(e, t, n, r, o) {
                            for (var i = [], a = r, s = 0, l = 0; a; ++l) 1 & a && (i[l] = o[s++]), a >>>= 1;
                            return i[t] = n, y(e, s + 1, i)
                        },
                        S = function(e, t, n, r) {
                            for (var o = Array(t - 1), i = 0, a = 0, s = 0, l = r.length; s < l; ++s)
                                if (s !== n) {
                                    var u = r[s];
                                    u && !h(u) && (o[i++] = u, a |= 1 << s)
                                }
                            return m(e, a, o)
                        },
                        _ = function e(t, n, r, o, i, l) {
                            if (r === i) return v(t, r, [l, o]);
                            var u = a(n, r),
                                c = a(n, i);
                            return m(t, s(u) | s(c), u === c ? [e(t, n + 5, r, o, i, l)] : u < c ? [o, l] : [l, o])
                        },
                        b = function(e, t, n, o, i, a, s, l) {
                            for (var d = i.length, f = 0; f < d; ++f) {
                                var h = i[f];
                                if (n(s, h.key)) {
                                    var v = h.value,
                                        m = a(v);
                                    if (m === v) return i;
                                    if (m === r) return --l.value, c(e, f, i);
                                    return u(e, f, p(t, o, s, m), i)
                                }
                            }
                            var y = a();
                            return y === r ? i : (++l.value, u(e, d, p(t, o, s, y), i))
                        },
                        w = function(e, t) {
                            return e === t.edit
                        },
                        R = function(e, t, n, o, i, a, s) {
                            if (t(a, this.key)) {
                                var l = o(this.value);
                                return l === this.value ? this : l === r ? (--s.value, f) : w(e, this) ? (this.value = l, this) : p(e, i, a, l)
                            }
                            var u = o();
                            return u === r ? this : (++s.value, _(e, n, this.hash, this, i, p(e, i, a, u)))
                        },
                        T = function(e, t, n, o, i, a, s) {
                            if (i === this.hash) {
                                var l = b(w(e, this), e, t, this.hash, this.children, o, a, s);
                                return l === this.children ? this : l.length > 1 ? v(e, this.hash, l) : l[0]
                            }
                            var u = o();
                            return u === r ? this : (++s.value, _(e, n, this.hash, this, i, p(e, i, a, u)))
                        },
                        A = function(e, t, n, r, o, i, p) {
                            var v, y = this.mask,
                                S = this.children,
                                _ = a(n, o),
                                b = s(_),
                                R = l(y, b),
                                T = y & b,
                                A = T ? S[R] : f,
                                E = A._modify(e, t, n + 5, r, o, i, p);
                            if (A === E) return this;
                            var k = w(e, this),
                                N = y,
                                C = void 0;
                            if (T && h(E)) {
                                if (!(N &= ~b)) return f;
                                if (S.length <= 2 && ((v = S[1 ^ R]) === f || 1 === v.type || 2 === v.type)) return S[1 ^ R];
                                C = c(k, R, S)
                            } else if (T || h(E)) C = u(k, R, E, S);
                            else {
                                if (S.length >= 16) return g(e, _, E, y, S);
                                N |= b, C = d(k, R, E, S)
                            }
                            return k ? (this.mask = N, this.children = C, this) : m(e, N, C)
                        },
                        E = function(e, t, n, r, o, i, s) {
                            var l = this.size,
                                c = this.children,
                                d = a(n, o),
                                p = c[d],
                                v = (p || f)._modify(e, t, n + 5, r, o, i, s);
                            if (p === v) return this;
                            var m = w(e, this),
                                g = void 0;
                            if (h(p) && !h(v)) ++l, g = u(m, d, v, c);
                            else if (!h(p) && h(v)) {
                                if (--l <= 8) return S(e, l, d, c);
                                g = u(m, d, f, c)
                            } else g = u(m, d, v, c);
                            return m ? (this.size = l, this.children = g, this) : y(e, l, g)
                        };

                    function k(e, t, n, r, o) {
                        this._editable = e, this._edit = t, this._config = n, this._root = r, this._size = o
                    }
                    f._modify = function(e, t, n, o, i, a, s) {
                        var l = o();
                        return l === r ? f : (++s.value, p(e, i, a, l))
                    }, k.prototype.setTree = function(e, t) {
                        return this._editable ? (this._root = e, this._size = t, this) : e === this._root ? this : new k(this._editable, this._edit, this._config, e, t)
                    };
                    var N = n.tryGetHash = function(e, t, n, r) {
                        for (var o = r._root, i = 0, u = r._config.keyEq;;) switch (o.type) {
                            case 1:
                                return u(n, o.key) ? o.value : e;
                            case 2:
                                if (t === o.hash)
                                    for (var c = o.children, d = 0, f = c.length; d < f; ++d) {
                                        var h = c[d];
                                        if (u(n, h.key)) return h.value
                                    }
                                return e;
                            case 3:
                                var p = s(a(i, t));
                                if (o.mask & p) {
                                    o = o.children[l(o.mask, p)], i += 5;
                                    break
                                }
                                return e;
                            case 4:
                                if (o = o.children[a(i, t)]) {
                                    i += 5;
                                    break
                                }
                                return e;
                            default:
                                return e
                        }
                    };
                    k.prototype.tryGetHash = function(e, t, n) {
                        return N(e, t, n, this)
                    };
                    var C = n.tryGet = function(e, t, n) {
                        return N(e, n._config.hash(t), t, n)
                    };
                    k.prototype.tryGet = function(e, t) {
                        return C(e, t, this)
                    };
                    var L = n.getHash = function(e, t, n) {
                        return N(void 0, e, t, n)
                    };
                    k.prototype.getHash = function(e, t) {
                        return L(e, t, this)
                    }, n.get = function(e, t) {
                        return N(void 0, t._config.hash(e), e, t)
                    }, k.prototype.get = function(e, t) {
                        return C(t, e, this)
                    };
                    var I = n.has = function(e, t, n) {
                        return N(r, e, t, n) !== r
                    };
                    k.prototype.hasHash = function(e, t) {
                        return I(e, t, this)
                    };
                    var x = n.has = function(e, t) {
                        return I(t._config.hash(e), e, t)
                    };
                    k.prototype.has = function(e) {
                        return x(e, this)
                    };
                    var V = function(e, t) {
                        return e === t
                    };
                    n.make = function(e) {
                        return new k(0, 0, {
                            keyEq: e && e.keyEq || V,
                            hash: e && e.hash || i
                        }, f, 0)
                    }, n.empty = n.make();
                    var M = n.isEmpty = function(e) {
                        return e && !!h(e._root)
                    };
                    k.prototype.isEmpty = function() {
                        return M(this)
                    };
                    var O = n.modifyHash = function(e, t, n, r) {
                        var o = {
                                value: r._size
                            },
                            i = r._root._modify(r._editable ? r._edit : NaN, r._config.keyEq, 0, e, t, n, o);
                        return r.setTree(i, o.value)
                    };
                    k.prototype.modifyHash = function(e, t, n) {
                        return O(n, e, t, this)
                    };
                    var P = n.modify = function(e, t, n) {
                        return O(e, n._config.hash(t), t, n)
                    };
                    k.prototype.modify = function(e, t) {
                        return P(t, e, this)
                    };
                    var D = n.setHash = function(e, t, n, r) {
                        return O(o(n), e, t, r)
                    };
                    k.prototype.setHash = function(e, t, n) {
                        return D(e, t, n, this)
                    };
                    var U = n.set = function(e, t, n) {
                        return D(n._config.hash(e), e, t, n)
                    };
                    k.prototype.set = function(e, t) {
                        return U(e, t, this)
                    };
                    var B = o(r),
                        z = n.removeHash = function(e, t, n) {
                            return O(B, e, t, n)
                        };
                    k.prototype.removeHash = k.prototype.deleteHash = function(e, t) {
                        return z(e, t, this)
                    };
                    var F = n.remove = function(e, t) {
                        return z(t._config.hash(e), e, t)
                    };
                    k.prototype.remove = k.prototype.delete = function(e) {
                        return F(e, this)
                    };
                    var $ = n.beginMutation = function(e) {
                        return new k(e._editable + 1, e._edit + 1, e._config, e._root, e._size)
                    };
                    k.prototype.beginMutation = function() {
                        return $(this)
                    };
                    var j = n.endMutation = function(e) {
                        return e._editable = e._editable && e._editable - 1, e
                    };
                    k.prototype.endMutation = function() {
                        return j(this)
                    };
                    var G = n.mutate = function(e, t) {
                        var n = $(t);
                        return e(n), j(n)
                    };
                    k.prototype.mutate = function(e) {
                        return G(e, this)
                    };
                    var W = function(e) {
                            return e && H(e[0], e[1], e[2], e[3], e[4])
                        },
                        H = function(e, t, n, r, o) {
                            for (; n < e;) {
                                var i = t[n++];
                                if (i && !h(i)) return q(i, r, [e, t, n, r, o])
                            }
                            return W(o)
                        },
                        q = function(e, t, n) {
                            switch (e.type) {
                                case 1:
                                    return {
                                        value: t(e),
                                        rest: n
                                    };
                                case 2:
                                case 4:
                                case 3:
                                    var r = e.children;
                                    return H(r.length, r, 0, t, n);
                                default:
                                    return W(n)
                            }
                        },
                        K = {
                            done: !0
                        };

                    function Y(e) {
                        this.v = e
                    }
                    Y.prototype.next = function() {
                        if (!this.v) return K;
                        var e = this.v;
                        return this.v = W(e.rest), e
                    }, Y.prototype[Symbol.iterator] = function() {
                        return this
                    };
                    var Z = function(e, t) {
                            return new Y(q(e._root, t))
                        },
                        X = function(e) {
                            return [e.key, e.value]
                        },
                        J = n.entries = function(e) {
                            return Z(e, X)
                        };
                    k.prototype.entries = k.prototype[Symbol.iterator] = function() {
                        return J(this)
                    };
                    var Q = function(e) {
                            return e.key
                        },
                        ee = n.keys = function(e) {
                            return Z(e, Q)
                        };
                    k.prototype.keys = function() {
                        return ee(this)
                    };
                    var et = function(e) {
                            return e.value
                        },
                        en = n.values = k.prototype.values = function(e) {
                            return Z(e, et)
                        };
                    k.prototype.values = function() {
                        return en(this)
                    };
                    var er = n.fold = function(e, t, n) {
                        var r = n._root;
                        if (1 === r.type) return e(t, r.value, r.key);
                        for (var o = [r.children], i = void 0; i = o.pop();)
                            for (var a = 0, s = i.length; a < s;) {
                                var l = i[a++];
                                l && l.type && (1 === l.type ? t = e(t, l.value, l.key) : o.push(l.children))
                            }
                        return t
                    };
                    k.prototype.fold = function(e, t) {
                        return er(e, t, this)
                    };
                    var eo = n.forEach = function(e, t) {
                        return er(function(n, r, o) {
                            return e(r, o, t)
                        }, null, t)
                    };
                    k.prototype.forEach = function(e) {
                        return eo(e, this)
                    };
                    var ei = n.count = function(e) {
                        return e._size
                    };
                    k.prototype.count = function() {
                        return ei(this)
                    }, Object.defineProperty(k.prototype, "size", {
                        get: k.prototype.count
                    }), e.exports ? e.exports = n : undefined.hamt = n
                }(o = {
                    exports: {}
                }, o.exports), o.exports);
            class Q {
                constructor(e) {
                    p(this, "_map", void 0), this._map = new Map(null == e ? void 0 : e.entries())
                }
                keys() {
                    return this._map.keys()
                }
                entries() {
                    return this._map.entries()
                }
                get(e) {
                    return this._map.get(e)
                }
                has(e) {
                    return this._map.has(e)
                }
                set(e, t) {
                    return this._map.set(e, t), this
                }
                delete(e) {
                    return this._map.delete(e), this
                }
                clone() {
                    return et(this)
                }
                toMap() {
                    return new Map(this._map)
                }
            }
            class ee {
                constructor(e) {
                    if (p(this, "_hamt", J.empty.beginMutation()), e instanceof ee) {
                        let t = e._hamt.endMutation();
                        e._hamt = t.beginMutation(), this._hamt = t.beginMutation()
                    } else if (e)
                        for (let [t, n] of e.entries()) this._hamt.set(t, n)
                }
                keys() {
                    return this._hamt.keys()
                }
                entries() {
                    return this._hamt.entries()
                }
                get(e) {
                    return this._hamt.get(e)
                }
                has(e) {
                    return this._hamt.has(e)
                }
                set(e, t) {
                    return this._hamt.set(e, t), this
                }
                delete(e) {
                    return this._hamt.delete(e), this
                }
                clone() {
                    return et(this)
                }
                toMap() {
                    return new Map(this._hamt)
                }
            }

            function et(e) {
                return N("recoil_hamt_2020") ? new ee(e) : new Q(e)
            }
            var en = Object.freeze({
                    __proto__: null,
                    persistentMap: {
                        persistentMap: et
                    }.persistentMap
                }),
                er = function(e, ...t) {
                    let n = new Set;
                    e: for (let r of e) {
                        for (let e of t)
                            if (e.has(r)) continue e;
                        n.add(r)
                    }
                    return n
                },
                eo = function(e, t) {
                    let n = new Map;
                    return e.forEach((e, r) => {
                        n.set(r, t(e, r))
                    }), n
                };

            function ei(e, t, n, r) {
                let {
                    nodeDeps: o,
                    nodeToNodeSubscriptions: i
                } = n, a = o.get(e);
                if (a && r && a !== r.nodeDeps.get(e)) return;
                o.set(e, t);
                let s = null == a ? t : er(t, a);
                for (let t of s) {
                    i.has(t) || i.set(t, new Set);
                    let n = h(i.get(t));
                    n.add(e)
                }
                if (a) {
                    let n = er(a, t);
                    for (let t of n) {
                        if (!i.has(t)) return;
                        let n = h(i.get(t));
                        n.delete(e), 0 === n.size && i.delete(t)
                    }
                }
            }
            var ea = {
                cloneGraph: function(e) {
                    return {
                        nodeDeps: eo(e.nodeDeps, e => new Set(e)),
                        nodeToNodeSubscriptions: eo(e.nodeToNodeSubscriptions, e => new Set(e))
                    }
                },
                graph: function() {
                    return {
                        nodeDeps: new Map,
                        nodeToNodeSubscriptions: new Map
                    }
                },
                saveDepsToStore: function(e, t, n, r) {
                    var o, i, a, s, l;
                    let u = n.getState();
                    r === u.currentTree.version || r === (null === (o = u.nextTree) || void 0 === o ? void 0 : o.version) || r === (null === (i = u.previousTree) || void 0 === i ? void 0 : i.version) || C("Tried to save dependencies to a discarded tree");
                    let c = n.getGraph(r);
                    if (ei(e, t, c), r === (null === (a = u.previousTree) || void 0 === a ? void 0 : a.version)) {
                        let r = n.getGraph(u.currentTree.version);
                        ei(e, t, r, c)
                    }
                    if (r === (null === (s = u.previousTree) || void 0 === s ? void 0 : s.version) || r === u.currentTree.version) {
                        let r = null === (l = u.nextTree) || void 0 === l ? void 0 : l.version;
                        if (void 0 !== r) {
                            let o = n.getGraph(r);
                            ei(e, t, o, c)
                        }
                    }
                }
            };
            let es = 0,
                el = 0,
                eu = 0;
            var ec = {
                getNextTreeStateVersion: () => es++,
                getNextStoreID: () => el++,
                getNextComponentID: () => eu++
            };
            let {
                persistentMap: ed
            } = en, {
                graph: ef
            } = ea, {
                getNextTreeStateVersion: eh
            } = ec;

            function ep() {
                let e = eh();
                return {
                    version: e,
                    stateID: e,
                    transactionMetadata: {},
                    dirtyAtoms: new Set,
                    atomValues: ed(),
                    nonvalidatedAtoms: ed()
                }
            }
            var ev = {
                makeEmptyTreeState: ep,
                makeEmptyStoreState: function() {
                    let e = ep();
                    return {
                        currentTree: e,
                        nextTree: null,
                        previousTree: null,
                        commitDepth: 0,
                        knownAtoms: new Set,
                        knownSelectors: new Set,
                        transactionSubscriptions: new Map,
                        nodeTransactionSubscriptions: new Map,
                        nodeToComponentSubscriptions: new Map,
                        queuedComponentCallbacks_DEPRECATED: [],
                        suspendedComponentResolvers: new Set,
                        graphsByVersion: new Map().set(e.version, ef()),
                        retention: {
                            referenceCounts: new Map,
                            nodesRetainedByZone: new Map,
                            retainablesToCheckForRelease: new Set
                        },
                        nodeCleanupFunctions: new Map
                    }
                },
                getNextTreeStateVersion: eh
            };
            class em {}
            var ey = {
                    RetentionZone: em,
                    retentionZone: function() {
                        return new em
                    }
                },
                eg = {
                    setByAddingToSet: function(e, t) {
                        let n = new Set(e);
                        return n.add(t), n
                    },
                    setByDeletingFromSet: function(e, t) {
                        let n = new Set(e);
                        return n.delete(t), n
                    },
                    mapBySettingInMap: function(e, t, n) {
                        let r = new Map(e);
                        return r.set(t, n), r
                    },
                    mapByUpdatingInMap: function(e, t, n) {
                        let r = new Map(e);
                        return r.set(t, n(r.get(t))), r
                    },
                    mapByDeletingFromMap: function(e, t) {
                        let n = new Map(e);
                        return n.delete(t), n
                    },
                    mapByDeletingMultipleFromMap: function(e, t) {
                        let n = new Map(e);
                        return t.forEach(e => n.delete(e)), n
                    }
                },
                eS = function*(e, t) {
                    let n = 0;
                    for (let r of e) t(r, n++) && (yield r)
                },
                e_ = function(e, t) {
                    let n = new Proxy(e, {
                        get: (e, n) => (!(n in e) && n in t && (e[n] = t[n]()), e[n]),
                        ownKeys: e => Object.keys(e)
                    });
                    return n
                };
            let {
                getNode: eb,
                getNodeMaybe: ew,
                recoilValuesForKeys: eR
            } = Z, {
                RetentionZone: eT
            } = ey, {
                setByAddingToSet: eA
            } = eg, eE = Object.freeze(new Set);
            class ek extends Error {}

            function eN(e, t, n, r) {
                let o = e.getState();
                if (o.nodeCleanupFunctions.has(n)) return;
                let i = eb(n),
                    a = function(e, t, n) {
                        if (!N("recoil_memory_managament_2020")) return () => void 0;
                        let {
                            nodesRetainedByZone: r
                        } = e.getState().retention;

                        function o(e) {
                            let n = r.get(e);
                            n || r.set(e, n = new Set), n.add(t)
                        }
                        if (n instanceof eT) o(n);
                        else if (Array.isArray(n))
                            for (let e of n) o(e);
                        return () => {
                            if (!N("recoil_memory_managament_2020")) return;
                            let {
                                retention: r
                            } = e.getState();

                            function o(e) {
                                let n = r.nodesRetainedByZone.get(e);
                                null == n || n.delete(t), n && 0 === n.size && r.nodesRetainedByZone.delete(e)
                            }
                            if (n instanceof eT) o(n);
                            else if (Array.isArray(n))
                                for (let e of n) o(e)
                        }
                    }(e, n, i.retainedBy),
                    s = i.init(e, t, r);
                o.nodeCleanupFunctions.set(n, () => {
                    s(), a()
                })
            }

            function eC(e, t, n) {
                return eb(n).peek(e, t)
            }

            function eL(e, t, n) {
                let r = new Set,
                    o = Array.from(n),
                    i = e.getGraph(t.version);
                for (let e = o.pop(); e; e = o.pop()) {
                    var a;
                    r.add(e);
                    let t = null !== (a = i.nodeToNodeSubscriptions.get(e)) && void 0 !== a ? a : eE;
                    for (let e of t) r.has(e) || o.push(e)
                }
                return r
            }
            var eI = {
                getNodeLoadable: function(e, t, n) {
                    return eN(e, t, n, "get"), eb(n).get(e, t)
                },
                peekNodeLoadable: eC,
                setNodeValue: function(e, t, n, r) {
                    let o = eb(n);
                    if (null == o.set) throw new ek(`Attempt to set read-only RecoilValue: ${n}`);
                    let i = o.set;
                    return eN(e, t, n, "set"), i(e, t, r)
                },
                initializeNode: function(e, t, n) {
                    eN(e, e.getState().currentTree, t, n)
                },
                cleanUpNode: function(e, t) {
                    var n;
                    let r = e.getState();
                    null === (n = r.nodeCleanupFunctions.get(t)) || void 0 === n || n(), r.nodeCleanupFunctions.delete(t)
                },
                setUnvalidatedAtomValue_DEPRECATED: function(e, t, n) {
                    var r;
                    let o = ew(t);
                    return null == o || null === (r = o.invalidate) || void 0 === r || r.call(o, e), { ...e,
                        atomValues: e.atomValues.clone().delete(t),
                        nonvalidatedAtoms: e.nonvalidatedAtoms.clone().set(t, n),
                        dirtyAtoms: eA(e.dirtyAtoms, t)
                    }
                },
                peekNodeInfo: function(e, t, n) {
                    let r = e.getState(),
                        o = e.getGraph(t.version),
                        i = eb(n).nodeType;
                    return e_({
                        type: i
                    }, {
                        loadable: () => eC(e, t, n),
                        isActive: () => r.knownAtoms.has(n) || r.knownSelectors.has(n),
                        isSet: () => "selector" !== i && t.atomValues.has(n),
                        isModified: () => t.dirtyAtoms.has(n),
                        deps: () => {
                            var e;
                            return eR(null !== (e = o.nodeDeps.get(n)) && void 0 !== e ? e : [])
                        },
                        subscribers: () => {
                            var o, i;
                            return {
                                nodes: eR(eS(eL(e, t, new Set([n])), e => e !== n)),
                                components: F(null !== (o = null === (i = r.nodeToComponentSubscriptions.get(n)) || void 0 === i ? void 0 : i.values()) && void 0 !== o ? o : [], ([e]) => ({
                                    name: e
                                }))
                            }
                        }
                    })
                },
                getDownstreamNodes: eL
            };
            let ex = null;
            var eV = {
                setInvalidateMemoizedSnapshot: function(e) {
                    ex = e
                },
                invalidateMemoizedSnapshot: function() {
                    var e;
                    null === (e = ex) || void 0 === e || e()
                }
            };
            let {
                getDownstreamNodes: eM,
                getNodeLoadable: eO,
                setNodeValue: eP
            } = eI, {
                getNextComponentID: eD
            } = ec, {
                getNode: eU,
                getNodeMaybe: eB
            } = Z, {
                DefaultValue: ez
            } = Z, {
                reactMode: eF
            } = M, {
                AbstractRecoilValue: e$,
                RecoilState: ej,
                RecoilValueReadOnly: eG,
                isRecoilValue: eW
            } = B, {
                invalidateMemoizedSnapshot: eH
            } = eV;

            function eq(e, t, n) {
                "hasValue" === n.state && n.contents instanceof ez ? e.atomValues.delete(t) : e.atomValues.set(t, n), e.dirtyAtoms.add(t), e.nonvalidatedAtoms.delete(t)
            }

            function eK(e, t) {
                e.replaceState(n => {
                    let r = eX(n);
                    for (let n of t) ! function(e, t, n) {
                        if ("set" === n.type) {
                            let {
                                recoilValue: r,
                                valueOrUpdater: o
                            } = n, i = function(e, t, {
                                key: n
                            }, r) {
                                if ("function" != typeof r) return r; {
                                    let o = eO(e, t, n);
                                    if ("loading" === o.state) {
                                        let e = `Tried to set atom or selector "${n}" using an updater function while the current state is pending, this is not currently supported.`;
                                        throw C(e), d(e)
                                    }
                                    if ("hasError" === o.state) throw o.contents;
                                    return r(o.contents)
                                }
                            }(e, t, r, o), a = eP(e, t, r.key, i);
                            for (let [e, n] of a.entries()) eq(t, e, n)
                        } else if ("setLoadable" === n.type) {
                            let {
                                recoilValue: {
                                    key: e
                                },
                                loadable: r
                            } = n;
                            eq(t, e, r)
                        } else if ("markModified" === n.type) {
                            let {
                                recoilValue: {
                                    key: e
                                }
                            } = n;
                            t.dirtyAtoms.add(e)
                        } else if ("setUnvalidated" === n.type) {
                            var r;
                            let {
                                recoilValue: {
                                    key: e
                                },
                                unvalidatedValue: o
                            } = n, i = eB(e);
                            null == i || null === (r = i.invalidate) || void 0 === r || r.call(i, t), t.atomValues.delete(e), t.nonvalidatedAtoms.set(e, o), t.dirtyAtoms.add(e)
                        } else C(`Unknown action ${n.type}`)
                    }(e, r, n);
                    return eJ(e, r), eH(), r
                })
            }

            function eY(e, t) {
                if (eZ.length) {
                    let n = eZ[eZ.length - 1],
                        r = n.get(e);
                    r || n.set(e, r = []), r.push(t)
                } else eK(e, [t])
            }
            let eZ = [];

            function eX(e) {
                return { ...e,
                    atomValues: e.atomValues.clone(),
                    nonvalidatedAtoms: e.nonvalidatedAtoms.clone(),
                    dirtyAtoms: new Set(e.dirtyAtoms)
                }
            }

            function eJ(e, t) {
                let n = eM(e, t, t.dirtyAtoms);
                for (let e of n) {
                    var r, o;
                    null === (r = eB(e)) || void 0 === r || null === (o = r.invalidate) || void 0 === o || o.call(r, t)
                }
            }

            function eQ(e, t, n) {
                eY(e, {
                    type: "set",
                    recoilValue: t,
                    valueOrUpdater: n
                })
            }
            var e0 = {
                    RecoilValueReadOnly: eG,
                    AbstractRecoilValue: e$,
                    RecoilState: ej,
                    getRecoilValueAsLoadable: function(e, {
                        key: t
                    }, n = e.getState().currentTree) {
                        var r, o;
                        let i = e.getState();
                        n.version === i.currentTree.version || n.version === (null === (r = i.nextTree) || void 0 === r ? void 0 : r.version) || n.version === (null === (o = i.previousTree) || void 0 === o ? void 0 : o.version) || C("Tried to read from a discarded tree");
                        let a = eO(e, n, t);
                        return "loading" === a.state && a.contents.catch(() => {}), a
                    },
                    setRecoilValue: eQ,
                    setRecoilValueLoadable: function(e, t, n) {
                        if (n instanceof ez) return eQ(e, t, n);
                        eY(e, {
                            type: "setLoadable",
                            recoilValue: t,
                            loadable: n
                        })
                    },
                    markRecoilValueModified: function(e, t) {
                        eY(e, {
                            type: "markModified",
                            recoilValue: t
                        })
                    },
                    setUnvalidatedRecoilValue: function(e, t, n) {
                        eY(e, {
                            type: "setUnvalidated",
                            recoilValue: t,
                            unvalidatedValue: n
                        })
                    },
                    subscribeToRecoilValue: function(e, {
                        key: t
                    }, n, r = null) {
                        let o = eD(),
                            i = e.getState();
                        i.nodeToComponentSubscriptions.has(t) || i.nodeToComponentSubscriptions.set(t, new Map), h(i.nodeToComponentSubscriptions.get(t)).set(o, [null != r ? r : "<not captured>", n]);
                        let a = eF();
                        if (a.early && ("LEGACY" === a.mode || "MUTABLE_SOURCE" === a.mode)) {
                            let r = e.getState().nextTree;
                            r && r.dirtyAtoms.has(t) && n(r)
                        }
                        return {
                            release: () => {
                                let n = e.getState(),
                                    r = n.nodeToComponentSubscriptions.get(t);
                                if (void 0 === r || !r.has(o)) {
                                    C(`Subscription missing at release time for atom ${t}. This is a bug in Recoil.`);
                                    return
                                }
                                r.delete(o), 0 === r.size && n.nodeToComponentSubscriptions.delete(t)
                            }
                        }
                    },
                    isRecoilValue: eW,
                    applyAtomValueWrites: function(e, t) {
                        let n = e.clone();
                        return t.forEach((e, t) => {
                            "hasValue" === e.state && e.contents instanceof ez ? n.delete(t) : n.set(t, e)
                        }), n
                    },
                    batchStart: function() {
                        let e = new Map;
                        return eZ.push(e), () => {
                            for (let [t, n] of e) eK(t, n);
                            let t = eZ.pop();
                            t !== e && C("Incorrect order of batch popping")
                        }
                    },
                    writeLoadableToTreeState: eq,
                    invalidateDownstreams: eJ,
                    copyTreeState: eX,
                    refreshRecoilValue: function(e, t) {
                        var n;
                        let {
                            currentTree: r
                        } = e.getState(), o = eU(t.key);
                        null === (n = o.clearCache) || void 0 === n || n.call(o, e, r)
                    }
                },
                e1 = function(e, t, n) {
                    let r = e.entries(),
                        o = r.next();
                    for (; !o.done;) {
                        let i = o.value;
                        if (t.call(n, i[1], i[0], e)) return !0;
                        o = r.next()
                    }
                    return !1
                };
            let {
                cleanUpNode: e2
            } = eI, {
                deleteNodeConfigIfPossible: e5,
                getNode: e4
            } = Z, {
                RetentionZone: e3
            } = ey, e9 = new Set;

            function e6(e, t) {
                let n = e.getState(),
                    r = n.currentTree;
                if (n.nextTree) {
                    C("releaseNodesNowOnCurrentTree should only be called at the end of a batch");
                    return
                }
                let o = new Set;
                for (let e of t)
                    if (e instanceof e3)
                        for (let t of function(e, t) {
                                var n;
                                return null !== (n = e.retention.nodesRetainedByZone.get(t)) && void 0 !== n ? n : e9
                            }(n, e)) o.add(t);
                    else o.add(e);
                let i = function(e, t) {
                    let n = e.getState(),
                        r = n.currentTree,
                        o = e.getGraph(r.version),
                        i = new Set,
                        a = new Set;
                    return function t(s) {
                        var l, u;
                        let c = new Set,
                            d = function(e, t, n, r, o) {
                                let i = e.getGraph(t.version),
                                    a = [],
                                    s = new Set;
                                for (; n.size > 0;)(function e(t) {
                                    if (r.has(t) || o.has(t)) {
                                        n.delete(t);
                                        return
                                    }
                                    if (s.has(t)) return;
                                    let l = i.nodeToNodeSubscriptions.get(t);
                                    if (l)
                                        for (let t of l) e(t);
                                    s.add(t), n.delete(t), a.push(t)
                                })(h(n.values().next().value));
                                return a
                            }(e, r, s, i, a);
                        for (let e of d) {
                            if ("recoilRoot" === e4(e).retainedBy || (null !== (l = n.retention.referenceCounts.get(e)) && void 0 !== l ? l : 0) > 0 || e8(e).some(e => n.retention.referenceCounts.get(e))) {
                                a.add(e);
                                continue
                            }
                            let t = o.nodeToNodeSubscriptions.get(e);
                            if (t && e1(t, e => a.has(e))) {
                                a.add(e);
                                continue
                            }
                            i.add(e), c.add(e)
                        }
                        let f = new Set;
                        for (let e of c)
                            for (let t of null !== (u = o.nodeDeps.get(e)) && void 0 !== u ? u : e9) i.has(t) || f.add(t);
                        f.size && t(f)
                    }(t), i
                }(e, o);
                for (let t of i) ! function(e, t, n) {
                    var r, o;
                    if (!N("recoil_memory_managament_2020")) return;
                    e2(e, n);
                    let i = e.getState();
                    i.knownAtoms.delete(n), i.knownSelectors.delete(n), i.nodeTransactionSubscriptions.delete(n), i.retention.referenceCounts.delete(n);
                    let a = e8(n);
                    for (let e of a) null === (r = i.retention.nodesRetainedByZone.get(e)) || void 0 === r || r.delete(n);
                    t.atomValues.delete(n), t.dirtyAtoms.delete(n), t.nonvalidatedAtoms.delete(n);
                    let s = i.graphsByVersion.get(t.version);
                    if (s) {
                        let e = s.nodeDeps.get(n);
                        if (void 0 !== e)
                            for (let t of (s.nodeDeps.delete(n), e)) null === (o = s.nodeToNodeSubscriptions.get(t)) || void 0 === o || o.delete(n);
                        s.nodeToNodeSubscriptions.delete(n)
                    }
                    e5(n)
                }(e, r, t)
            }

            function e8(e) {
                let t = e4(e).retainedBy;
                return void 0 === t || "components" === t || "recoilRoot" === t ? [] : t instanceof e3 ? [t] : t
            }

            function e7(e, t) {
                if (!N("recoil_memory_managament_2020")) return;
                let n = e.getState().retention.referenceCounts;
                n.delete(t),
                    function(e, t) {
                        let n = e.getState();
                        n.nextTree ? n.retention.retainablesToCheckForRelease.add(t) : e6(e, new Set([t]))
                    }(e, t)
            }
            var te = {
                SUSPENSE_TIMEOUT_MS: 12e4,
                updateRetainCount: function(e, t, n) {
                    var r;
                    if (!N("recoil_memory_managament_2020")) return;
                    let o = e.getState().retention.referenceCounts,
                        i = (null !== (r = o.get(t)) && void 0 !== r ? r : 0) + n;
                    0 === i ? e7(e, t) : o.set(t, i)
                },
                updateRetainCountToZero: e7,
                releaseScheduledRetainablesNow: function(e) {
                    if (!N("recoil_memory_managament_2020")) return;
                    let t = e.getState();
                    e6(e, t.retention.retainablesToCheckForRelease), t.retention.retainablesToCheckForRelease.clear()
                },
                retainedByOptionWithDefault: function(e) {
                    return void 0 === e ? "recoilRoot" : e
                }
            };
            let {
                unstable_batchedUpdates: tt
            } = u, {
                unstable_batchedUpdates: tn
            } = {
                unstable_batchedUpdates: tt
            }, {
                batchStart: tr
            } = e0, {
                unstable_batchedUpdates: to
            } = {
                unstable_batchedUpdates: tn
            }, ti = to || (e => e());
            var ta = {
                    getBatcher: () => ti,
                    setBatcher: e => {
                        ti = e
                    },
                    batchUpdates: e => {
                        ti(() => {
                            let t = () => void 0;
                            try {
                                t = tr(), e()
                            } finally {
                                t()
                            }
                        })
                    }
                },
                ts = function*(e) {
                    for (let t of e)
                        for (let e of t) yield e
                };
            let tl = "undefined" == typeof Window || "undefined" == typeof window,
                tu = "undefined" != typeof navigator && "ReactNative" === navigator.product;
            var tc = {
                isSSR: tl,
                isReactNative: tu,
                isWindow: e => !tl && (e === window || e instanceof Window)
            };
            let {
                batchUpdates: td
            } = ta, {
                initializeNode: tf,
                peekNodeInfo: th
            } = eI, {
                graph: tp
            } = ea, {
                getNextStoreID: tv
            } = ec, {
                DEFAULT_VALUE: tm,
                recoilValues: ty,
                recoilValuesForKeys: tg
            } = Z, {
                AbstractRecoilValue: tS,
                getRecoilValueAsLoadable: t_,
                setRecoilValue: tb,
                setUnvalidatedRecoilValue: tw
            } = e0, {
                updateRetainCount: tR
            } = te, {
                setInvalidateMemoizedSnapshot: tT
            } = eV, {
                getNextTreeStateVersion: tA,
                makeEmptyStoreState: tE
            } = ev, {
                isSSR: tk
            } = tc, {
                memoizeOneWithArgsHashAndInvalidation: tN
            } = {
                memoizeWithArgsHash: function(e, t) {
                    let n;
                    return (...r) => {
                        n || (n = {});
                        let o = t(...r);
                        return Object.hasOwnProperty.call(n, o) || (n[o] = e(...r)), n[o]
                    }
                },
                memoizeOneWithArgsHash: function(e, t) {
                    let n, r;
                    return (...o) => {
                        let i = t(...o);
                        return n === i ? r : (n = i, r = e(...o))
                    }
                },
                memoizeOneWithArgsHashAndInvalidation: function(e, t) {
                    let n, r;
                    return [(...o) => {
                        let i = t(...o);
                        return n === i ? r : (n = i, r = e(...o))
                    }, () => {
                        n = null
                    }]
                }
            };
            class tC {
                constructor(e, t) {
                    for (let n of (p(this, "_store", void 0), p(this, "_refCount", 1), p(this, "getLoadable", e => (this.checkRefCount_INTERNAL(), t_(this._store, e))), p(this, "getPromise", e => (this.checkRefCount_INTERNAL(), this.getLoadable(e).toPromise())), p(this, "getNodes_UNSTABLE", e => {
                            if (this.checkRefCount_INTERNAL(), (null == e ? void 0 : e.isModified) === !0) {
                                if ((null == e ? void 0 : e.isInitialized) === !1) return [];
                                let t = this._store.getState().currentTree;
                                return tg(t.dirtyAtoms)
                            }
                            let t = this._store.getState().knownAtoms,
                                n = this._store.getState().knownSelectors;
                            return (null == e ? void 0 : e.isInitialized) == null ? ty.values() : !0 === e.isInitialized ? tg(ts([t, n])) : eS(ty.values(), ({
                                key: e
                            }) => !t.has(e) && !n.has(e))
                        }), p(this, "getInfo_UNSTABLE", ({
                            key: e
                        }) => (this.checkRefCount_INTERNAL(), th(this._store, this._store.getState().currentTree, e))), p(this, "map", e => {
                            this.checkRefCount_INTERNAL();
                            let t = new tV(this, td);
                            return e(t), t
                        }), p(this, "asyncMap", async e => {
                            this.checkRefCount_INTERNAL();
                            let t = new tV(this, td);
                            return t.retain(), await e(t), t.autoRelease_INTERNAL(), t
                        }), this._store = {
                            storeID: tv(),
                            parentStoreID: t,
                            getState: () => e,
                            replaceState: t => {
                                e.currentTree = t(e.currentTree)
                            },
                            getGraph: t => {
                                let n = e.graphsByVersion;
                                if (n.has(t)) return h(n.get(t));
                                let r = tp();
                                return n.set(t, r), r
                            },
                            subscribeToTransactions: () => ({
                                release: () => {}
                            }),
                            addTransactionMetadata: () => {
                                throw d("Cannot subscribe to Snapshots")
                            }
                        }, this._store.getState().knownAtoms)) tf(this._store, n, "get"), tR(this._store, n, 1);
                    this.autoRelease_INTERNAL()
                }
                retain() {
                    this._refCount <= 0 && C("Attempt to retain() Snapshot that was already released."), this._refCount++;
                    let e = !1;
                    return () => {
                        e || (e = !0, this._release())
                    }
                }
                autoRelease_INTERNAL() {
                    tk || window.setTimeout(() => this._release(), 10)
                }
                _release() {
                    if (this._refCount--, 0 === this._refCount) {
                        if (this._store.getState().nodeCleanupFunctions.forEach(e => e()), this._store.getState().nodeCleanupFunctions.clear(), !N("recoil_memory_managament_2020")) return
                    } else this._refCount
                }
                isRetained() {
                    return this._refCount > 0
                }
                checkRefCount_INTERNAL() {
                    N("recoil_memory_managament_2020") && this._refCount
                }
                getStore_INTERNAL() {
                    return this.checkRefCount_INTERNAL(), this._store
                }
                getID() {
                    return this.checkRefCount_INTERNAL(), this._store.getState().currentTree.stateID
                }
                getStoreID() {
                    return this.checkRefCount_INTERNAL(), this._store.storeID
                }
            }

            function tL(e, t, n = !1) {
                let r = e.getState(),
                    o = n ? tA() : t.version;
                return {
                    currentTree: {
                        version: n ? o : t.version,
                        stateID: n ? o : t.stateID,
                        transactionMetadata: { ...t.transactionMetadata
                        },
                        dirtyAtoms: new Set(t.dirtyAtoms),
                        atomValues: t.atomValues.clone(),
                        nonvalidatedAtoms: t.nonvalidatedAtoms.clone()
                    },
                    commitDepth: 0,
                    nextTree: null,
                    previousTree: null,
                    knownAtoms: new Set(r.knownAtoms),
                    knownSelectors: new Set(r.knownSelectors),
                    transactionSubscriptions: new Map,
                    nodeTransactionSubscriptions: new Map,
                    nodeToComponentSubscriptions: new Map,
                    queuedComponentCallbacks_DEPRECATED: [],
                    suspendedComponentResolvers: new Set,
                    graphsByVersion: new Map().set(o, e.getGraph(t.version)),
                    retention: {
                        referenceCounts: new Map,
                        nodesRetainedByZone: new Map,
                        retainablesToCheckForRelease: new Set
                    },
                    nodeCleanupFunctions: new Map(F(r.nodeCleanupFunctions.entries(), ([e]) => [e, () => {}]))
                }
            }
            let [tI, tx] = tN((e, t) => {
                var n;
                let r = e.getState(),
                    o = "latest" === t ? null !== (n = r.nextTree) && void 0 !== n ? n : r.currentTree : h(r.previousTree);
                return new tC(tL(e, o), e.storeID)
            }, (e, t) => {
                var n, r;
                return String(t) + String(e.storeID) + String(null === (n = e.getState().nextTree) || void 0 === n ? void 0 : n.version) + String(e.getState().currentTree.version) + String(null === (r = e.getState().previousTree) || void 0 === r ? void 0 : r.version)
            });
            tT(tx);
            class tV extends tC {
                constructor(e, t) {
                    super(tL(e.getStore_INTERNAL(), e.getStore_INTERNAL().getState().currentTree, !0), e.getStoreID()), p(this, "_batch", void 0), p(this, "set", (e, t) => {
                        this.checkRefCount_INTERNAL();
                        let n = this.getStore_INTERNAL();
                        this._batch(() => {
                            tR(n, e.key, 1), tb(this.getStore_INTERNAL(), e, t)
                        })
                    }), p(this, "reset", e => {
                        this.checkRefCount_INTERNAL();
                        let t = this.getStore_INTERNAL();
                        this._batch(() => {
                            tR(t, e.key, 1), tb(this.getStore_INTERNAL(), e, tm)
                        })
                    }), p(this, "setUnvalidatedAtomValues_DEPRECATED", e => {
                        this.checkRefCount_INTERNAL();
                        let t = this.getStore_INTERNAL();
                        td(() => {
                            for (let [n, r] of e.entries()) tR(t, n, 1), tw(t, new tS(n), r)
                        })
                    }), this._batch = t
                }
            }
            var tM = {
                    Snapshot: tC,
                    MutableSnapshot: tV,
                    freshSnapshot: function(e) {
                        let t = new tC(tE());
                        return null != e ? t.map(e) : t
                    },
                    cloneSnapshot: function(e, t = "latest") {
                        let n = tI(e, t);
                        return n.isRetained() ? n : (tx(), tI(e, t))
                    }
                },
                tO = Object.freeze({
                    __proto__: null,
                    Snapshot: tM.Snapshot,
                    MutableSnapshot: tM.MutableSnapshot,
                    freshSnapshot: tM.freshSnapshot,
                    cloneSnapshot: tM.cloneSnapshot
                }),
                tP = function(...e) {
                    let t = new Set;
                    for (let n of e)
                        for (let e of n) t.add(e);
                    return t
                };
            let {
                useRef: tD
            } = l;
            var tU = function(e) {
                let t = tD(e);
                return t.current === e && "function" == typeof e && (t.current = e()), t
            };
            let {
                getNextTreeStateVersion: tB,
                makeEmptyStoreState: tz
            } = ev, {
                cleanUpNode: tF,
                getDownstreamNodes: t$,
                initializeNode: tj,
                setNodeValue: tG,
                setUnvalidatedAtomValue_DEPRECATED: tW
            } = eI, {
                graph: tH
            } = ea, {
                cloneGraph: tq
            } = ea, {
                getNextStoreID: tK
            } = ec, {
                createMutableSource: tY,
                reactMode: tZ
            } = M, {
                applyAtomValueWrites: tX
            } = e0, {
                releaseScheduledRetainablesNow: tJ
            } = te, {
                freshSnapshot: tQ
            } = tO, {
                useCallback: t0,
                useContext: t1,
                useEffect: t2,
                useMemo: t5,
                useRef: t4,
                useState: t3
            } = l;

            function t9() {
                throw d("This component must be used inside a <RecoilRoot> component.")
            }
            let t6 = Object.freeze({
                    storeID: tK(),
                    getState: t9,
                    replaceState: t9,
                    getGraph: t9,
                    subscribeToTransactions: t9,
                    addTransactionMetadata: t9
                }),
                t8 = !1;

            function t7(e) {
                if (t8) throw d("An atom update was triggered within the execution of a state updater function. State updater functions provided to Recoil must be pure functions.");
                let t = e.getState();
                if (null === t.nextTree) {
                    N("recoil_memory_managament_2020") && N("recoil_release_on_cascading_update_killswitch_2021") && t.commitDepth > 0 && tJ(e);
                    let n = t.currentTree.version,
                        r = tB();
                    t.nextTree = { ...t.currentTree,
                        version: r,
                        stateID: r,
                        dirtyAtoms: new Set,
                        transactionMetadata: {}
                    }, t.graphsByVersion.set(r, tq(h(t.graphsByVersion.get(n))))
                }
            }
            let ne = l.createContext({
                    current: t6
                }),
                nt = () => t1(ne),
                nn = l.createContext(null);

            function nr(e, t, n) {
                let r = t$(e, n, n.dirtyAtoms);
                for (let e of r) {
                    let r = t.nodeToComponentSubscriptions.get(e);
                    if (r)
                        for (let [e, [t, o]] of r) o(n)
                }
            }

            function no(e) {
                let t = e.getState(),
                    n = t.currentTree,
                    r = n.dirtyAtoms;
                if (r.size) {
                    for (let [n, o] of t.nodeTransactionSubscriptions)
                        if (r.has(n))
                            for (let [t, n] of o) n(e);
                    for (let [n, r] of t.transactionSubscriptions) r(e);
                    (!tZ().early || t.suspendedComponentResolvers.size > 0) && (nr(e, t, n), t.suspendedComponentResolvers.forEach(e => e()), t.suspendedComponentResolvers.clear())
                }
                t.queuedComponentCallbacks_DEPRECATED.forEach(e => e(n)), t.queuedComponentCallbacks_DEPRECATED.splice(0, t.queuedComponentCallbacks_DEPRECATED.length)
            }

            function ni({
                setNotifyBatcherOfChange: e
            }) {
                let t = nt(),
                    [, n] = t3([]);
                return e(() => n({})), t2(() => (e(() => n({})), () => {
                    e(() => {})
                }), [e]), t2(() => {
                    X.enqueueExecution("Batcher", () => {
                        ! function(e) {
                            let t = e.getState();
                            t.commitDepth++;
                            try {
                                let {
                                    nextTree: n
                                } = t;
                                if (null == n) return;
                                t.previousTree = t.currentTree, t.currentTree = n, t.nextTree = null, no(e), null != t.previousTree ? t.graphsByVersion.delete(t.previousTree.version) : C("Ended batch with no previous state, which is unexpected", "recoil"), t.previousTree = null, N("recoil_memory_managament_2020") && null == n && tJ(e)
                            } finally {
                                t.commitDepth--
                            }
                        }(t.current)
                    })
                }), null
            }
            let na = 0;

            function ns({
                initializeState_DEPRECATED: e,
                initializeState: t,
                store_INTERNAL: n,
                children: r
            }) {
                let o;
                let i = e => {
                        let t = o.current.graphsByVersion;
                        if (t.has(e)) return h(t.get(e));
                        let n = tH();
                        return t.set(e, n), n
                    },
                    a = (e, t) => {
                        if (null == t) {
                            let {
                                transactionSubscriptions: t
                            } = f.current.getState(), n = na++;
                            return t.set(n, e), {
                                release: () => {
                                    t.delete(n)
                                }
                            }
                        } {
                            let {
                                nodeTransactionSubscriptions: n
                            } = f.current.getState();
                            n.has(t) || n.set(t, new Map);
                            let r = na++;
                            return h(n.get(t)).set(r, e), {
                                release: () => {
                                    let e = n.get(t);
                                    e && (e.delete(r), 0 === e.size && n.delete(t))
                                }
                            }
                        }
                    },
                    s = e => {
                        for (let t of (t7(f.current), Object.keys(e))) h(f.current.getState().nextTree).transactionMetadata[t] = e[t]
                    },
                    u = e => {
                        let t;
                        t7(f.current);
                        let n = h(o.current.nextTree);
                        try {
                            t8 = !0, t = e(n)
                        } finally {
                            t8 = !1
                        }
                        t !== n && (o.current.nextTree = t, tZ().early && nr(f.current, o.current, t), h(c.current)())
                    },
                    c = t4(null),
                    d = t0(e => {
                        c.current = e
                    }, [c]),
                    f = tU(() => null != n ? n : {
                        storeID: tK(),
                        getState: () => o.current,
                        replaceState: u,
                        getGraph: i,
                        subscribeToTransactions: a,
                        addTransactionMetadata: s
                    });
                null != n && (f.current = n), o = tU(() => null != e ? function(e, t) {
                    let n = tz();
                    return t({
                        set: (t, r) => {
                            let o = n.currentTree,
                                i = tG(e, o, t.key, r),
                                a = new Set(i.keys()),
                                s = o.nonvalidatedAtoms.clone();
                            for (let e of a) s.delete(e);
                            n.currentTree = { ...o,
                                dirtyAtoms: tP(o.dirtyAtoms, a),
                                atomValues: tX(o.atomValues, i),
                                nonvalidatedAtoms: s
                            }
                        },
                        setUnvalidatedAtomValues: e => {
                            e.forEach((e, t) => {
                                n.currentTree = tW(n.currentTree, t, e)
                            })
                        }
                    }), n
                }(f.current, e) : null != t ? function(e) {
                    let t = tQ(e),
                        n = t.getStore_INTERNAL().getState();
                    return t.retain(), n.nodeCleanupFunctions.forEach(e => e()), n.nodeCleanupFunctions.clear(), n
                }(t) : tz());
                let p = t5(() => null == tY ? void 0 : tY(o, () => o.current.currentTree.version), [o]);
                return t2(() => {
                    let e = f.current;
                    for (let t of new Set(e.getState().knownAtoms)) tj(e, t, "get");
                    return () => {
                        for (let t of e.getState().knownAtoms) tF(e, t)
                    }
                }, [f]), l.createElement(ne.Provider, {
                    value: f
                }, l.createElement(nn.Provider, {
                    value: p
                }, l.createElement(ni, {
                    setNotifyBatcherOfChange: d
                }), r))
            }
            var nl = {
                    RecoilRoot: function(e) {
                        let {
                            override: t,
                            ...n
                        } = e, r = nt();
                        return !1 === t && r.current !== t6 ? e.children : l.createElement(ns, n)
                    },
                    useStoreRef: nt,
                    useRecoilMutableSource: function() {
                        let e = t1(nn);
                        return null == e && z("Attempted to use a Recoil hook outside of a <RecoilRoot>. <RecoilRoot> must be an ancestor of any component that uses Recoil hooks."), e
                    },
                    useRecoilStoreID: function() {
                        return nt().current.storeID
                    },
                    notifyComponents_FOR_TESTING: nr,
                    sendEndOfBatchNotifications_FOR_TESTING: no
                },
                nu = function(e, t) {
                    if (e === t) return !0;
                    if (e.length !== t.length) return !1;
                    for (let n = 0, r = e.length; n < r; n++)
                        if (e[n] !== t[n]) return !1;
                    return !0
                };
            let {
                useEffect: nc,
                useRef: nd
            } = l;
            var nf = function(e) {
                let t = nd();
                return nc(() => {
                    t.current = e
                }), t.current
            };
            let {
                useStoreRef: nh
            } = nl, {
                SUSPENSE_TIMEOUT_MS: np
            } = te, {
                updateRetainCount: nv
            } = te, {
                RetentionZone: nm
            } = ey, {
                useEffect: ny,
                useRef: ng
            } = l, {
                isSSR: nS
            } = tc;
            var n_ = function(e) {
                    if (N("recoil_memory_managament_2020")) return function(e) {
                        let t = Array.isArray(e) ? e : [e],
                            n = t.map(e => e instanceof nm ? e : e.key),
                            r = nh();
                        ny(() => {
                            if (!N("recoil_memory_managament_2020")) return;
                            let e = r.current;
                            if (o.current && !nS) window.clearTimeout(o.current), o.current = null;
                            else
                                for (let t of n) nv(e, t, 1);
                            return () => {
                                for (let t of n) nv(e, t, -1)
                            }
                        }, [r, ...n]);
                        let o = ng(),
                            i = nf(n);
                        if (!nS && (void 0 === i || !nu(i, n))) {
                            let e = r.current;
                            for (let t of n) nv(e, t, 1);
                            if (i)
                                for (let t of i) nv(e, t, -1);
                            o.current && window.clearTimeout(o.current), o.current = window.setTimeout(() => {
                                for (let t of (o.current = null, n)) nv(e, t, -1)
                            }, np)
                        }
                    }(e)
                },
                nb = function() {
                    return "<component name not available>"
                };
            let {
                batchUpdates: nw
            } = ta, {
                DEFAULT_VALUE: nR
            } = Z, {
                currentRendererSupportsUseSyncExternalStore: nT,
                reactMode: nA,
                useMutableSource: nE,
                useSyncExternalStore: nk
            } = M, {
                useRecoilMutableSource: nN,
                useStoreRef: nC
            } = nl, {
                isRecoilValue: nL
            } = B, {
                AbstractRecoilValue: nI,
                getRecoilValueAsLoadable: nx,
                setRecoilValue: nV,
                setUnvalidatedRecoilValue: nM,
                subscribeToRecoilValue: nO
            } = e0, {
                useCallback: nP,
                useEffect: nD,
                useMemo: nU,
                useRef: nB,
                useState: nz
            } = l, {
                setByAddingToSet: nF
            } = eg, {
                isSSR: n$
            } = tc;

            function nj(e, t, n) {
                if ("hasValue" === e.state) return e.contents;
                if ("loading" === e.state) {
                    let t = new Promise(t => {
                        let r = n.current.getState().suspendedComponentResolvers;
                        r.add(t), n$ && f(e.contents) && e.contents.finally(() => {
                            r.delete(t)
                        })
                    });
                    throw t
                }
                if ("hasError" === e.state) throw e.contents;
                throw d(`Invalid value of loadable atom "${t.key}"`)
            }

            function nG(e) {
                let t = nC(),
                    n = nb(),
                    r = nP(() => {
                        var n;
                        let r = t.current,
                            o = r.getState(),
                            i = nA().early && null !== (n = o.nextTree) && void 0 !== n ? n : o.currentTree,
                            a = nx(r, e, i);
                        return {
                            loadable: a,
                            key: e.key
                        }
                    }, [t, e]),
                    o = nP(e => {
                        let t;
                        return () => {
                            var n, r;
                            let o = e();
                            return null !== (n = t) && void 0 !== n && n.loadable.is(o.loadable) && (null === (r = t) || void 0 === r ? void 0 : r.key) === o.key ? t : (t = o, o)
                        }
                    }, []),
                    i = nU(() => o(r), [r, o]),
                    a = nP(r => {
                        let o = t.current,
                            i = nO(o, e, r, n);
                        return i.release
                    }, [t, e, n]);
                return nk(a, i, i).loadable
            }

            function nW(e) {
                let t = nC(),
                    n = nP(() => {
                        var n;
                        let r = t.current,
                            o = r.getState(),
                            i = nA().early && null !== (n = o.nextTree) && void 0 !== n ? n : o.currentTree;
                        return nx(r, e, i)
                    }, [t, e]),
                    r = nP(() => n(), [n]),
                    o = nb(),
                    i = nP((r, i) => {
                        let a = t.current,
                            s = nO(a, e, () => {
                                if (!N("recoil_suppress_rerender_in_callback")) return i();
                                let e = n();
                                l.current.is(e) || i(), l.current = e
                            }, o);
                        return s.release
                    }, [t, e, o, n]),
                    a = nN();
                if (null == a) throw d("Recoil hooks must be used in components contained within a <RecoilRoot> component.");
                let s = nE(a, r, i),
                    l = nB(s);
                return nD(() => {
                    l.current = s
                }), s
            }

            function nH(e) {
                let t = nC(),
                    n = nb(),
                    r = nP(() => {
                        var n;
                        let r = t.current,
                            o = r.getState(),
                            i = nA().early && null !== (n = o.nextTree) && void 0 !== n ? n : o.currentTree;
                        return nx(r, e, i)
                    }, [t, e]),
                    o = nP(() => ({
                        loadable: r(),
                        key: e.key
                    }), [r, e.key]),
                    i = nP(e => {
                        let t = o();
                        return e.loadable.is(t.loadable) && e.key === t.key ? e : t
                    }, [o]);
                nD(() => {
                    let r = nO(t.current, e, e => {
                        s(i)
                    }, n);
                    return s(i), r.release
                }, [n, e, t, i]);
                let [a, s] = nz(o);
                return a.key !== e.key ? o().loadable : a.loadable
            }

            function nq(e) {
                let t = nC(),
                    [, n] = nz([]),
                    r = nb(),
                    o = nP(() => {
                        var n;
                        let r = t.current,
                            o = r.getState(),
                            i = nA().early && null !== (n = o.nextTree) && void 0 !== n ? n : o.currentTree;
                        return nx(r, e, i)
                    }, [t, e]),
                    i = o(),
                    a = nB(i);
                return nD(() => {
                    a.current = i
                }), nD(() => {
                    let i = t.current,
                        s = i.getState(),
                        l = nO(i, e, e => {
                            var t;
                            if (!N("recoil_suppress_rerender_in_callback")) return n([]);
                            let r = o();
                            null !== (t = a.current) && void 0 !== t && t.is(r) || n(r), a.current = r
                        }, r);
                    if (s.nextTree) i.getState().queuedComponentCallbacks_DEPRECATED.push(() => {
                        a.current = null, n([])
                    });
                    else {
                        var u;
                        if (!N("recoil_suppress_rerender_in_callback")) return n([]);
                        let e = o();
                        null !== (u = a.current) && void 0 !== u && u.is(e) || n(e), a.current = e
                    }
                    return l.release
                }, [r, o, e, t]), i
            }

            function nK(e) {
                return N("recoil_memory_managament_2020") && n_(e), ({
                    TRANSITION_SUPPORT: nH,
                    SYNC_EXTERNAL_STORE: nT() ? nG : nH,
                    MUTABLE_SOURCE: nW,
                    LEGACY: nq
                })[nA().mode](e)
            }

            function nY(e) {
                let t = nC(),
                    n = nK(e);
                return nj(n, e, t)
            }

            function nZ(e) {
                let t = nC();
                return nP(n => {
                    nV(t.current, e, n)
                }, [t, e])
            }

            function nX(e) {
                return N("recoil_memory_managament_2020") && n_(e), nH(e)
            }

            function nJ(e) {
                let t = nC(),
                    n = nX(e);
                return nj(n, e, t)
            }
            var nQ = function(e, t) {
                    let n = new Map;
                    for (let [r, o] of e) t(o, r) && n.set(r, o);
                    return n
                },
                n0 = function(e, t) {
                    let n = new Set;
                    for (let r of e) t(r) && n.add(r);
                    return n
                },
                n1 = function(...e) {
                    let t = new Map;
                    for (let n = 0; n < e.length; n++) {
                        let r;
                        let o = e[n].keys();
                        for (; !(r = o.next()).done;) t.set(r.value, e[n].get(r.value))
                    }
                    return t
                };
            let {
                batchUpdates: n2
            } = ta, {
                DEFAULT_VALUE: n5,
                getNode: n4,
                nodes: n3
            } = Z, {
                useStoreRef: n9
            } = nl, {
                AbstractRecoilValue: n6,
                setRecoilValueLoadable: n8
            } = e0, {
                SUSPENSE_TIMEOUT_MS: n7
            } = te, {
                cloneSnapshot: re
            } = tO, {
                useCallback: rt,
                useEffect: rn,
                useRef: rr,
                useState: ro
            } = l, {
                isSSR: ri
            } = tc;

            function ra(e) {
                let t = n9();
                rn(() => {
                    let n = t.current.subscribeToTransactions(e);
                    return n.release
                }, [e, t])
            }

            function rs(e) {
                let t = e.atomValues.toMap(),
                    n = eo(nQ(t, (e, t) => {
                        let n = n4(t),
                            r = n.persistence_UNSTABLE;
                        return null != r && "none" !== r.type && "hasValue" === e.state
                    }), e => e.contents);
                return n1(e.nonvalidatedAtoms.toMap(), n)
            }

            function rl(e, t) {
                var n;
                let r = e.getState(),
                    o = null !== (n = r.nextTree) && void 0 !== n ? n : r.currentTree,
                    i = t.getStore_INTERNAL().getState().currentTree;
                n2(() => {
                    let n = new Set;
                    for (let e of [o.atomValues.keys(), i.atomValues.keys()])
                        for (let t of e) {
                            var r, a;
                            (null === (r = o.atomValues.get(t)) || void 0 === r ? void 0 : r.contents) !== (null === (a = i.atomValues.get(t)) || void 0 === a ? void 0 : a.contents) && n4(t).shouldRestoreFromSnapshots && n.add(t)
                        }
                    n.forEach(t => {
                        n8(e, new n6(t), i.atomValues.has(t) ? h(i.atomValues.get(t)) : n5)
                    }), e.replaceState(e => ({ ...e,
                        stateID: t.getID()
                    }))
                })
            }
            var ru = {
                useRecoilSnapshot: function() {
                    let e = n9(),
                        [t, n] = ro(() => re(e.current)),
                        r = nf(t),
                        o = rr(),
                        i = rr();
                    if (ra(rt(e => n(re(e)), [])), rn(() => {
                            let e = t.retain();
                            if (o.current && !ri) {
                                var n;
                                window.clearTimeout(o.current), o.current = null, null === (n = i.current) || void 0 === n || n.call(i), i.current = null
                            }
                            return () => {
                                window.setTimeout(e, 10)
                            }
                        }, [t]), r !== t && !ri) {
                        if (o.current) {
                            var a;
                            window.clearTimeout(o.current), o.current = null, null === (a = i.current) || void 0 === a || a.call(i), i.current = null
                        }
                        i.current = t.retain(), o.current = window.setTimeout(() => {
                            var e;
                            o.current = null, null === (e = i.current) || void 0 === e || e.call(i), i.current = null
                        }, n7)
                    }
                    return t
                },
                gotoSnapshot: rl,
                useGotoRecoilSnapshot: function() {
                    let e = n9();
                    return rt(t => rl(e.current, t), [e])
                },
                useRecoilTransactionObserver: function(e) {
                    ra(rt(t => {
                        let n = re(t, "latest"),
                            r = re(t, "previous");
                        e({
                            snapshot: n,
                            previousSnapshot: r
                        })
                    }, [e]))
                },
                useTransactionObservation_DEPRECATED: function(e) {
                    ra(rt(t => {
                        let n = t.getState().previousTree,
                            r = t.getState().currentTree;
                        n || (C("Transaction subscribers notified without a previous tree being present -- this is a bug in Recoil"), n = t.getState().currentTree);
                        let o = rs(r),
                            i = rs(n),
                            a = eo(n3, e => {
                                var t, n, r, o;
                                return {
                                    persistence_UNSTABLE: {
                                        type: null !== (t = null === (n = e.persistence_UNSTABLE) || void 0 === n ? void 0 : n.type) && void 0 !== t ? t : "none",
                                        backButton: null !== (r = null === (o = e.persistence_UNSTABLE) || void 0 === o ? void 0 : o.backButton) && void 0 !== r && r
                                    }
                                }
                            }),
                            s = n0(r.dirtyAtoms, e => o.has(e) || i.has(e));
                        e({
                            atomValues: o,
                            previousAtomValues: i,
                            atomInfo: a,
                            modifiedAtoms: s,
                            transactionMetadata: { ...r.transactionMetadata
                            }
                        })
                    }, [e]))
                },
                useTransactionSubscription_DEPRECATED: ra
            };
            let {
                peekNodeInfo: rc
            } = eI, {
                useStoreRef: rd
            } = nl, {
                reactMode: rf
            } = M, {
                RecoilRoot: rh,
                useStoreRef: rp
            } = nl, {
                useMemo: rv
            } = l, {
                loadableWithValue: rm
            } = E, {
                initializeNode: ry
            } = eI, {
                DEFAULT_VALUE: rg,
                getNode: rS
            } = Z, {
                copyTreeState: r_,
                getRecoilValueAsLoadable: rb,
                invalidateDownstreams: rw,
                writeLoadableToTreeState: rR
            } = e0;

            function rT(e) {
                return "atom" === rS(e.key).nodeType
            }
            class rA {
                constructor(e, t) {
                    p(this, "_store", void 0), p(this, "_treeState", void 0), p(this, "_changes", void 0), p(this, "get", e => {
                        if (this._changes.has(e.key)) return this._changes.get(e.key);
                        if (!rT(e)) throw d("Reading selectors within atomicUpdate is not supported");
                        let t = rb(this._store, e, this._treeState);
                        if ("hasValue" === t.state) return t.contents;
                        if ("hasError" === t.state) throw t.contents;
                        throw d(`Expected Recoil atom ${e.key} to have a value, but it is in a loading state.`)
                    }), p(this, "set", (e, t) => {
                        if (!rT(e)) throw d("Setting selectors within atomicUpdate is not supported");
                        if ("function" == typeof t) {
                            let n = this.get(e);
                            this._changes.set(e.key, t(n))
                        } else ry(this._store, e.key, "set"), this._changes.set(e.key, t)
                    }), p(this, "reset", e => {
                        this.set(e, rg)
                    }), this._store = e, this._treeState = t, this._changes = new Map
                }
                newTreeState_INTERNAL() {
                    if (0 === this._changes.size) return this._treeState;
                    let e = r_(this._treeState);
                    for (let [t, n] of this._changes) rR(e, t, rm(n));
                    return rw(this._store, e), e
                }
            }
            var rE = Object.freeze({
                    __proto__: null,
                    atomicUpdater: function(e) {
                        return t => {
                            e.replaceState(n => {
                                let r = new rA(e, n);
                                return t(r), r.newTreeState_INTERNAL()
                            })
                        }
                    }
                }),
                rk = function(e, t) {
                    if (!e) throw Error(t)
                };
            let {
                atomicUpdater: rN
            } = rE, {
                batchUpdates: rC
            } = ta, {
                DEFAULT_VALUE: rL
            } = Z, {
                useStoreRef: rI
            } = nl, {
                refreshRecoilValue: rx,
                setRecoilValue: rV
            } = e0, {
                cloneSnapshot: rM
            } = tO, {
                gotoSnapshot: rO
            } = ru, {
                useCallback: rP
            } = l;
            class rD {}
            let rU = new rD;

            function rB(e, t, n, r) {
                let o, i = rU;
                if (rC(() => {
                        let a = "useRecoilCallback() expects a function that returns a function: it accepts a function of the type (RecoilInterface) => (Args) => ReturnType and returns a callback function (Args) => ReturnType, where RecoilInterface is an object {snapshot, set, ...} and Args and ReturnType are the argument and return types of the callback you want to create.  Please see the docs at recoiljs.org for details.";
                        if ("function" != typeof t) throw d(a);
                        let s = e_({ ...null != r ? r : {},
                                set: (t, n) => rV(e, t, n),
                                reset: t => rV(e, t, rL),
                                refresh: t => rx(e, t),
                                gotoSnapshot: t => rO(e, t),
                                transact_UNSTABLE: t => rN(e)(t)
                            }, {
                                snapshot: () => {
                                    let t = rM(e);
                                    return o = t.retain(), t
                                }
                            }),
                            l = t(s);
                        if ("function" != typeof l) throw d(a);
                        i = l(...n)
                    }), i instanceof rD && rk(!1), f(i)) i = i.finally(() => {
                    var e;
                    null === (e = o) || void 0 === e || e()
                });
                else {
                    var a;
                    null === (a = o) || void 0 === a || a()
                }
                return i
            }
            var rz = {
                recoilCallback: rB,
                useRecoilCallback: function(e, t) {
                    let n = rI();
                    return rP((...t) => rB(n.current, e, t), null != t ? [...t, n] : void 0)
                }
            };
            let {
                useStoreRef: rF
            } = nl, {
                refreshRecoilValue: r$
            } = e0, {
                useCallback: rj
            } = l, {
                atomicUpdater: rG
            } = rE, {
                useStoreRef: rW
            } = nl, {
                useMemo: rH
            } = l;
            var rq = Object.freeze({
                __proto__: null,
                WrappedValue: {
                    WrappedValue: class {
                        constructor(e) {
                            p(this, "value", void 0), this.value = e
                        }
                    }
                }.WrappedValue
            });
            let {
                isFastRefreshEnabled: rK
            } = M;
            class rY extends Error {}
            var rZ = Object.freeze({
                    __proto__: null,
                    TreeCache: {
                        TreeCache: class {
                            constructor(e) {
                                var t, n, r;
                                p(this, "_name", void 0), p(this, "_numLeafs", void 0), p(this, "_root", void 0), p(this, "_onHit", void 0), p(this, "_onSet", void 0), p(this, "_mapNodeValue", void 0), this._name = null == e ? void 0 : e.name, this._numLeafs = 0, this._root = null, this._onHit = null !== (t = null == e ? void 0 : e.onHit) && void 0 !== t ? t : () => {}, this._onSet = null !== (n = null == e ? void 0 : e.onSet) && void 0 !== n ? n : () => {}, this._mapNodeValue = null !== (r = null == e ? void 0 : e.mapNodeValue) && void 0 !== r ? r : e => e
                            }
                            size() {
                                return this._numLeafs
                            }
                            root() {
                                return this._root
                            }
                            get(e, t) {
                                var n;
                                return null === (n = this.getLeafNode(e, t)) || void 0 === n ? void 0 : n.value
                            }
                            getLeafNode(e, t) {
                                if (null == this._root) return;
                                let n = this._root;
                                for (; n;) {
                                    if (null == t || t.onNodeVisit(n), "leaf" === n.type) return this._onHit(n), n;
                                    let r = this._mapNodeValue(e(n.nodeKey));
                                    n = n.branches.get(r)
                                }
                            }
                            set(e, t, n) {
                                let r = () => {
                                    var r, o, i, a, s, l, u;
                                    let c, d;
                                    for (let [t, r] of e) {
                                        let e = this._root;
                                        if ((null == e ? void 0 : e.type) === "leaf") throw this.invalidCacheError();
                                        let o = c;
                                        if ("branch" !== (c = null !== (s = c = o ? o.branches.get(d) : e) && void 0 !== s ? s : {
                                                type: "branch",
                                                nodeKey: t,
                                                parent: o,
                                                branches: new Map,
                                                branchKey: d
                                            }).type || c.nodeKey !== t) throw this.invalidCacheError();
                                        null == o || o.branches.set(d, c), null == n || null === (l = n.onNodeVisit) || void 0 === l || l.call(n, c), d = this._mapNodeValue(r), this._root = null !== (u = this._root) && void 0 !== u ? u : c
                                    }
                                    let f = c ? null === (r = c) || void 0 === r ? void 0 : r.branches.get(d) : this._root;
                                    if (null != f && ("leaf" !== f.type || f.branchKey !== d)) throw this.invalidCacheError();
                                    let h = {
                                        type: "leaf",
                                        value: t,
                                        parent: c,
                                        branchKey: d
                                    };
                                    null === (o = c) || void 0 === o || o.branches.set(d, h), this._root = null !== (i = this._root) && void 0 !== i ? i : h, this._numLeafs++, this._onSet(h), null == n || null === (a = n.onNodeVisit) || void 0 === a || a.call(n, h)
                                };
                                try {
                                    r()
                                } catch (e) {
                                    if (e instanceof rY) this.clear(), r();
                                    else throw e
                                }
                            }
                            delete(e) {
                                let t = this.root();
                                if (!t) return !1;
                                if (e === t) return this._root = null, this._numLeafs = 0, !0;
                                let n = e.parent,
                                    r = e.branchKey;
                                for (; n;) {
                                    var o;
                                    if (n.branches.delete(r), n === t) return 0 === n.branches.size ? (this._root = null, this._numLeafs = 0) : this._numLeafs--, !0;
                                    if (n.branches.size > 0) break;
                                    r = null === (o = n) || void 0 === o ? void 0 : o.branchKey, n = n.parent
                                }
                                for (; n !== t; n = n.parent)
                                    if (null == n) return !1;
                                return this._numLeafs--, !0
                            }
                            clear() {
                                this._numLeafs = 0, this._root = null
                            }
                            invalidCacheError() {
                                let e = rK() ? "Possible Fast Refresh module reload detected.  This may also be caused by an selector returning inconsistent values. Resetting cache." : "Invalid cache values.  This happens when selectors do not return consistent values for the same input dependency values.  That may also be caused when using Fast Refresh to change a selector implementation.  Resetting cache.";
                                throw C(e + (null != this._name ? ` - ${this._name}` : "")), new rY
                            }
                        }
                    }.TreeCache
                }),
                rX = Object.freeze({
                    __proto__: null,
                    LRUCache: {
                        LRUCache: class {
                            constructor(e) {
                                var t;
                                p(this, "_maxSize", void 0), p(this, "_size", void 0), p(this, "_head", void 0), p(this, "_tail", void 0), p(this, "_map", void 0), p(this, "_keyMapper", void 0), this._maxSize = e.maxSize, this._size = 0, this._head = null, this._tail = null, this._map = new Map, this._keyMapper = null !== (t = e.mapKey) && void 0 !== t ? t : e => e
                            }
                            head() {
                                return this._head
                            }
                            tail() {
                                return this._tail
                            }
                            size() {
                                return this._size
                            }
                            maxSize() {
                                return this._maxSize
                            }
                            has(e) {
                                return this._map.has(this._keyMapper(e))
                            }
                            get(e) {
                                let t = this._keyMapper(e),
                                    n = this._map.get(t);
                                if (n) return this.set(e, n.value), n.value
                            }
                            set(e, t) {
                                let n = this._keyMapper(e),
                                    r = this._map.get(n);
                                r && this.delete(e);
                                let o = this.head(),
                                    i = {
                                        key: e,
                                        right: o,
                                        left: null,
                                        value: t
                                    };
                                o ? o.left = i : this._tail = i, this._map.set(n, i), this._head = i, this._size++, this._maybeDeleteLRU()
                            }
                            _maybeDeleteLRU() {
                                this.size() > this.maxSize() && this.deleteLru()
                            }
                            deleteLru() {
                                let e = this.tail();
                                e && this.delete(e.key)
                            }
                            delete(e) {
                                let t = this._keyMapper(e);
                                if (!this._size || !this._map.has(t)) return;
                                let n = h(this._map.get(t)),
                                    r = n.right,
                                    o = n.left;
                                r && (r.left = n.left), o && (o.right = n.right), n === this.head() && (this._head = r), n === this.tail() && (this._tail = o), this._map.delete(t), this._size--
                            }
                            clear() {
                                this._size = 0, this._head = null, this._tail = null, this._map = new Map
                            }
                        }
                    }.LRUCache
                });
            let {
                LRUCache: rJ
            } = rX, {
                TreeCache: rQ
            } = rZ;
            var r0 = function({
                name: e,
                maxSize: t,
                mapNodeValue: n = e => e
            }) {
                let r = new rJ({
                        maxSize: t
                    }),
                    o = new rQ({
                        name: e,
                        mapNodeValue: n,
                        onHit: e => {
                            r.set(e, !0)
                        },
                        onSet: e => {
                            let n = r.tail();
                            r.set(e, !0), n && o.size() > t && o.delete(n.key)
                        }
                    });
                return o
            };

            function r1(e, t, n) {
                if ("string" == typeof e && !e.includes('"') && !e.includes("\\")) return `"${e}"`;
                switch (typeof e) {
                    case "undefined":
                        return "";
                    case "boolean":
                        return e ? "true" : "false";
                    case "number":
                    case "symbol":
                        return String(e);
                    case "string":
                        return JSON.stringify(e);
                    case "function":
                        if ((null == t ? void 0 : t.allowFunctions) !== !0) throw d("Attempt to serialize function in a Recoil cache key");
                        return `__FUNCTION(${e.name})__`
                }
                if (null === e) return "null";
                if ("object" != typeof e) {
                    var r;
                    return null !== (r = JSON.stringify(e)) && void 0 !== r ? r : ""
                }
                if (f(e)) return "__PROMISE__";
                if (Array.isArray(e)) return `[${e.map((e,n)=>r1(e,t,n.toString()))}]`;
                if ("function" == typeof e.toJSON) return r1(e.toJSON(n), t, n);
                if (e instanceof Map) {
                    let r = {};
                    for (let [n, o] of e) r["string" == typeof n ? n : r1(n, t)] = o;
                    return r1(r, t, n)
                }
                return e instanceof Set ? r1(Array.from(e).sort((e, n) => r1(e, t).localeCompare(r1(n, t))), t, n) : void 0 !== Symbol && null != e[Symbol.iterator] && "function" == typeof e[Symbol.iterator] ? r1(Array.from(e), t, n) : `{${Object.keys(e).filter(t=>void 0!==e[t]).sort().map(n=>`${r1(n,t)}:${r1(e[n],t,n)}`).join(",")}}`
            }
            var r2 = function(e, t = {
                allowFunctions: !1
            }) {
                return r1(e, t)
            };
            let {
                TreeCache: r5
            } = rZ, r4 = {
                equality: "reference",
                eviction: "keep-all",
                maxSize: 1 / 0
            };
            var r3 = function({
                equality: e = r4.equality,
                eviction: t = r4.eviction,
                maxSize: n = r4.maxSize
            } = r4, r) {
                let o = function(e) {
                    switch (e) {
                        case "reference":
                            return e => e;
                        case "value":
                            return e => r2(e)
                    }
                    throw d(`Unrecognized equality policy ${e}`)
                }(e);
                return function(e, t, n, r) {
                    switch (e) {
                        case "keep-all":
                            return new r5({
                                name: r,
                                mapNodeValue: n
                            });
                        case "lru":
                            return r0({
                                name: r,
                                maxSize: h(t),
                                mapNodeValue: n
                            });
                        case "most-recent":
                            return r0({
                                name: r,
                                maxSize: 1,
                                mapNodeValue: n
                            })
                    }
                    throw d(`Unrecognized eviction policy ${e}`)
                }(t, n, o, r)
            };
            let {
                isReactNative: r9,
                isWindow: r6
            } = tc, {
                isLoadable: r8,
                loadableWithError: r7,
                loadableWithPromise: oe,
                loadableWithValue: ot
            } = E, {
                WrappedValue: on
            } = rq, {
                getNodeLoadable: or,
                peekNodeLoadable: oo,
                setNodeValue: oi
            } = eI, {
                saveDepsToStore: oa
            } = ea, {
                DEFAULT_VALUE: os,
                getConfigDeletionHandler: ol,
                getNode: ou,
                registerNode: oc
            } = Z, {
                isRecoilValue: od
            } = B, {
                markRecoilValueModified: of
            } = e0, {
                retainedByOptionWithDefault: oh
            } = te, {
                recoilCallback: op
            } = rz, {
                startPerfBlock: ov
            } = {
                startPerfBlock: function(e) {
                    return () => null
                }
            };
            class om {}
            let oy = new om,
                og = [],
                oS = new Map,
                o_ = (r = 0, () => r++);

            function ob(e) {
                let t = null,
                    {
                        key: n,
                        get: r,
                        cachePolicy_UNSTABLE: o
                    } = e,
                    i = null != e.set ? e.set : void 0,
                    a = new Set,
                    s = r3(null != o ? o : {
                        equality: "reference",
                        eviction: "keep-all"
                    }, n),
                    l = oh(e.retainedBy_UNSTABLE),
                    u = new Map,
                    c = 0;

                function p() {
                    return !N("recoil_memory_managament_2020") || c > 0
                }

                function v(e) {
                    return e.getState().knownSelectors.add(n), c++, () => {
                        c--
                    }
                }

                function m() {
                    return void 0 !== ol(n) && !p()
                }

                function y(e, t) {
                    k(e, t) && E(e), g(t, !0)
                }

                function g(e, n) {
                    let r = oS.get(e);
                    if (null != r) {
                        for (let e of r) of (e, h(t));
                        n && oS.delete(e)
                    }
                }

                function S(e, t) {
                    let n = oS.get(t);
                    null == n && oS.set(t, n = new Set), n.add(e)
                }

                function _(e, t, n, r, o, i) {
                    return t.then(r => {
                        if (!p()) throw E(e), oy;
                        null != i.loadingDepKey && i.loadingDepPromise === t ? n.atomValues.set(i.loadingDepKey, ot(r)) : e.getState().knownSelectors.forEach(e => {
                            n.atomValues.delete(e)
                        });
                        let a = R(e, n);
                        if (a && "loading" !== a.state) {
                            if ((k(e, o) || null == A(e)) && y(e, o), "hasValue" === a.state) return a.contents;
                            throw a.contents
                        }
                        if (!k(e, o)) {
                            let t = T(e, n);
                            if (null != t) return t.loadingLoadable.contents
                        }
                        let [s, l] = w(e, n, o);
                        if ("loading" !== s.state && (L(n, s, l), y(e, o)), "hasError" === s.state) throw s.contents;
                        return s.contents
                    }).catch(t => {
                        if (t instanceof om) throw oy;
                        if (!p()) throw E(e), oy;
                        let i = r7(t);
                        throw L(n, i, r), y(e, o), t
                    })
                }

                function b(e, t, r, o) {
                    var i, s, l, u, c, d, f;
                    for (let h of ((k(e, o) || t.version === (null === (i = e.getState()) || void 0 === i ? void 0 : null === (s = i.currentTree) || void 0 === s ? void 0 : s.version) || t.version === (null === (l = e.getState()) || void 0 === l ? void 0 : null === (u = l.nextTree) || void 0 === u ? void 0 : u.version)) && oa(n, r, e, null !== (c = null === (d = e.getState()) || void 0 === d ? void 0 : null === (f = d.nextTree) || void 0 === f ? void 0 : f.version) && void 0 !== c ? c : e.getState().currentTree.version), r)) a.add(h)
                }

                function w(e, o, i) {
                    let a, s;
                    let l = ov(n),
                        u = !0,
                        c = !0,
                        v = () => {
                            l(), c = !1
                        },
                        m = !1,
                        S = {
                            loadingDepKey: null,
                            loadingDepPromise: null
                        },
                        w = new Map;

                    function R({
                        key: t
                    }) {
                        let n = or(e, o, t);
                        switch (w.set(t, n), u || (b(e, o, new Set(w.keys()), i), function(e, t) {
                            if (k(e, t)) {
                                let n = h(A(e));
                                n.stateVersions.clear(), g(t, !1)
                            }
                        }(e, i)), n.state) {
                            case "hasValue":
                                return n.contents;
                            case "hasError":
                                throw n.contents;
                            case "loading":
                                throw S.loadingDepKey = t, S.loadingDepPromise = n.contents, n.contents
                        }
                        throw d("Invalid Loadable state")
                    }
                    try {
                        (a = r({
                            get: R,
                            getCallback: n => (...r) => {
                                if (c) throw d("Callbacks from getCallback() should only be called asynchronously after the selector is evalutated.  It can be used for selectors to return objects with callbacks that can work with Recoil state without a subscription.");
                                return null != t || rk(!1), op(e, n, r, {
                                    node: t
                                })
                            }
                        }), a = od(a) ? R(a) : a, r8(a) && ("hasError" === a.state && (m = !0), a = a.contents), f(a)) ? a = a.then(t => {
                            if (!p()) throw E(e), oy;
                            let n = ot(t);
                            return L(o, n, w), y(e, i), t
                        }).catch(t => {
                            if (!p()) throw E(e), oy;
                            if (f(t)) return _(e, t, o, w, i, S);
                            let n = r7(t);
                            throw L(o, n, w), y(e, i), t
                        }).finally(v): v(), a = a instanceof on ? a.value : a
                    } catch (t) {
                        f(a = t) ? a = _(e, a, o, w, i, S).finally(v) : (m = !0, v())
                    }
                    return s = m ? r7(a) : f(a) ? oe(a) : ot(a), u = !1,
                        function(e, t, n) {
                            if (k(e, t)) {
                                let t = A(e);
                                null != t && (t.depValuesDiscoveredSoFarDuringAsyncWork = n)
                            }
                        }(e, i, w), b(e, o, new Set(w.keys()), i), [s, w]
                }

                function R(e, t) {
                    let r = t.atomValues.get(n);
                    if (null != r) return r;
                    let o = new Set;
                    try {
                        r = s.get(n => ("string" != typeof n && rk(!1), or(e, t, n).contents), {
                            onNodeVisit: e => {
                                "branch" === e.type && e.nodeKey !== n && o.add(e.nodeKey)
                            }
                        })
                    } catch (e) {
                        throw d(`Problem with cache lookup for selector "${n}": ${e.message}`)
                    }
                    if (r) {
                        var i;
                        t.atomValues.set(n, r), b(e, t, o, null === (i = A(e)) || void 0 === i ? void 0 : i.executionID)
                    }
                    return r
                }

                function T(e, t) {
                    let n = ts([u.has(e) ? [h(u.get(e))] : [], F(eS(u, ([t]) => t !== e), ([, e]) => e)]);
                    for (let r of n) {
                        if (r.stateVersions.get(t.version) || ! function(n) {
                                for (let [r, o] of n)
                                    if (!or(e, t, r).is(o)) return !0;
                                return !1
                            }(r.depValuesDiscoveredSoFarDuringAsyncWork)) return r.stateVersions.set(t.version, !0), r;
                        r.stateVersions.set(t.version, !1)
                    }
                }

                function A(e) {
                    return u.get(e)
                }

                function E(e) {
                    u.delete(e)
                }

                function k(e, t) {
                    var n;
                    return t === (null === (n = A(e)) || void 0 === n ? void 0 : n.executionID)
                }

                function L(e, t, r) {
                    e.atomValues.set(n, t);
                    try {
                        s.set(Array.from(r.entries()).map(([e, t]) => [e, t.contents]), t)
                    } catch (e) {
                        throw d(`Problem with setting cache for selector "${n}": ${e.message}`)
                    }
                }

                function I(e, t) {
                    let r = t.atomValues.get(n);
                    return null != r ? r : s.get(n => {
                        var r;
                        return "string" != typeof n && rk(!1), null === (r = oo(e, t, n)) || void 0 === r ? void 0 : r.contents
                    })
                }

                function x(e, t) {
                    return function(e) {
                        if (og.includes(n)) {
                            let e = `Recoil selector has circular dependencies: ${og.slice(og.indexOf(n)).join(" → ")}`;
                            return r7(d(e))
                        }
                        og.push(n);
                        try {
                            return e()
                        } finally {
                            og.pop()
                        }
                    }(() => (function(e, t) {
                        var n;
                        let r = R(e, t);
                        if (null != r) return E(e), r;
                        let o = T(e, t);
                        if (null != o) return (null === (n = o.loadingLoadable) || void 0 === n ? void 0 : n.state) === "loading" && S(e, o.executionID), o.loadingLoadable;
                        let i = o_(),
                            [a, s] = w(e, t, i);
                        return "loading" === a.state ? (u.set(e, {
                            depValuesDiscoveredSoFarDuringAsyncWork: s,
                            executionID: i,
                            loadingLoadable: a,
                            stateVersions: new Map([
                                [t.version, !0]
                            ])
                        }), S(e, i)) : (E(e), L(t, a, s)), a
                    })(e, t))
                }

                function V(e) {
                    e.atomValues.delete(n)
                }

                function M(e, n) {
                    for (let o of (null != t || rk(!1), a)) {
                        var r;
                        let t = ou(o);
                        null === (r = t.clearCache) || void 0 === r || r.call(t, e, n)
                    }
                    a.clear(), V(n), s.clear(), of (e, t)
                }
                return t = null != i ? oc({
                    key: n,
                    nodeType: "selector",
                    peek: I,
                    get: x,
                    set: (e, t, r) => {
                        let o = !1,
                            a = new Map;

                        function s({
                            key: r
                        }) {
                            if (o) throw d("Recoil: Async selector sets are not currently supported.");
                            let i = or(e, t, r);
                            if ("hasValue" === i.state) return i.contents;
                            if ("loading" === i.state) {
                                let e = `Getting value of asynchronous atom or selector "${r}" in a pending state while setting selector "${n}" is not yet supported.`;
                                throw C(e), d(e)
                            }
                            throw i.contents
                        }

                        function l(n, r) {
                            if (o) {
                                let e = "Recoil: Async selector sets are not currently supported.";
                                throw C(e), d(e)
                            }
                            let i = "function" == typeof r ? r(s(n)) : r,
                                l = oi(e, t, n.key, i);
                            l.forEach((e, t) => a.set(t, e))
                        }
                        let u = i({
                            set: l,
                            get: s,
                            reset: function(e) {
                                l(e, os)
                            }
                        }, r);
                        if (void 0 !== u) throw f(u) ? d("Recoil: Async selector sets are not currently supported.") : d("Recoil: selector set should be a void function.");
                        return o = !0, a
                    },
                    init: v,
                    invalidate: V,
                    clearCache: M,
                    shouldDeleteConfigOnRelease: m,
                    dangerouslyAllowMutability: e.dangerouslyAllowMutability,
                    shouldRestoreFromSnapshots: !1,
                    retainedBy: l
                }) : oc({
                    key: n,
                    nodeType: "selector",
                    peek: I,
                    get: x,
                    init: v,
                    invalidate: V,
                    clearCache: M,
                    shouldDeleteConfigOnRelease: m,
                    dangerouslyAllowMutability: e.dangerouslyAllowMutability,
                    shouldRestoreFromSnapshots: !1,
                    retainedBy: l
                })
            }
            ob.value = e => new on(e);
            let {
                isLoadable: ow,
                loadableWithError: oR,
                loadableWithPromise: oT,
                loadableWithValue: oA
            } = E, {
                WrappedValue: oE
            } = rq, {
                peekNodeInfo: ok
            } = eI, {
                DEFAULT_VALUE: oN,
                DefaultValue: oC,
                getConfigDeletionHandler: oL,
                registerNode: oI,
                setConfigDeletionHandler: ox
            } = Z, {
                isRecoilValue: oV
            } = B, {
                getRecoilValueAsLoadable: oM,
                markRecoilValueModified: oO,
                setRecoilValue: oP,
                setRecoilValueLoadable: oD
            } = e0, {
                retainedByOptionWithDefault: oU
            } = te, oB = e => e instanceof oE ? e.value : e;

            function oz(e) {
                let { ...t
                } = e, n = "default" in e ? e.default : new Promise(() => {});
                return oV(n) ? function(e) {
                    let t = oz({ ...e,
                            default: oN,
                            persistence_UNSTABLE: void 0 === e.persistence_UNSTABLE ? void 0 : { ...e.persistence_UNSTABLE,
                                validator: t => t instanceof oC ? t : h(e.persistence_UNSTABLE).validator(t, oN)
                            },
                            effects: e.effects,
                            effects_UNSTABLE: e.effects_UNSTABLE
                        }),
                        n = ob({
                            key: `${e.key}__withFallback`,
                            get: ({
                                get: n
                            }) => {
                                let r = n(t);
                                return r instanceof oC ? e.default : r
                            },
                            set: ({
                                set: e
                            }, n) => e(t, n),
                            cachePolicy_UNSTABLE: {
                                eviction: "most-recent"
                            },
                            dangerouslyAllowMutability: e.dangerouslyAllowMutability
                        });
                    return ox(n.key, oL(e.key)), n
                }({ ...t,
                    default: n
                }) : function(e) {
                    var t;
                    let n;
                    let {
                        key: r,
                        persistence_UNSTABLE: o
                    } = e, i = oU(e.retainedBy_UNSTABLE), a = 0;

                    function s(e) {
                        return oT(e.then(e => (l = oA(e), e)).catch(e => {
                            throw l = oR(e), e
                        }))
                    }
                    let l = f(e.default) ? s(e.default) : ow(e.default) ? "loading" === e.default.state ? s(e.default.contents) : e.default : oA(oB(e.default));
                    l.contents;
                    let u = new Map;

                    function c(e, t) {
                        var o, i;
                        return null !== (o = null !== (i = t.atomValues.get(r)) && void 0 !== i ? i : n) && void 0 !== o ? o : l
                    }
                    let p = oI({
                        key: r,
                        nodeType: "atom",
                        peek: c,
                        get: function(e, t) {
                            if (t.atomValues.has(r)) return h(t.atomValues.get(r));
                            if (!t.nonvalidatedAtoms.has(r)) return l; {
                                if (null != n) return n;
                                if (null == o) return z(`Tried to restore a persisted value for atom ${r} but it has no persistence settings.`), l;
                                let e = t.nonvalidatedAtoms.get(r),
                                    i = o.validator(e, oN),
                                    a = i instanceof oC ? l : oA(i);
                                return n = a
                            }
                        },
                        set: function(e, t, o) {
                            if (t.atomValues.has(r)) {
                                let e = h(t.atomValues.get(r));
                                if ("hasValue" === e.state && o === e.contents) return new Map
                            } else if (!t.nonvalidatedAtoms.has(r) && o instanceof oC) return new Map;
                            return n = void 0, new Map().set(r, oA(o))
                        },
                        init: function(t, n, o) {
                            var i, s, h;
                            a++, t.getState().knownAtoms.add(r), "loading" === l.state && l.contents.finally(() => {
                                var e;
                                let n = null !== (e = t.getState().nextTree) && void 0 !== e ? e : t.getState().currentTree;
                                n.atomValues.has(r) || oO(t, p)
                            });
                            let v = null !== (i = e.effects) && void 0 !== i ? i : e.effects_UNSTABLE;
                            if (null != v) {
                                let e = oN,
                                    i = !0,
                                    a = !1,
                                    S = null;

                                function m(o) {
                                    if (i && o.key === r) {
                                        let r = e;
                                        return r instanceof oC ? c(t, n) : f(r) ? oT(r.then(e => e instanceof oC ? l.toPromise() : e)) : oA(r)
                                    }
                                    return oM(t, o)
                                }

                                function y(e) {
                                    return m(e).toPromise()
                                }

                                function g(n) {
                                    var o;
                                    let a = ok(t, null !== (o = t.getState().nextTree) && void 0 !== o ? o : t.getState().currentTree, n.key);
                                    return !i || n.key !== r || e instanceof oC ? a : { ...a,
                                        isSet: !0,
                                        loadable: m(n)
                                    }
                                }
                                let _ = n => r => {
                                        if (i) {
                                            let t = m(p),
                                                o = "hasValue" === t.state ? t.contents : oN;
                                            f(e = "function" == typeof r ? r(o) : r) && (e = e.then(e => (S = {
                                                effect: n,
                                                value: e
                                            }, e)))
                                        } else {
                                            if (f(r)) throw d("Setting atoms to async values is not implemented.");
                                            "function" != typeof r && (S = {
                                                effect: n,
                                                value: oB(r)
                                            }), oP(t, p, "function" == typeof r ? e => {
                                                let t = oB(r(e));
                                                return S = {
                                                    effect: n,
                                                    value: t
                                                }, t
                                            } : oB(r))
                                        }
                                    },
                                    b = e => () => _(e)(oN),
                                    w = e => n => {
                                        var o;
                                        let {
                                            release: i
                                        } = t.subscribeToTransactions(t => {
                                            var o, i, a, s, u;
                                            let {
                                                currentTree: c,
                                                previousTree: d
                                            } = t.getState();
                                            d || (C("Transaction subscribers notified without a next tree being present -- this is a bug in Recoil"), d = c);
                                            let f = null !== (o = c.atomValues.get(r)) && void 0 !== o ? o : l;
                                            if ("hasValue" === f.state) {
                                                let t = f.contents,
                                                    o = null !== (i = d.atomValues.get(r)) && void 0 !== i ? i : l,
                                                    h = "hasValue" === o.state ? o.contents : oN;
                                                (null === (a = S) || void 0 === a ? void 0 : a.effect) !== e || (null === (s = S) || void 0 === s ? void 0 : s.value) !== t ? n(t, h, !c.atomValues.has(r)) : (null === (u = S) || void 0 === u ? void 0 : u.effect) === e && (S = null)
                                            }
                                        }, r);
                                        u.set(t, [...null !== (o = u.get(t)) && void 0 !== o ? o : [], i])
                                    };
                                for (let n of v) try {
                                    let e = n({
                                        node: p,
                                        storeID: t.storeID,
                                        parentStoreID_UNSTABLE: t.parentStoreID,
                                        trigger: o,
                                        setSelf: _(n),
                                        resetSelf: b(n),
                                        onSet: w(n),
                                        getPromise: y,
                                        getLoadable: m,
                                        getInfo_UNSTABLE: g
                                    });
                                    null != e && u.set(t, [...null !== (s = u.get(t)) && void 0 !== s ? s : [], e])
                                } catch (t) {
                                    e = t, a = !0
                                }
                                if (i = !1, !(e instanceof oC)) {
                                    let o = a ? oR(e) : f(e) ? oT(function(e, t) {
                                        let n = t.then(t => {
                                            var o, i;
                                            let a = null !== (o = e.getState().nextTree) && void 0 !== o ? o : e.getState().currentTree;
                                            return (null === (i = a.atomValues.get(r)) || void 0 === i ? void 0 : i.contents) === n && oP(e, p, t), t
                                        }).catch(t => {
                                            var o, i;
                                            let a = null !== (o = e.getState().nextTree) && void 0 !== o ? o : e.getState().currentTree;
                                            throw (null === (i = a.atomValues.get(r)) || void 0 === i ? void 0 : i.contents) === n && oD(e, p, oR(t)), t
                                        });
                                        return n
                                    }(t, e)) : oA(oB(e));
                                    o.contents, n.atomValues.set(r, o), null === (h = t.getState().nextTree) || void 0 === h || h.atomValues.set(r, o)
                                }
                            }
                            return () => {
                                var e;
                                a--, null === (e = u.get(t)) || void 0 === e || e.forEach(e => e()), u.delete(t)
                            }
                        },
                        invalidate: function() {
                            n = void 0
                        },
                        shouldDeleteConfigOnRelease: function() {
                            return void 0 !== oL(r) && a <= 0
                        },
                        dangerouslyAllowMutability: e.dangerouslyAllowMutability,
                        persistence_UNSTABLE: e.persistence_UNSTABLE ? {
                            type: e.persistence_UNSTABLE.type,
                            backButton: e.persistence_UNSTABLE.backButton
                        } : void 0,
                        shouldRestoreFromSnapshots: !0,
                        retainedBy: i
                    });
                    return p
                }({ ...t,
                    default: n
                })
            }
            oz.value = e => new oE(e);
            var oF = Object.freeze({
                __proto__: null,
                MapCache: {
                    MapCache: class {
                        constructor(e) {
                            var t;
                            p(this, "_map", void 0), p(this, "_keyMapper", void 0), this._map = new Map, this._keyMapper = null !== (t = null == e ? void 0 : e.mapKey) && void 0 !== t ? t : e => e
                        }
                        size() {
                            return this._map.size
                        }
                        has(e) {
                            return this._map.has(this._keyMapper(e))
                        }
                        get(e) {
                            return this._map.get(this._keyMapper(e))
                        }
                        set(e, t) {
                            this._map.set(this._keyMapper(e), t)
                        }
                        delete(e) {
                            this._map.delete(this._keyMapper(e))
                        }
                        clear() {
                            this._map.clear()
                        }
                    }
                }.MapCache
            });
            let {
                LRUCache: o$
            } = rX, {
                MapCache: oj
            } = oF, oG = {
                equality: "reference",
                eviction: "none",
                maxSize: 1 / 0
            };
            var oW = function({
                equality: e = oG.equality,
                eviction: t = oG.eviction,
                maxSize: n = oG.maxSize
            } = oG) {
                let r = function(e) {
                        switch (e) {
                            case "reference":
                                return e => e;
                            case "value":
                                return e => r2(e)
                        }
                        throw d(`Unrecognized equality policy ${e}`)
                    }(e),
                    o = function(e, t, n) {
                        switch (e) {
                            case "keep-all":
                                return new oj({
                                    mapKey: n
                                });
                            case "lru":
                                return new o$({
                                    mapKey: n,
                                    maxSize: h(t)
                                });
                            case "most-recent":
                                return new o$({
                                    mapKey: n,
                                    maxSize: 1
                                })
                        }
                        throw d(`Unrecognized eviction policy ${e}`)
                    }(t, n, r);
                return o
            };
            let {
                setConfigDeletionHandler: oH
            } = Z, {
                setConfigDeletionHandler: oq
            } = Z, oK = 0;
            var oY = function(e) {
                var t, n;
                let r = oW({
                    equality: null !== (t = null === (n = e.cachePolicyForParams_UNSTABLE) || void 0 === n ? void 0 : n.equality) && void 0 !== t ? t : "value",
                    eviction: "keep-all"
                });
                return t => {
                    var n;
                    let o, i;
                    try {
                        o = r.get(t)
                    } catch (t) {
                        throw d(`Problem with cache lookup for selector ${e.key}: ${t.message}`)
                    }
                    if (null != o) return o;
                    let a = `${e.key}__selectorFamily/${null!==(n=r2(t,{allowFunctions:!0}))&&void 0!==n?n:"void"}/${oK++}`,
                        s = n => e.get(t)(n),
                        l = e.cachePolicy_UNSTABLE,
                        u = "function" == typeof e.retainedBy_UNSTABLE ? e.retainedBy_UNSTABLE(t) : e.retainedBy_UNSTABLE;
                    if (null != e.set) {
                        let n = e.set;
                        i = ob({
                            key: a,
                            get: s,
                            set: (e, r) => n(t)(e, r),
                            cachePolicy_UNSTABLE: l,
                            dangerouslyAllowMutability: e.dangerouslyAllowMutability,
                            retainedBy_UNSTABLE: u
                        })
                    } else i = ob({
                        key: a,
                        get: s,
                        cachePolicy_UNSTABLE: l,
                        dangerouslyAllowMutability: e.dangerouslyAllowMutability,
                        retainedBy_UNSTABLE: u
                    });
                    return r.set(t, i), oq(i.key, () => {
                        r.delete(t)
                    }), i
                }
            };
            let oZ = oY({
                    key: "__constant",
                    get: e => () => e,
                    cachePolicyForParams_UNSTABLE: {
                        equality: "reference"
                    }
                }),
                oX = oY({
                    key: "__error",
                    get: e => () => {
                        throw d(e)
                    },
                    cachePolicyForParams_UNSTABLE: {
                        equality: "reference"
                    }
                }),
                {
                    loadableWithError: oJ,
                    loadableWithPromise: oQ,
                    loadableWithValue: o0
                } = E;

            function o1(e, t) {
                let n = Array(t.length).fill(void 0),
                    r = Array(t.length).fill(void 0);
                for (let [o, i] of t.entries()) try {
                    n[o] = e(i)
                } catch (e) {
                    r[o] = e
                }
                return [n, r]
            }

            function o2(e) {
                return null != e && !f(e)
            }

            function o5(e) {
                return Array.isArray(e) ? e : Object.getOwnPropertyNames(e).map(t => e[t])
            }

            function o4(e, t) {
                return Array.isArray(e) ? t : Object.getOwnPropertyNames(e).reduce((e, n, r) => ({ ...e,
                    [n]: t[r]
                }), {})
            }

            function o3(e, t, n) {
                let r = n.map((e, n) => null == e ? o0(t[n]) : f(e) ? oQ(e) : oJ(e));
                return o4(e, r)
            }
            let o9 = oY({
                    key: "__waitForNone",
                    get: e => ({
                        get: t
                    }) => {
                        let n = o5(e),
                            [r, o] = o1(t, n);
                        return o3(e, r, o)
                    },
                    dangerouslyAllowMutability: !0
                }),
                o6 = oY({
                    key: "__waitForAny",
                    get: e => ({
                        get: t
                    }) => {
                        let n = o5(e),
                            [r, o] = o1(t, n);
                        return o.some(e => !f(e)) ? o3(e, r, o) : new Promise(t => {
                            for (let [n, i] of o.entries()) f(i) && i.then(i => {
                                r[n] = i, o[n] = void 0, t(o3(e, r, o))
                            }).catch(i => {
                                o[n] = i, t(o3(e, r, o))
                            })
                        })
                    },
                    dangerouslyAllowMutability: !0
                }),
                o8 = oY({
                    key: "__waitForAll",
                    get: e => ({
                        get: t
                    }) => {
                        let n = o5(e),
                            [r, o] = o1(t, n);
                        if (o.every(e => null == e)) return o4(e, r);
                        let i = o.find(o2);
                        if (null != i) throw i;
                        return Promise.all(o).then(t => o4(e, t.map((e, t) => void 0 === e ? r[t] : e)))
                    },
                    dangerouslyAllowMutability: !0
                }),
                o7 = oY({
                    key: "__waitForAllSettled",
                    get: e => ({
                        get: t
                    }) => {
                        let n = o5(e),
                            [r, o] = o1(t, n);
                        return o.every(e => !f(e)) ? o3(e, r, o) : Promise.all(o.map((e, t) => f(e) ? e.then(e => {
                            r[t] = e, o[t] = void 0
                        }).catch(e => {
                            r[t] = void 0, o[t] = e
                        }) : null)).then(() => o3(e, r, o))
                    },
                    dangerouslyAllowMutability: !0
                }),
                ie = oY({
                    key: "__noWait",
                    get: e => ({
                        get: t
                    }) => {
                        try {
                            return ob.value(o0(t(e)))
                        } catch (e) {
                            return ob.value(f(e) ? oQ(e) : oJ(e))
                        }
                    },
                    dangerouslyAllowMutability: !0
                }),
                {
                    RecoilLoadable: it
                } = E,
                {
                    DefaultValue: ir
                } = Z,
                {
                    RecoilRoot: io,
                    useRecoilStoreID: ii
                } = nl,
                {
                    isRecoilValue: ia
                } = B,
                {
                    retentionZone: is
                } = ey,
                {
                    freshSnapshot: il
                } = tO,
                {
                    useRecoilState: iu,
                    useRecoilState_TRANSITION_SUPPORT_UNSTABLE: ic,
                    useRecoilStateLoadable: id,
                    useRecoilValue: ih,
                    useRecoilValue_TRANSITION_SUPPORT_UNSTABLE: ip,
                    useRecoilValueLoadable: iv,
                    useRecoilValueLoadable_TRANSITION_SUPPORT_UNSTABLE: im,
                    useResetRecoilState: iy,
                    useSetRecoilState: ig
                } = {
                    recoilComponentGetRecoilValueCount_FOR_TESTING: {
                        current: 0
                    },
                    useRecoilInterface: function() {
                        let e = nb(),
                            t = nC(),
                            [, n] = nz([]),
                            r = nB(new Set);
                        r.current = new Set;
                        let o = nB(new Set),
                            i = nB(new Map),
                            a = nP(e => {
                                let t = i.current.get(e);
                                t && (t.release(), i.current.delete(e))
                            }, [i]),
                            s = nP((e, t) => {
                                i.current.has(t) && n([])
                            }, []);
                        return nD(() => {
                            let n = t.current;
                            er(r.current, o.current).forEach(t => {
                                if (i.current.has(t)) {
                                    z(`Double subscription to RecoilValue "${t}"`);
                                    return
                                }
                                let r = nO(n, new nI(t), e => s(e, t), e);
                                i.current.set(t, r);
                                let o = n.getState();
                                o.nextTree ? n.getState().queuedComponentCallbacks_DEPRECATED.push(() => {
                                    s(n.getState(), t)
                                }) : s(n.getState(), t)
                            }), er(o.current, r.current).forEach(e => {
                                a(e)
                            }), o.current = r.current
                        }), nD(() => {
                            let n = i.current;
                            return er(r.current, new Set(n.keys())).forEach(r => {
                                let o = nO(t.current, new nI(r), e => s(e, r), e);
                                n.set(r, o)
                            }), () => n.forEach((e, t) => a(t))
                        }, [e, t, a, s]), nU(() => {
                            function e(e) {
                                return n => {
                                    nV(t.current, e, n)
                                }
                            }

                            function n(e) {
                                var n;
                                r.current.has(e.key) || (r.current = nF(r.current, e.key));
                                let o = t.current.getState();
                                return nx(t.current, e, nA().early && null !== (n = o.nextTree) && void 0 !== n ? n : o.currentTree)
                            }

                            function o(e) {
                                let r = n(e);
                                return nj(r, e, t)
                            }
                            return {
                                getRecoilValue: o,
                                getRecoilValueLoadable: n,
                                getRecoilState: function(t) {
                                    return [o(t), e(t)]
                                },
                                getRecoilStateLoadable: function(t) {
                                    return [n(t), e(t)]
                                },
                                getSetRecoilState: e,
                                getResetRecoilState: function(e) {
                                    return () => nV(t.current, e, nR)
                                }
                            }
                        }, [r, t])
                    },
                    useRecoilState: function(e) {
                        return [nY(e), nZ(e)]
                    },
                    useRecoilStateLoadable: function(e) {
                        return [nK(e), nZ(e)]
                    },
                    useRecoilValue: nY,
                    useRecoilValueLoadable: nK,
                    useResetRecoilState: function(e) {
                        let t = nC();
                        return nP(() => {
                            nV(t.current, e, nR)
                        }, [t, e])
                    },
                    useSetRecoilState: nZ,
                    useSetUnvalidatedAtomValues: function() {
                        let e = nC();
                        return (t, n = {}) => {
                            nw(() => {
                                e.current.addTransactionMetadata(n), t.forEach((t, n) => nM(e.current, new nI(n), t))
                            })
                        }
                    },
                    useRecoilValueLoadable_TRANSITION_SUPPORT_UNSTABLE: nX,
                    useRecoilValue_TRANSITION_SUPPORT_UNSTABLE: nJ,
                    useRecoilState_TRANSITION_SUPPORT_UNSTABLE: function(e) {
                        return [nJ(e), nZ(e)]
                    }
                },
                {
                    useGotoRecoilSnapshot: iS,
                    useRecoilSnapshot: i_,
                    useRecoilTransactionObserver: ib
                } = ru,
                {
                    useRecoilCallback: iw
                } = rz,
                {
                    noWait: iR,
                    waitForAll: iT,
                    waitForAllSettled: iA,
                    waitForAny: iE,
                    waitForNone: ik
                } = {
                    waitForNone: o9,
                    waitForAny: o6,
                    waitForAll: o8,
                    waitForAllSettled: o7,
                    noWait: ie
                };
            var iN = {
                DefaultValue: ir,
                isRecoilValue: ia,
                RecoilLoadable: it,
                RecoilEnv: k,
                RecoilRoot: io,
                useRecoilStoreID: ii,
                useRecoilBridgeAcrossReactRoots_UNSTABLE: function() {
                    "MUTABLE_SOURCE" === rf().mode && console.warn("Warning: There are known issues using useRecoilBridgeAcrossReactRoots() in recoil_mutable_source rendering mode.  Please consider upgrading to recoil_sync_external_store mode.");
                    let e = rp().current;
                    return rv(() => function({
                        children: t
                    }) {
                        return l.createElement(rh, {
                            store_INTERNAL: e
                        }, t)
                    }, [e])
                },
                atom: oz,
                selector: ob,
                atomFamily: function(e) {
                    var t, n;
                    let r = oW({
                        equality: null !== (t = null === (n = e.cachePolicyForParams_UNSTABLE) || void 0 === n ? void 0 : n.equality) && void 0 !== t ? t : "value",
                        eviction: "keep-all"
                    });
                    return t => {
                        var n, o;
                        let i = r.get(t);
                        if (null != i) return i;
                        let {
                            cachePolicyForParams_UNSTABLE: a,
                            ...s
                        } = e, l = "default" in e ? e.default : new Promise(() => {}), u = oz({ ...s,
                            key: `${e.key}__${null!==(n=r2(t))&&void 0!==n?n:"void"}`,
                            default: "function" == typeof l ? l(t) : l,
                            retainedBy_UNSTABLE: "function" == typeof e.retainedBy_UNSTABLE ? e.retainedBy_UNSTABLE(t) : e.retainedBy_UNSTABLE,
                            effects: "function" == typeof e.effects ? e.effects(t) : "function" == typeof e.effects_UNSTABLE ? e.effects_UNSTABLE(t) : null !== (o = e.effects) && void 0 !== o ? o : e.effects_UNSTABLE
                        });
                        return r.set(t, u), oH(u.key, () => {
                            r.delete(t)
                        }), u
                    }
                },
                selectorFamily: oY,
                constSelector: function(e) {
                    return oZ(e)
                },
                errorSelector: function(e) {
                    return oX(e)
                },
                readOnlySelector: function(e) {
                    return e
                },
                noWait: iR,
                waitForNone: ik,
                waitForAny: iE,
                waitForAll: iT,
                waitForAllSettled: iA,
                useRecoilValue: ih,
                useRecoilValueLoadable: iv,
                useRecoilState: iu,
                useRecoilStateLoadable: id,
                useSetRecoilState: ig,
                useResetRecoilState: iy,
                useGetRecoilValueInfo_UNSTABLE: function() {
                    let e = rd();
                    return ({
                        key: t
                    }) => rc(e.current, e.current.getState().currentTree, t)
                },
                useRecoilRefresher_UNSTABLE: function(e) {
                    let t = rF();
                    return rj(() => {
                        let n = t.current;
                        r$(n, e)
                    }, [e, t])
                },
                useRecoilValueLoadable_TRANSITION_SUPPORT_UNSTABLE: im,
                useRecoilValue_TRANSITION_SUPPORT_UNSTABLE: ip,
                useRecoilState_TRANSITION_SUPPORT_UNSTABLE: ic,
                useRecoilCallback: iw,
                useRecoilTransaction_UNSTABLE: function(e, t) {
                    let n = rW();
                    return rH(() => (...t) => {
                        let r = rG(n.current);
                        r(n => {
                            e(n)(...t)
                        })
                    }, null != t ? [...t, n] : void 0)
                },
                useGotoRecoilSnapshot: iS,
                useRecoilSnapshot: i_,
                useRecoilTransactionObserver_UNSTABLE: ib,
                snapshot_UNSTABLE: il,
                useRetain: n_,
                retentionZone: is
            };
            iN.DefaultValue, iN.isRecoilValue, iN.RecoilLoadable, iN.RecoilEnv;
            var iC = iN.RecoilRoot;
            iN.useRecoilStoreID, iN.useRecoilBridgeAcrossReactRoots_UNSTABLE;
            var iL = iN.atom;
            iN.selector, iN.atomFamily, iN.selectorFamily, iN.constSelector, iN.errorSelector, iN.readOnlySelector, iN.noWait, iN.waitForNone, iN.waitForAny, iN.waitForAll, iN.waitForAllSettled, iN.useRecoilValue, iN.useRecoilValueLoadable;
            var iI = iN.useRecoilState;
            iN.useRecoilStateLoadable, iN.useSetRecoilState, iN.useResetRecoilState, iN.useGetRecoilValueInfo_UNSTABLE, iN.useRecoilRefresher_UNSTABLE, iN.useRecoilValueLoadable_TRANSITION_SUPPORT_UNSTABLE, iN.useRecoilValue_TRANSITION_SUPPORT_UNSTABLE, iN.useRecoilState_TRANSITION_SUPPORT_UNSTABLE, iN.useRecoilCallback, iN.useRecoilTransaction_UNSTABLE, iN.useGotoRecoilSnapshot, iN.useRecoilSnapshot, iN.useRecoilTransactionObserver_UNSTABLE, iN.snapshot_UNSTABLE, iN.useRetain, iN.retentionZone
        },
        6774: function(e) {
            e.exports = function(e, t, n, r) {
                var o = n ? n.call(r, e, t) : void 0;
                if (void 0 !== o) return !!o;
                if (e === t) return !0;
                if ("object" != typeof e || !e || "object" != typeof t || !t) return !1;
                var i = Object.keys(e),
                    a = Object.keys(t);
                if (i.length !== a.length) return !1;
                for (var s = Object.prototype.hasOwnProperty.bind(t), l = 0; l < i.length; l++) {
                    var u = i[l];
                    if (!s(u)) return !1;
                    var c = e[u],
                        d = t[u];
                    if (!1 === (o = n ? n.call(r, c, d, u) : void 0) || void 0 === o && c !== d) return !1
                }
                return !0
            }
        },
        508: function(e, t, n) {
            "use strict";
            n.d(t, {
                LC: function() {
                    return e5
                },
                vJ: function() {
                    return td
                },
                iv: function() {
                    return ts
                },
                ZP: function() {
                    return tu
                },
                F4: function() {
                    return tf
                }
            });
            var r = function() {
                return (r = Object.assign || function(e) {
                    for (var t, n = 1, r = arguments.length; n < r; n++)
                        for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                    return e
                }).apply(this, arguments)
            };

            function o(e, t, n) {
                if (n || 2 == arguments.length)
                    for (var r, o = 0, i = t.length; o < i; o++) !r && o in t || (r || (r = Array.prototype.slice.call(t, 0, o)), r[o] = t[o]);
                return e.concat(r || Array.prototype.slice.call(t))
            }
            "function" == typeof SuppressedError && SuppressedError;
            var i = n(7294),
                a = n(6774),
                s = n.n(a),
                l = "-ms-",
                u = "-moz-",
                c = "-webkit-",
                d = "comm",
                f = "rule",
                h = "decl",
                p = "@keyframes",
                v = Math.abs,
                m = String.fromCharCode,
                y = Object.assign;

            function g(e, t) {
                return (e = t.exec(e)) ? e[0] : e
            }

            function S(e, t, n) {
                return e.replace(t, n)
            }

            function _(e, t) {
                return e.indexOf(t)
            }

            function b(e, t) {
                return 0 | e.charCodeAt(t)
            }

            function w(e, t, n) {
                return e.slice(t, n)
            }

            function R(e) {
                return e.length
            }

            function T(e, t) {
                return t.push(e), e
            }

            function A(e, t) {
                return e.filter(function(e) {
                    return !g(e, t)
                })
            }
            var E = 1,
                k = 1,
                N = 0,
                C = 0,
                L = 0,
                I = "";

            function x(e, t, n, r, o, i, a, s) {
                return {
                    value: e,
                    root: t,
                    parent: n,
                    type: r,
                    props: o,
                    children: i,
                    line: E,
                    column: k,
                    length: a,
                    return: "",
                    siblings: s
                }
            }

            function V(e, t) {
                return y(x("", null, null, "", null, null, 0, e.siblings), e, {
                    length: -e.length
                }, t)
            }

            function M(e) {
                for (; e.root;) e = V(e.root, {
                    children: [e]
                });
                T(e, e.siblings)
            }

            function O() {
                return L = C < N ? b(I, C++) : 0, k++, 10 === L && (k = 1, E++), L
            }

            function P() {
                return b(I, C)
            }

            function D(e) {
                switch (e) {
                    case 0:
                    case 9:
                    case 10:
                    case 13:
                    case 32:
                        return 5;
                    case 33:
                    case 43:
                    case 44:
                    case 47:
                    case 62:
                    case 64:
                    case 126:
                    case 59:
                    case 123:
                    case 125:
                        return 4;
                    case 58:
                        return 3;
                    case 34:
                    case 39:
                    case 40:
                    case 91:
                        return 2;
                    case 41:
                    case 93:
                        return 1
                }
                return 0
            }

            function U(e) {
                var t, n;
                return (t = C - 1, n = function e(t) {
                    for (; O();) switch (L) {
                        case t:
                            return C;
                        case 34:
                        case 39:
                            34 !== t && 39 !== t && e(L);
                            break;
                        case 40:
                            41 === t && e(t);
                            break;
                        case 92:
                            O()
                    }
                    return C
                }(91 === e ? e + 2 : 40 === e ? e + 1 : e), w(I, t, n)).trim()
            }

            function B(e, t) {
                for (var n = "", r = 0; r < e.length; r++) n += t(e[r], r, e, t) || "";
                return n
            }

            function z(e, t, n, r) {
                switch (e.type) {
                    case "@layer":
                        if (e.children.length) break;
                    case "@import":
                    case h:
                        return e.return = e.return || e.value;
                    case d:
                        return "";
                    case p:
                        return e.return = e.value + "{" + B(e.children, r) + "}";
                    case f:
                        if (!R(e.value = e.props.join(","))) return ""
                }
                return R(n = B(e.children, r)) ? e.return = e.value + "{" + n + "}" : ""
            }

            function F(e, t, n, r) {
                if (e.length > -1 && !e.return) switch (e.type) {
                    case h:
                        e.return = function e(t, n, r) {
                            var o;
                            switch (o = n, 45 ^ b(t, 0) ? (((o << 2 ^ b(t, 0)) << 2 ^ b(t, 1)) << 2 ^ b(t, 2)) << 2 ^ b(t, 3) : 0) {
                                case 5103:
                                    return c + "print-" + t + t;
                                case 5737:
                                case 4201:
                                case 3177:
                                case 3433:
                                case 1641:
                                case 4457:
                                case 2921:
                                case 5572:
                                case 6356:
                                case 5844:
                                case 3191:
                                case 6645:
                                case 3005:
                                case 6391:
                                case 5879:
                                case 5623:
                                case 6135:
                                case 4599:
                                case 4855:
                                case 4215:
                                case 6389:
                                case 5109:
                                case 5365:
                                case 5621:
                                case 3829:
                                    return c + t + t;
                                case 4789:
                                    return u + t + t;
                                case 5349:
                                case 4246:
                                case 4810:
                                case 6968:
                                case 2756:
                                    return c + t + u + t + l + t + t;
                                case 5936:
                                    switch (b(t, n + 11)) {
                                        case 114:
                                            return c + t + l + S(t, /[svh]\w+-[tblr]{2}/, "tb") + t;
                                        case 108:
                                            return c + t + l + S(t, /[svh]\w+-[tblr]{2}/, "tb-rl") + t;
                                        case 45:
                                            return c + t + l + S(t, /[svh]\w+-[tblr]{2}/, "lr") + t
                                    }
                                case 6828:
                                case 4268:
                                case 2903:
                                    return c + t + l + t + t;
                                case 6165:
                                    return c + t + l + "flex-" + t + t;
                                case 5187:
                                    return c + t + S(t, /(\w+).+(:[^]+)/, c + "box-$1$2" + l + "flex-$1$2") + t;
                                case 5443:
                                    return c + t + l + "flex-item-" + S(t, /flex-|-self/g, "") + (g(t, /flex-|baseline/) ? "" : l + "grid-row-" + S(t, /flex-|-self/g, "")) + t;
                                case 4675:
                                    return c + t + l + "flex-line-pack" + S(t, /align-content|flex-|-self/g, "") + t;
                                case 5548:
                                    return c + t + l + S(t, "shrink", "negative") + t;
                                case 5292:
                                    return c + t + l + S(t, "basis", "preferred-size") + t;
                                case 6060:
                                    return c + "box-" + S(t, "-grow", "") + c + t + l + S(t, "grow", "positive") + t;
                                case 4554:
                                    return c + S(t, /([^-])(transform)/g, "$1" + c + "$2") + t;
                                case 6187:
                                    return S(S(S(t, /(zoom-|grab)/, c + "$1"), /(image-set)/, c + "$1"), t, "") + t;
                                case 5495:
                                case 3959:
                                    return S(t, /(image-set\([^]*)/, c + "$1$`$1");
                                case 4968:
                                    return S(S(t, /(.+:)(flex-)?(.*)/, c + "box-pack:$3" + l + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + c + t + t;
                                case 4200:
                                    if (!g(t, /flex-|baseline/)) return l + "grid-column-align" + w(t, n) + t;
                                    break;
                                case 2592:
                                case 3360:
                                    return l + S(t, "template-", "") + t;
                                case 4384:
                                case 3616:
                                    if (r && r.some(function(e, t) {
                                            return n = t, g(e.props, /grid-\w+-end/)
                                        })) return ~_(t + (r = r[n].value), "span") ? t : l + S(t, "-start", "") + t + l + "grid-row-span:" + (~_(r, "span") ? g(r, /\d+/) : +g(r, /\d+/) - +g(t, /\d+/)) + ";";
                                    return l + S(t, "-start", "") + t;
                                case 4896:
                                case 4128:
                                    return r && r.some(function(e) {
                                        return g(e.props, /grid-\w+-start/)
                                    }) ? t : l + S(S(t, "-end", "-span"), "span ", "") + t;
                                case 4095:
                                case 3583:
                                case 4068:
                                case 2532:
                                    return S(t, /(.+)-inline(.+)/, c + "$1$2") + t;
                                case 8116:
                                case 7059:
                                case 5753:
                                case 5535:
                                case 5445:
                                case 5701:
                                case 4933:
                                case 4677:
                                case 5533:
                                case 5789:
                                case 5021:
                                case 4765:
                                    if (R(t) - 1 - n > 6) switch (b(t, n + 1)) {
                                        case 109:
                                            if (45 !== b(t, n + 4)) break;
                                        case 102:
                                            return S(t, /(.+:)(.+)-([^]+)/, "$1" + c + "$2-$3$1" + u + (108 == b(t, n + 3) ? "$3" : "$2-$3")) + t;
                                        case 115:
                                            return ~_(t, "stretch") ? e(S(t, "stretch", "fill-available"), n, r) + t : t
                                    }
                                    break;
                                case 5152:
                                case 5920:
                                    return S(t, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(e, n, r, o, i, a, s) {
                                        return l + n + ":" + r + s + (o ? l + n + "-span:" + (i ? a : +a - +r) + s : "") + t
                                    });
                                case 4949:
                                    if (121 === b(t, n + 6)) return S(t, ":", ":" + c) + t;
                                    break;
                                case 6444:
                                    switch (b(t, 45 === b(t, 14) ? 18 : 11)) {
                                        case 120:
                                            return S(t, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + c + (45 === b(t, 14) ? "inline-" : "") + "box$3$1" + c + "$2$3$1" + l + "$2box$3") + t;
                                        case 100:
                                            return S(t, ":", ":" + l) + t
                                    }
                                    break;
                                case 5719:
                                case 2647:
                                case 2135:
                                case 3927:
                                case 2391:
                                    return S(t, "scroll-", "scroll-snap-") + t
                            }
                            return t
                        }(e.value, e.length, n);
                        return;
                    case p:
                        return B([V(e, {
                            value: S(e.value, "@", "@" + c)
                        })], r);
                    case f:
                        if (e.length) return (n = e.props).map(function(t) {
                            switch (g(t, r = /(::plac\w+|:read-\w+)/)) {
                                case ":read-only":
                                case ":read-write":
                                    M(V(e, {
                                        props: [S(t, /:(read-\w+)/, ":" + u + "$1")]
                                    })), M(V(e, {
                                        props: [t]
                                    })), y(e, {
                                        props: A(n, r)
                                    });
                                    break;
                                case "::placeholder":
                                    M(V(e, {
                                        props: [S(t, /:(plac\w+)/, ":" + c + "input-$1")]
                                    })), M(V(e, {
                                        props: [S(t, /:(plac\w+)/, ":" + u + "$1")]
                                    })), M(V(e, {
                                        props: [S(t, /:(plac\w+)/, l + "input-$1")]
                                    })), M(V(e, {
                                        props: [t]
                                    })), y(e, {
                                        props: A(n, r)
                                    })
                            }
                            return ""
                        }).join("")
                }
            }

            function $(e, t, n, r, o, i, a, s, l, u, c, d) {
                for (var h = o - 1, p = 0 === o ? i : [""], m = p.length, y = 0, g = 0, _ = 0; y < r; ++y)
                    for (var b = 0, R = w(e, h + 1, h = v(g = a[y])), T = e; b < m; ++b)(T = (g > 0 ? p[b] + " " + R : S(R, /&\f/g, p[b])).trim()) && (l[_++] = T);
                return x(e, t, n, 0 === o ? f : s, l, u, c, d)
            }

            function j(e, t, n, r, o) {
                return x(e, t, n, h, w(e, 0, r), w(e, r + 1, -1), r, o)
            }
            var G = {
                    animationIterationCount: 1,
                    aspectRatio: 1,
                    borderImageOutset: 1,
                    borderImageSlice: 1,
                    borderImageWidth: 1,
                    boxFlex: 1,
                    boxFlexGroup: 1,
                    boxOrdinalGroup: 1,
                    columnCount: 1,
                    columns: 1,
                    flex: 1,
                    flexGrow: 1,
                    flexPositive: 1,
                    flexShrink: 1,
                    flexNegative: 1,
                    flexOrder: 1,
                    gridRow: 1,
                    gridRowEnd: 1,
                    gridRowSpan: 1,
                    gridRowStart: 1,
                    gridColumn: 1,
                    gridColumnEnd: 1,
                    gridColumnSpan: 1,
                    gridColumnStart: 1,
                    msGridRow: 1,
                    msGridRowSpan: 1,
                    msGridColumn: 1,
                    msGridColumnSpan: 1,
                    fontWeight: 1,
                    lineHeight: 1,
                    opacity: 1,
                    order: 1,
                    orphans: 1,
                    tabSize: 1,
                    widows: 1,
                    zIndex: 1,
                    zoom: 1,
                    WebkitLineClamp: 1,
                    fillOpacity: 1,
                    floodOpacity: 1,
                    stopOpacity: 1,
                    strokeDasharray: 1,
                    strokeDashoffset: 1,
                    strokeMiterlimit: 1,
                    strokeOpacity: 1,
                    strokeWidth: 1
                },
                W = n(3454),
                H = void 0 !== W && void 0 !== W.env && (W.env.REACT_APP_SC_ATTR || W.env.SC_ATTR) || "data-styled",
                q = "undefined" != typeof window && "HTMLElement" in window,
                K = !!("boolean" == typeof SC_DISABLE_SPEEDY ? SC_DISABLE_SPEEDY : void 0 !== W && void 0 !== W.env && void 0 !== W.env.REACT_APP_SC_DISABLE_SPEEDY && "" !== W.env.REACT_APP_SC_DISABLE_SPEEDY ? "false" !== W.env.REACT_APP_SC_DISABLE_SPEEDY && W.env.REACT_APP_SC_DISABLE_SPEEDY : void 0 !== W && void 0 !== W.env && void 0 !== W.env.SC_DISABLE_SPEEDY && "" !== W.env.SC_DISABLE_SPEEDY && "false" !== W.env.SC_DISABLE_SPEEDY && W.env.SC_DISABLE_SPEEDY),
                Y = {},
                Z = Object.freeze([]),
                X = Object.freeze({});

            function J(e, t, n) {
                return void 0 === n && (n = X), e.theme !== n.theme && e.theme || t || n.theme
            }
            var Q = new Set(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "base", "bdi", "bdo", "big", "blockquote", "body", "br", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "keygen", "label", "legend", "li", "link", "main", "map", "mark", "menu", "menuitem", "meta", "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output", "p", "param", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "script", "section", "select", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "u", "ul", "use", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "text", "tspan"]),
                ee = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,
                et = /(^-|-$)/g;

            function en(e) {
                return e.replace(ee, "-").replace(et, "")
            }
            var er = /(a)(d)/gi,
                eo = function(e) {
                    return String.fromCharCode(e + (e > 25 ? 39 : 97))
                };

            function ei(e) {
                var t, n = "";
                for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = eo(t % 52) + n;
                return (eo(t % 52) + n).replace(er, "$1-$2")
            }
            var ea, es = function(e, t) {
                    for (var n = t.length; n;) e = 33 * e ^ t.charCodeAt(--n);
                    return e
                },
                el = function(e) {
                    return es(5381, e)
                };

            function eu(e) {
                return ei(el(e) >>> 0)
            }

            function ec(e) {
                return "string" == typeof e
            }
            var ed = "function" == typeof Symbol && Symbol.for,
                ef = ed ? Symbol.for("react.memo") : 60115,
                eh = ed ? Symbol.for("react.forward_ref") : 60112,
                ep = {
                    childContextTypes: !0,
                    contextType: !0,
                    contextTypes: !0,
                    defaultProps: !0,
                    displayName: !0,
                    getDefaultProps: !0,
                    getDerivedStateFromError: !0,
                    getDerivedStateFromProps: !0,
                    mixins: !0,
                    propTypes: !0,
                    type: !0
                },
                ev = {
                    name: !0,
                    length: !0,
                    prototype: !0,
                    caller: !0,
                    callee: !0,
                    arguments: !0,
                    arity: !0
                },
                em = {
                    $$typeof: !0,
                    compare: !0,
                    defaultProps: !0,
                    displayName: !0,
                    propTypes: !0,
                    type: !0
                },
                ey = ((ea = {})[eh] = {
                    $$typeof: !0,
                    render: !0,
                    defaultProps: !0,
                    displayName: !0,
                    propTypes: !0
                }, ea[ef] = em, ea);

            function eg(e) {
                return ("type" in e && e.type.$$typeof) === ef ? em : "$$typeof" in e ? ey[e.$$typeof] : ep
            }
            var eS = Object.defineProperty,
                e_ = Object.getOwnPropertyNames,
                eb = Object.getOwnPropertySymbols,
                ew = Object.getOwnPropertyDescriptor,
                eR = Object.getPrototypeOf,
                eT = Object.prototype;

            function eA(e) {
                return "function" == typeof e
            }

            function eE(e) {
                return "object" == typeof e && "styledComponentId" in e
            }

            function ek(e, t) {
                return e && t ? "".concat(e, " ").concat(t) : e || t || ""
            }

            function eN(e, t) {
                if (0 === e.length) return "";
                for (var n = e[0], r = 1; r < e.length; r++) n += t ? t + e[r] : e[r];
                return n
            }

            function eC(e) {
                return null !== e && "object" == typeof e && e.constructor.name === Object.name && !("props" in e && e.$$typeof)
            }

            function eL(e, t) {
                Object.defineProperty(e, "toString", {
                    value: t
                })
            }

            function eI(e) {
                for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
                return Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(e, " for more information.").concat(t.length > 0 ? " Args: ".concat(t.join(", ")) : ""))
            }
            var ex = function() {
                    function e(e) {
                        this.groupSizes = new Uint32Array(512), this.length = 512, this.tag = e
                    }
                    return e.prototype.indexOfGroup = function(e) {
                        for (var t = 0, n = 0; n < e; n++) t += this.groupSizes[n];
                        return t
                    }, e.prototype.insertRules = function(e, t) {
                        if (e >= this.groupSizes.length) {
                            for (var n = this.groupSizes, r = n.length, o = r; e >= o;)
                                if ((o <<= 1) < 0) throw eI(16, "".concat(e));
                            this.groupSizes = new Uint32Array(o), this.groupSizes.set(n), this.length = o;
                            for (var i = r; i < o; i++) this.groupSizes[i] = 0
                        }
                        for (var a = this.indexOfGroup(e + 1), s = (i = 0, t.length); i < s; i++) this.tag.insertRule(a, t[i]) && (this.groupSizes[e]++, a++)
                    }, e.prototype.clearGroup = function(e) {
                        if (e < this.length) {
                            var t = this.groupSizes[e],
                                n = this.indexOfGroup(e),
                                r = n + t;
                            this.groupSizes[e] = 0;
                            for (var o = n; o < r; o++) this.tag.deleteRule(n)
                        }
                    }, e.prototype.getGroup = function(e) {
                        var t = "";
                        if (e >= this.length || 0 === this.groupSizes[e]) return t;
                        for (var n = this.groupSizes[e], r = this.indexOfGroup(e), o = r + n, i = r; i < o; i++) t += "".concat(this.tag.getRule(i)).concat("/*!sc*/\n");
                        return t
                    }, e
                }(),
                eV = new Map,
                eM = new Map,
                eO = 1,
                eP = function(e) {
                    if (eV.has(e)) return eV.get(e);
                    for (; eM.has(eO);) eO++;
                    var t = eO++;
                    return eV.set(e, t), eM.set(t, e), t
                },
                eD = function(e, t) {
                    eV.set(e, t), eM.set(t, e)
                },
                eU = "style[".concat(H, "][").concat("data-styled-version", '="').concat("6.0.1", '"]'),
                eB = new RegExp("^".concat(H, '\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),
                ez = function(e, t, n) {
                    for (var r, o = n.split(","), i = 0, a = o.length; i < a; i++)(r = o[i]) && e.registerName(t, r)
                },
                eF = function(e, t) {
                    for (var n, r = (null !== (n = t.textContent) && void 0 !== n ? n : "").split("/*!sc*/\n"), o = [], i = 0, a = r.length; i < a; i++) {
                        var s = r[i].trim();
                        if (s) {
                            var l = s.match(eB);
                            if (l) {
                                var u = 0 | parseInt(l[1], 10),
                                    c = l[2];
                                0 !== u && (eD(c, u), ez(e, c, l[3]), e.getTag().insertRules(u, o)), o.length = 0
                            } else o.push(s)
                        }
                    }
                },
                e$ = function(e) {
                    var t = document.head,
                        r = e || t,
                        o = document.createElement("style"),
                        i = Array.from(r.querySelectorAll("style[".concat(H, "]"))).at(-1),
                        a = void 0 !== i ? i.nextSibling : null;
                    o.setAttribute(H, "active"), o.setAttribute("data-styled-version", "6.0.1");
                    var s = n.nc;
                    return s && o.setAttribute("nonce", s), r.insertBefore(o, a), o
                },
                ej = function() {
                    function e(e) {
                        this.element = e$(e), this.element.appendChild(document.createTextNode("")), this.sheet = function(e) {
                            if (e.sheet) return e.sheet;
                            for (var t = document.styleSheets, n = 0, r = t.length; n < r; n++) {
                                var o = t[n];
                                if (o.ownerNode === e) return o
                            }
                            throw eI(17)
                        }(this.element), this.length = 0
                    }
                    return e.prototype.insertRule = function(e, t) {
                        try {
                            return this.sheet.insertRule(t, e), this.length++, !0
                        } catch (e) {
                            return !1
                        }
                    }, e.prototype.deleteRule = function(e) {
                        this.sheet.deleteRule(e), this.length--
                    }, e.prototype.getRule = function(e) {
                        var t = this.sheet.cssRules[e];
                        return t && t.cssText ? t.cssText : ""
                    }, e
                }(),
                eG = function() {
                    function e(e) {
                        this.element = e$(e), this.nodes = this.element.childNodes, this.length = 0
                    }
                    return e.prototype.insertRule = function(e, t) {
                        if (e <= this.length && e >= 0) {
                            var n = document.createTextNode(t);
                            return this.element.insertBefore(n, this.nodes[e] || null), this.length++, !0
                        }
                        return !1
                    }, e.prototype.deleteRule = function(e) {
                        this.element.removeChild(this.nodes[e]), this.length--
                    }, e.prototype.getRule = function(e) {
                        return e < this.length ? this.nodes[e].textContent : ""
                    }, e
                }(),
                eW = function() {
                    function e(e) {
                        this.rules = [], this.length = 0
                    }
                    return e.prototype.insertRule = function(e, t) {
                        return e <= this.length && (this.rules.splice(e, 0, t), this.length++, !0)
                    }, e.prototype.deleteRule = function(e) {
                        this.rules.splice(e, 1), this.length--
                    }, e.prototype.getRule = function(e) {
                        return e < this.length ? this.rules[e] : ""
                    }, e
                }(),
                eH = q,
                eq = {
                    isServer: !q,
                    useCSSOMInjection: !K
                },
                eK = function() {
                    function e(e, t, n) {
                        void 0 === e && (e = X), void 0 === t && (t = {});
                        var o = this;
                        this.options = r(r({}, eq), e), this.gs = t, this.names = new Map(n), this.server = !!e.isServer, !this.server && q && eH && (eH = !1, function(e) {
                            for (var t = document.querySelectorAll(eU), n = 0, r = t.length; n < r; n++) {
                                var o = t[n];
                                o && "active" !== o.getAttribute(H) && (eF(e, o), o.parentNode && o.parentNode.removeChild(o))
                            }
                        }(this)), eL(this, function() {
                            return function(e) {
                                for (var t = e.getTag(), n = t.length, r = "", o = 0; o < n; o++)(function(n) {
                                    var o = eM.get(n);
                                    if (void 0 !== o) {
                                        var i = e.names.get(o),
                                            a = t.getGroup(n);
                                        if (void 0 !== i && 0 !== a.length) {
                                            var s = "".concat(H, ".g").concat(n, '[id="').concat(o, '"]'),
                                                l = "";
                                            void 0 !== i && i.forEach(function(e) {
                                                e.length > 0 && (l += "".concat(e, ","))
                                            }), r += "".concat(a).concat(s, '{content:"').concat(l, '"}').concat("/*!sc*/\n")
                                        }
                                    }
                                })(o);
                                return r
                            }(o)
                        })
                    }
                    return e.registerId = function(e) {
                        return eP(e)
                    }, e.prototype.reconstructWithOptions = function(t, n) {
                        return void 0 === n && (n = !0), new e(r(r({}, this.options), t), this.gs, n && this.names || void 0)
                    }, e.prototype.allocateGSInstance = function(e) {
                        return this.gs[e] = (this.gs[e] || 0) + 1
                    }, e.prototype.getTag = function() {
                        var e, t, n, r;
                        return this.tag || (this.tag = (n = (t = this.options).useCSSOMInjection, r = t.target, e = t.isServer ? new eW(r) : n ? new ej(r) : new eG(r), new ex(e)))
                    }, e.prototype.hasNameForId = function(e, t) {
                        return this.names.has(e) && this.names.get(e).has(t)
                    }, e.prototype.registerName = function(e, t) {
                        if (eP(e), this.names.has(e)) this.names.get(e).add(t);
                        else {
                            var n = new Set;
                            n.add(t), this.names.set(e, n)
                        }
                    }, e.prototype.insertRules = function(e, t, n) {
                        this.registerName(e, t), this.getTag().insertRules(eP(e), n)
                    }, e.prototype.clearNames = function(e) {
                        this.names.has(e) && this.names.get(e).clear()
                    }, e.prototype.clearRules = function(e) {
                        this.getTag().clearGroup(eP(e)), this.clearNames(e)
                    }, e.prototype.clearTag = function() {
                        this.tag = void 0
                    }, e
                }(),
                eY = /&/g,
                eZ = /^\s*\/\/.*$/gm;

            function eX(e) {
                var t, n, r, o = void 0 === e ? X : e,
                    i = o.options,
                    a = void 0 === i ? X : i,
                    s = o.plugins,
                    l = void 0 === s ? Z : s,
                    u = function(e, r, o) {
                        return o === n || o.startsWith(n) && o.endsWith(n) && o.replaceAll(n, "").length > 0 ? ".".concat(t) : e
                    },
                    c = l.slice();
                c.push(function(e) {
                    e.type === f && e.value.includes("&") && (e.props[0] = e.props[0].replace(eY, n).replace(r, u))
                }), a.prefix && c.push(F), c.push(z);
                var h = function(e, o, i, s) {
                    void 0 === o && (o = ""), void 0 === i && (i = ""), void 0 === s && (s = "&"), t = s, n = o, r = RegExp("\\".concat(n, "\\b"), "g");
                    var l, u, f, h, p, v = e.replace(eZ, ""),
                        y = (p = function e(t, n, r, o, i, a, s, l, u) {
                            for (var c, f = 0, h = 0, p = s, v = 0, y = 0, g = 0, A = 1, N = 1, V = 1, M = 0, B = "", z = i, F = a, G = o, W = B; N;) switch (g = M, M = O()) {
                                case 40:
                                    if (108 != g && 58 == b(W, p - 1)) {
                                        -1 != _(W += S(U(M), "&", "&\f"), "&\f") && (V = -1);
                                        break
                                    }
                                case 34:
                                case 39:
                                case 91:
                                    W += U(M);
                                    break;
                                case 9:
                                case 10:
                                case 13:
                                case 32:
                                    W += function(e) {
                                        for (; L = P();)
                                            if (L < 33) O();
                                            else break;
                                        return D(e) > 2 || D(L) > 3 ? "" : " "
                                    }(g);
                                    break;
                                case 92:
                                    W += function(e, t) {
                                        for (var n; --t && O() && !(L < 48) && !(L > 102) && (!(L > 57) || !(L < 65)) && (!(L > 70) || !(L < 97)););
                                        return n = C + (t < 6 && 32 == P() && 32 == O()), w(I, e, n)
                                    }(C - 1, 7);
                                    continue;
                                case 47:
                                    switch (P()) {
                                        case 42:
                                        case 47:
                                            T(x(c = function(e, t) {
                                                for (; O();)
                                                    if (e + L === 57) break;
                                                    else if (e + L === 84 && 47 === P()) break;
                                                return "/*" + w(I, t, C - 1) + "*" + m(47 === e ? e : O())
                                            }(O(), C), n, r, d, m(L), w(c, 2, -2), 0, u), u);
                                            break;
                                        default:
                                            W += "/"
                                    }
                                    break;
                                case 123 * A:
                                    l[f++] = R(W) * V;
                                case 125 * A:
                                case 59:
                                case 0:
                                    switch (M) {
                                        case 0:
                                        case 125:
                                            N = 0;
                                        case 59 + h:
                                            -1 == V && (W = S(W, /\f/g, "")), y > 0 && R(W) - p && T(y > 32 ? j(W + ";", o, r, p - 1, u) : j(S(W, " ", "") + ";", o, r, p - 2, u), u);
                                            break;
                                        case 59:
                                            W += ";";
                                        default:
                                            if (T(G = $(W, n, r, f, h, i, l, B, z = [], F = [], p, a), a), 123 === M) {
                                                if (0 === h) e(W, n, G, G, z, a, p, l, F);
                                                else switch (99 === v && 110 === b(W, 3) ? 100 : v) {
                                                    case 100:
                                                    case 108:
                                                    case 109:
                                                    case 115:
                                                        e(t, G, G, o && T($(t, G, G, 0, 0, i, l, B, i, z = [], p, F), F), i, F, p, l, o ? z : F);
                                                        break;
                                                    default:
                                                        e(W, G, G, G, [""], F, 0, l, F)
                                                }
                                            }
                                    }
                                    f = h = y = 0, A = V = 1, B = W = "", p = s;
                                    break;
                                case 58:
                                    p = 1 + R(W), y = g;
                                default:
                                    if (A < 1) {
                                        if (123 == M) --A;
                                        else if (125 == M && 0 == A++ && 125 == (L = C > 0 ? b(I, --C) : 0, k--, 10 === L && (k = 1, E--), L)) continue
                                    }
                                    switch (W += m(M), M * A) {
                                        case 38:
                                            V = h > 0 ? 1 : (W += "\f", -1);
                                            break;
                                        case 44:
                                            l[f++] = (R(W) - 1) * V, V = 1;
                                            break;
                                        case 64:
                                            45 === P() && (W += U(O())), v = P(), h = p = R(B = W += function(e) {
                                                for (; !D(P());) O();
                                                return w(I, e, C)
                                            }(C)), M++;
                                            break;
                                        case 45:
                                            45 === g && 2 == R(W) && (A = 0)
                                    }
                            }
                            return a
                        }("", null, null, null, [""], (h = f = i || o ? "".concat(i, " ").concat(o, " { ").concat(v, " }") : v, E = k = 1, N = R(I = h), C = 0, f = []), 0, [0], f), I = "", p);
                    a.namespace && (y = function e(t, n) {
                        return t.map(function(t) {
                            return "rule" === t.type && (t.value = "".concat(n, " ").concat(t.value), t.value = t.value.replaceAll(",", ",".concat(n, " ")), t.props = t.props.map(function(e) {
                                return "".concat(n, " ").concat(e)
                            })), Array.isArray(t.children) && "@keyframes" !== t.type && (t.children = e(t.children, n)), t
                        })
                    }(y, a.namespace));
                    var g = [];
                    return B(y, (u = (l = c.concat(function(e) {
                        var t;
                        !e.root && (e = e.return) && (t = e, g.push(t))
                    })).length, function(e, t, n, r) {
                        for (var o = "", i = 0; i < u; i++) o += l[i](e, t, n, r) || "";
                        return o
                    })), g
                };
                return h.hash = l.length ? l.reduce(function(e, t) {
                    return t.name || eI(15), es(e, t.name)
                }, 5381).toString() : "", h
            }
            var eJ = new eK,
                eQ = eX(),
                e0 = i.createContext({
                    shouldForwardProp: void 0,
                    styleSheet: eJ,
                    stylis: eQ
                }),
                e1 = (e0.Consumer, i.createContext(void 0));

            function e2() {
                return (0, i.useContext)(e0)
            }

            function e5(e) {
                var t = (0, i.useState)(e.stylisPlugins),
                    n = t[0],
                    r = t[1],
                    o = e2().styleSheet,
                    a = (0, i.useMemo)(function() {
                        var t = o;
                        return e.sheet ? t = e.sheet : e.target && (t = t.reconstructWithOptions({
                            target: e.target
                        }, !1)), e.disableCSSOMInjection && (t = t.reconstructWithOptions({
                            useCSSOMInjection: !1
                        })), t
                    }, [e.disableCSSOMInjection, e.sheet, e.target, o]),
                    l = (0, i.useMemo)(function() {
                        return eX({
                            options: {
                                namespace: e.namespace,
                                prefix: e.enableVendorPrefixes
                            },
                            plugins: n
                        })
                    }, [e.enableVendorPrefixes, e.namespace, n]);
                return (0, i.useEffect)(function() {
                    s()(n, e.stylisPlugins) || r(e.stylisPlugins)
                }, [e.stylisPlugins]), i.createElement(e0.Provider, {
                    value: {
                        shouldForwardProp: e.shouldForwardProp,
                        styleSheet: a,
                        stylis: l
                    }
                }, i.createElement(e1.Provider, {
                    value: l
                }, e.children))
            }
            var e4 = function() {
                function e(e, t) {
                    var n = this;
                    this.inject = function(e, t) {
                        void 0 === t && (t = eQ);
                        var r = n.name + t.hash;
                        e.hasNameForId(n.id, r) || e.insertRules(n.id, r, t(n.rules, r, "@keyframes"))
                    }, this.name = e, this.id = "sc-keyframes-".concat(e), this.rules = t, eL(this, function() {
                        throw eI(12, String(n.name))
                    })
                }
                return e.prototype.getName = function(e) {
                    return void 0 === e && (e = eQ), this.name + e.hash
                }, e
            }();

            function e3(e) {
                for (var t = "", n = 0; n < e.length; n++) {
                    var r = e[n];
                    if (1 === n && "-" === r && "-" === e[0]) return e;
                    r >= "A" && r <= "Z" ? t += "-" + r.toLowerCase() : t += r
                }
                return t.startsWith("ms-") ? "-" + t : t
            }
            var e9 = function(e) {
                    return null == e || !1 === e || "" === e
                },
                e6 = function(e) {
                    var t = [];
                    for (var n in e) {
                        var r = e[n];
                        e.hasOwnProperty(n) && !e9(r) && (Array.isArray(r) && r.isCss || eA(r) ? t.push("".concat(e3(n), ":"), r, ";") : eC(r) ? t.push.apply(t, o(o(["".concat(n, " {")], e6(r), !1), ["}"], !1)) : t.push("".concat(e3(n), ": ").concat(null == r || "boolean" == typeof r || "" === r ? "" : "number" != typeof r || 0 === r || n in G || n.startsWith("--") ? String(r).trim() : "".concat(r, "px"), ";")))
                    }
                    return t
                };

            function e8(e, t, n, r) {
                return e9(e) ? [] : eE(e) ? [".".concat(e.styledComponentId)] : eA(e) ? !eA(e) || e.prototype && e.prototype.isReactComponent || !t ? [e] : e8(e(t), t, n, r) : e instanceof e4 ? n ? (e.inject(n, r), [e.getName(r)]) : [e] : eC(e) ? e6(e) : Array.isArray(e) ? e.flatMap(function(e) {
                    return e8(e, t, n, r)
                }) : [e.toString()]
            }

            function e7(e) {
                for (var t = 0; t < e.length; t += 1) {
                    var n = e[t];
                    if (eA(n) && !eE(n)) return !1
                }
                return !0
            }
            var te = el("6.0.1"),
                tt = function() {
                    function e(e, t, n) {
                        this.rules = e, this.staticRulesId = "", this.isStatic = (void 0 === n || n.isStatic) && e7(e), this.componentId = t, this.baseHash = es(te, t), this.baseStyle = n, eK.registerId(t)
                    }
                    return e.prototype.generateAndInjectStyles = function(e, t, n) {
                        var r = this.baseStyle ? this.baseStyle.generateAndInjectStyles(e, t, n) : "";
                        if (this.isStatic && !n.hash) {
                            if (this.staticRulesId && t.hasNameForId(this.componentId, this.staticRulesId)) r = ek(r, this.staticRulesId);
                            else {
                                var o = eN(e8(this.rules, e, t, n)),
                                    i = ei(es(this.baseHash, o) >>> 0);
                                if (!t.hasNameForId(this.componentId, i)) {
                                    var a = n(o, ".".concat(i), void 0, this.componentId);
                                    t.insertRules(this.componentId, i, a)
                                }
                                r = ek(r, i), this.staticRulesId = i
                            }
                        } else {
                            for (var s = es(this.baseHash, n.hash), l = "", u = 0; u < this.rules.length; u++) {
                                var c = this.rules[u];
                                if ("string" == typeof c) l += c;
                                else if (c) {
                                    var d = eN(e8(c, e, t, n));
                                    s = es(s, d), l += d
                                }
                            }
                            if (l) {
                                var f = ei(s >>> 0);
                                t.hasNameForId(this.componentId, f) || t.insertRules(this.componentId, f, n(l, ".".concat(f), void 0, this.componentId)), r = ek(r, f)
                            }
                        }
                        return r
                    }, e
                }(),
                tn = i.createContext(void 0);
            tn.Consumer;
            var tr = {};

            function to(e, t, n) {
                var o, a, s, l, u = eE(e),
                    c = !ec(e),
                    d = t.attrs,
                    f = void 0 === d ? Z : d,
                    h = t.componentId,
                    p = void 0 === h ? (o = t.displayName, a = t.parentComponentId, tr[s = "string" != typeof o ? "sc" : en(o)] = (tr[s] || 0) + 1, l = "".concat(s, "-").concat(eu("6.0.1" + s + tr[s])), a ? "".concat(a, "-").concat(l) : l) : h,
                    v = t.displayName,
                    m = void 0 === v ? ec(e) ? "styled.".concat(e) : "Styled(".concat(e.displayName || e.name || "Component", ")") : v,
                    y = t.displayName && t.componentId ? "".concat(en(t.displayName), "-").concat(t.componentId) : t.componentId || p,
                    g = u && e.attrs ? e.attrs.concat(f).filter(Boolean) : f,
                    S = t.shouldForwardProp;
                if (u && e.shouldForwardProp) {
                    var _ = e.shouldForwardProp;
                    if (t.shouldForwardProp) {
                        var b = t.shouldForwardProp;
                        S = function(e, t) {
                            return _(e, t) && b(e, t)
                        }
                    } else S = _
                }
                var w = new tt(n, y, u ? e.componentStyle : void 0);

                function R(e, t) {
                    return function(e, t, n, o) {
                        var a, s = e.attrs,
                            l = e.componentStyle,
                            u = e.defaultProps,
                            c = e.foldedComponentIds,
                            d = e.styledComponentId,
                            f = e.target,
                            h = i.useContext(tn),
                            p = e2(),
                            v = e.shouldForwardProp || p.shouldForwardProp,
                            m = function(e, t, n) {
                                for (var o, i = r(r({}, t), {
                                        className: void 0,
                                        theme: n
                                    }), a = 0; a < e.length; a += 1) {
                                    var s = eA(o = e[a]) ? o(i) : o;
                                    for (var l in s) i[l] = "className" === l ? ek(i[l], s[l]) : "style" === l ? r(r({}, i[l]), s[l]) : s[l]
                                }
                                return t.className && (i.className = ek(i.className, t.className)), i
                            }(s, t, J(t, h, u) || X),
                            y = m.as || f,
                            g = {};
                        for (var S in m) void 0 === m[S] || "$" === S[0] || "as" === S || "theme" === S || ("forwardedAs" === S ? g.as = m.forwardedAs : v && !v(S, y) || (g[S] = m[S]));
                        var _ = (a = e2(), l.generateAndInjectStyles(m, a.styleSheet, a.stylis)),
                            b = ek(c, d);
                        return _ && (b += " " + _), m.className && (b += " " + m.className), g[ec(y) && !Q.has(y) ? "class" : "className"] = b, g.ref = n, (0, i.createElement)(y, g)
                    }(T, e, t, 0)
                }
                w.isStatic && f.length, R.displayName = m;
                var T = i.forwardRef(R);
                return T.attrs = g, T.componentStyle = w, T.displayName = m, T.shouldForwardProp = S, T.foldedComponentIds = u ? ek(e.foldedComponentIds, e.styledComponentId) : "", T.styledComponentId = y, T.target = u ? e.target : e, Object.defineProperty(T, "defaultProps", {
                    get: function() {
                        return this._foldedDefaultProps
                    },
                    set: function(t) {
                        this._foldedDefaultProps = u ? function(e) {
                            for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
                            for (var r = 0; r < t.length; r++)(function e(t, n, r) {
                                if (void 0 === r && (r = !1), !r && !eC(t) && !Array.isArray(t)) return n;
                                if (Array.isArray(n))
                                    for (var o = 0; o < n.length; o++) t[o] = e(t[o], n[o]);
                                else if (eC(n))
                                    for (var o in n) t[o] = e(t[o], n[o]);
                                return t
                            })(e, t[r], !0);
                            return e
                        }({}, e.defaultProps, t) : t
                    }
                }), eL(T, function() {
                    return ".".concat(T.styledComponentId)
                }), c && function e(t, n, r) {
                    if ("string" != typeof n) {
                        if (eT) {
                            var o = eR(n);
                            o && o !== eT && e(t, o, r)
                        }
                        var i = e_(n);
                        eb && (i = i.concat(eb(n)));
                        for (var a = eg(t), s = eg(n), l = 0; l < i.length; ++l) {
                            var u = i[l];
                            if (!(u in ev || r && r[u] || s && u in s || a && u in a)) {
                                var c = ew(n, u);
                                try {
                                    eS(t, u, c)
                                } catch (e) {}
                            }
                        }
                    }
                    return t
                }(T, e, {
                    attrs: !0,
                    componentStyle: !0,
                    displayName: !0,
                    foldedComponentIds: !0,
                    shouldForwardProp: !0,
                    styledComponentId: !0,
                    target: !0
                }), T
            }

            function ti(e, t) {
                for (var n = [e[0]], r = 0, o = t.length; r < o; r += 1) n.push(t[r], e[r + 1]);
                return n
            }
            var ta = function(e) {
                return Object.assign(e, {
                    isCss: !0
                })
            };

            function ts(e) {
                for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
                return eA(e) || eC(e) ? ta(e8(ti(Z, o([e], t, !0)))) : 0 === t.length && 1 === e.length && "string" == typeof e[0] ? e8(e) : ta(e8(ti(e, t)))
            }
            var tl = function(e) {
                    return function e(t, n, i) {
                        if (void 0 === i && (i = X), !n) throw eI(1, n);
                        var a = function(e) {
                            for (var r = [], a = 1; a < arguments.length; a++) r[a - 1] = arguments[a];
                            return t(n, i, ts.apply(void 0, o([e], r, !1)))
                        };
                        return a.attrs = function(o) {
                            return e(t, n, r(r({}, i), {
                                attrs: Array.prototype.concat(i.attrs, o).filter(Boolean)
                            }))
                        }, a.withConfig = function(o) {
                            return e(t, n, r(r({}, i), o))
                        }, a
                    }(to, e)
                },
                tu = tl;
            Q.forEach(function(e) {
                tu[e] = tl(e)
            });
            var tc = function() {
                function e(e, t) {
                    this.rules = e, this.componentId = t, this.isStatic = e7(e), eK.registerId(this.componentId + 1)
                }
                return e.prototype.createStyles = function(e, t, n, r) {
                    var o = r(eN(e8(this.rules, t, n, r)), ""),
                        i = this.componentId + e;
                    n.insertRules(i, i, o)
                }, e.prototype.removeStyles = function(e, t) {
                    t.clearRules(this.componentId + e)
                }, e.prototype.renderStyles = function(e, t, n, r) {
                    e > 2 && eK.registerId(this.componentId + e), this.removeStyles(e, n), this.createStyles(e, t, n, r)
                }, e
            }();

            function td(e) {
                for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
                var a = ts.apply(void 0, o([e], t, !1)),
                    s = "sc-global-".concat(eu(JSON.stringify(a))),
                    l = new tc(a, s),
                    u = function(e) {
                        var t = e2(),
                            n = i.useContext(tn),
                            r = i.useRef(t.styleSheet.allocateGSInstance(s)).current;
                        return t.styleSheet.server && c(r, e, t.styleSheet, n, t.stylis), (i.useInsertionEffect || i.useLayoutEffect)(function() {
                            if (!t.styleSheet.server) return c(r, e, t.styleSheet, n, t.stylis),
                                function() {
                                    return l.removeStyles(r, t.styleSheet)
                                }
                        }, [r, e, t.styleSheet, n, t.stylis]), null
                    };

                function c(e, t, n, o, i) {
                    if (l.isStatic) l.renderStyles(e, Y, n, i);
                    else {
                        var a = r(r({}, t), {
                            theme: J(t, o, u.defaultProps)
                        });
                        l.renderStyles(e, a, n, i)
                    }
                }
                return i.memo(u)
            }

            function tf(e) {
                for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
                var r = eN(ts.apply(void 0, o([e], t, !1))),
                    i = eu(r);
                return new e4(i, r)
            }! function() {
                function e() {
                    var e = this;
                    this._emitSheetCSS = function() {
                        var t = e.instance.toString(),
                            r = n.nc,
                            o = eN([r && 'nonce="'.concat(r, '"'), "".concat(H, '="true"'), "".concat("data-styled-version", '="').concat("6.0.1", '"')].filter(Boolean), " ");
                        return "<style ".concat(o, ">").concat(t, "</style>")
                    }, this.getStyleTags = function() {
                        if (e.sealed) throw eI(2);
                        return e._emitSheetCSS()
                    }, this.getStyleElement = function() {
                        if (e.sealed) throw eI(2);
                        var t, o = ((t = {})[H] = "", t["data-styled-version"] = "6.0.1", t.dangerouslySetInnerHTML = {
                                __html: e.instance.toString()
                            }, t),
                            a = n.nc;
                        return a && (o.nonce = a), [i.createElement("style", r({}, o, {
                            key: "sc-0-0"
                        }))]
                    }, this.seal = function() {
                        e.sealed = !0
                    }, this.instance = new eK({
                        isServer: !0
                    }), this.sealed = !1
                }
                e.prototype.collectStyles = function(e) {
                    if (this.sealed) throw eI(2);
                    return i.createElement(e5, {
                        sheet: this.instance
                    }, e)
                }, e.prototype.interleaveWithNodeStream = function(e) {
                    throw eI(3)
                }
            }()
        },
        2729: function(e, t, n) {
            "use strict";

            function r(e, t) {
                return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, {
                    raw: {
                        value: Object.freeze(t)
                    }
                }))
            }
            n.d(t, {
                _: function() {
                    return r
                }
            })
        }
    },
    function(e) {
        var t = function(t) {
            return e(e.s = t)
        };
        e.O(0, [774, 179], function() {
            return t(1118), t(6885)
        }), _N_E = e.O()
    }
]);