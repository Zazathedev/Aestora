import { i as __toESM } from "../_runtime.mjs";
import { n as collections, o as getProduct, r as featuredHandles, s as homeCollectionHandles } from "./catalog-DWoNcwWw.mjs";
import { Z as require_react, w as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Shell } from "./Shell-CyBBbJJm.mjs";
import { f as homeFaqs } from "./router-D3Ht6FuL.mjs";
import { t as ProductCard } from "./ProductCard-BYM1PfyI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D7gQ2-Gx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var gallery = [
	{
		src: "/images/hero.jpg",
		alt: "Cedar barrel sauna in a landscaped garden at dusk",
		className: "g1"
	},
	{
		src: "/images/cabin.jpg",
		alt: "Modern cedar sauna cabin in a pine forest",
		className: "g2"
	},
	{
		src: "/images/plunge.jpg",
		alt: "Cedar cold plunge on a stone terrace",
		className: "g3"
	},
	{
		src: "/images/lake.jpg",
		alt: "Lakeside sauna at sunset",
		className: "g4"
	},
	{
		src: "/images/interior.jpg",
		alt: "Warm sauna interior with benches and stones",
		className: "g5"
	},
	{
		src: "/images/deck.jpg",
		alt: "Cedar deck and sauna in a forest",
		className: "g6"
	},
	{
		src: "/images/finnish.jpg",
		alt: "Traditional timber sauna beside a lake",
		className: "g7"
	}
];
var reasons = [
	{
		n: "01",
		title: "Thoughtful craftsmanship",
		text: "Each product page is built to hold the maker’s real details — seating, materials, heater, and dimensions — so a comparison is calm and specific."
	},
	{
		n: "02",
		title: "Premium materials",
		text: "Cedar and stone lead the collection’s character. The material of any single unit is whatever the supplier states on that product, not a blanket claim."
	},
	{
		n: "03",
		title: "Elevated outdoor living",
		text: "Barrel rooms, cabins, traditional houses, and cold plunges, edited for gardens, decks, and forest properties."
	},
	{
		n: "04",
		title: "Dedicated customer support",
		text: "Questions about a product, freight, or an order go through the contact page. Add your support email and hours before launch — they are not published yet."
	}
];
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative min-h-svh bg-deep text-cream",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/hero.jpg",
					alt: "A cedar barrel sauna glowing at dusk on a stone terrace in a landscaped garden",
					className: "absolute inset-0 h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-deep/25" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-deep via-deep/55 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative flex min-h-svh items-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "wrap pb-16 pt-32 lg:pb-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow text-beige",
								children: "AESTORA ESSENTIALS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-4 max-w-4xl font-serif text-display uppercase text-cream",
								children: "Your private sanctuary, redefined."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-xl text-base text-ivory sm:text-lg",
								children: "Discover the art of outdoor wellness with thoughtfully designed saunas that bring nature, comfort and relaxation into your everyday life."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/collections/$handle",
									params: { handle: "outdoor-saunas" },
									className: "btn",
									children: "Explore saunas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pages/$handle",
									params: { handle: "about" },
									className: "btn btn-ivory",
									children: "Discover AESTORA ESSENTIALS"
								})]
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-20 lg:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Collections"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 max-w-xl font-serif text-section text-deep",
						children: "Rooms for heat, cold, and the garden between them."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
						children: homeCollectionHandles.map((handle) => {
							const collection = collections.find((item) => item.handle === handle);
							if (!collection) return null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/collections/$handle",
								params: { handle },
								className: "group block",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "aspect-photo overflow-hidden bg-beige",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: collection.image,
											alt: collection.alt,
											className: "h-full w-full object-cover transition duration-700 group-hover:scale-105"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 font-serif text-3xl text-deep",
										children: collection.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-2 inline-flex min-h-11 items-center text-micro tracking-ui text-forest",
										children: "View collection"
									})
								]
							}, handle);
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-ivory",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative min-h-96",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/grain.jpg",
						alt: "Close view of milled cedar",
						className: "absolute inset-0 h-full w-full object-cover"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center px-6 py-16 lg:px-16 lg:py-24",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "The house"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 font-serif text-section text-deep",
								children: "Designed for the art of unwinding."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 text-ink",
								children: "AESTORA ESSENTIALS is a premium outdoor wellness destination for people making a private place to return to — heat, cold, cedar, and landscape, held in a quiet order."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-ink",
								children: "Nature. Warmth. Reconnection. The collection is edited, not crowded: outdoor saunas, indoor infrared rooms, cold plunges, and the few objects a ritual needs."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/pages/$handle",
								params: { handle: "about" },
								className: "btn mt-8",
								children: "Our story"
							})
						]
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-20 lg:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap-wide",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap mb-10 px-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Landscape"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-serif text-section text-deep",
						children: "Where the room meets the ground."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "gallery",
					children: gallery.map((image) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
						className: image.className,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: image.src,
							alt: image.alt
						})
					}, image.src + image.className))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-line bg-foam",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap py-20 lg:py-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Why AESTORA ESSENTIALS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 max-w-xl font-serif text-section text-deep",
						children: "A purchase this considered deserves plain speech."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4",
						children: reasons.map((reason) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-serif text-3xl text-cedar",
								children: reason.n
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 font-serif text-2xl text-deep",
								children: reason.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-ink",
								children: reason.text
							})
						] }, reason.n))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-20 lg:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Selected"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-serif text-section text-deep",
						children: "From the collection."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/collections",
						className: "text-micro tracking-ui text-forest",
						children: "All collections"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4",
					children: featuredHandles.map((handle) => {
						const product = getProduct(handle);
						return product ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, handle) : null;
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-deep text-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative min-h-96 lg:min-h-[36rem]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/lake.jpg",
						alt: "A small sauna on a lake shore at sunset",
						className: "absolute inset-0 h-full w-full object-cover"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center px-6 py-16 lg:px-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow text-cedar",
								children: "Inspiration"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 font-serif text-section text-cream",
								children: "Make room for wellness."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 text-beige",
								children: "An outdoor sauna changes the way a property is used. The hot room becomes a reason to step outside — morning, evening, in weather — and the garden becomes part of the ritual rather than a view from a window."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-beige",
								children: "Place it where you will walk to it. Give the cold plunge a surface that can hold it. Leave the rest of the landscape alone."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/journal/$slug",
								params: { slug: "placing-a-sauna-in-the-garden" },
								className: "btn btn-ivory mt-8",
								children: "Read the journal"
							})
						]
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-20 lg:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap grid gap-10 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Guests"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-serif text-section text-deep",
							children: "In their own words."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-ink",
							children: "Verified reviews appear here when a Shopify reviews app is connected. AESTORA ESSENTIALS does not publish unnamed testimonials, invented ratings, or borrowed praise."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-line bg-ivory p-8 lg:col-span-8 lg:p-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-serif text-3xl text-deep",
						children: "No reviews are shown until they are real."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xl text-mute",
						children: "When you install a reviews app, its block sits in this space on the homepage and on each product. Until then, the page stays quiet rather than persuasive."
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-ivory py-20 lg:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap grid gap-12 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Questions"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-serif text-section text-deep",
							children: "Before you decide."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pages/$handle",
							params: { handle: "faq" },
							className: "btn mt-8",
							children: "All questions"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-8",
					children: homeFaqs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "border-b border-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
							className: "flex cursor-pointer items-center justify-between gap-6 py-5 font-serif text-2xl text-deep",
							children: [item.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: "text-cedar",
								children: "+"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-2xl pb-6 text-ink",
							children: item.a
						})]
					}, item.q))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newsletter, {})
	] });
}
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
//#endregion
export { Newsletter, Home as component };
