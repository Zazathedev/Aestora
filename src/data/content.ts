export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "note"; text: string }
  | { type: "ul"; items: string[] };

export type Doc = {
  handle: string;
  title: string;
  eyebrow: string;
  lede: string;
  blocks: Block[];
};

export const homeFaqs = [
  {
    q: "What kinds of saunas are in the collection?",
    a: "Outdoor barrel saunas, outdoor cabin saunas, traditional Finnish saunas, and indoor infrared saunas, with cold plunges, heaters, and accessories alongside them. What is available is whatever you publish in the catalog.",
  },
  {
    q: "What are the saunas made from?",
    a: "Wood species is listed on each product when the supplier provides it. Cedar is common in this category. Confirm the material on the specific product before you order — the photographs are not a material certificate.",
  },
  {
    q: "How is a sauna installed?",
    a: "Requirements change with the model: base, clearances, and often a dedicated electrical circuit. Read the installation guide, then the product specifications. Installation is not included unless a listing says so. A licensed electrician handles power, and local code governs.",
  },
  {
    q: "Where do you deliver?",
    a: "The collection is intended for the United States. Freight method, regions, and lead times belong on the shipping policy once you have decided them. They are not promised on this preview.",
  },
  {
    q: "What warranty is included?",
    a: "Only the warranty you publish. Coverage differs by maker and by part — structure, heater, electrical. Read the warranty page and the product. No length of coverage is assumed here.",
  },
  {
    q: "How do I care for the wood and the heater?",
    a: "The maintenance guide covers general habits: ventilation, drying the room, and following the manufacturer. The instructions shipped with the unit take precedence.",
  },
  {
    q: "What heating systems are used?",
    a: "Traditional rooms may use an electric or a wood-fired heater. Infrared rooms use infrared panels. The type and the power requirement are product details. Confirm them, and have an electrician review any circuit.",
  },
];

export const pages: Doc[] = [
  {
    handle: "about",
    title: "Our story",
    eyebrow: "Our story",
    lede: "Nature. Warmth. Reconnection. A private room for heat, and the quiet after it.",
    blocks: [
      {
        type: "p",
        text: "A home should have somewhere to leave the day. A cedar room in the garden. A traditional house at the edge of the trees. An infrared room indoors. A cold plunge for the minute that follows. That is AESTORA ESSENTIALS: outdoor saunas, indoor infrared rooms, cold plunges, heaters, and the small objects a ritual actually uses.",
      },
      {
        type: "p",
        text: "The edit stays narrow on purpose. Barrel saunas when the footprint should be modest. Cabin saunas when the garden wants architecture. Finnish rooms when the ritual is older and quieter. Infrared when the heat should live inside. Benches, vents, and cedar fittings when a room needs to be usable, not only photographed.",
      },
      { type: "h", text: "What you can trust on this site" },
      {
        type: "p",
        text: "Each product is listed under the maker’s name, with the details that maker publishes. A dimension, a heater, or a lead time that is not on the page has not been confirmed — it is not filled in to sound complete. Questions go to the contact page, and a person answers them.",
      },
      {
        type: "p",
        text: "Everything currently in the collection is below. Start with the room you will actually walk to.",
      },
    ],
  },
  {
    handle: "contact",
    title: "Contact Us",
    eyebrow: "Correspondence",
    lede: "Questions about a product, a delivery, or an order belong here — answered by a person, not by a countdown.",
    blocks: [
      {
        type: "note",
        text: "No public email, telephone, or street address has been provided. Add them in the Shopify page before launch. This preview does not send the form anywhere.",
      },
      {
        type: "p",
        text: "When the theme is installed, the contact form delivers to your store’s contact inbox. Say, in the page itself, how quickly you reply and whether you offer help with placement, freight, or specifications.",
      },
    ],
  },
  {
    handle: "shipping-policy",
    title: "Shipping Policy",
    eyebrow: "Delivery",
    lede: "Large saunas travel as freight. The terms below are a structure, not a promise.",
    blocks: [
      {
        type: "note",
        text: "Replace this page with your real shipping terms before you take an order. Do not publish a transit time, a carrier, or a free-shipping offer you have not agreed.",
      },
      { type: "h", text: "Where you ship" },
      {
        type: "p",
        text: "State the United States regions you cover, and any states or addresses you cannot serve. Name islands, remote ZIPs, or sites without truck access if they need a different arrangement.",
      },
      { type: "h", text: "How large pieces travel" },
      {
        type: "ul",
        items: [
          "Freight versus parcel, by product type.",
          "Whether the price includes curbside, threshold, or white-glove placement.",
          "Who schedules the appointment, and what happens if a site is not ready.",
          "Crating, and whether assembly is included.",
        ],
      },
      { type: "h", text: "Lead time" },
      {
        type: "p",
        text: "Publish a range you can keep, from order to the freight window. If a product is made to order, say so on that product, not only here.",
      },
      { type: "h", text: "Damage in transit" },
      {
        type: "p",
        text: "Tell the customer how to note damage on delivery and how quickly to write to you. Name who files the freight claim.",
      },
    ],
  },
  {
    handle: "returns",
    title: "Returns and Refunds",
    eyebrow: "Returns",
    lede: "High-ticket freight is not a small parcel. Say what can come back, and what cannot.",
    blocks: [
      {
        type: "note",
        text: "This is not a finished returns policy. A lawyer or your operations lead should approve the version you publish. Nothing here creates a return right.",
      },
      { type: "h", text: "Decide, then write plainly" },
      {
        type: "ul",
        items: [
          "Whether unused accessories may be returned, and within how many days.",
          "Whether a sauna, once shipped or assembled, can be returned at all.",
          "Who pays return freight.",
          "How a refund is calculated if a crate is opened or a unit is installed.",
          "Custom sizes or made-to-order finishes, if you offer them.",
        ],
      },
      {
        type: "p",
        text: "Link this page from every product, beside the warranty and the shipping policy, so the decision is visible before checkout.",
      },
    ],
  },
  {
    handle: "warranty",
    title: "Warranty Information",
    eyebrow: "Warranty",
    lede: "A warranty is only as useful as the term you can actually service.",
    blocks: [
      {
        type: "note",
        text: "No warranty length, registration process, or covered part has been supplied. Do not imply a lifetime, structural, or heater warranty until the supplier’s terms are in writing and you know who honors them.",
      },
      { type: "h", text: "What to publish" },
      {
        type: "ul",
        items: [
          "Who provides the warranty: you, the manufacturer, or both, and for which parts.",
          "The term for the structure, the heater or panels, and electrical components — separately, if they differ.",
          "What is excluded: commercial use, improper installation, frost, altered wiring, ordinary wear of wood.",
          "How a customer starts a claim, and what evidence you need.",
          "Whether labor, freight, or on-site service is included.",
        ],
      },
      {
        type: "p",
        text: "Repeat the applicable summary on the product page, and keep the full text here.",
      },
    ],
  },
  {
    handle: "installation",
    title: "Installation Guide",
    eyebrow: "Before the crate arrives",
    lede: "A general order of operations. The manufacturer’s manual for the unit you bought overrides this page.",
    blocks: [
      {
        type: "p",
        text: "AESTORA ESSENTIALS does not state that installation is included. Treat this as a checklist for a homeowner and their contractor.",
      },
      { type: "h", text: "1. Confirm the unit" },
      {
        type: "ul",
        items: [
          "Seating, outside dimensions, weight, and door swing.",
          "Heater type and the electrical specification, if any.",
          "Base requirement: slab, deck, piers, or an interior floor.",
          "Clearances to fences, eaves, windows, and combustibles.",
        ],
      },
      { type: "h", text: "2. Prepare the site" },
      {
        type: "p",
        text: "The base should be level and able to carry the finished weight, including stones and, for a plunge, water. Think about drainage, the path from the truck, and whether a crane is required. Outdoor rooms need the weather detailing the manufacturer specifies.",
      },
      { type: "h", text: "3. Power and flame" },
      {
        type: "p",
        text: "Electric heaters and infrared panels need a circuit sized to the unit. That work is for a licensed electrician, to local code. A wood-fired stove needs the flue, clearances, and spark protection the manufacturer draws — not a guess.",
      },
      { type: "h", text: "4. Assembly" },
      {
        type: "p",
        text: "Follow the sequence in the crate: floor, walls or staves, benches, door, heater, stones. Do not fire a heater before it is installed as directed, and do not stack the wrong mass of stones.",
      },
      { type: "h", text: "5. First heat" },
      {
        type: "p",
        text: "Many makers ask for a first heat with the door ajar to cure finishes and drive off the smell of a new room. Use their instructions. Ventilate the house if the room is indoors.",
      },
    ],
  },
  {
    handle: "maintenance",
    title: "Sauna Maintenance Guide",
    eyebrow: "Care",
    lede: "Wood lasts when it can dry. Heaters last when they are used as designed.",
    blocks: [
      {
        type: "p",
        text: "These are general habits. If the manufacturer’s manual disagrees, follow the manual.",
      },
      { type: "h", text: "After each use" },
      {
        type: "ul",
        items: [
          "Leave the door open so the room can dry, for as long as the maker suggests.",
          "Remove standing water from benches and the floor.",
          "Empty a wooden bucket. Do not leave it full on a bench.",
        ],
      },
      { type: "h", text: "Wood" },
      {
        type: "p",
        text: "Avoid soaking the interior. Use the cleaner the manufacturer names, or a mild approach they approve. Exterior cedar weathers. Repaint or oil only with a finish rated for that use, and never coat the interior in a way that traps moisture unless the maker says to.",
      },
      { type: "h", text: "Heater and stones" },
      {
        type: "p",
        text: "Inspect stones as the maker directs and replace ones that crumble. Keep fabrics, oils, and anything not approved off the heater. Infrared panels and controls have their own care — do not treat them like a stone stove.",
      },
      { type: "h", text: "Cold plunge" },
      {
        type: "p",
        text: "Filtration, sanitation, cover, and winterizing are model-specific. Publish the supplier’s care steps on the product. Do not leave a tub to freeze if the maker warns against it.",
      },
      { type: "h", text: "When to stop and ask" },
      {
        type: "p",
        text: "Damaged wiring, a heater that trips a breaker, a persistent leak, or rot in the structure are not home experiments. Contact the supplier through the details you publish, and use a licensed tradesperson where power or structure is involved.",
      },
    ],
  },
  {
    handle: "faq",
    title: "Frequently Asked Questions",
    eyebrow: "Questions",
    lede: "Straight answers. Where a number depends on the product, the product is where it should live.",
    blocks: [
      {
        type: "p",
        text: "The questions below match the collection: types, materials, installation, delivery, warranty, maintenance, and heat. Edit them in the theme once your policies are final. If an answer would require a fact you do not have, leave it out.",
      },
    ],
  },
  {
    handle: "privacy-policy",
    title: "Privacy Policy",
    eyebrow: "Privacy",
    lede: "A privacy policy has to describe what you actually collect.",
    blocks: [
      {
        type: "note",
        text: "This is not legal advice and it is not your privacy policy. Shopify processes checkout data under its own terms. Have counsel draft the policy you publish, including any state notices you need for United States customers.",
      },
      { type: "h", text: "What a finished policy usually covers" },
      {
        type: "ul",
        items: [
          "Identity of the business and a real contact for privacy requests.",
          "Data collected at checkout, in the contact form, and in the newsletter.",
          "Cookies, analytics, and advertising tools you enable.",
          "Whether you sell or share personal information, as those words are defined in the states you serve.",
          "How long you keep data, and how someone asks for access or deletion.",
        ],
      },
    ],
  },
  {
    handle: "terms-of-service",
    title: "Terms of Service",
    eyebrow: "Terms",
    lede: "The terms of sale should match the way you actually sell.",
    blocks: [
      {
        type: "note",
        text: "Do not publish these paragraphs as your terms. They are a list of decisions. Have counsel write the agreement, including limitation of liability, governing law, and how disputes are handled.",
      },
      { type: "h", text: "Decisions to make" },
      {
        type: "ul",
        items: [
          "When a contract is formed: when the order is placed, or when you accept it.",
          "Pricing errors, and whether you may cancel.",
          "Title and risk of loss for freight.",
          "Acceptable use of a sauna, including any residential-only limit.",
          "How these terms relate to the warranty, the shipping policy, and the returns policy.",
        ],
      },
    ],
  },
];

export const articles = [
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
        text: "A sauna is a small building that you will walk to in a robe. The best place is the one you will actually use: close enough to the house, private from the neighbors, and level enough that the floor does not twist.",
      },
      {
        type: "h",
        text: "Start with the ground",
      },
      {
        type: "p",
        text: "Barrel rooms want a level pad or a deck that can carry the weight. Cabin rooms often want a stone or concrete base, sometimes piers. The supplier drawing — not a photograph — tells you which. Soft lawn that looks romantic in summer can heave, pond, or rot a sill.",
      },
      {
        type: "h",
        text: "Path, privacy, and the truck",
      },
      {
        type: "p",
        text: "Walk the route from the bedroom or the shower. Then walk the route a freight truck can reach. A beautiful site at the bottom of a narrow garden is a crane, or a refusal, if you do not plan the carry. Privacy is a fence, a hedge, or the way the door faces — decide it before the crate is on the stone.",
      },
      {
        type: "p",
        text: "Leave the clearances the manufacturer draws, including room to service a heater and to open the door fully. If you add a cold plunge, leave a surface that can hold it full of water, and a way to drain it without flooding a foundation.",
      },
    ] as Block[],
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
        text: "The names describe form and heat, not a ranking. A barrel is a rounded outdoor shell with an efficient footprint. A cabin is a small building, often with more glass and a shape that sits easily next to a house. An infrared room is usually indoors, and it heats the body with panels rather than a stove and stones.",
      },
      {
        type: "h",
        text: "How to choose without a myth",
      },
      {
        type: "ul",
        items: [
          "If the ritual you want is a very hot room and water on stones, look at traditional electric or wood-fired heaters — barrel, cabin, or a Finnish house.",
          "If the room must live inside, measure doors and confirm the electrical load. Infrared is the usual indoor path; a traditional indoor room is possible only if the specification says so.",
          "If the garden is small, compare outside dimensions, not just seating. A four-person barrel and a four-person cabin do not occupy the same rectangle.",
          "Ignore any temperature claim that is not printed by the manufacturer of the exact model.",
        ],
      },
      {
        type: "p",
        text: "Read seating, dimensions, heater, and installation on the product. If a line says the supplier has not provided it, ask before you buy. That pause is the point of a considered purchase.",
      },
    ] as Block[],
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
        text: "A sauna does not arrive like a lamp. Freight drivers are not a installation crew unless your shipping terms say they are. Before the day, know whether you have bought curbside delivery or something more, and have the site ready.",
      },
      {
        type: "h",
        text: "A short list",
      },
      {
        type: "ul",
        items: [
          "A phone number that will be answered, and an adult on site.",
          "A truck-length of clear street, and a path as wide as the crate.",
          "The base finished, level, and cured if it is concrete.",
          "A plan for stairs, gates, and overhead wires.",
          "Someone who knows not to sign a damaged crate as clean. Note it, photograph it, and write to the contact you publish.",
        ],
      },
      {
        type: "p",
        text: "Lead times and the exact service level belong on your shipping policy. Until they are written there, do not let a product page imply a date.",
      },
    ] as Block[],
  },
];

export function getPage(handle: string) {
  return pages.find((page) => page.handle === handle);
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
