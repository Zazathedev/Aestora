import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/Shell";

export const Route = createFileRoute("/$")({
  head: () => ({ meta: [{ title: "Page not found — AESTORA ESSENTIALS" }] }),
  component: Missing,
});

function Missing() {
  return (
    <Shell>
      <div className="wrap py-24 lg:py-36">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 max-w-xl font-serif text-title text-deep">This path has not been laid.</h1>
        <p className="mt-5 max-w-md text-ink">The page is missing, or it has not been published. The collection is still here.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn">
            Home
          </Link>
          <Link to="/collections" className="btn btn-ghost">
            Collections
          </Link>
        </div>
      </div>
    </Shell>
  );
}
