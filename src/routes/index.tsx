import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ProductCard } from "@/components/site/ProductCard";
import { Shell } from "@/components/site/Shell";
import {
  collections,
  featuredHandles,
  getProduct,
  homeCollectionHandles,
} from "@/data/catalog";
import { homeFaqs } from "@/data/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "AESTORA ESSENTIALS — Outdoor Wellness" }],
  }),
  component: Home,
});

const gallery = [
  { src: "/images/hero.jpg", alt: "Cedar barrel sauna in a landscaped garden at dusk", className: "g1" },
  { src: "/images/cabin.jpg", alt: "Modern cedar sauna cabin in a pine forest", className: "g2" },
  { src: "/images/plunge.jpg", alt: "Cedar cold plunge on a stone terrace", className: "g3" },
  { src: "/images/lake.jpg", alt: "Lakeside sauna at sunset", className: "g4" },
  { src: "/images/interior.jpg", alt: "Warm sauna interior with benches and stones", className: "g5" },
  { src: "/images/deck.jpg", alt: "Cedar deck and sauna in a forest", className: "g6" },
  { src: "/images/finnish.jpg", alt: "Traditional timber sauna beside a lake", className: "g7" },
];

const reasons = [
  {
    n: "01",
    title: "Thoughtful craftsmanship",
    text: "Each product page is built to hold the maker’s real details — seating, materials, heater, and dimensions — so a comparison is calm and specific.",
  },
  {
    n: "02",
    title: "Premium materials",
    text: "Cedar and stone lead the collection’s character. The material of any single unit is whatever the supplier states on that product, not a blanket claim.",
  },
  {
    n: "03",
    title: "Elevated outdoor living",
    text: "Barrel rooms, cabins, traditional houses, and cold plunges, edited for gardens, decks, and forest properties.",
  },
  {
    n: "04",
    title: "Dedicated customer support",
    text: "Questions about a product, freight, or an order go through the contact page. Add your support email and hours before launch — they are not published yet.",
  },
];

function Home() {
  return (
    <Shell>
      <section className="relative min-h-svh bg-deep text-cream">
        <img
          src="/images/hero.jpg"
          alt="A cedar barrel sauna glowing at dusk on a stone terrace in a landscaped garden"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-deep/25" />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-deep via-deep/55 to-transparent" />
        <div className="relative flex min-h-svh items-end">
          <div className="wrap pb-16 pt-32 lg:pb-24">
            <p className="eyebrow text-beige">AESTORA ESSENTIALS</p>
            <h1 className="mt-4 max-w-4xl font-serif text-display uppercase text-cream">
              Your private sanctuary, redefined.
            </h1>
            <p className="mt-6 max-w-xl text-base text-ivory sm:text-lg">
              Discover the art of outdoor wellness with thoughtfully designed saunas that bring nature, comfort and relaxation into your everyday life.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/collections/$handle" params={{ handle: "outdoor-saunas" }} className="btn">
                Explore saunas
              </Link>
              <Link to="/pages/$handle" params={{ handle: "about" }} className="btn btn-ivory">
                Discover AESTORA ESSENTIALS
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap">
          <p className="eyebrow">Collections</p>
          <h2 className="mt-3 max-w-xl font-serif text-section text-deep">Rooms for heat, cold, and the garden between them.</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {homeCollectionHandles.map((handle) => {
              const collection = collections.find((item) => item.handle === handle);
              if (!collection) return null;
              return (
                <Link
                  key={handle}
                  to="/collections/$handle"
                  params={{ handle }}
                  className="group block"
                >
                  <div className="aspect-photo overflow-hidden bg-beige">
                    <img
                      src={collection.image}
                      alt={collection.alt}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-3xl text-deep">{collection.title}</h3>
                  <span className="mt-2 inline-flex min-h-11 items-center text-micro tracking-ui text-forest">
                    View collection
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-96">
            <img
              src="/images/grain.jpg"
              alt="Close view of milled cedar"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center px-6 py-16 lg:px-16 lg:py-24">
            <div className="max-w-md">
              <p className="eyebrow">The house</p>
              <h2 className="mt-3 font-serif text-section text-deep">Designed for the art of unwinding.</h2>
              <p className="mt-5 text-ink">
                AESTORA ESSENTIALS is a premium outdoor wellness destination for people making a private place to return to — heat, cold, cedar, and landscape, held in a quiet order.
              </p>
              <p className="mt-4 text-ink">
                Nature. Warmth. Reconnection. The collection is edited, not crowded: outdoor saunas, indoor infrared rooms, cold plunges, and the few objects a ritual needs.
              </p>
              <Link to="/pages/$handle" params={{ handle: "about" }} className="btn mt-8">
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap-wide">
          <div className="wrap mb-10 px-0">
            <p className="eyebrow">Landscape</p>
            <h2 className="mt-3 font-serif text-section text-deep">Where the room meets the ground.</h2>
          </div>
          <div className="gallery">
            {gallery.map((image) => (
              <figure key={image.src + image.className} className={image.className}>
                <img src={image.src} alt={image.alt} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-foam">
        <div className="wrap py-20 lg:py-28">
          <p className="eyebrow">Why AESTORA ESSENTIALS</p>
          <h2 className="mt-3 max-w-xl font-serif text-section text-deep">A purchase this considered deserves plain speech.</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => (
              <article key={reason.n}>
                <p className="font-serif text-3xl text-cedar">{reason.n}</p>
                <h3 className="mt-4 font-serif text-2xl text-deep">{reason.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink">{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Selected</p>
              <h2 className="mt-3 font-serif text-section text-deep">From the collection.</h2>
            </div>
            <Link to="/collections" className="text-micro tracking-ui text-forest">
              All collections
            </Link>
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {featuredHandles.map((handle) => {
              const product = getProduct(handle);
              return product ? <ProductCard key={handle} product={product} /> : null;
            })}
          </div>
        </div>
      </section>

      <section className="bg-deep text-cream">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-96 lg:min-h-[36rem]">
            <img
              src="/images/lake.jpg"
              alt="A small sauna on a lake shore at sunset"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center px-6 py-16 lg:px-16">
            <div className="max-w-md">
              <p className="eyebrow text-cedar">Inspiration</p>
              <h2 className="mt-3 font-serif text-section text-cream">Make room for wellness.</h2>
              <p className="mt-5 text-beige">
                An outdoor sauna changes the way a property is used. The hot room becomes a reason to step outside — morning, evening, in weather — and the garden becomes part of the ritual rather than a view from a window.
              </p>
              <p className="mt-4 text-beige">
                Place it where you will walk to it. Give the cold plunge a surface that can hold it. Leave the rest of the landscape alone.
              </p>
              <Link to="/journal/$slug" params={{ slug: "placing-a-sauna-in-the-garden" }} className="btn btn-ivory mt-8">
                Read the journal
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Guests</p>
            <h2 className="mt-3 font-serif text-section text-deep">In their own words.</h2>
            <p className="mt-5 text-ink">
              Verified reviews appear here when a Shopify reviews app is connected. AESTORA ESSENTIALS does not publish unnamed testimonials, invented ratings, or borrowed praise.
            </p>
          </div>
          <div className="border border-line bg-ivory p-8 lg:col-span-8 lg:p-12">
            <p className="font-serif text-3xl text-deep">No reviews are shown until they are real.</p>
            <p className="mt-4 max-w-xl text-mute">
              When you install a reviews app, its block sits in this space on the homepage and on each product. Until then, the page stays quiet rather than persuasive.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 className="mt-3 font-serif text-section text-deep">Before you decide.</h2>
            <Link to="/pages/$handle" params={{ handle: "faq" }} className="btn mt-8">
              All questions
            </Link>
          </div>
          <div className="lg:col-span-8">
            {homeFaqs.map((item) => (
              <details key={item.q} className="border-b border-line">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-serif text-2xl text-deep">
                  {item.q}
                  <span aria-hidden className="text-cedar">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-ink">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </Shell>
  );
}

export function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="bg-forest text-cream">
      <div className="wrap grid items-end gap-10 py-20 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="eyebrow text-beige">Correspondence</p>
          <h2 className="mt-3 font-serif text-section text-cream">The art of wellness, delivered.</h2>
          <p className="mt-4 max-w-md text-beige">
            Occasional notes on placing a sauna, caring for cedar, and what is new in the collection. No invented urgency.
          </p>
        </div>
        {done ? (
          <p className="max-w-md text-cream">
            This preview does not keep your address. On the installed theme, the form subscribes visitors to your Shopify customer list.
          </p>
        ) : (
          <form
            className="flex flex-col gap-4 sm:flex-row sm:items-end"
            onSubmit={(event) => {
              event.preventDefault();
              setDone(true);
            }}
          >
            <label className="block flex-1">
              <span className="sr-only">Email</span>
              <input required type="email" placeholder="Email address" className="field field-light" />
            </label>
            <button className="btn btn-ivory" type="submit">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
