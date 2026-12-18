import { i as __toESM } from "../_runtime.mjs";
import { a as getCollection, o as getProduct } from "./catalog-DWoNcwWw.mjs";
import { C as useRouter, Z as require_react, _ as Outlet, b as createRootRoute, f as Scripts, g as createRouter, p as HeadContent, v as lazyRouteComponent, w as require_jsx_runtime, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/content-BFbKLFL5.js
var homeFaqs = [
	{
		q: "What kinds of saunas are in the collection?",
		a: "Outdoor barrel saunas, outdoor cabin saunas, traditional Finnish saunas, and indoor infrared saunas, with cold plunges, heaters, and accessories alongside them. What is available is whatever you publish in the catalog."
	},
	{
		q: "What are the saunas made from?",
		a: "Wood species is listed on each product when the supplier provides it. Cedar is common in this category. Confirm the material on the specific product before you order — the photographs are not a material certificate."
	},
	{
		q: "How is a sauna installed?",
		a: "Requirements change with the model: base, clearances, and often a dedicated electrical circuit. Read the installation guide, then the product specifications. Installation is not included unless a listing says so. A licensed electrician handles power, and local code governs."
	},
	{
		q: "Where do you deliver?",
		a: "The collection is intended for the United States. Freight method, regions, and lead times belong on the shipping policy once you have decided them. They are not promised on this preview."
	},
	{
		q: "What warranty is included?",
		a: "Only the warranty you publish. Coverage differs by maker and by part — structure, heater, electrical. Read the warranty page and the product. No length of coverage is assumed here."
	},
	{
		q: "How do I care for the wood and the heater?",
		a: "The maintenance guide covers general habits: ventilation, drying the room, and following the manufacturer. The instructions shipped with the unit take precedence."
	},
	{
		q: "What heating systems are used?",
		a: "Traditional rooms may use an electric or a wood-fired heater. Infrared rooms use infrared panels. The type and the power requirement are product details. Confirm them, and have an electrician review any circuit."
	}
];
var pages = [
	{
		handle: "about",
		title: "About AESTORA ESSENTIALS",
		eyebrow: "Our story",
		lede: "Nature. Warmth. Reconnection. A private wellness sanctuary, considered for the home.",
		blocks: [
			{
				type: "p",
				text: "AESTORA ESSENTIALS is a premium outdoor wellness collection for the United States. It brings together saunas, cold plunges, and the accessories around them — natural materials, a calm architectural line, and enough information for a careful, high-ticket decision."
			},
			{
				type: "p",
				text: "The brand is positioned around cedar, stone, landscape, and the daily ritual of heat and cold. It is not positioned around urgency, discounts, or unnamed testimonials."
			},
			{
				type: "h",
				text: "What this page still needs from you"
			},
			{
				type: "note",
				text: "A founding year, a founder, a workshop address, a telephone number, and an email have not been supplied. Do not invent them. Replace this note in the Shopify page editor with the story you can stand behind."
			},
			{
				type: "p",
				text: "Until that story is written, speak through the work: clear specifications, honest lead times, a warranty you can service, and photography of the products you actually sell."
			}
		]
	},
	{
		handle: "contact",
		title: "Contact Us",
		eyebrow: "Correspondence",
		lede: "Questions about a product, a delivery, or an order belong here — answered by a person, not by a countdown.",
		blocks: [{
			type: "note",
			text: "No public email, telephone, or street address has been provided. Add them in the Shopify page before launch. This preview does not send the form anywhere."
		}, {
			type: "p",
			text: "When the theme is installed, the contact form delivers to your store’s contact inbox. Say, in the page itself, how quickly you reply and whether you offer help with placement, freight, or specifications."
		}]
	},
	{
		handle: "shipping-policy",
		title: "Shipping Policy",
		eyebrow: "Delivery",
		lede: "Large saunas travel as freight. The terms below are a structure, not a promise.",
		blocks: [
			{
				type: "note",
				text: "Replace this page with your real shipping terms before you take an order. Do not publish a transit time, a carrier, or a free-shipping offer you have not agreed."
			},
			{
				type: "h",
				text: "Where you ship"
			},
			{
				type: "p",
				text: "State the United States regions you cover, and any states or addresses you cannot serve. Name islands, remote ZIPs, or sites without truck access if they need a different arrangement."
			},
			{
				type: "h",
				text: "How large pieces travel"
			},
			{
				type: "ul",
				items: [
					"Freight versus parcel, by product type.",
					"Whether the price includes curbside, threshold, or white-glove placement.",
					"Who schedules the appointment, and what happens if a site is not ready.",
					"Crating, and whether assembly is included."
				]
			},
			{
				type: "h",
				text: "Lead time"
			},
			{
				type: "p",
				text: "Publish a range you can keep, from order to the freight window. If a product is made to order, say so on that product, not only here."
			},
			{
				type: "h",
				text: "Damage in transit"
			},
			{
				type: "p",
				text: "Tell the customer how to note damage on delivery and how quickly to write to you. Name who files the freight claim."
			}
		]
	},
	{
		handle: "returns",
		title: "Returns and Refunds",
		eyebrow: "Returns",
		lede: "High-ticket freight is not a small parcel. Say what can come back, and what cannot.",
		blocks: [
			{
				type: "note",
				text: "This is not a finished returns policy. A lawyer or your operations lead should approve the version you publish. Nothing here creates a return right."
			},
			{
				type: "h",
				text: "Decide, then write plainly"
			},
			{
				type: "ul",
				items: [
					"Whether unused accessories may be returned, and within how many days.",
					"Whether a sauna, once shipped or assembled, can be returned at all.",
					"Who pays return freight.",
					"How a refund is calculated if a crate is opened or a unit is installed.",
					"Custom sizes or made-to-order finishes, if you offer them."
				]
			},
			{
				type: "p",
				text: "Link this page from every product, beside the warranty and the shipping policy, so the decision is visible before checkout."
			}
		]
	},
	{
		handle: "warranty",
		title: "Warranty Information",
		eyebrow: "Warranty",
		lede: "A warranty is only as useful as the term you can actually service.",
		blocks: [
			{
				type: "note",
				text: "No warranty length, registration process, or covered part has been supplied. Do not imply a lifetime, structural, or heater warranty until the supplier’s terms are in writing and you know who honors them."
			},
			{
				type: "h",
				text: "What to publish"
			},
			{
				type: "ul",
				items: [
					"Who provides the warranty: you, the manufacturer, or both, and for which parts.",
					"The term for the structure, the heater or panels, and electrical components — separately, if they differ.",
					"What is excluded: commercial use, improper installation, frost, altered wiring, ordinary wear of wood.",
					"How a customer starts a claim, and what evidence you need.",
					"Whether labor, freight, or on-site service is included."
				]
			},
			{
				type: "p",
				text: "Repeat the applicable summary on the product page, and keep the full text here."
			}
		]
	},
	{
		handle: "installation",
		title: "Installation Guide",
		eyebrow: "Before the crate arrives",
		lede: "A general order of operations. The manufacturer’s manual for the unit you bought overrides this page.",
		blocks: [
			{
				type: "p",
				text: "AESTORA ESSENTIALS does not state that installation is included. Treat this as a checklist for a homeowner and their contractor."
			},
			{
				type: "h",
				text: "1. Confirm the unit"
			},
			{
				type: "ul",
				items: [
					"Seating, outside dimensions, weight, and door swing.",
					"Heater type and the electrical specification, if any.",
					"Base requirement: slab, deck, piers, or an interior floor.",
					"Clearances to fences, eaves, windows, and combustibles."
				]
			},
			{
				type: "h",
				text: "2. Prepare the site"
			},
			{
				type: "p",
				text: "The base should be level and able to carry the finished weight, including stones and, for a plunge, water. Think about drainage, the path from the truck, and whether a crane is required. Outdoor rooms need the weather detailing the manufacturer specifies."
			},
			{
				type: "h",
				text: "3. Power and flame"
			},
			{
				type: "p",
				text: "Electric heaters and infrared panels need a circuit sized to the unit. That work is for a licensed electrician, to local code. A wood-fired stove needs the flue, clearances, and spark protection the manufacturer draws — not a guess."
			},
			{
				type: "h",
				text: "4. Assembly"
			},
			{
				type: "p",
				text: "Follow the sequence in the crate: floor, walls or staves, benches, door, heater, stones. Do not fire a heater before it is installed as directed, and do not stack the wrong mass of stones."
			},
			{
				type: "h",
				text: "5. First heat"
			},
			{
				type: "p",
				text: "Many makers ask for a first heat with the door ajar to cure finishes and drive off the smell of a new room. Use their instructions. Ventilate the house if the room is indoors."
			}
		]
	},
	{
		handle: "maintenance",
		title: "Sauna Maintenance Guide",
		eyebrow: "Care",
		lede: "Wood lasts when it can dry. Heaters last when they are used as designed.",
		blocks: [
			{
				type: "p",
				text: "These are general habits. If the manufacturer’s manual disagrees, follow the manual."
			},
			{
				type: "h",
				text: "After each use"
			},
			{
				type: "ul",
				items: [
					"Leave the door open so the room can dry, for as long as the maker suggests.",
					"Remove standing water from benches and the floor.",
					"Empty a wooden bucket. Do not leave it full on a bench."
				]
			},
			{
				type: "h",
				text: "Wood"
			},
			{
				type: "p",
				text: "Avoid soaking the interior. Use the cleaner the manufacturer names, or a mild approach they approve. Exterior cedar weathers. Repaint or oil only with a finish rated for that use, and never coat the interior in a way that traps moisture unless the maker says to."
			},
			{
				type: "h",
				text: "Heater and stones"
			},
			{
				type: "p",
				text: "Inspect stones as the maker directs and replace ones that crumble. Keep fabrics, oils, and anything not approved off the heater. Infrared panels and controls have their own care — do not treat them like a stone stove."
			},
			{
				type: "h",
				text: "Cold plunge"
			},
			{
				type: "p",
				text: "Filtration, sanitation, cover, and winterizing are model-specific. Publish the supplier’s care steps on the product. Do not leave a tub to freeze if the maker warns against it."
			},
			{
				type: "h",
				text: "When to stop and ask"
			},
			{
				type: "p",
				text: "Damaged wiring, a heater that trips a breaker, a persistent leak, or rot in the structure are not home experiments. Contact the supplier through the details you publish, and use a licensed tradesperson where power or structure is involved."
			}
		]
	},
	{
		handle: "faq",
		title: "Frequently Asked Questions",
		eyebrow: "Questions",
		lede: "Straight answers. Where a number depends on the product, the product is where it should live.",
		blocks: [{
			type: "p",
			text: "The questions below match the collection: types, materials, installation, delivery, warranty, maintenance, and heat. Edit them in the theme once your policies are final. If an answer would require a fact you do not have, leave it out."
		}]
	},
	{
		handle: "privacy-policy",
		title: "Privacy Policy",
		eyebrow: "Privacy",
		lede: "A privacy policy has to describe what you actually collect.",
		blocks: [
			{
				type: "note",
				text: "This is not legal advice and it is not your privacy policy. Shopify processes checkout data under its own terms. Have counsel draft the policy you publish, including any state notices you need for United States customers."
			},
			{
				type: "h",
				text: "What a finished policy usually covers"
			},
			{
				type: "ul",
				items: [
					"Identity of the business and a real contact for privacy requests.",
					"Data collected at checkout, in the contact form, and in the newsletter.",
					"Cookies, analytics, and advertising tools you enable.",
					"Whether you sell or share personal information, as those words are defined in the states you serve.",
					"How long you keep data, and how someone asks for access or deletion."
				]
			}
		]
	},
	{
		handle: "terms-of-service",
		title: "Terms of Service",
		eyebrow: "Terms",
		lede: "The terms of sale should match the way you actually sell.",
		blocks: [
			{
				type: "note",
				text: "Do not publish these paragraphs as your terms. They are a list of decisions. Have counsel write the agreement, including limitation of liability, governing law, and how disputes are handled."
			},
			{
				type: "h",
				text: "Decisions to make"
			},
			{
				type: "ul",
				items: [
					"When a contract is formed: when the order is placed, or when you accept it.",
					"Pricing errors, and whether you may cancel.",
					"Title and risk of loss for freight.",
					"Acceptable use of a sauna, including any residential-only limit.",
					"How these terms relate to the warranty, the shipping policy, and the returns policy."
				]
			}
		]
	}
];
var articles = [
	{
		slug: "placing-a-sauna-in-the-garden",
		title: "Placing a sauna in the garden",
		date: "Editorial",
		excerpt: "Level ground, a path from the house, and a view you will still like in January.",
		image: "/images/hero.jpg",
		alt: "Barrel sauna in a landscaped garden",
		blocks: [
			{
				type: "p",
				text: "A sauna is a small building that you will walk to in a robe. The best place is the one you will actually use: close enough to the house, private from the neighbors, and level enough that the floor does not twist."
			},
			{
				type: "h",
				text: "Start with the ground"
			},
			{
				type: "p",
				text: "Barrel rooms want a level pad or a deck that can carry the weight. Cabin rooms often want a stone or concrete base, sometimes piers. The supplier drawing — not a photograph — tells you which. Soft lawn that looks romantic in summer can heave, pond, or rot a sill."
			},
			{
				type: "h",
				text: "Path, privacy, and the truck"
			},
			{
				type: "p",
				text: "Walk the route from the bedroom or the shower. Then walk the route a freight truck can reach. A beautiful site at the bottom of a narrow garden is a crane, or a refusal, if you do not plan the carry. Privacy is a fence, a hedge, or the way the door faces — decide it before the crate is on the stone."
			},
			{
				type: "p",
				text: "Leave the clearances the manufacturer draws, including room to service a heater and to open the door fully. If you add a cold plunge, leave a surface that can hold it full of water, and a way to drain it without flooding a foundation."
			}
		]
	},
	{
		slug: "barrel-cabin-or-infrared",
		title: "Barrel, cabin, or infrared",
		date: "Editorial",
		excerpt: "Three different rooms. The right one is the one your site and your ritual can hold.",
		image: "/images/cabin.jpg",
		alt: "Cedar sauna cabin in a pine forest",
		blocks: [
			{
				type: "p",
				text: "The names describe form and heat, not a ranking. A barrel is a rounded outdoor shell with an efficient footprint. A cabin is a small building, often with more glass and a shape that sits easily next to a house. An infrared room is usually indoors, and it heats the body with panels rather than a stove and stones."
			},
			{
				type: "h",
				text: "How to choose without a myth"
			},
			{
				type: "ul",
				items: [
					"If the ritual you want is a very hot room and water on stones, look at traditional electric or wood-fired heaters — barrel, cabin, or a Finnish house.",
					"If the room must live inside, measure doors and confirm the electrical load. Infrared is the usual indoor path; a traditional indoor room is possible only if the specification says so.",
					"If the garden is small, compare outside dimensions, not just seating. A four-person barrel and a four-person cabin do not occupy the same rectangle.",
					"Ignore any temperature claim that is not printed by the manufacturer of the exact model."
				]
			},
			{
				type: "p",
				text: "Read seating, dimensions, heater, and installation on the product. If a line says the supplier has not provided it, ask before you buy. That pause is the point of a considered purchase."
			}
		]
	},
	{
		slug: "preparing-for-freight",
		title: "Preparing for a freight delivery",
		date: "Editorial",
		excerpt: "The unglamorous afternoon that decides whether a beautiful room arrives intact.",
		image: "/images/deck.jpg",
		alt: "Cedar deck and sauna in a forest",
		blocks: [
			{
				type: "p",
				text: "A sauna does not arrive like a lamp. Freight drivers are not a installation crew unless your shipping terms say they are. Before the day, know whether you have bought curbside delivery or something more, and have the site ready."
			},
			{
				type: "h",
				text: "A short list"
			},
			{
				type: "ul",
				items: [
					"A phone number that will be answered, and an adult on site.",
					"A truck-length of clear street, and a path as wide as the crate.",
					"The base finished, level, and cured if it is concrete.",
					"A plan for stairs, gates, and overhead wires.",
					"Someone who knows not to sign a damaged crate as clean. Note it, photograph it, and write to the contact you publish."
				]
			},
			{
				type: "p",
				text: "Lead times and the exact service level belong on your shipping policy. Until they are written there, do not let a product page imply a date."
			}
		]
	}
];
function getPage(handle) {
	return pages.find((page) => page.handle === handle);
}
function getArticle(slug) {
	return articles.find((article) => article.slug === slug);
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-D3Ht6FuL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-vtBbowya.css";
var Route$11 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "AESTORA ESSENTIALS — Outdoor Wellness" },
			{
				name: "description",
				content: "AESTORA ESSENTIALS. Nature. Warmth. Reconnection. Premium outdoor saunas, cold plunges, and wellness for the home."
			},
			{
				name: "theme-color",
				content: "#344638"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
				position: "bottom-center",
				toastOptions: { style: {
					background: "var(--color-deep)",
					color: "var(--color-cream)",
					border: "1px solid var(--color-cedar)",
					borderRadius: "2px"
				} }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$10 = () => import("./routes-D7gQ2-Gx.mjs");
var Route$10 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "AESTORA ESSENTIALS — Outdoor Wellness" }] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
function Newsletter() {
	const [done, setDone] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-forest text-cream",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap grid items-end gap-10 py-20 lg:grid-cols-2 lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-beige",
					children: "Correspondence"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-serif text-section text-cream",
					children: "The art of wellness, delivered."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-md text-beige",
					children: "Occasional notes on placing a sauna, caring for cedar, and what is new in the collection. No invented urgency."
				})
			] }), done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-cream",
				children: "This preview does not keep your address. On the installed theme, the form subscribes visitors to your Shopify customer list."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-end",
				onSubmit: (event) => {
					event.preventDefault();
					setDone(true);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Email"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						type: "email",
						placeholder: "Email address",
						className: "field field-light"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn btn-ivory",
					type: "submit",
					children: "Subscribe"
				})]
			})]
		})
	});
}
var $$splitComponentImporter$9 = () => import("../_-vnoetIqn.mjs");
var Route$9 = createFileRoute("/$")({
	head: () => ({ meta: [{ title: "Page not found — AESTORA ESSENTIALS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./account-ZDEMCOAL.mjs");
var Route$8 = createFileRoute("/account")({
	head: () => ({ meta: [{ title: "Account — AESTORA ESSENTIALS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./cart-KEj6-P3u.mjs");
var Route$7 = createFileRoute("/cart")({
	validateSearch: (search) => ({ intent: search.intent === "checkout" ? "checkout" : "" }),
	head: () => ({ meta: [{ title: "Cart — AESTORA ESSENTIALS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./search-BDdlkQM-.mjs");
var Route$6 = createFileRoute("/search")({
	validateSearch: (search) => ({ q: typeof search.q === "string" ? search.q : "" }),
	head: () => ({ meta: [{ title: "Search — AESTORA ESSENTIALS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./collections-_jD1tx7i.mjs");
var Route$5 = createFileRoute("/collections/")({
	head: () => ({ meta: [{ title: "Our Collections — AESTORA ESSENTIALS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("../_handle-CkQLCVl3.mjs");
var Route$4 = createFileRoute("/collections/$handle")({
	head: ({ params }) => ({ meta: [{ title: `${getCollection(params.handle)?.title ?? "Collection"} — AESTORA ESSENTIALS` }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./journal-CN2pNgKQ.mjs");
var Route$3 = createFileRoute("/journal/")({
	head: () => ({ meta: [{ title: "Journal — AESTORA ESSENTIALS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("../_slug-C4CN6XCI.mjs");
var Route$2 = createFileRoute("/journal/$slug")({
	head: ({ params }) => ({ meta: [{ title: `${getArticle(params.slug)?.title ?? "Journal"} — AESTORA ESSENTIALS` }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("../_handle-DJhQE_us.mjs");
var Route$1 = createFileRoute("/pages/$handle")({
	head: ({ params }) => ({ meta: [{ title: `${getPage(params.handle)?.title ?? "Page"} — AESTORA ESSENTIALS` }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_handle-CxaBb700.mjs");
var Route = createFileRoute("/products/$handle")({
	head: ({ params }) => ({ meta: [{ title: `${getProduct(params.handle)?.title ?? "Product"} — AESTORA ESSENTIALS` }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$10.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$11
});
var SplatRoute = Route$9.update({
	id: "/$",
	path: "/$",
	getParentRoute: () => Route$11
});
var AccountRoute = Route$8.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => Route$11
});
var CartRoute = Route$7.update({
	id: "/cart",
	path: "/cart",
	getParentRoute: () => Route$11
});
var SearchRoute = Route$6.update({
	id: "/search",
	path: "/search",
	getParentRoute: () => Route$11
});
var CollectionsIndexRoute = Route$5.update({
	id: "/collections/",
	path: "/collections/",
	getParentRoute: () => Route$11
});
var CollectionsHandleRoute = Route$4.update({
	id: "/collections/$handle",
	path: "/collections/$handle",
	getParentRoute: () => Route$11
});
var JournalIndexRoute = Route$3.update({
	id: "/journal/",
	path: "/journal/",
	getParentRoute: () => Route$11
});
var rootRouteChildren = {
	IndexRoute,
	SplatRoute,
	AccountRoute,
	CartRoute,
	SearchRoute,
	CollectionsHandleRoute,
	JournalSlugRoute: Route$2.update({
		id: "/journal/$slug",
		path: "/journal/$slug",
		getParentRoute: () => Route$11
	}),
	PagesHandleRoute: Route$1.update({
		id: "/pages/$handle",
		path: "/pages/$handle",
		getParentRoute: () => Route$11
	}),
	ProductsHandleRoute: Route.update({
		id: "/products/$handle",
		path: "/products/$handle",
		getParentRoute: () => Route$11
	}),
	CollectionsIndexRoute,
	JournalIndexRoute
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { Route$4 as a, Newsletter as c, getPage as d, homeFaqs as f, Route$2 as i, articles as l, Route as n, Route$6 as o, pages as p, Route$1 as r, Route$7 as s, router_exports as t, getArticle as u };
