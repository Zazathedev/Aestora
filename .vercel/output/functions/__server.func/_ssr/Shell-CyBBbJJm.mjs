import { i as __toESM } from "../_runtime.mjs";
import { i as findVariant, n as collections } from "./catalog-DWoNcwWw.mjs";
import { S as useNavigate, Z as require_react, m as useRouterState, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Search, i as ShoppingBag, n as User, o as Menu, t as X } from "../_libs/lucide-react.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Shell-CyBBbJJm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var useCart = create()(persist((set, get) => ({
	lines: [],
	open: false,
	setOpen: (open) => set({ open }),
	add: (variantId, productHandle, qty = 1) => {
		const lines = get().lines.map((line) => ({ ...line }));
		const found = lines.find((line) => line.variantId === variantId);
		if (found) found.qty += qty;
		else lines.push({
			variantId,
			productHandle,
			qty
		});
		set({
			lines,
			open: true
		});
	},
	setQty: (variantId, qty) => {
		if (qty < 1) {
			set({ lines: get().lines.filter((line) => line.variantId !== variantId) });
			return;
		}
		set({ lines: get().lines.map((line) => line.variantId === variantId ? {
			...line,
			qty
		} : line) });
	},
	remove: (variantId) => set({ lines: get().lines.filter((line) => line.variantId !== variantId) })
}), {
	name: "aestora-cart",
	skipHydration: true,
	partialize: (state) => ({ lines: state.lines })
}));
function money(amount) {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		maximumFractionDigits: 0
	}).format(amount);
}
var nav = [
	{
		label: "Home",
		to: "/"
	},
	{
		label: "Outdoor Saunas",
		to: "/collections/$handle",
		params: { handle: "outdoor-saunas" }
	},
	{
		label: "Indoor Saunas",
		to: "/collections/$handle",
		params: { handle: "indoor-infrared-saunas" }
	},
	{
		label: "Cold Plunges",
		to: "/collections/$handle",
		params: { handle: "cold-plunges" }
	},
	{
		label: "Accessories",
		to: "/collections/$handle",
		params: { handle: "sauna-accessories" }
	},
	{
		label: "Our Story",
		to: "/pages/$handle",
		params: { handle: "about" }
	}
];
function Logo({ tone = "dark" }) {
	const color = tone === "light" ? "text-cream" : "text-forest";
	const sub = tone === "light" ? "text-beige" : "text-mute";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: `flex flex-col items-center leading-none ${color}`,
		"aria-label": "AESTORA ESSENTIALS, home",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-serif text-2xl tracking-logo",
				children: "AESTORA"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 font-serif text-sm tracking-brand",
				children: "ESSENTIALS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `mt-2 text-micro tracking-ui ${sub}`,
				children: "OUTDOOR WELLNESS"
			})
		]
	});
}
function Shell({ children }) {
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [term, setTerm] = (0, import_react.useState)("");
	const [socialNote, setSocialNote] = (0, import_react.useState)(false);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const cartOpen = useCart((state) => state.open);
	const setCartOpen = useCart((state) => state.setOpen);
	const count = useCart((state) => state.lines).reduce((sum, line) => sum + line.qty, 0);
	const searchId = (0, import_react.useId)();
	(0, import_react.useEffect)(() => {
		useCart.persist.rehydrate();
		setHydrated(true);
	}, []);
	(0, import_react.useEffect)(() => {
		setMenu(false);
		setSearchOpen(false);
		window.scrollTo(0, 0);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		function onKey(event) {
			if (event.key === "Escape") {
				setMenu(false);
				setSearchOpen(false);
				setCartOpen(false);
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [setCartOpen]);
	function submitSearch(event) {
		event.preventDefault();
		navigate({
			to: "/search",
			search: { q: term.trim() }
		});
		setSearchOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			className: "skip-link",
			href: "#main",
			children: "Skip to content"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-deep text-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "wrap py-2 text-center text-micro tracking-ui",
				children: "Outdoor wellness for the home · United States"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-0 z-40 border-b border-line bg-cream backdrop-blur-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex h-20 items-center justify-between px-5 lg:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "inline-flex min-h-11 min-w-11 items-center justify-center lg:hidden",
							"aria-expanded": menu,
							"aria-controls": "mobile-menu",
							onClick: () => setMenu(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { strokeWidth: 1.25 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Open menu"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden w-11 lg:block" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute left-1/2 -translate-x-1/2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "inline-flex min-h-11 min-w-11 items-center justify-center",
									"aria-expanded": searchOpen,
									"aria-controls": searchId,
									onClick: () => setSearchOpen((open) => !open),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { strokeWidth: 1.25 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sr-only",
										children: "Search"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/account",
									className: "inline-flex min-h-11 min-w-11 items-center justify-center",
									"aria-label": "Customer account",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { strokeWidth: 1.25 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "relative inline-flex min-h-11 min-w-11 items-center justify-center",
									"aria-label": hydrated ? `Cart, ${count} items` : "Cart",
									onClick: () => setCartOpen(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { strokeWidth: 1.25 }), hydrated && count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute right-1 top-1 grid min-w-4 place-items-center bg-forest px-1 text-micro text-cream",
										children: count
									}) : null]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden border-t border-line lg:block",
					"aria-label": "Primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex items-center justify-center gap-8 py-3",
						children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "params" in item && item.params ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							params: item.params,
							className: "text-micro tracking-ui text-ink hover:text-forest",
							children: item.label
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: "text-micro tracking-ui text-ink hover:text-forest",
							children: item.label
						}) }, item.label))
					})
				}),
				searchOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
					id: searchId,
					onSubmit: submitSearch,
					className: "border-t border-line bg-ivory",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "wrap flex items-center gap-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "sr-only",
								htmlFor: "site-search",
								children: "Search the collection"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "site-search",
								className: "field",
								value: term,
								onChange: (event) => setTerm(event.target.value),
								placeholder: "Search saunas, plunges, pages",
								autoFocus: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn",
								type: "submit",
								children: "Search"
							})
						]
					})
				}) : null
			]
		}),
		menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 bg-cream lg:hidden",
			id: "mobile-menu",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Menu",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-5 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 min-w-11",
					onClick: () => setMenu(false),
					"aria-label": "Close menu",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { strokeWidth: 1.25 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "px-6",
				children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "border-b border-line",
					children: "params" in item && item.params ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						params: item.params,
						className: "block py-4 font-serif text-3xl text-deep",
						children: item.label
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: "block py-4 font-serif text-3xl text-deep",
						children: item.label
					})
				}, item.label))
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {
			open: cartOpen,
			onClose: () => setCartOpen(false)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			id: "main",
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "bg-deep text-cream",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b border-white/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "wrap py-3 text-center text-micro tracking-ui text-beige",
						children: "Design preview. Catalog, prices, and photography are samples. Your Shopify products, supplier photographs, specifications, and policies replace them when the theme is installed."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { tone: "light" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xs text-sm text-beige",
							children: "Nature. Warmth. Reconnection. Premium outdoor wellness for a private sanctuary at home."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterCol, {
							title: "Shop",
							children: collections.filter((collection) => collection.handle !== "outdoor-saunas").map((collection) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/collections/$handle",
								params: { handle: collection.handle },
								children: collection.title
							}, collection.handle))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FooterCol, {
							title: "Visit",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "about" },
									children: "About us"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/collections",
									children: "Our collections"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/journal",
									children: "Journal"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "contact" },
									children: "Contact us"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "faq" },
									children: "FAQs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "installation" },
									children: "Installation guide"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "maintenance" },
									children: "Sauna maintenance"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FooterCol, {
							title: "Policies",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "shipping-policy" },
									children: "Shipping policy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "returns" },
									children: "Returns policy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "warranty" },
									children: "Warranty information"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "privacy-policy" },
									children: "Privacy policy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "terms-of-service" },
									children: "Terms of service"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-left",
									onClick: () => setSocialNote(true),
									children: "Social"
								}),
								socialNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-micro normal-case tracking-normal text-beige",
									children: "Add Instagram or other profiles in the theme settings. No profile has been supplied, so none is linked."
								}) : null
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-white/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "wrap flex flex-wrap justify-between gap-3 py-5 text-micro tracking-ui text-beige",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AESTORA ESSENTIALS · OUTDOOR WELLNESS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["© ", (/* @__PURE__ */ new Date()).getFullYear()] })]
					})
				})
			]
		})
	] });
}
function FooterCol({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-micro tracking-ui text-cedar",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4 flex flex-col items-start gap-2 text-sm text-ivory [&_a]:hover:text-white",
		children
	})] });
}
function CartDrawer({ open, onClose }) {
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex justify-end bg-deep/40",
		role: "presentation",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Cart",
			className: "flex h-full w-full max-w-md flex-col bg-cream text-ink shadow-none",
			onClick: (event) => event.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-line px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "Your cart"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 min-w-11",
					onClick: onClose,
					"aria-label": "Close cart",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { strokeWidth: 1.25 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartLines, {})]
		})
	});
}
function CartLines({ page = false }) {
	const lines = useCart((state) => state.lines);
	const setQty = useCart((state) => state.setQty);
	const remove = useCart((state) => state.remove);
	const resolved = lines.flatMap((line) => {
		const found = findVariant(line.variantId);
		return found ? [{
			...line,
			...found
		}] : [];
	});
	const total = resolved.reduce((sum, line) => sum + line.variant.price * line.qty, 0);
	if (!resolved.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: page ? "py-16" : "flex flex-1 flex-col justify-between p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-mute",
			children: "Your cart is empty."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/collections/$handle",
			params: { handle: "outdoor-saunas" },
			className: "btn mt-8 w-fit",
			children: "Explore saunas"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: page ? "" : "flex min-h-0 flex-1 flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: page ? "divide-y divide-line" : "flex-1 divide-y divide-line overflow-auto px-5",
			children: resolved.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-4 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/products/$handle",
						params: { handle: line.product.handle },
						className: "block w-24 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: line.product.images[0],
							alt: "",
							className: "aspect-portrait w-full object-cover"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/products/$handle",
								params: { handle: line.product.handle },
								className: "font-serif text-xl leading-tight",
								children: line.product.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-mute",
								children: line.variant.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "grid h-9 w-9 place-items-center border border-line",
										"aria-label": "Decrease quantity",
										onClick: () => setQty(line.variantId, line.qty - 1),
										children: "−"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums",
										children: line.qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "grid h-9 w-9 place-items-center border border-line",
										"aria-label": "Increase quantity",
										onClick: () => setQty(line.variantId, line.qty + 1),
										children: "+"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ml-auto text-micro tracking-ui text-mute",
										onClick: () => remove(line.variantId),
										children: "Remove"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "tabular-nums",
						children: money(line.variant.price * line.qty)
					})
				]
			}, line.variantId))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: page ? "mt-8 border-t border-line pt-6" : "border-t border-line p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-micro tracking-ui",
						children: "Subtotal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-serif text-3xl tabular-nums",
						children: money(total)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-mute",
					children: "Shipping is calculated by Shopify at checkout once your freight terms are set. It is not estimated here."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-col gap-3",
					children: [!page ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/cart",
						search: { intent: "" },
						className: "btn-ghost btn",
						onClick: () => useCart.getState().setOpen(false),
						children: "View cart"
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/cart",
						search: { intent: "checkout" },
						className: "btn",
						onClick: () => useCart.getState().setOpen(false),
						children: "Continue to checkout"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-mute",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pages/$handle",
							params: { handle: "shipping-policy" },
							className: "underline",
							children: "Shipping"
						}),
						" · ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pages/$handle",
							params: { handle: "returns" },
							className: "underline",
							children: "Returns"
						}),
						" · ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pages/$handle",
							params: { handle: "warranty" },
							className: "underline",
							children: "Warranty"
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { useCart as i, Shell as n, money as r, CartLines as t };
