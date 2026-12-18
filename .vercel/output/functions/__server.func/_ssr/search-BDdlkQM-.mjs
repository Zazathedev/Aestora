import { i as __toESM } from "../_runtime.mjs";
import { c as products } from "./catalog-DWoNcwWw.mjs";
import { Z as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./Shell-CyBBbJJm.mjs";
import { l as articles, o as Route$6, p as pages } from "./router-D3Ht6FuL.mjs";
import { t as ProductCard } from "./ProductCard-BYM1PfyI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/search-BDdlkQM-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SearchPage() {
	const { q } = Route$6.useSearch();
	const [draft, setDraft] = (0, import_react.useState)(q);
	const navigate = Route$6.useNavigate();
	const query = q.trim().toLowerCase();
	const productHits = query ? products.filter((product) => `${product.title} ${product.excerpt} ${product.description.join(" ")}`.toLowerCase().includes(query)) : [];
	const pageHits = query ? pages.filter((page) => `${page.title} ${page.lede}`.toLowerCase().includes(query)) : [];
	const storyHits = query ? articles.filter((article) => `${article.title} ${article.excerpt}`.toLowerCase().includes(query)) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "wrap py-14 lg:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "Search"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-serif text-title text-deep",
				children: "Find a room, a page, a note."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-8 flex max-w-xl flex-col gap-4 sm:flex-row sm:items-end",
				onSubmit: (event) => {
					event.preventDefault();
					navigate({ search: { q: draft.trim() } });
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Search"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "field",
						value: draft,
						onChange: (event) => setDraft(event.target.value),
						placeholder: "Barrel, warranty, freight…"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn",
					type: "submit",
					children: "Search"
				})]
			}),
			!query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-10 text-mute",
				children: "Search the sample catalog, the journal, and the policy pages."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 space-y-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl text-deep",
					children: "Products"
				}), productHits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-mute",
					children: [
						"No products match “",
						q,
						"”."
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
					children: productHits.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.handle))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl text-deep",
					children: "Pages and journal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 divide-y divide-line",
					children: [
						pageHits.map((page) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/pages/$handle",
							params: { handle: page.handle },
							className: "block py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-serif text-2xl text-deep",
								children: page.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm text-mute",
								children: page.lede
							})]
						}) }, page.handle)),
						storyHits.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/journal/$slug",
							params: { slug: article.slug },
							className: "block py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-serif text-2xl text-deep",
								children: article.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm text-mute",
								children: article.excerpt
							})]
						}) }, article.slug)),
						pageHits.length + storyHits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "py-4 text-mute",
							children: "No pages match."
						}) : null
					]
				})] })]
			})
		]
	}) });
}
//#endregion
export { SearchPage as component };
