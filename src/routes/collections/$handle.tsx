import { createFileRoute, notFound } from "@tanstack/react-router";
import { useMemo, useState, type ReactNode } from "react";
import { ProductCard } from "@/components/site/ProductCard";
import { Shell } from "@/components/site/Shell";
import { getCollection, productsIn, type Product } from "@/data/catalog";

export const Route = createFileRoute("/collections/$handle")({
  head: ({ params }) => ({
    meta: [{ title: `${getCollection(params.handle)?.title ?? "Collection"} — AESTORA ESSENTIALS` }],
  }),
  component: CollectionPage,
});

type Sort = "featured" | "price-asc" | "price-desc" | "name";

function CollectionPage() {
  const { handle } = Route.useParams();
  const collection = getCollection(handle);
  const source = productsIn(handle);
  const [sort, setSort] = useState<Sort>("featured");
  const [capacity, setCapacity] = useState<number | "all">("all");
  const [visible, setVisible] = useState(9);
  const capacities = [...new Set(source.map((product) => product.capacity).filter((value): value is number => value !== null))].sort(
    (a, b) => a - b,
  );

  const filtered = useMemo(() => {
    let list = source.filter((product) => capacity === "all" || product.capacity === capacity);
    list = [...list].sort((a, b) => compare(a, b, sort));
    return list;
  }, [source, capacity, sort]);

  if (!collection) throw notFound();

  const shown = filtered.slice(0, visible);

  return (
    <Shell>
      <header className="relative min-h-[28rem] bg-deep text-cream">
        <img src={collection.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-deep/45" />
        <div className="relative flex min-h-[28rem] items-end">
          <div className="wrap pb-12">
            <p className="eyebrow text-beige">{collection.eyebrow}</p>
            <h1 className="mt-3 font-serif text-title text-cream">{collection.title}</h1>
            <p className="mt-4 max-w-xl text-ivory">{collection.intro}</p>
          </div>
        </div>
      </header>
      <div className="wrap py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
          <p className="text-sm text-mute">
            {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {capacities.length > 0 ? (
              <fieldset className="flex flex-wrap gap-2">
                <legend className="sr-only">Seating</legend>
                <FilterChip active={capacity === "all"} onClick={() => { setCapacity("all"); setVisible(9); }}>
                  All seating
                </FilterChip>
                {capacities.map((value) => (
                  <FilterChip
                    key={value}
                    active={capacity === value}
                    onClick={() => {
                      setCapacity(value);
                      setVisible(9);
                    }}
                  >
                    {value} seats
                  </FilterChip>
                ))}
              </fieldset>
            ) : null}
            <label className="text-sm text-mute">
              <span className="sr-only">Sort</span>
              <select
                className="min-h-11 bg-transparent pr-2 text-ink"
                value={sort}
                onChange={(event) => setSort(event.target.value as Sort)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
        </div>
        {shown.length === 0 ? (
          <p className="py-20 text-mute">Nothing in this collection matches that seating. Clear the filter to see the full edit.</p>
        ) : (
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        )}
        {visible < filtered.length ? (
          <div className="mt-12 flex justify-center">
            <button type="button" className="btn btn-ghost" onClick={() => setVisible((count) => count + 6)}>
              Load more
            </button>
          </div>
        ) : null}
      </div>
    </Shell>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-11 border px-3 text-micro tracking-ui ${active ? "border-forest bg-forest text-cream" : "border-line text-ink"}`}
    >
      {children}
    </button>
  );
}

function priceOf(product: Product) {
  return Math.min(...product.variants.map((variant) => variant.price));
}

function compare(a: Product, b: Product, sort: Sort) {
  if (sort === "price-asc") return priceOf(a) - priceOf(b);
  if (sort === "price-desc") return priceOf(b) - priceOf(a);
  if (sort === "name") return a.title.localeCompare(b.title);
  return 0;
}
