import { w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./Shell-CyBBbJJm.mjs";
import { l as articles } from "./router-D3Ht6FuL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/journal-CN2pNgKQ.js
var import_jsx_runtime = require_jsx_runtime();
function JournalIndex() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "bg-ivory",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap py-16 lg:py-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Journal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 max-w-3xl font-serif text-title text-deep",
					children: "Notes on rooms, ground, and arrival."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-xl text-lg",
					children: "Editorial guidance from AESTORA ESSENTIALS. Not customer stories, and not a substitute for the manual in the crate."
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "wrap grid gap-12 py-16 lg:grid-cols-3",
		children: articles.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/journal/$slug",
			params: { slug: article.slug },
			className: "group block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "aspect-photo overflow-hidden bg-beige",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: article.image,
						alt: article.alt,
						className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow mt-5",
					children: article.date
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-serif text-3xl text-deep",
					children: article.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-mute",
					children: article.excerpt
				})
			]
		}, article.slug))
	})] });
}
//#endregion
export { JournalIndex as component };
