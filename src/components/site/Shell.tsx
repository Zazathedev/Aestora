import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Facebook, Instagram, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { collections, findVariant } from "@/data/catalog";
import { useCart } from "@/lib/cart-store";
import { money } from "@/lib/format";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/aestoraessentialsofficial",
    icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1M1wj7nMu5/",
    icon: Facebook,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@aestoraessentialofficial",
    icon: TikTok,
  },
] as const;

const nav = [
  { label: "Home", to: "/" as const },
  { label: "Outdoor Saunas", to: "/collections/$handle" as const, params: { handle: "outdoor-saunas" } },
  { label: "Indoor Saunas", to: "/collections/$handle" as const, params: { handle: "indoor-infrared-saunas" } },
  { label: "Cold Plunges", to: "/collections/$handle" as const, params: { handle: "cold-plunges" } },
  { label: "Accessories", to: "/collections/$handle" as const, params: { handle: "sauna-accessories" } },
  { label: "Our Story", to: "/pages/$handle" as const, params: { handle: "about" } },
];

function TikTok({ className, strokeWidth = 1.75 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            className="flex h-11 w-11 items-center justify-center border border-white/25 text-cream transition-colors hover:border-cedar hover:text-white"
          >
            <item.icon className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Logo({ tone = "dark", compact = false }: { tone?: "dark" | "light"; compact?: boolean }) {
  const color = tone === "light" ? "text-cream" : "text-forest";
  const sub = tone === "light" ? "text-beige" : "text-mute";
  return (
    <Link to="/" className={`flex min-w-0 flex-col leading-none ${compact ? "items-start" : "items-center"} ${color}`} aria-label="AESTORA ESSENTIALS, home">
      <span className={`font-serif ${compact ? "text-base tracking-ui" : "text-lg tracking-ui sm:text-2xl sm:tracking-logo"}`}>AESTORA</span>
      <span className={`mt-1 font-serif ${compact ? "text-xs tracking-ui" : "text-xs tracking-ui sm:text-sm sm:tracking-brand"}`}>ESSENTIALS</span>
      {compact ? null : <span className={`mt-2 hidden text-micro tracking-ui sm:block ${sub}`}>OUTDOOR WELLNESS</span>}
    </Link>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const cartOpen = useCart((state) => state.open);
  const setCartOpen = useCart((state) => state.setOpen);
  const lines = useCart((state) => state.lines);
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const searchId = useId();

  useEffect(() => {
    void useCart.persist.rehydrate();
    setHydrated(true);
  }, []);

  useEffect(() => {
    setMenu(false);
    setSearchOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu(false);
        setSearchOpen(false);
        setCartOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen]);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    void navigate({ to: "/search", search: { q: term.trim() } });
    setSearchOpen(false);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="bg-deep text-cream">
        <p className="wrap py-2 text-center text-micro tracking-ui">
          Outdoor wellness for the home · United States
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-cream backdrop-blur-md">
        <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-1 px-1 sm:h-20 sm:px-5">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center justify-self-start lg:invisible"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu(true)}
          >
            <Menu strokeWidth={1.25} />
            <span className="sr-only">Open menu</span>
          </button>
          <Logo />
          <div className="flex items-center justify-self-end">
            <button
              type="button"
              className="inline-flex h-11 w-10 items-center justify-center sm:w-11"
              aria-expanded={searchOpen}
              aria-controls={searchId}
              onClick={() => setSearchOpen((open) => !open)}
            >
              <Search strokeWidth={1.25} />
              <span className="sr-only">Search</span>
            </button>
            <Link
              to="/account"
              className="inline-flex h-11 w-10 items-center justify-center sm:w-11"
              aria-label="Customer account"
            >
              <User strokeWidth={1.25} />
            </Link>
            <button
              type="button"
              className="relative inline-flex h-11 w-10 items-center justify-center sm:w-11"
              aria-label={hydrated ? `Cart, ${count} items` : "Cart"}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag strokeWidth={1.25} />
              {hydrated && count > 0 ? (
                <span className="absolute right-0.5 top-1 grid min-w-4 place-items-center bg-forest px-1 text-micro text-cream">
                  {count}
                </span>
              ) : null}
            </button>
          </div>
        </div>
        <nav className="hidden border-t border-line lg:block" aria-label="Primary">
          <ul className="flex items-center justify-center gap-8 py-3">
            {nav.map((item) => (
              <li key={item.label}>
                {"params" in item && item.params ? (
                  <Link
                    to={item.to}
                    params={item.params}
                    className="text-micro tracking-ui text-ink hover:text-forest"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <Link to={item.to} className="text-micro tracking-ui text-ink hover:text-forest">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        {searchOpen ? (
          <form id={searchId} onSubmit={submitSearch} className="border-t border-line bg-ivory">
            <div className="wrap flex items-center gap-4 py-4">
              <label className="sr-only" htmlFor="site-search">
                Search the collection
              </label>
              <input
                id="site-search"
                className="field"
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Search saunas, plunges, pages"
                autoFocus
              />
              <button className="btn" type="submit">
                Search
              </button>
            </div>
          </form>
        ) : null}
      </header>

      {menu ? (
        <div className="fixed inset-0 z-50 bg-cream lg:hidden" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between gap-3 px-4 py-4">
            <Logo compact />
            <button type="button" className="inline-flex h-11 w-11 shrink-0 items-center justify-center" onClick={() => setMenu(false)} aria-label="Close menu">
              <X strokeWidth={1.25} />
            </button>
          </div>
          <ul className="px-6">
            {nav.map((item) => (
              <li key={item.label} className="border-b border-line">
                {"params" in item && item.params ? (
                  <Link to={item.to} params={item.params} className="block py-4 font-serif text-3xl text-deep">
                    {item.label}
                  </Link>
                ) : (
                  <Link to={item.to} className="block py-4 font-serif text-3xl text-deep">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <main id="main">{children}</main>

      <footer className="bg-deep text-cream">
        <div className="border-b border-white/10">
          <p className="wrap py-3 text-center text-micro tracking-ui text-beige">
            Design preview. Catalog, prices, and photography are samples. Your Shopify products, supplier photographs, specifications, and policies replace them when the theme is installed.
          </p>
        </div>
        <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm text-beige">
              Nature. Warmth. Reconnection. Premium outdoor wellness for a private sanctuary at home.
            </p>
            <SocialLinks className="mt-6" />
          </div>
          <FooterCol title="Shop">
            {collections
              .filter((collection) => collection.handle !== "outdoor-saunas")
              .map((collection) => (
                <Link key={collection.handle} to="/collections/$handle" params={{ handle: collection.handle }}>
                  {collection.title}
                </Link>
              ))}
          </FooterCol>
          <FooterCol title="Visit">
            <Link to="/pages/$handle" params={{ handle: "about" }}>About us</Link>
            <Link to="/collections">Our collections</Link>
            <Link to="/journal">Journal</Link>
            <Link to="/pages/$handle" params={{ handle: "contact" }}>Contact us</Link>
            <Link to="/pages/$handle" params={{ handle: "faq" }}>FAQs</Link>
            <Link to="/pages/$handle" params={{ handle: "installation" }}>Installation guide</Link>
            <Link to="/pages/$handle" params={{ handle: "maintenance" }}>Sauna maintenance</Link>
          </FooterCol>
          <FooterCol title="Policies">
            <Link to="/pages/$handle" params={{ handle: "shipping-policy" }}>Shipping policy</Link>
            <Link to="/pages/$handle" params={{ handle: "returns" }}>Returns policy</Link>
            <Link to="/pages/$handle" params={{ handle: "warranty" }}>Warranty information</Link>
            <Link to="/pages/$handle" params={{ handle: "privacy-policy" }}>Privacy policy</Link>
            <Link to="/pages/$handle" params={{ handle: "terms-of-service" }}>Terms of service</Link>
          </FooterCol>
        </div>
        <div className="border-t border-white/10">
          <p className="wrap flex flex-wrap justify-between gap-3 py-5 text-micro tracking-ui text-beige">
            <span>AESTORA ESSENTIALS · OUTDOOR WELLNESS</span>
            <span>© {new Date().getFullYear()}</span>
          </p>
        </div>
      </footer>
    </>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-micro tracking-ui text-cedar">{title}</h2>
      <div className="mt-4 flex flex-col items-start gap-2 text-sm text-ivory [&_a]:hover:text-white">
        {children}
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-deep/40" role="presentation" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
        className="flex h-full w-full max-w-md flex-col bg-cream text-ink shadow-none"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-serif text-2xl">Your cart</h2>
          <button type="button" className="min-h-11 min-w-11" onClick={onClose} aria-label="Close cart">
            <X strokeWidth={1.25} />
          </button>
        </div>
        <CartLines />
      </div>
    </div>
  );
}

export function CartLines({ page = false }: { page?: boolean }) {
  const lines = useCart((state) => state.lines);
  const setQty = useCart((state) => state.setQty);
  const remove = useCart((state) => state.remove);
  const resolved = lines.flatMap((line) => {
    const found = findVariant(line.variantId);
    return found ? [{ ...line, ...found }] : [];
  });
  const total = resolved.reduce((sum, line) => sum + line.variant.price * line.qty, 0);

  if (!resolved.length) {
    return (
      <div className={page ? "py-16" : "flex flex-1 flex-col justify-between p-6"}>
        <p className="text-mute">Your cart is empty.</p>
        <Link to="/collections/$handle" params={{ handle: "outdoor-saunas" }} className="btn mt-8 w-fit">
          Explore saunas
        </Link>
      </div>
    );
  }

  return (
    <div className={page ? "" : "flex min-h-0 flex-1 flex-col"}>
      <ul className={page ? "divide-y divide-line" : "flex-1 divide-y divide-line overflow-auto px-5"}>
        {resolved.map((line) => (
          <li key={line.variantId} className="flex gap-4 py-5">
            <Link to="/products/$handle" params={{ handle: line.product.handle }} className="block w-24 shrink-0">
              <img src={line.product.images[0]} alt="" className="aspect-portrait w-full object-cover" />
            </Link>
            <div className="flex flex-1 flex-col">
              <Link to="/products/$handle" params={{ handle: line.product.handle }} className="font-serif text-xl leading-tight">
                {line.product.title}
              </Link>
              <p className="mt-1 text-sm text-mute">{line.variant.title}</p>
              <div className="mt-3 flex items-center gap-3">
                <button type="button" className="grid h-9 w-9 place-items-center border border-line" aria-label="Decrease quantity" onClick={() => setQty(line.variantId, line.qty - 1)}>
                  −
                </button>
                <span className="tabular-nums">{line.qty}</span>
                <button type="button" className="grid h-9 w-9 place-items-center border border-line" aria-label="Increase quantity" onClick={() => setQty(line.variantId, line.qty + 1)}>
                  +
                </button>
                <button type="button" className="ml-auto text-micro tracking-ui text-mute" onClick={() => remove(line.variantId)}>
                  Remove
                </button>
              </div>
            </div>
            <p className="tabular-nums">{money(line.variant.price * line.qty)}</p>
          </li>
        ))}
      </ul>
      <div className={page ? "mt-8 border-t border-line pt-6" : "border-t border-line p-5"}>
        <div className="flex items-baseline justify-between">
          <span className="text-micro tracking-ui">Subtotal</span>
          <span className="font-serif text-3xl tabular-nums">{money(total)}</span>
        </div>
        <p className="mt-2 text-sm text-mute">Shipping is calculated by Shopify at checkout once your freight terms are set. It is not estimated here.</p>
        <div className="mt-5 flex flex-col gap-3">
          {!page ? (
            <Link to="/cart" search={{ intent: "" }} className="btn-ghost btn" onClick={() => useCart.getState().setOpen(false)}>
              View cart
            </Link>
          ) : null}
          <Link to="/cart" search={{ intent: "checkout" }} className="btn" onClick={() => useCart.getState().setOpen(false)}>
            Continue to checkout
          </Link>
        </div>
        <p className="mt-4 text-sm text-mute">
          <Link to="/pages/$handle" params={{ handle: "shipping-policy" }} className="underline">Shipping</Link>
          {" · "}
          <Link to="/pages/$handle" params={{ handle: "returns" }} className="underline">Returns</Link>
          {" · "}
          <Link to="/pages/$handle" params={{ handle: "warranty" }} className="underline">Warranty</Link>
        </p>
      </div>
    </div>
  );
}
