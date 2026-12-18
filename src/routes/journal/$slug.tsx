import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Copy } from "@/components/site/Copy";
import { Shell } from "@/components/site/Shell";
import { getArticle } from "@/data/content";

export const Route = createFileRoute("/journal/$slug")({
  head: ({ params }) => ({
    meta: [{ title: `${getArticle(params.slug)?.title ?? "Journal"} — AESTORA ESSENTIALS` }],
  }),
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = getArticle(slug);
  if (!article) throw notFound();
  return (
    <Shell>
      <header className="bg-ivory">
        <div className="wrap py-14 lg:py-20">
          <Link to="/journal" className="text-micro tracking-ui text-forest">
            Journal
          </Link>
          <h1 className="mt-4 max-w-3xl font-serif text-title text-deep">{article.title}</h1>
          <p className="mt-4 max-w-xl text-lg">{article.excerpt}</p>
        </div>
      </header>
      <img src={article.image} alt={article.alt} className="aspect-cinema max-h-[36rem] w-full object-cover" />
      <div className="wrap py-14">
        <Copy blocks={article.blocks} />
      </div>
    </Shell>
  );
}
