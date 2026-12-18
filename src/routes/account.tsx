import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/site/Shell";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "Account — AESTORA ESSENTIALS" }] }),
  component: AccountPage,
});

function AccountPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [note, setNote] = useState(false);
  return (
    <Shell>
      <div className="wrap grid gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="eyebrow">Account</p>
          <h1 className="mt-3 font-serif text-title text-deep">Your orders, when the store is live.</h1>
          <p className="mt-5 max-w-md text-ink">
            Customer accounts are Shopify’s. Sign-in, addresses, and order history are handled there — not stored in the theme, and not stored in this preview. The form below shows the layout only.
          </p>
          <p className="mt-4 text-sm text-mute">
            No password you type here is saved or sent.
          </p>
        </div>
        <div className="border border-line bg-ivory p-6 lg:p-10">
          <div className="flex gap-6">
            <button type="button" className={`min-h-11 text-micro tracking-ui ${mode === "login" ? "text-forest" : "text-mute"}`} onClick={() => setMode("login")}>
              Sign in
            </button>
            <button type="button" className={`min-h-11 text-micro tracking-ui ${mode === "register" ? "text-forest" : "text-mute"}`} onClick={() => setMode("register")}>
              Create account
            </button>
          </div>
          <form
            className="mt-6 grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setNote(true);
            }}
          >
            {mode === "register" ? (
              <label>
                <span className="text-micro tracking-ui text-mute">Name</span>
                <input className="field" autoComplete="name" />
              </label>
            ) : null}
            <label>
              <span className="text-micro tracking-ui text-mute">Email</span>
              <input type="email" className="field" autoComplete="email" />
            </label>
            <label>
              <span className="text-micro tracking-ui text-mute">Password</span>
              <input type="password" className="field" autoComplete="off" />
            </label>
            <button className="btn mt-2" type="submit">
              {mode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>
          {note ? (
            <p className="mt-5 text-sm text-deep">
              Accounts open after you publish the theme to Shopify. This preview cannot sign you in.
            </p>
          ) : null}
          <p className="mt-6 text-sm text-mute">
            Looking for an order question instead?{" "}
            <Link to="/pages/$handle" params={{ handle: "contact" }} className="underline">
              Contact us
            </Link>
            .
          </p>
        </div>
      </div>
    </Shell>
  );
}
