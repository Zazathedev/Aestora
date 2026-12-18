import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Copy-CabLyx1M.js
var import_jsx_runtime = require_jsx_runtime();
function Copy({ blocks }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "prose-brand max-w-2xl text-base text-ink",
		children: blocks.map((block, index) => {
			if (block.type === "h") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-section text-deep",
				children: block.text
			}, index);
			if (block.type === "note") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 border-l-2 border-cedar bg-beige px-5 py-4 text-sm text-deep",
				children: block.text
			}, index);
			if (block.type === "ul") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item)) }, index);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-ink/90",
				children: block.text
			}, index);
		})
	});
}
function PageHero({ eyebrow, title, lede }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "bg-ivory",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap py-16 lg:py-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 max-w-3xl font-serif text-title text-deep",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-xl text-lg text-ink",
					children: lede
				})
			]
		})
	});
}
//#endregion
export { PageHero as n, Copy as t };
