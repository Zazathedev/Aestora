import { i as __toESM } from "./_runtime.mjs";
import { o as getProduct, t as SPEC_NOTE, u as relatedProducts } from "./_ssr/catalog-DWoNcwWw.mjs";
import { S as useNavigate, X as notFound, Z as require_react, w as require_jsx_runtime, x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as useCart, n as Shell, r as money } from "./_ssr/Shell-CyBBbJJm.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { n as Route } from "./_ssr/router-D3Ht6FuL.mjs";
import { t as ProductCard } from "./_ssr/ProductCard-BYM1PfyI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_handle-CxaBb700.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductPage() {
	const { handle } = Route.useParams();
	const product = getProduct(handle);
	const [image, setImage] = (0, import_react.useState)(0);
	const [variantId, setVariantId] = (0, import_react.useState)(product?.variants[0]?.id ?? "");
	const [qty, setQty] = (0, import_react.useState)(1);
	const [open, setOpen] = (0, import_react.useState)(false);
	const add = useCart((state) => state.add);
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		setImage(0);
		setVariantId(product?.variants[0]?.id ?? "");
		setQty(1);
		setOpen(false);
	}, [handle, product]);
	if (!product) throw notFound();
	const related = relatedProducts(product);
	const variant = product.variants.find((item) => item.id === variantId) ?? product.variants[0];
	function addToCart() {
		if (!product) return;
		add(variant.id, product.handle, qty);
		toast("Added to cart", { description: `${product.title} · ${variant.title}` });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "wrap py-8 lg:py-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mute",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/collections/$handle",
						params: { handle: product.collection },
						className: "underline",
						children: "Back to the collection"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "block w-full bg-beige",
								onClick: () => setOpen(true),
								"aria-label": "Enlarge photograph",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: product.images[image],
									alt: product.alts[image] ?? product.title,
									className: "aspect-photo w-full object-cover"
								})
							}),
							product.images.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 grid grid-cols-4 gap-3",
								children: product.images.map((src, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Show photograph ${index + 1}`,
									"aria-current": index === image,
									onClick: () => setImage(index),
									className: `block w-full border ${index === image ? "border-forest" : "border-transparent"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src,
										alt: "",
										className: "aspect-photo w-full object-cover"
									})
								}) }, src + index))
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-mute",
								children: "Lifestyle photography for art direction. In Shopify, these frames are your product images."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "AESTORA ESSENTIALS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-3 font-serif text-title text-deep",
								children: product.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 font-serif text-3xl tabular-nums",
								children: money(variant.price)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-ink",
								children: product.excerpt
							}),
							product.variants.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								className: "mt-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "text-micro tracking-ui text-mute",
									children: "Configuration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 flex flex-col gap-2",
									children: product.variants.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: `flex min-h-11 cursor-pointer items-center justify-between border px-4 py-3 ${item.id === variant.id ? "border-forest" : "border-line"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "variant",
												className: "accent-forest",
												checked: item.id === variant.id,
												onChange: () => setVariantId(item.id)
											}), item.title]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums",
											children: money(item.price)
										})]
									}, item.id))
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-micro tracking-ui text-mute",
										children: "Quantity"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "grid h-11 w-11 place-items-center border border-line",
										"aria-label": "Decrease quantity",
										onClick: () => setQty((value) => Math.max(1, value - 1)),
										children: "−"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-6 text-center tabular-nums",
										children: qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "grid h-11 w-11 place-items-center border border-line",
										"aria-label": "Increase quantity",
										onClick: () => setQty((value) => value + 1),
										children: "+"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex flex-col gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn",
									onClick: addToCart,
									children: "Add to cart"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn btn-ghost",
									onClick: () => {
										if (!product) return;
										add(variant.id, product.handle, qty);
										navigate({
											to: "/cart",
											search: { intent: "checkout" }
										});
									},
									children: "Buy now"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 border border-line bg-ivory p-5 text-sm leading-relaxed",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Large pieces ship by freight within the United States. Lead time is published only when you have set it — it is not stated on this preview." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3",
									children: [
										"Questions before you order?",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/pages/$handle",
											params: { handle: "contact" },
											className: "underline",
											children: "Write to us"
										}),
										". Read the",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/pages/$handle",
											params: { handle: "shipping-policy" },
											className: "underline",
											children: "shipping policy"
										}),
										",",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/pages/$handle",
											params: { handle: "returns" },
											className: "underline",
											children: "returns"
										}),
										", and",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/pages/$handle",
											params: { handle: "warranty" },
											className: "underline",
											children: "warranty"
										}),
										"."
									]
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-16 grid gap-14 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-section text-deep",
						children: "Description"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 space-y-4",
						children: product.description.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph))
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-section text-deep",
							children: "Specifications"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm text-mute",
							children: SPEC_NOTE
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
							className: "mt-6 w-full text-left text-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: product.specs.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-line",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "row",
									className: "w-2/5 py-3 pr-4 font-medium text-deep",
									children: row.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 text-ink",
									children: row.value
								})]
							}, row.label)) })
						})
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-16 max-w-3xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-section text-deep",
						children: "Questions about this piece"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: product.faqs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "border-b border-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
								className: "cursor-pointer py-4 font-serif text-2xl text-deep",
								children: item.q
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "pb-5",
								children: item.a
							})]
						}, item.q))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-16 border border-line bg-foam p-8 lg:p-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-3xl text-deep",
						children: "Reviews"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-mute",
						children: "Genuine customer reviews appear here through a Shopify reviews app. This preview does not invent names, stars, or quotations."
					})]
				}),
				related.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-section text-deep",
						children: "Related"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
						children: related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: item }, item.handle))
					})]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "sticky bottom-0 z-30 border-t border-line bg-cream/95 p-3 backdrop-blur lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-serif text-2xl tabular-nums",
					children: money(variant.price)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn flex-1",
					onClick: addToCart,
					children: "Add to cart"
				})]
			})
		}),
		open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center bg-deep/85 p-4",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Enlarged photograph",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "absolute right-4 top-4 min-h-11 px-3 text-cream",
				onClick: () => setOpen(false),
				children: "Close"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: product.images[image],
				alt: product.alts[image] ?? "",
				className: "max-h-[88vh] w-auto max-w-full object-contain"
			})]
		}) : null
	] });
}
//#endregion
export { ProductPage as component };
