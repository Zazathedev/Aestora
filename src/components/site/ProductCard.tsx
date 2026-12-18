import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/catalog";
import { money } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const prices = product.variants.map((variant) => variant.price);
  const low = Math.min(...prices);
  const high = Math.max(...prices);
  return (
    <article>
      <Link to="/products/$handle" params={{ handle: product.handle }} className="group block">
        <div className="aspect-portrait overflow-hidden bg-beige">
          <img
            src={product.images[0]}
            alt={product.alts[0]}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </div>
        <h3 className="mt-4 font-serif text-2xl text-deep">{product.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-mute">{product.excerpt}</p>
        <p className="mt-3 tabular-nums">{low === high ? money(low) : `From ${money(low)}`}</p>
        <span className="mt-3 inline-flex min-h-11 items-center text-micro tracking-ui text-forest">View product</span>
      </Link>
    </article>
  );
}
