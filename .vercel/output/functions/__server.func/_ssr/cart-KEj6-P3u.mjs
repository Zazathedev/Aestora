import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell, t as CartLines } from "./Shell-CyBBbJJm.mjs";
import { s as Route$7 } from "./router-D3Ht6FuL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-KEj6-P3u.js
var import_jsx_runtime = require_jsx_runtime();
function CartPage() {
	const { intent } = Route$7.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "wrap py-14 lg:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "Cart"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-serif text-title text-deep",
				children: "Your selection."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 max-w-3xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartLines, { page: true })
			}),
			intent === "checkout" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "mt-10 max-w-3xl border border-cedar bg-beige p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-3xl text-deep",
						children: "Checkout continues in Shopify."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-ink",
						children: "When this theme is installed, “Continue to checkout” goes to Shopify’s secure checkout. Card numbers are never handled by the theme. This preview does not take payment, and it does not place an order."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-mute",
						children: [
							"Before you sell, finish the",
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
					})
				]
			}) : null
		]
	}) });
}
//#endregion
export { CartPage as component };
