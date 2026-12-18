import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as money } from "./Shell-CyBBbJJm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ProductCard-BYM1PfyI.js
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product }) {
	const prices = product.variants.map((variant) => variant.price);
	const low = Math.min(...prices);
	const high = Math.max(...prices);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/products/$handle",
		params: { handle: product.handle },
		className: "group block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "aspect-portrait overflow-hidden bg-beige",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: product.images[0],
					alt: product.alts[0],
					className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-4 font-serif text-2xl text-deep",
				children: product.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm leading-relaxed text-mute",
				children: product.excerpt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 tabular-nums",
				children: low === high ? money(low) : `From ${money(low)}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-3 inline-flex min-h-11 items-center text-micro tracking-ui text-forest",
				children: "View product"
			})
		]
	}) });
}
//#endregion
export { ProductCard as t };
