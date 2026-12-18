import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ProductCard } from "@/components/site/ProductCard";
import { Shell } from "@/components/site/Shell";
import { products } from "@/data/catalog";
import { articles, pages } from "@/data/content";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => ({ meta: [{ title: "Search — AESTORA ESSENTIALS" }] }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const [draft, setDraft] = useState(q);
  const navigate = Route.useNavigate();
  const query = q.trim().toLowerCase();
  const productHits = query
    ? products.filter((product) =>
        `${product.title} ${product.excerpt} ${product.description.join(" ")}`.toLowerCase().includes(query),
      )
    : [];
  const pageHits = query
    ? pages.filter((page) => `${page.title} ${page.lede}`.toLowerCase().includes(query))
    : [];
  const storyHits = query
    ? articles.filter((article) => `${article.title} ${article.excerpt}`.toLowerCase().includes(query))
    : [];

  return (
    <Shell>
      <div className="wrap py-14 lg:py-20">
        <p className="eyebrow">Search</p>
        <h1 className="mt-3 font-serif text-title text-deep">Find a room, a page, a note.</h1>
        <form
          className="mt-8 flex max-w-xl flex-col gap-4 sm:flex-row sm:items-end"
          onSubmit={(event) => {
            event.preventDefault();
            void navigate({ search: { q: draft.trim() } });
          }}
        >
          <label className="block flex-1">
            <span className="sr-only">Search</span>
            <input className="field" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Barrel, warranty, freight…" />
          </label>
          <button className="btn" type="submit">
            Search
          </button>
        </form>
        {!query ? (
          <p className="mt-10 text-mute">Search the sample catalog, the journal, and the policy pages.</p>
        ) : (
          <div className="mt-12 space-y-14">
            <section>
              <h2 className="font-serif text-3xl text-deep">Products</h2>
              {productHits.length === 0 ? (
                <p className="mt-4 text-mute">No products match “{q}”.</p>
              ) : (
                <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {productHits.map((product) => (
                    <ProductCard key={product.handle} product={product} />
                  ))}
                </div>
              )}
            </section>
            <section>
              <h2 className="font-serif text-3xl text-deep">Pages and journal</h2>
              <ul className="mt-4 divide-y divide-line">
                {pageHits.map((page) => (
                  <li key={page.handle}>
                    <Link to="/pages/$handle" params={{ handle: page.handle }} className="block py-4">
                      <span className="font-serif text-2xl text-deep">{page.title}</span>
                      <span className="mt-1 block text-sm text-mute">{page.lede}</span>
                    </Link>
                  </li>
                ))}
                {storyHits.map((article) => (
                  <li key={article.slug}>
                    <Link to="/journal/$slug" params={{ slug: article.slug }} className="block py-4">
                      <span className="font-serif text-2xl text-deep">{article.title}</span>
                      <span className="mt-1 block text-sm text-mute">{article.excerpt}</span>
                    </Link>
                  </li>
                ))}
                {pageHits.length + storyHits.length === 0 ? <li className="py-4 text-mute">No pages match.</li> : null}
              </ul>
            </section>
          </div>
        )}
      </div>
    </Shell>
  );
}
