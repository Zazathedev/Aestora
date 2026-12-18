import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/Shell";
import { collections } from "@/data/catalog";

export const Route = createFileRoute("/collections/")({
  head: () => ({ meta: [{ title: "Our Collections — AESTORA ESSENTIALS" }] }),
  component: CollectionsIndex,
});

function CollectionsIndex() {
  return (
    <Shell>
      <header className="bg-ivory">
        <div className="wrap py-16 lg:py-24">
          <p className="eyebrow">Our collections</p>
          <h1 className="mt-4 max-w-3xl font-serif text-title text-deep">The rooms, and what surrounds them.</h1>
          <p className="mt-5 max-w-xl text-lg">
            Outdoor saunas, an indoor infrared collection, cold plunges, heaters, and accessories. Choose by the way you want to unwind, then read the product before you commit.
          </p>
        </div>
      </header>
      <div className="wrap grid gap-12 py-16 md:grid-cols-2">
        {collections.map((collection) => (
          <Link key={collection.handle} to="/collections/$handle" params={{ handle: collection.handle }} className="group block">
            <div className="aspect-cinema overflow-hidden bg-beige">
              <img src={collection.image} alt={collection.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <p className="eyebrow mt-5">{collection.eyebrow}</p>
            <h2 className="mt-2 font-serif text-4xl text-deep">{collection.title}</h2>
            <p className="mt-3 max-w-md text-mute">{collection.intro}</p>
          </Link>
        ))}
      </div>
    </Shell>
  );
}
