import { i as __toESM } from "./_runtime.mjs";
import { X as notFound, Z as require_react, w as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./_ssr/Shell-CyBBbJJm.mjs";
import { c as Newsletter, d as getPage, f as homeFaqs, r as Route$1 } from "./_ssr/router-D3Ht6FuL.mjs";
import { n as PageHero, t as Copy } from "./_ssr/Copy-CabLyx1M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_handle-DJhQE_us.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DocPage() {
	const { handle } = Route$1.useParams();
	const page = getPage(handle);
	if (!page) throw notFound();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: page.eyebrow,
			title: page.title,
			lede: page.lede
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap py-14 lg:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { blocks: page.blocks }),
				handle === "contact" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {}) : null,
				handle === "faq" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 max-w-3xl",
					children: homeFaqs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "border-b border-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
							className: "cursor-pointer py-4 font-serif text-2xl text-deep",
							children: item.q
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "pb-5",
							children: item.a
						})]
					}, item.q))
				}) : null
			]
		}),
		handle === "about" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newsletter, {}) : null
	] });
}
function ContactForm() {
	const [sent, setSent] = (0, import_react.useState)(false);
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-10 max-w-xl border-l-2 border-cedar bg-beige px-5 py-4",
		children: "This preview does not deliver messages. On your Shopify store, the contact form is sent to the store inbox. Add the email you want customers to see before you launch."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-10 grid max-w-xl gap-5",
		onSubmit: (event) => {
			event.preventDefault();
			setSent(true);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-micro tracking-ui text-mute",
				children: "Name"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				required: true,
				className: "field",
				name: "name",
				autoComplete: "name"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-micro tracking-ui text-mute",
				children: "Email"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				required: true,
				type: "email",
				className: "field",
				name: "email",
				autoComplete: "email"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-micro tracking-ui text-mute",
				children: "Message"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				required: true,
				className: "field min-h-32",
				name: "message"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "btn w-fit",
				type: "submit",
				children: "Send"
			})
		]
	});
}
//#endregion
export { DocPage as component };
