export type Spec = { label: string; value: string };

export type Variant = {
  id: string;
  title: string;
  price: number;
  available: boolean;
};

export type Product = {
  handle: string;
  title: string;
  collection: string;
  excerpt: string;
  description: string[];
  images: string[];
  alts: string[];
  capacity: number | null;
  variants: Variant[];
  specs: Spec[];
  faqs: { q: string; a: string }[];
};

export type Collection = {
  handle: string;
  title: string;
  eyebrow: string;
  intro: string;
  image: string;
  alt: string;
};

export const SPEC_NOTE =
  "Sample figures for this design preview. In the Shopify theme, specification rows are printed only from product metafields you enter. Empty supplier data stays hidden — nothing is invented.";

const outdoorFaqs = [
  {
    q: "What should I confirm before I order?",
    a: "Seating, outside dimensions, heater type, electrical requirements, and the base the sauna needs. Those details belong on the product once your supplier provides them. This preview does not substitute for that sheet.",
  },
  {
    q: "Is installation included?",
    a: "Not unless a specific product listing says so. Plan for a level base and, where a heater needs power, a licensed electrician. Local codes govern clearances and permits.",
  },
  {
    q: "How does delivery work?",
    a: "Large saunas are freight shipments. Coverage, lead time, and what arrives crated or pre-assembled must be published on the shipping policy and on the product. They are not stated as a promise here.",
  },
];

const indoorFaqs = [
  {
    q: "Can this replace a traditional steam sauna?",
    a: "Infrared rooms heat the body differently from a stove-and-stone sauna. Compare the heater or panel type on the product, and read the manufacturer guidance shipped with the unit.",
  },
  {
    q: "What electrical work is required?",
    a: "Only the circuit named by the manufacturer. Have a licensed electrician confirm the panel, voltage, and local code before you order.",
  },
  {
    q: "Where should it be placed?",
    a: "On a floor that can take the weight, with the clearances the manufacturer specifies, and with ventilation as directed. Measure the room, including the path the crate must travel.",
  },
];

const plungeFaqs = [
  {
    q: "How is the water cared for?",
    a: "Follow the manufacturer. Filtration, chillers, and sanitation differ by model and are not assumed here. Publish the care method on the product before you sell it.",
  },
  {
    q: "Where can it sit?",
    a: "On a level surface that can carry the filled weight, with drainage considered. Confirm the filled weight and electrical needs with the supplier.",
  },
];

const accessoryFaqs = [
  {
    q: "Will this fit every sauna?",
    a: "Buckets, textiles, and thermometers are general companions. Heaters must match the room volume and the electrical service. Confirm heater sizing with the supplier before purchase.",
  },
];

function variant(handle: string, key: string, title: string, price: number): Variant {
  return { id: `${handle}--${key}`, title, price, available: true };
}

function specs(rows: Spec[]): Spec[] {
  return rows;
}

export const collections: Collection[] = [
  {
    handle: "outdoor-saunas",
    title: "Outdoor Saunas",
    eyebrow: "Outdoor",
    intro:
      "Barrel rooms, cabin saunas, and traditional Finnish houses — edited for gardens, decks, and forest properties in the United States.",
    image: "/images/hero.jpg",
    alt: "Cedar barrel sauna on a stone terrace in a landscaped garden at dusk",
  },
  {
    handle: "outdoor-barrel-saunas",
    title: "Outdoor Barrel Saunas",
    eyebrow: "Outdoor",
    intro:
      "A rounded cedar shell with a modest footprint. Barrel saunas suit a deck or a level pad, with warmth gathered in a single room.",
    image: "/images/barrel.jpg",
    alt: "Western red cedar barrel sauna on a wooden deck in a pine forest",
  },
  {
    handle: "outdoor-cabin-saunas",
    title: "Outdoor Cabin Saunas",
    eyebrow: "Outdoor",
    intro:
      "Architectural cedar cabins with a rectangular plan, often with larger glazing, for a garden that is lived in as much as it is looked at.",
    image: "/images/cabin.jpg",
    alt: "Modern cedar sauna cabin on a stone plinth in a pine forest",
  },
  {
    handle: "traditional-finnish-saunas",
    title: "Traditional Finnish Saunas",
    eyebrow: "Outdoor",
    intro:
      "Darker timber, a simple roof, and the ritual of a hot room beside the landscape. Confirm stove type — wood-fired or electric — on each product.",
    image: "/images/finnish.jpg",
    alt: "Dark timber Finnish sauna beside a still lake and birch trees",
  },
  {
    handle: "indoor-infrared-saunas",
    title: "Indoor Infrared Saunas",
    eyebrow: "Indoor",
    intro:
      "Cedar rooms for inside the house. Infrared heats differently from a traditional stove. Read the panel or heater specification before you choose a size.",
    image: "/images/infrared.jpg",
    alt: "Pale cedar indoor sauna interior with tiered benches and warm light",
  },
  {
    handle: "cold-plunges",
    title: "Cold Plunges",
    eyebrow: "Cold",
    intro:
      "A cold bath beside the hot room. Confirm volume, chiller, and filled weight with the supplier — those figures are not assumed by the collection.",
    image: "/images/plunge.jpg",
    alt: "Oval cedar cold plunge filled with still water on a limestone terrace",
  },
  {
    handle: "sauna-heaters",
    title: "Sauna Heaters",
    eyebrow: "Heat",
    intro:
      "Heaters for traditional rooms. Match kilowatts and voltage to the sauna volume and to the electrical service a licensed electrician can provide.",
    image: "/images/heater.jpg",
    alt: "Wall-mounted sauna heater topped with volcanic stones against cedar",
  },
  {
    handle: "sauna-accessories",
    title: "Sauna Accessories",
    eyebrow: "Ritual",
    intro:
      "Buckets, ladles, linen, and the small instruments of a sauna ritual. Quiet objects, made to live next to cedar.",
    image: "/images/accessories.jpg",
    alt: "Wooden sauna bucket, ladle, linen towels, and a thermometer on a cedar bench",
  },
];

const sharedInstall =
  "Level base or floor, manufacturer clearances, and electrical work by a licensed electrician where power is required. Local code governs.";

export const products: Product[] = [
  {
    handle: "solace-barrel-four",
    title: "Solace Barrel, Four",
    collection: "outdoor-barrel-saunas",
    excerpt: "A four-seat cedar barrel for a terrace or a quiet corner of the garden.",
    description: [
      "The Solace Barrel, Four is a sample outdoor room in the AESTORA ESSENTIALS preview catalog. It shows how a smaller barrel sauna is presented: photography, configuration, and a specification table ready for supplier data.",
      "Barrel saunas use a rounded shell and sit on a level outdoor pad or deck. Wood species, exact dimensions, and the heater are confirmed on the supplier sheet before anything is published as fact.",
    ],
    images: ["/images/barrel.jpg", "/images/hero.jpg", "/images/interior.jpg"],
    alts: [
      "Cedar barrel sauna on a forest deck",
      "Cedar barrel sauna glowing at dusk in a landscaped garden",
      "Warm cedar sauna interior with benches and heater stones",
    ],
    capacity: 4,
    variants: [variant("solace-barrel-four", "classic", "Classic entry", 4180)],
    specs: specs([
      { label: "Seating", value: "4 — sample configuration" },
      { label: "Form", value: "Outdoor barrel" },
      { label: "Wood", value: "Confirm species with the supplier. Cedar is typical for this category." },
      { label: "Heater", value: "Not specified in this preview. Publish type, fuel, and power from the supplier." },
      { label: "Temperature", value: "Follow the heater manufacturer. Do not publish a range you have not verified." },
      { label: "Dimensions", value: "Add length, diameter, and height from the supplier drawing." },
      { label: "Installation", value: sharedInstall },
      { label: "Shipping", value: "Freight within the United States. Lead time is unpublished until you set it." },
      { label: "Warranty", value: "No term is stated. Publish the supplier warranty before sale." },
    ]),
    faqs: outdoorFaqs,
  },
  {
    handle: "solace-barrel-six",
    title: "Solace Barrel, Six",
    collection: "outdoor-barrel-saunas",
    excerpt: "The six-seat barrel — the collection’s most familiar outdoor room.",
    description: [
      "Solace Barrel, Six is the preview’s central outdoor sauna. Two sample configurations show how options and price should behave. Neither configuration is a real supplier SKU.",
      "Use the specification table as the pattern for seating, wood, heater, dimensions, installation, shipping, and warranty. Replace every sample line with manufacturer data.",
    ],
    images: ["/images/hero.jpg", "/images/barrel.jpg", "/images/interior.jpg", "/images/grain.jpg"],
    alts: [
      "Cedar barrel sauna on a stone terrace at golden hour",
      "Three-quarter view of a cedar barrel sauna on a deck",
      "Sauna interior with steam, benches, and heater stones",
      "Close view of cedar grain",
    ],
    capacity: 6,
    variants: [
      variant("solace-barrel-six", "classic", "Classic entry", 4860),
      variant("solace-barrel-six", "glazed", "Glazed rear wall", 5340),
    ],
    specs: specs([
      { label: "Seating", value: "6 — sample configuration" },
      { label: "Form", value: "Outdoor barrel" },
      { label: "Wood", value: "Confirm species with the supplier. Cedar is typical for this category." },
      { label: "Heater", value: "Not specified in this preview. Publish type and power from the supplier." },
      { label: "Configurations", value: "Classic entry, or a glazed rear wall. Sample options only." },
      { label: "Dimensions", value: "Add length, diameter, and height from the supplier drawing." },
      { label: "Installation", value: sharedInstall },
      { label: "Shipping", value: "Freight within the United States. Lead time is unpublished until you set it." },
      { label: "Warranty", value: "No term is stated. Publish the supplier warranty before sale." },
    ]),
    faqs: outdoorFaqs,
  },
  {
    handle: "solace-barrel-eight",
    title: "Solace Barrel, Eight",
    collection: "outdoor-barrel-saunas",
    excerpt: "A longer barrel for households who share the room.",
    description: [
      "Solace Barrel, Eight extends the same cedar barrel language for a larger group. Dimensions, weight, and heater size change with length — publish the supplier’s numbers, not an estimate.",
    ],
    images: ["/images/barrel.jpg", "/images/deck.jpg", "/images/interior.jpg"],
    alts: [
      "Cedar barrel sauna on a deck",
      "Cedar cabin and lounge on a forest deck",
      "Warm sauna benches and heater stones",
    ],
    capacity: 8,
    variants: [variant("solace-barrel-eight", "classic", "Classic entry", 5620)],
    specs: specs([
      { label: "Seating", value: "8 — sample configuration" },
      { label: "Form", value: "Outdoor barrel" },
      { label: "Wood", value: "Confirm species with the supplier." },
      { label: "Heater", value: "Size the heater to this longer room using the supplier’s guidance." },
      { label: "Dimensions", value: "Add length, diameter, and height from the supplier drawing." },
      { label: "Installation", value: sharedInstall },
      { label: "Shipping", value: "Freight. Confirm the path, crane, or carry-in before you promise delivery." },
      { label: "Warranty", value: "No term is stated. Publish the supplier warranty before sale." },
    ]),
    faqs: outdoorFaqs,
  },
  {
    handle: "haven-cabin-four",
    title: "Haven Cabin, Four",
    collection: "outdoor-cabin-saunas",
    excerpt: "A compact cedar cabin with a picture window onto the trees.",
    description: [
      "Haven Cabin, Four is a sample of the architectural outdoor sauna: vertical timber, a rectangular plan, and glass that faces the garden.",
      "Two exterior finishes are shown so the variant selector can be reviewed. Finishes, glazing, and structure must match the unit you actually sell.",
    ],
    images: ["/images/cabin.jpg", "/images/deck.jpg", "/images/infrared.jpg"],
    alts: [
      "Modern cedar sauna cabin in a pine clearing",
      "Sauna cabin on a cedar deck in the forest",
      "Cedar sauna interior with benches and a glass wall",
    ],
    capacity: 4,
    variants: [
      variant("haven-cabin-four", "natural", "Natural cedar", 5240),
      variant("haven-cabin-four", "dark", "Dark exterior", 5240),
    ],
    specs: specs([
      { label: "Seating", value: "4 — sample configuration" },
      { label: "Form", value: "Outdoor cabin" },
      { label: "Wood", value: "Confirm cladding and interior species with the supplier." },
      { label: "Glazing", value: "Sample cabin shown with a large window. Publish the real glass specification." },
      { label: "Heater", value: "Not specified in this preview." },
      { label: "Dimensions", value: "Add exterior and interior dimensions from the supplier drawing." },
      { label: "Installation", value: sharedInstall },
      { label: "Shipping", value: "Freight within the United States. Lead time unpublished." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: outdoorFaqs,
  },
  {
    handle: "haven-cabin-six",
    title: "Haven Cabin, Six",
    collection: "outdoor-cabin-saunas",
    excerpt: "A six-seat cabin for a deck that is part of daily life.",
    description: [
      "Haven Cabin, Six is the larger sample cabin. It is presented with the same calm product page as the smaller room, so a high-ticket decision has room to breathe.",
    ],
    images: ["/images/deck.jpg", "/images/cabin.jpg", "/images/interior.jpg"],
    alts: [
      "Cedar sauna cabin and outdoor lounge on a forest deck",
      "Cedar cabin on a stone base among pines",
      "Warm interior with heater stones",
    ],
    capacity: 6,
    variants: [variant("haven-cabin-six", "natural", "Natural cedar", 5980)],
    specs: specs([
      { label: "Seating", value: "6 — sample configuration" },
      { label: "Form", value: "Outdoor cabin" },
      { label: "Wood", value: "Confirm cladding and interior species with the supplier." },
      { label: "Heater", value: "Not specified in this preview." },
      { label: "Dimensions", value: "Add exterior and interior dimensions from the supplier drawing." },
      { label: "Installation", value: sharedInstall },
      { label: "Shipping", value: "Freight within the United States. Lead time unpublished." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: outdoorFaqs,
  },
  {
    handle: "northline-four",
    title: "Northline, Four",
    collection: "traditional-finnish-saunas",
    excerpt: "A traditional timber house for the edge of a property.",
    description: [
      "Northline, Four borrows the silhouette of a Finnish yard sauna: a simple roof, a door, and a room scaled for a few people. Stove type — wood-fired or electric — is a supplier decision and is not claimed here.",
    ],
    images: ["/images/finnish.jpg", "/images/lake.jpg", "/images/interior.jpg"],
    alts: [
      "Dark timber sauna beside a lake",
      "Small cedar sauna on a lakeside deck at sunset",
      "Traditional sauna interior with stones and steam",
    ],
    capacity: 4,
    variants: [variant("northline-four", "standard", "Standard", 4680)],
    specs: specs([
      { label: "Seating", value: "4 — sample configuration" },
      { label: "Form", value: "Traditional outdoor sauna" },
      { label: "Heat source", value: "Confirm wood-fired or electric with the supplier. Do not assume a chimney." },
      { label: "Wood", value: "Confirm species and exterior finish with the supplier." },
      { label: "Dimensions", value: "Add from the supplier drawing." },
      { label: "Installation", value: "Includes stove clearances. Wood-fired models need the flue the manufacturer specifies, installed to code." },
      { label: "Shipping", value: "Freight within the United States. Lead time unpublished." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: outdoorFaqs,
  },
  {
    handle: "northline-six",
    title: "Northline, Six",
    collection: "traditional-finnish-saunas",
    excerpt: "A larger traditional room, still plain in outline.",
    description: [
      "Northline, Six is the larger sample in the traditional collection. Changing the stove changes the foundation, the flue, and the electrical plan. Publish that choice explicitly.",
    ],
    images: ["/images/lake.jpg", "/images/finnish.jpg", "/images/interior.jpg"],
    alts: [
      "Lakeside sauna at sunset with a stone path",
      "Traditional dark sauna by the water",
      "Heater stones in a cedar room",
    ],
    capacity: 6,
    variants: [variant("northline-six", "standard", "Standard", 5420)],
    specs: specs([
      { label: "Seating", value: "6 — sample configuration" },
      { label: "Form", value: "Traditional outdoor sauna" },
      { label: "Heat source", value: "Confirm wood-fired or electric with the supplier." },
      { label: "Wood", value: "Confirm species and exterior finish with the supplier." },
      { label: "Dimensions", value: "Add from the supplier drawing." },
      { label: "Installation", value: sharedInstall },
      { label: "Shipping", value: "Freight within the United States. Lead time unpublished." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: outdoorFaqs,
  },
  {
    handle: "lumen-infrared-two",
    title: "Lumen Infrared, Two",
    collection: "indoor-infrared-saunas",
    excerpt: "A two-person cedar room for a dressing room or a quiet corner.",
    description: [
      "Lumen Infrared, Two is a sample indoor room. Infrared panels are not a stove and stones. The electrical load and the recommended air temperature come from the manufacturer, not from this preview.",
    ],
    images: ["/images/infrared.jpg", "/images/interior.jpg", "/images/grain.jpg"],
    alts: [
      "Pale cedar indoor sauna with tiered benches",
      "Warmer traditional interior with heater stones",
      "Cedar grain detail",
    ],
    capacity: 2,
    variants: [variant("lumen-infrared-two", "standard", "Standard", 3280)],
    specs: specs([
      { label: "Seating", value: "2 — sample configuration" },
      { label: "Form", value: "Indoor infrared" },
      { label: "Wood", value: "Confirm interior species with the supplier." },
      { label: "Heating", value: "Infrared. Publish panel type and power from the supplier. Not a steam generator." },
      { label: "Temperature", value: "Publish only the range the manufacturer states." },
      { label: "Dimensions", value: "Add exterior dimensions and the door swing." },
      { label: "Installation", value: "Indoor floor loading, ventilation, and a circuit sized by a licensed electrician." },
      { label: "Shipping", value: "Confirm parcel or freight. Lead time unpublished." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: indoorFaqs,
  },
  {
    handle: "lumen-infrared-four",
    title: "Lumen Infrared, Four",
    collection: "indoor-infrared-saunas",
    excerpt: "A four-person indoor room with the same pale cedar calm.",
    description: [
      "Lumen Infrared, Four gives a household a shared indoor room. Measure the doorway and the turn into the room before you order a crate this size.",
    ],
    images: ["/images/infrared.jpg", "/images/grain.jpg", "/images/interior.jpg"],
    alts: [
      "Indoor cedar sauna interior",
      "Close cedar boards",
      "Sauna benches in warm light",
    ],
    capacity: 4,
    variants: [variant("lumen-infrared-four", "standard", "Standard", 3960)],
    specs: specs([
      { label: "Seating", value: "4 — sample configuration" },
      { label: "Form", value: "Indoor infrared" },
      { label: "Wood", value: "Confirm interior species with the supplier." },
      { label: "Heating", value: "Infrared. Publish panel type and power from the supplier." },
      { label: "Dimensions", value: "Add exterior dimensions and the required clearance." },
      { label: "Installation", value: "Indoor floor loading, ventilation, and a licensed electrician." },
      { label: "Shipping", value: "Confirm how the unit enters the house. Lead time unpublished." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: indoorFaqs,
  },
  {
    handle: "stillwater-plunge",
    title: "Stillwater Plunge",
    collection: "cold-plunges",
    excerpt: "A cedar cold bath for the terrace beside the sauna.",
    description: [
      "Stillwater Plunge is a sample cold bath: an oval cedar tub, still water, and a stone terrace. Chiller, filtration, and sanitation are model-specific and are left blank until the supplier provides them.",
    ],
    images: ["/images/plunge.jpg", "/images/deck.jpg", "/images/lake.jpg"],
    alts: [
      "Oval cedar cold plunge on limestone",
      "Outdoor deck beside a cedar sauna",
      "Lake and sauna at the water’s edge",
    ],
    capacity: null,
    variants: [variant("stillwater-plunge", "standard", "Standard", 3640)],
    specs: specs([
      { label: "Form", value: "Cold plunge" },
      { label: "Shell", value: "Confirm material with the supplier. The preview photograph shows cedar." },
      { label: "Volume", value: "Add water volume from the supplier." },
      { label: "Filled weight", value: "Add filled weight before you specify a terrace or deck." },
      { label: "Chiller", value: "State whether a chiller is included. Do not assume one." },
      { label: "Electrical", value: "Publish the circuit only if the model needs power." },
      { label: "Installation", value: "Level support, drainage, and winter care per the manufacturer." },
      { label: "Shipping", value: "Confirm freight or parcel. Lead time unpublished." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: plungeFaqs,
  },
  {
    handle: "stonewell-plunge",
    title: "Stonewell Plunge",
    collection: "cold-plunges",
    excerpt: "A second cold-bath proportion, for a longer soak.",
    description: [
      "Stonewell Plunge is the alternate sample in the cold collection, so two price points and two photographs can be compared. Treat every technical line as unpublished until you replace it.",
    ],
    images: ["/images/plunge.jpg", "/images/lake.jpg", "/images/grain.jpg"],
    alts: [
      "Cedar cold plunge beside a timber wall",
      "Lakeside sauna in evening light",
      "Wood grain",
    ],
    capacity: null,
    variants: [variant("stonewell-plunge", "standard", "Standard", 4180)],
    specs: specs([
      { label: "Form", value: "Cold plunge" },
      { label: "Shell", value: "Confirm material with the supplier." },
      { label: "Volume", value: "Add water volume from the supplier." },
      { label: "Chiller", value: "State whether a chiller is included." },
      { label: "Installation", value: "Level support and drainage per the manufacturer." },
      { label: "Shipping", value: "Lead time unpublished." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: plungeFaqs,
  },
  {
    handle: "ember-heater-6",
    title: "Ember Heater, 6 kW",
    collection: "sauna-heaters",
    excerpt: "A sample electric heater for a smaller traditional room.",
    description: [
      "Ember Heater, 6 kW uses a sample power figure so the heater collection has a recognizable scale. Do not treat 6 kW as a recommendation for a specific sauna. Match the heater to room volume using the manufacturer’s table, and have an electrician confirm the circuit.",
    ],
    images: ["/images/heater.jpg", "/images/interior.jpg"],
    alts: [
      "Electric sauna heater with volcanic stones on a cedar wall",
      "Heater stones inside a cedar sauna",
    ],
    capacity: null,
    variants: [variant("ember-heater-6", "240", "240 volt sample", 980)],
    specs: specs([
      { label: "Type", value: "Electric sauna heater — sample" },
      { label: "Power", value: "6 kW is a sample label, not a sizing guarantee." },
      { label: "Voltage", value: "Sample option: 240 volt. Confirm with the supplier and the electrician." },
      { label: "Stones", value: "Publish stone mass if the supplier requires a specific load." },
      { label: "Clearances", value: "Use the manufacturer’s clearance diagram. It is not reproduced here." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: accessoryFaqs,
  },
  {
    handle: "ember-heater-9",
    title: "Ember Heater, 9 kW",
    collection: "sauna-heaters",
    excerpt: "A sample electric heater for a larger traditional room.",
    description: [
      "Ember Heater, 9 kW is the larger sample. The kilowatt figure is a label for the preview, not advice that a particular AESTORA room needs 9 kW.",
    ],
    images: ["/images/interior.jpg", "/images/heater.jpg"],
    alts: [
      "Sauna stones and cedar benches",
      "Wall-mounted heater with stones",
    ],
    capacity: null,
    variants: [variant("ember-heater-9", "240", "240 volt sample", 1280)],
    specs: specs([
      { label: "Type", value: "Electric sauna heater — sample" },
      { label: "Power", value: "9 kW is a sample label, not a sizing guarantee." },
      { label: "Voltage", value: "Sample option: 240 volt. Confirm before sale." },
      { label: "Clearances", value: "Use the manufacturer’s diagram." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: accessoryFaqs,
  },
  {
    handle: "cedar-ritual-set",
    title: "Cedar Ritual Set",
    collection: "sauna-accessories",
    excerpt: "Bucket, ladle, and the few tools a hot room actually uses.",
    description: [
      "The Cedar Ritual Set is a sample accessory: a bucket and ladle in the photograph, presented as a single product. List the real contents, wood species, and capacity before you take an order.",
    ],
    images: ["/images/accessories.jpg", "/images/grain.jpg"],
    alts: [
      "Sauna bucket, ladle, linen, and thermometer on cedar",
      "Cedar boards",
    ],
    capacity: null,
    variants: [variant("cedar-ritual-set", "standard", "Standard", 186)],
    specs: specs([
      { label: "Contents", value: "Publish the exact pieces included. The photograph is art direction, not a packing list." },
      { label: "Material", value: "Confirm wood and metal with the supplier." },
      { label: "Care", value: "Empty the bucket after use and let wood dry. Follow the supplier if they say otherwise." },
      { label: "Shipping", value: "Likely parcel. Confirm." },
      { label: "Warranty", value: "No term is stated." },
    ]),
    faqs: accessoryFaqs,
  },
  {
    handle: "linen-rest-set",
    title: "Linen Rest Set",
    collection: "sauna-accessories",
    excerpt: "Washed linen in a warm neutral, for the bench outside the door.",
    description: [
      "The Linen Rest Set is a sample textile. Fiber, size, and number of pieces must be the supplier’s, not an assumption from the photograph.",
    ],
    images: ["/images/accessories.jpg", "/images/infrared.jpg"],
    alts: [
      "Folded linen beside a wooden bucket",
      "Cedar sauna interior",
    ],
    capacity: null,
    variants: [variant("linen-rest-set", "standard", "Standard", 220)],
    specs: specs([
      { label: "Textile", value: "Confirm fiber content. Linen is the sample description." },
      { label: "Pieces", value: "Publish the count and dimensions." },
      { label: "Care", value: "Publish wash instructions from the supplier." },
      { label: "Shipping", value: "Likely parcel. Confirm." },
    ]),
    faqs: accessoryFaqs,
  },
];

const outdoorHandles = new Set([
  "outdoor-barrel-saunas",
  "outdoor-cabin-saunas",
  "traditional-finnish-saunas",
]);

export const featuredHandles = [
  "solace-barrel-six",
  "haven-cabin-four",
  "northline-four",
  "stillwater-plunge",
];

export const homeCollectionHandles = [
  "outdoor-barrel-saunas",
  "outdoor-cabin-saunas",
  "traditional-finnish-saunas",
  "indoor-infrared-saunas",
  "cold-plunges",
  "sauna-accessories",
];

export function getCollection(handle: string) {
  return collections.find((collection) => collection.handle === handle);
}

export function getProduct(handle: string) {
  return products.find((product) => product.handle === handle);
}

export function productsIn(handle: string) {
  if (handle === "outdoor-saunas") {
    return products.filter((product) => outdoorHandles.has(product.collection));
  }
  return products.filter((product) => product.collection === handle);
}

export function findVariant(variantId: string) {
  for (const product of products) {
    const variant = product.variants.find((item) => item.id === variantId);
    if (variant) return { product, variant };
  }
  return undefined;
}

export function relatedProducts(product: Product) {
  return products.filter((item) => item.collection === product.collection && item.handle !== product.handle).slice(0, 3);
}
