(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [134], {
        2616: function(n, e, t) {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/news", function() {
                return t(866)
            }])
        },
        8172: function(n, e, t) {
            "use strict";
            t.d(e, {
                lI: function() {
                    return o
                },
                Z: function() {
                    return c
                }
            });
            var i = t(6154);
            let r = i.Z.create({
                    baseURL: "https://api.maliyadeva.lk"
                }),
                o = async n => {
                    let {
                        data: e
                    } = n, t = await r.post("/contact", e);
                    return t
                },
                c = async n => {
                    let {
                        data: e
                    } = n, t = await r.post("/subscribe", e);
                    return t
                }
        },
        2849: function(n, e, t) {
            "use strict";
            var i = t(2729),
                r = t(5893),
                o = t(508),
                c = t(6310),
                s = t(7533),
                a = t(7536),
                l = t(7294),
                f = t(8172);

            function d() {
                let n = (0, i._)(["\n  width: 100%;\n  height: 300px;\n  display: flex;\n  justify-content: center;\n"]);
                return d = function() {
                    return n
                }, n
            }

            function p() {
                let n = (0, i._)(['\n  max-width: 1440px;\n  width: 100%;\n  margin: 0px 10px;\n  background-color: var(--primary-yellow);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  background-image: url("../images/elements/half-yellow-flower-shadow.png");\n  background-repeat: no-repeat;\n  background-size: contain;\n']);
                return p = function() {
                    return n
                }, n
            }

            function u() {
                let n = (0, i._)(["\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  margin-bottom: 25px;\n"]);
                return u = function() {
                    return n
                }, n
            }

            function x() {
                let n = (0, i._)(['\n  color: var(--white);\n  font-family: "Poppins", sans-serif;\n  font-size: 32px;\n  text-align: center;\n']);
                return x = function() {
                    return n
                }, n
            }

            function h() {
                let n = (0, i._)(['\n  color: var(--primary);\n  font-family: "Poppins", sans-serif;\n  font-size: 16px;\n  text-align: center;\n']);
                return h = function() {
                    return n
                }, n
            }

            function m() {
                let n = (0, i._)(["\n  display: flex;\n  max-width: 450px;\n  width: 100%;\n  flex-direction: row;\n  padding: 0px 10px;\n"]);
                return m = function() {
                    return n
                }, n
            }

            function g() {
                let n = (0, i._)(['\n  width: 100%;\n  height: 50px;\n  outline: none;\n  border: none;\n  background-color: var(--white);\n  font-family: "Poppins", sans-serif;\n  color: var(--black);\n  padding: 0px 10px;\n  font-size: 16px;\n']);
                return g = function() {
                    return n
                }, n
            }

            function w() {
                let n = (0, i._)(['\n  height: 50px;\n  outline: none;\n  border: none;\n  background-color: var(--secondary-yellow);\n  color: var(--white);\n  font-family: "Poppins", sans-serif;\n  padding: 0px 10px;\n  cursor: pointer;\n  font-size: 16px;\n  text-transform: uppercase;\n']);
                return w = function() {
                    return n
                }, n
            }

            function y() {
                let n = (0, i._)(["\n  color: ", ';\n  font-family: "Poppins", sans-serif;\n  margin-top: 10px;\n  font-size: 14px;\n  text-transform: uppercase;\n']);
                return y = function() {
                    return n
                }, n
            }
            let b = o.ZP.div.withConfig({
                    componentId: "sc-d13e9d5-0"
                })(d()),
                v = o.ZP.div.withConfig({
                    componentId: "sc-d13e9d5-1"
                })(p()),
                j = o.ZP.div.withConfig({
                    componentId: "sc-d13e9d5-2"
                })(u()),
                P = o.ZP.h1.withConfig({
                    componentId: "sc-d13e9d5-3"
                })(x()),
                _ = o.ZP.p.withConfig({
                    componentId: "sc-d13e9d5-4"
                })(h()),
                Z = o.ZP.div.withConfig({
                    componentId: "sc-d13e9d5-5"
                })(m()),
                I = o.ZP.input.withConfig({
                    componentId: "sc-d13e9d5-6"
                })(g()),
                C = o.ZP.button.withConfig({
                    componentId: "sc-d13e9d5-7"
                })(w()),
                k = o.ZP.p.withConfig({
                    componentId: "sc-d13e9d5-8"
                })(y(), n => "error" == n.type ? "var(--error)" : "var(--white)");
            e.Z = () => {
                let [n, e] = (0, l.useState)({}), t = c.Ry().shape({
                    email: c.Z_().required("Email is required").email("Invalid email format")
                }), {
                    register: i,
                    handleSubmit: o,
                    formState: {
                        errors: d,
                        isValid: p
                    },
                    reset: u
                } = (0, a.cI)({
                    mode: "onBlur",
                    resolver: (0, s.X)(t)
                }), x = async n => {
                    if (p) {
                        try {
                            let t = await (0, f.Z)({
                                data: n
                            });
                            200 == t.status ? (u({
                                email: ""
                            }), e({
                                type: "success",
                                message: "You are now subscribed"
                            }), await umami.track("News Subscribe")) : e({
                                type: "error",
                                message: "Error with the fetch request"
                            })
                        } catch (n) {
                            e({
                                type: "error",
                                message: "Error with the fetch request"
                            })
                        }
                        setTimeout(() => e({}), 2e3)
                    }
                };
                return (0, r.jsx)(b, {
                    children: (0, r.jsxs)(v, {
                        children: [(0, r.jsxs)(j, {
                            children: [(0, r.jsx)(P, {
                                children: "SUBSCRIBE TO DEVAN'S NEWS LETTER"
                            }), (0, r.jsx)(_, {
                                children: "GET OUR LATEST NEWS TO YOUR INBOX"
                            })]
                        }), (0, r.jsxs)(Z, {
                            children: [(0, r.jsx)(I, {
                                placeholder: "ENTER YOUR EMAIL",
                                type: "email",
                                ...i("email")
                            }), (0, r.jsx)(C, {
                                onClick: o(x),
                                children: "SUBSCRIBE"
                            })]
                        }), n.message && (0, r.jsx)(k, {
                            type: n.type,
                            children: n.message
                        }), d.email && (0, r.jsx)(k, {
                            type: "error",
                            children: d.email.message
                        })]
                    })
                })
            }
        },
        1829: function(n, e) {
            "use strict";
            e.Z = () => {
                let n = [{
                    primary: "#19253f",
                    secondary: "#283B65",
                    light: "#bfdbfe"
                }, {
                    primary: "#51141d",
                    secondary: "#9D2638",
                    light: "#fecaca"
                }, {
                    primary: "#eac23a",
                    secondary: "#ffde3f",
                    light: "#fef08a"
                }];
                return e => n[e % n.length]
            }
        },
        866: function(n, e, t) {
            "use strict";
            t.r(e), t.d(e, {
                __N_SSP: function() {
                    return nd
                },
                default: function() {
                    return np
                }
            });
            var i = t(5893),
                r = t(2363),
                o = t(3673),
                c = t(2729),
                s = t(508);

            function a() {
                let n = (0, c._)(['\n  background-image: url("../images/banners/header-banner.jpg");\n  height: 75vh;\n  background-repeat: no-repeat;\n  background-position: center;\n  background-size: cover;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n\n  @media (max-width: 1024px) {\n    height: 50vh;\n  }\n']);
                return a = function() {
                    return n
                }, n
            }

            function l() {
                let n = (0, c._)(['\n  color: var(--black);\n  text-align: center;\n  font-family: "Poppins", sans-serif;\n  font-size: 72px;\n  font-style: normal;\n  font-weight: 700;\n  line-height: normal;\n  animation: 250ms ease-out 0s 1 animatedTitle;\n  text-transform: capitalize;\n\n  @media (max-width: 1024px) {\n    font-size: 52px;\n  }\n\n  @keyframes animatedTitle {\n    0% {\n      transform: translateY(-10%);\n    }\n    100% {\n      transform: translateY(0);\n    }\n  }\n']);
                return l = function() {
                    return n
                }, n
            }
            let f = s.ZP.div.withConfig({
                    componentId: "sc-9689b927-0"
                })(a()),
                d = s.ZP.span.withConfig({
                    componentId: "sc-9689b927-1"
                })(l());
            var p = () => (0, i.jsx)(f, {
                    children: (0, i.jsx)(d, {
                        children: "NEWS"
                    })
                }),
                u = t(1829),
                x = t(1664),
                h = t.n(x),
                m = t(8567);
            t(4480), t(5928);
            var g = t(7294);

            function w() {
                let n = (0, c._)(["\n  width: 300px;\n  height: 400px;\n  background-color: var(--white);\n  border-radius: 10px;\n  cursor: pointer;\n  box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;\n  transition: all 250ms ease-in;\n\n  &:hover {\n    box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;\n  }\n\n  &:active {\n    box-shadow: none;\n  }\n"]);
                return w = function() {
                    return n
                }, n
            }

            function y() {
                let n = (0, c._)(["\n  width: 300px;\n  height: 168.75px;\n  object-fit: cover;\n  border-radius: 10px 10px 0px 0px;\n  aspect-ratio: 16 / 9;\n"]);
                return y = function() {
                    return n
                }, n
            }

            function b() {
                let n = (0, c._)(["\n  display: flex;\n  flex-direction: column;\n  padding: 10px;\n  gap: 5px;\n  height: 175px;\n"]);
                return b = function() {
                    return n
                }, n
            }

            function v() {
                let n = (0, c._)(["\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n"]);
                return v = function() {
                    return n
                }, n
            }

            function j() {
                let n = (0, c._)(["\n  display: flex;\n  flex-direction: row;\n  gap: 5px;\n"]);
                return j = function() {
                    return n
                }, n
            }

            function P() {
                let n = (0, c._)(['\n  font-family: "Poppins", sans-serif;\n  font-size: 12px;\n  font-weight: 400;\n  color: var(--secondary);\n  text-decoration: none;\n']);
                return P = function() {
                    return n
                }, n
            }

            function _() {
                let n = (0, c._)(["\n  display: flex;\n  align-items: center;\n  padding: 2px 5px;\n  border-radius: 5px;\n  background-color: ", ';\n  font-family: "Poppins", sans-serif;\n  font-size: 10px;\n  font-weight: 600;\n  color: ', ";\n  text-decoration: none;\n  text-transform: Uppercase;\n"]);
                return _ = function() {
                    return n
                }, n
            }

            function Z() {
                let n = (0, c._)(['\n  font-family: "Poppins", sans-serif;\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--black);\n  text-decoration: none;\n  text-transform: Uppercase;\n']);
                return Z = function() {
                    return n
                }, n
            }

            function I() {
                let n = (0, c._)(['\n  font-family: "Roboto", sans-serif;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--secondary);\n  font-weight: 400;\n  text-decoration: none;\n']);
                return I = function() {
                    return n
                }, n
            }

            function C() {
                let n = (0, c._)(["\n  padding: 10px;\n  display: flex;\n  flex-direction: row;\n  align-items: baseline;\n  gap: 10px;\n"]);
                return C = function() {
                    return n
                }, n
            }

            function k() {
                let n = (0, c._)(['\n  font-family: "Poppins", sans-serif;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--secondary-blue);\n  text-decoration: none;\n  text-transform: Uppercase;\n']);
                return k = function() {
                    return n
                }, n
            }

            function E() {
                let n = (0, c._)(["\n  height: 10px;\n  width: 2px;\n  background-color: var(--secondary);\n"]);
                return E = function() {
                    return n
                }, n
            }

            function z() {
                let n = (0, c._)(['\n  font-family: "Poppins", sans-serif;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--secondary);\n  text-decoration: none;\n  text-transform: Uppercase;\n']);
                return z = function() {
                    return n
                }, n
            }

            function N() {
                let n = (0, c._)(["\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin: 50px 0px 25px 0px;\n  width: 100%;\n  padding: 0px 10px;\n  flex-direction: column;\n"]);
                return N = function() {
                    return n
                }, n
            }

            function T() {
                let n = (0, c._)(["\n  max-width: 1440px;\n  width: 100%;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 300px));\n\n  @media (min-width: 1440px) {\n    grid-gap: 80px;\n  }\n\n  @media (max-width: 1440px) {\n    grid-gap: 40px;\n  }\n\n  @media (max-width: 768px) {\n    justify-content: center;\n    grid-gap: 20px;\n  }\n"]);
                return T = function() {
                    return n
                }, n
            }

            function S() {
                let n = (0, c._)(['\n  color: var(--black);\n  font-family: "Poppins", sans-serif;\n  font-size: 20px;\n  font-style: normal;\n  font-weight: 700;\n  line-height: normal;\n  width: 100%;\n  text-align: center;\n  margin: 50px 0px;\n  text-transform: uppercase;\n  text-align: center;\n']);
                return S = function() {
                    return n
                }, n
            }
            let R = n => {
                    let {
                        news: e
                    } = n, r = (0, u.Z)(), o = (0, m.$)(e.description, 250), c = (0, g.useRef)(null);
                    return (0, g.useEffect)(() => {
                        let n = async () => {
                            {
                                let n = (await Promise.all([t.e(802), t.e(990)]).then(t.bind(t, 990))).default,
                                    {
                                        ScrollTrigger: e
                                    } = await t.e(805).then(t.bind(t, 9805));
                                n.registerPlugin(e);
                                let i = c.current;
                                n.fromTo(i, {
                                    opacity: 0,
                                    y: 20
                                }, {
                                    opacity: 1,
                                    y: 0,
                                    duration: .5,
                                    scrollTrigger: {
                                        trigger: i,
                                        start: "top 100%",
                                        end: "bottom 80%",
                                        toggleActions: "play none none none"
                                    }
                                })
                            }
                        };
                        n()
                    }, []), (0, i.jsx)(h(), {
                        href: "news/".concat(e.id),
                        ref: c,
                        children: (0, i.jsxs)(U, {
                            children: [(0, i.jsx)(O, {
                                alt: "news-banner",
                                src: "https://api.maliyadeva.lk".concat(null == e ? void 0 : e.banner)
                            }), (0, i.jsxs)(A, {
                                children: [(0, i.jsxs)(B, {
                                    children: [(0, i.jsx)(L, {
                                        children: e.tags.map((n, e) => (0, i.jsx)(Y, {
                                            color: r(e),
                                            children: n
                                        }, e))
                                    }), (0, i.jsx)(W, {
                                        children: e.date
                                    })]
                                }), (0, i.jsx)(q, {
                                    children: e.title
                                }), (0, i.jsx)(X, {
                                    children: o
                                })]
                            }), (0, i.jsxs)(D, {
                                children: [(0, i.jsx)($, {
                                    children: "AUTHOR"
                                }), (0, i.jsx)(V, {}), (0, i.jsx)(M, {
                                    children: e.author
                                })]
                            })]
                        })
                    })
                },
                U = s.ZP.div.withConfig({
                    componentId: "sc-9e459875-0"
                })(w()),
                O = s.ZP.img.withConfig({
                    componentId: "sc-9e459875-1"
                })(y()),
                A = s.ZP.div.withConfig({
                    componentId: "sc-9e459875-2"
                })(b()),
                B = s.ZP.div.withConfig({
                    componentId: "sc-9e459875-3"
                })(v()),
                L = s.ZP.div.withConfig({
                    componentId: "sc-9e459875-4"
                })(j()),
                W = s.ZP.span.withConfig({
                    componentId: "sc-9e459875-5"
                })(P()),
                Y = s.ZP.div.withConfig({
                    componentId: "sc-9e459875-6"
                })(_(), n => n.color.light, n => n.color.primary),
                q = s.ZP.h1.withConfig({
                    componentId: "sc-9e459875-7"
                })(Z()),
                X = s.ZP.p.withConfig({
                    componentId: "sc-9e459875-8"
                })(I()),
                D = s.ZP.div.withConfig({
                    componentId: "sc-9e459875-9"
                })(C()),
                M = s.ZP.span.withConfig({
                    componentId: "sc-9e459875-10"
                })(k()),
                V = s.ZP.div.withConfig({
                    componentId: "sc-9e459875-11"
                })(E()),
                $ = s.ZP.span.withConfig({
                    componentId: "sc-9e459875-12"
                })(z()),
                F = s.ZP.div.withConfig({
                    componentId: "sc-9e459875-13"
                })(N()),
                G = s.ZP.div.withConfig({
                    componentId: "sc-9e459875-14"
                })(T()),
                H = s.ZP.span.withConfig({
                    componentId: "sc-9e459875-15"
                })(S());
            var J = n => {
                    let {
                        news: e
                    } = n;
                    return (0, i.jsxs)(F, {
                        children: [0 === e.length && (0, i.jsx)(H, {
                            children: "NO NEWS AVALABLE"
                        }), (0, i.jsx)(G, {
                            children: null == e ? void 0 : e.map(n => (0, i.jsx)(R, {
                                news: n
                            }, n.id))
                        })]
                    })
                },
                K = t(8766),
                Q = t(9583);

            function nn() {
                let n = (0, c._)(["\n  padding: 25px 0px;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n"]);
                return nn = function() {
                    return n
                }, n
            }

            function ne() {
                let n = (0, c._)(["\n  display: flex;\n  justify-content: center;\n"]);
                return ne = function() {
                    return n
                }, n
            }

            function nt() {
                let n = (0, c._)(['\n  outline: none;\n  border: none;\n  height: 50px;\n  width: 50px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  margin: 0 5px;\n  font-weight: 600;\n  font-family: "Poppins", sans-serif;\n  background-color: ', ";\n  color: ", ";\n  cursor: pointer;\n"]);
                return nt = function() {
                    return n
                }, n
            }

            function ni() {
                let n = (0, c._)(["\n  outline: none;\n  border: none;\n  height: 50px;\n  width: 50px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  cursor: pointer;\n"]);
                return ni = function() {
                    return n
                }, n
            }
            let nr = s.ZP.div.withConfig({
                    componentId: "sc-fce9267-0"
                })(nn()),
                no = s.ZP.div.withConfig({
                    componentId: "sc-fce9267-1"
                })(ne()),
                nc = s.ZP.button.withConfig({
                    componentId: "sc-fce9267-2"
                })(nt(), n => n.active ? "var(--black)" : "var(--primary)", n => n.active ? "var(--primary)" : "var(--black)"),
                ns = s.ZP.button.withConfig({
                    componentId: "sc-fce9267-3"
                })(ni());
            var na = () => (0, i.jsx)(nr, {
                    children: (0, i.jsxs)(no, {
                        children: [(0, i.jsx)(ns, {
                            disabled: !0,
                            children: (0, i.jsx)(Q.bUI, {})
                        }), (0, i.jsx)(nc, {
                            active: !0,
                            children: "1"
                        }), (0, i.jsx)(ns, {
                            children: (0, i.jsx)(Q.Dli, {})
                        })]
                    })
                }),
                nl = t(5588),
                nf = t(2849),
                nd = !0,
                np = n => {
                    let {
                        news: e
                    } = n;
                    return (0, i.jsxs)(i.Fragment, {
                        children: [(0, i.jsx)(nl.Z, {
                            title: "News | Maliyadeva College",
                            description: "Maliyadeva College Official Website",
                            metaLocalImage: "news"
                        }), (0, i.jsx)(r.Z, {}), (0, i.jsx)(o.Z, {}), (0, i.jsx)(p, {}), (0, i.jsx)(J, {
                            news: e
                        }), (0, i.jsx)(na, {
                            currentPage: 1,
                            totalPages: 5
                        }), (0, i.jsx)(nf.Z, {}), (0, i.jsx)(K.Z, {})]
                    })
                }
        },
        8567: function(n, e, t) {
            "use strict";
            t.d(e, {
                $: function() {
                    return i
                }
            });
            let i = (n, e) => n.length <= e ? n : n.substring(0, e - 3) + "..."
        }
    },
    function(n) {
        n.O(0, [445, 874, 996, 100, 166, 774, 888, 179], function() {
            return n(n.s = 2616)
        }), _N_E = n.O()
    }
]);