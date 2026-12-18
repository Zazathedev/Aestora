import { n as collections } from "./catalog-DWoNcwWw.mjs";
import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./Shell-CyBBbJJm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/collections-_jD1tx7i.js
var import_jsx_runtime = require_jsx_runtime();
function CollectionsIndex() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "bg-ivory",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap py-16 lg:py-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Our collections"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 max-w-3xl font-serif text-title text-deep",
					children: "The rooms, and what surrounds them."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-xl text-lg",
					children: "Outdoor saunas, an indoor infrared collection, cold plunges, heaters, and accessories. Choose by the way you want to unwind, then read the product before you commit."
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "wrap grid gap-12 py-16 md:grid-cols-2",
		children: collections.map((collection) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/collections/$handle",
			params: { handle: collection.handle },
			className: "group block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "aspect-cinema overflow-hidden bg-beige",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: collection.image,
						alt: collection.alt,
						className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow mt-5",
					children: collection.eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-serif text-4xl text-deep",
					children: collection.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-md text-mute",
					children: collection.intro
				})
			]
		}, collection.handle))
	})] });
}
//#endregion
export { CollectionsIndex as component };
