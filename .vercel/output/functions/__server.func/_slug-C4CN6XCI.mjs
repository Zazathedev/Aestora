import { X as notFound, w as require_jsx_runtime, x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./_ssr/Shell-CyBBbJJm.mjs";
import { i as Route$2, u as getArticle } from "./_ssr/router-D3Ht6FuL.mjs";
import { t as Copy } from "./_ssr/Copy-CabLyx1M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-C4CN6XCI.js
var import_jsx_runtime = require_jsx_runtime();
function ArticlePage() {
	const { slug } = Route$2.useParams();
	const article = getArticle(slug);
	if (!article) throw notFound();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "bg-ivory",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap py-14 lg:py-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/journal",
						className: "text-micro tracking-ui text-forest",
						children: "Journal"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 max-w-3xl font-serif text-title text-deep",
						children: article.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xl text-lg",
						children: article.excerpt
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: article.image,
			alt: article.alt,
			className: "aspect-cinema max-h-[36rem] w-full object-cover"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "wrap py-14",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { blocks: article.blocks })
		})
	] });
}
//#endregion
export { ArticlePage as component };
