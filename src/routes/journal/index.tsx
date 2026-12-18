import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/Shell";
import { articles } from "@/data/content";

export const Route = createFileRoute("/journal/")({
  head: () => ({ meta: [{ title: "Journal — AESTORA ESSENTIALS" }] }),
  component: JournalIndex,
});

function JournalIndex() {
  return (
    <Shell>
      <header className="bg-ivory">
        <div className="wrap py-16 lg:py-24">
          <p className="eyebrow">Journal</p>
          <h1 className="mt-4 max-w-3xl font-serif text-title text-deep">Notes on rooms, ground, and arrival.</h1>
          <p className="mt-5 max-w-xl text-lg">
            Editorial guidance from AESTORA ESSENTIALS. Not customer stories, and not a substitute for the manual in the crate.
          </p>
        </div>
      </header>
      <div className="wrap grid gap-12 py-16 lg:grid-cols-3">
        {articles.map((article) => (
          <Link key={article.slug} to="/journal/$slug" params={{ slug: article.slug }} className="group block">
            <div className="aspect-photo overflow-hidden bg-beige">
              <img src={article.image} alt={article.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <p className="eyebrow mt-5">{article.date}</p>
            <h2 className="mt-2 font-serif text-3xl text-deep">{article.title}</h2>
            <p className="mt-3 text-mute">{article.excerpt}</p>
          </Link>
        ))}
      </div>
    </Shell>
  );
}
