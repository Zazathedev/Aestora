import { i as __toESM } from "./_runtime.mjs";
import { a as getCollection, l as productsIn } from "./_ssr/catalog-DWoNcwWw.mjs";
import { X as notFound, Z as require_react, w as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./_ssr/Shell-CyBBbJJm.mjs";
import { a as Route$4 } from "./_ssr/router-D3Ht6FuL.mjs";
import { t as ProductCard } from "./_ssr/ProductCard-BYM1PfyI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_handle-CkQLCVl3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CollectionPage() {
	const { handle } = Route$4.useParams();
	const collection = getCollection(handle);
	const source = productsIn(handle);
	const [sort, setSort] = (0, import_react.useState)("featured");
	const [capacity, setCapacity] = (0, import_react.useState)("all");
	const [visible, setVisible] = (0, import_react.useState)(9);
	const capacities = [...new Set(source.map((product) => product.capacity).filter((value) => value !== null))].sort((a, b) => a - b);
	const filtered = (0, import_react.useMemo)(() => {
		let list = source.filter((product) => capacity === "all" || product.capacity === capacity);
		list = [...list].sort((a, b) => compare(a, b, sort));
		return list;
	}, [
		source,
		capacity,
		sort
	]);
	if (!collection) throw notFound();
	const shown = filtered.slice(0, visible);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "relative min-h-[28rem] bg-deep text-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: collection.image,
				alt: "",
				className: "absolute inset-0 h-full w-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-deep/45" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative flex min-h-[28rem] items-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap pb-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-beige",
							children: collection.eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-serif text-title text-cream",
							children: collection.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-ivory",
							children: collection.intro
						})
					]
				})
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "wrap py-12 lg:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-mute",
					children: [
						filtered.length,
						" ",
						filtered.length === 1 ? "piece" : "pieces"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-4",
					children: [capacities.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "sr-only",
								children: "Seating"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
								active: capacity === "all",
								onClick: () => {
									setCapacity("all");
									setVisible(9);
								},
								children: "All seating"
							}),
							capacities.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FilterChip, {
								active: capacity === value,
								onClick: () => {
									setCapacity(value);
									setVisible(9);
								},
								children: [value, " seats"]
							}, value))
						]
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "text-sm text-mute",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Sort"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "min-h-11 bg-transparent pr-2 text-ink",
							value: sort,
							onChange: (event) => setSort(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "featured",
									children: "Featured"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "price-asc",
									children: "Price, low to high"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "price-desc",
									children: "Price, high to low"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "name",
									children: "Name"
								})
							]
						})]
					})]
				})]
			}),
			shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-20 text-mute",
				children: "Nothing in this collection matches that seating. Clear the filter to see the full edit."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3",
				children: shown.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.handle))
			}),
			visible < filtered.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn btn-ghost",
					onClick: () => setVisible((count) => count + 6),
					children: "Load more"
				})
			}) : null
		]
	})] });
}
function FilterChip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		"aria-pressed": active,
		className: `min-h-11 border px-3 text-micro tracking-ui ${active ? "border-forest bg-forest text-cream" : "border-line text-ink"}`,
		children
	});
}
function priceOf(product) {
	return Math.min(...product.variants.map((variant) => variant.price));
}
function compare(a, b, sort) {
	if (sort === "price-asc") return priceOf(a) - priceOf(b);
	if (sort === "price-desc") return priceOf(b) - priceOf(a);
	if (sort === "name") return a.title.localeCompare(b.title);
	return 0;
}
//#endregion
export { CollectionPage as component };
