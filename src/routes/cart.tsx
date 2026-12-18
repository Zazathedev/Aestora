import { createFileRoute, Link } from "@tanstack/react-router";
import { CartLines, Shell } from "@/components/site/Shell";

export const Route = createFileRoute("/cart")({
  validateSearch: (search: Record<string, unknown>) => ({
    intent: search.intent === "checkout" ? "checkout" : "",
  }),
  head: () => ({ meta: [{ title: "Cart — AESTORA ESSENTIALS" }] }),
  component: CartPage,
});

function CartPage() {
  const { intent } = Route.useSearch();
  return (
    <Shell>
      <div className="wrap py-14 lg:py-20">
        <p className="eyebrow">Cart</p>
        <h1 className="mt-3 font-serif text-title text-deep">Your selection.</h1>
        <div className="mt-10 max-w-3xl">
          <CartLines page />
        </div>
        {intent === "checkout" ? (
          <aside className="mt-10 max-w-3xl border border-cedar bg-beige p-6">
            <h2 className="font-serif text-3xl text-deep">Checkout continues in Shopify.</h2>
            <p className="mt-3 text-ink">
              When this theme is installed, “Continue to checkout” goes to Shopify’s secure checkout. Card numbers are never handled by the theme. This preview does not take payment, and it does not place an order.
            </p>
            <p className="mt-3 text-sm text-mute">
              Before you sell, finish the{" "}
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
          </aside>
        ) : null}
      </div>
    </Shell>
  );
}
