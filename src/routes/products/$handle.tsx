import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "@/components/site/ProductCard";
import { Shell } from "@/components/site/Shell";
import { SPEC_NOTE, getProduct, relatedProducts } from "@/data/catalog";
import { useCart } from "@/lib/cart-store";
import { money } from "@/lib/format";

export const Route = createFileRoute("/products/$handle")({
  head: ({ params }) => ({
    meta: [{ title: `${getProduct(params.handle)?.title ?? "Product"} — AESTORA ESSENTIALS` }],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { handle } = Route.useParams();
  const product = getProduct(handle);
  const [image, setImage] = useState(0);
  const [variantId, setVariantId] = useState(product?.variants[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState(false);
  const add = useCart((state) => state.add);
  const navigate = useNavigate();

  useEffect(() => {
    setImage(0);
    setVariantId(product?.variants[0]?.id ?? "");
    setQty(1);
    setOpen(false);
  }, [handle, product]);

  if (!product) throw notFound();
  const related = relatedProducts(product);
  const variant = product.variants.find((item) => item.id === variantId) ?? product.variants[0];

  function addToCart() {
    if (!product) return;
    add(variant.id, product.handle, qty);
    toast("Added to cart", { description: `${product.title} · ${variant.title}` });
  }

  return (
    <Shell>
      <article className="wrap py-8 lg:py-14">
        <p className="text-sm text-mute">
          <Link to="/collections/$handle" params={{ handle: product.collection }} className="underline">
            Back to the collection
          </Link>
        </p>
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <button type="button" className="block w-full bg-beige" onClick={() => setOpen(true)} aria-label="Enlarge photograph">
              <img src={product.images[image]} alt={product.alts[image] ?? product.title} className="aspect-photo w-full object-cover" />
            </button>
            {product.images.length > 1 ? (
              <ul className="mt-3 grid grid-cols-4 gap-3">
                {product.images.map((src, index) => (
                  <li key={src + index}>
                    <button
                      type="button"
                      aria-label={`Show photograph ${index + 1}`}
                      aria-current={index === image}
                      onClick={() => setImage(index)}
                      className={`block w-full border ${index === image ? "border-forest" : "border-transparent"}`}
                    >
                      <img src={src} alt="" className="aspect-photo w-full object-cover" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="mt-3 text-sm text-mute">
              Lifestyle photography for art direction. In Shopify, these frames are your product images.
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow">AESTORA ESSENTIALS</p>
            <h1 className="mt-3 font-serif text-title text-deep">{product.title}</h1>
            <p className="mt-4 font-serif text-3xl tabular-nums">{money(variant.price)}</p>
            <p className="mt-4 text-ink">{product.excerpt}</p>
            {product.variants.length > 1 ? (
              <fieldset className="mt-8">
                <legend className="text-micro tracking-ui text-mute">Configuration</legend>
                <div className="mt-3 flex flex-col gap-2">
                  {product.variants.map((item) => (
                    <label key={item.id} className={`flex min-h-11 cursor-pointer items-center justify-between border px-4 py-3 ${item.id === variant.id ? "border-forest" : "border-line"}`}>
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="variant"
                          className="accent-forest"
                          checked={item.id === variant.id}
                          onChange={() => setVariantId(item.id)}
                        />
                        {item.title}
                      </span>
                      <span className="tabular-nums">{money(item.price)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-micro tracking-ui text-mute">Quantity</span>
              <button type="button" className="grid h-11 w-11 place-items-center border border-line" aria-label="Decrease quantity" onClick={() => setQty((value) => Math.max(1, value - 1))}>
                −
              </button>
              <span className="w-6 text-center tabular-nums">{qty}</span>
              <button type="button" className="grid h-11 w-11 place-items-center border border-line" aria-label="Increase quantity" onClick={() => setQty((value) => value + 1)}>
                +
              </button>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <button type="button" className="btn" onClick={addToCart}>
                Add to cart
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  if (!product) return;
                  add(variant.id, product.handle, qty);
                  void navigate({ to: "/cart", search: { intent: "checkout" } });
                }}
              >
                Buy now
              </button>
            </div>
            <div className="mt-6 border border-line bg-ivory p-5 text-sm leading-relaxed">
              <p>Large pieces ship by freight within the United States. Lead time is published only when you have set it — it is not stated on this preview.</p>
              <p className="mt-3">
                Questions before you order?{" "}
                <Link to="/pages/$handle" params={{ handle: "contact" }} className="underline">
                  Write to us
                </Link>
                . Read the{" "}
                <Link to="/pages/$handle" params={{ handle: "shipping-policy" }} className="underline">
                  shipping policy
                </Link>
                ,{" "}
                <Link to="/pages/$handle" params={{ handle: "returns" }} className="underline">
                  returns
                </Link>
                , and{" "}
                <Link to="/pages/$handle" params={{ handle: "warranty" }} className="underline">
                  warranty
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-2">
          <section>
            <h2 className="font-serif text-section text-deep">Description</h2>
            <div className="mt-5 space-y-4">
              {product.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
          <section>
            <h2 className="font-serif text-section text-deep">Specifications</h2>
            <p className="mt-4 text-sm text-mute">{SPEC_NOTE}</p>
            <table className="mt-6 w-full text-left text-sm">
              <tbody>
                {product.specs.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <th scope="row" className="w-2/5 py-3 pr-4 font-medium text-deep">
                      {row.label}
                    </th>
                    <td className="py-3 text-ink">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

        <section className="mt-16 max-w-3xl">
          <h2 className="font-serif text-section text-deep">Questions about this piece</h2>
          <div className="mt-4">
            {product.faqs.map((item) => (
              <details key={item.q} className="border-b border-line">
                <summary className="cursor-pointer py-4 font-serif text-2xl text-deep">{item.q}</summary>
                <p className="pb-5">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-16 border border-line bg-foam p-8 lg:p-12">
          <h2 className="font-serif text-3xl text-deep">Reviews</h2>
          <p className="mt-3 max-w-2xl text-mute">
            Genuine customer reviews appear here through a Shopify reviews app. This preview does not invent names, stars, or quotations.
          </p>
        </section>

        {related.length > 0 ? (
          <section className="mt-16">
            <h2 className="font-serif text-section text-deep">Related</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.handle} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </article>

      <div className="sticky bottom-0 z-30 border-t border-line bg-cream/95 p-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <p className="font-serif text-2xl tabular-nums">{money(variant.price)}</p>
          <button type="button" className="btn flex-1" onClick={addToCart}>
            Add to cart
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-deep/85 p-4" role="dialog" aria-modal="true" aria-label="Enlarged photograph">
          <button type="button" className="absolute right-4 top-4 min-h-11 px-3 text-cream" onClick={() => setOpen(false)}>
            Close
          </button>
          <img src={product.images[image]} alt={product.alts[image] ?? ""} className="max-h-[88vh] w-auto max-w-full object-contain" />
        </div>
      ) : null}
    </Shell>
  );
}
