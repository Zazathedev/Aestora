import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, PageHero } from "@/components/site/Copy";
import { ProductCard } from "@/components/site/ProductCard";
import { Shell } from "@/components/site/Shell";
import { products } from "@/data/catalog";
import { getPage, homeFaqs } from "@/data/content";

export const Route = createFileRoute("/pages/$handle")({
  head: ({ params }) => ({
    meta: [{ title: `${getPage(params.handle)?.title ?? "Page"} — AESTORA ESSENTIALS` }],
  }),
  component: DocPage,
});

function DocPage() {
  const { handle } = Route.useParams();
  const page = getPage(handle);
  if (!page) throw notFound();
  return (
    <Shell>
      <PageHero eyebrow={page.eyebrow} title={page.title} lede={page.lede} />
      <div className="wrap py-14 lg:py-20">
        <Copy blocks={page.blocks} />
        {handle === "about" ? (
          <div className="mt-16">
            <p className="eyebrow">Discover AESTORA ESSENTIALS</p>
            <h2 className="mt-3 font-serif text-section text-deep">The full collection.</h2>
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.handle} product={product} />
              ))}
            </div>
          </div>
        ) : null}
        {handle === "contact" ? <ContactForm /> : null}
        {handle === "faq" ? (
          <div className="mt-10 max-w-3xl">
            {homeFaqs.map((item) => (
              <details key={item.q} className="border-b border-line">
                <summary className="cursor-pointer py-4 font-serif text-2xl text-deep">{item.q}</summary>
                <p className="pb-5">{item.a}</p>
              </details>
            ))}
          </div>
        ) : null}
      </div>
    </Shell>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <p className="mt-10 max-w-xl border-l-2 border-cedar bg-beige px-5 py-4">
        This preview does not deliver messages. On your Shopify store, the contact form is sent to the store inbox. Add the email you want customers to see before you launch.
      </p>
    );
  }
  return (
    <form
      className="mt-10 grid max-w-xl gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <label>
        <span className="text-micro tracking-ui text-mute">Name</span>
        <input required className="field" name="name" autoComplete="name" />
      </label>
      <label>
        <span className="text-micro tracking-ui text-mute">Email</span>
        <input required type="email" className="field" name="email" autoComplete="email" />
      </label>
      <label>
        <span className="text-micro tracking-ui text-mute">Message</span>
        <textarea required className="field min-h-32" name="message" />
      </label>
      <button className="btn w-fit" type="submit">
        Send
      </button>
    </form>
  );
}
