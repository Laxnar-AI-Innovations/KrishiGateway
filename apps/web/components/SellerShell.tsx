"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { currentUser, isSellerSession } from "../lib/api";

const links = [
  ["/seller", "Overview"],
  ["/seller/products", "Catalogue"],
  ["/seller/orders", "Orders"],
  ["/seller/finance", "Sales"],
];

export function SellerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [accountKind, setAccountKind] = useState<string | null>(null);

  useEffect(() => {
    const user = currentUser();
    setAccountKind(user?.accountKind || null);
    setAllowed(isSellerSession());
    setReady(true);
  }, [pathname]);

  if (!ready) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="card">
          <p>Checking seller login...</p>
        </div>
      </div>
    );
  }

  if (!allowed) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="card space-y-4">
          <p className="section-kicker">Seller portal</p>
          <h1 className="font-display text-4xl">Seller login required</h1>
          <p className="text-emerald-900/75">
            The seller desk opens only after you log in with a seller account. Buyer and seller portals stay separate.
          </p>
          {accountKind && accountKind !== "seller" && (
            <p className="text-sm text-emerald-900/70">
              You are signed in as a {accountKind} account. Log in with a seller phone to open this desk.
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <Link className="btn" href="/login?next=/seller">
              Login to seller desk
            </Link>
            <Link className="btn-ghost" href="/register">
              Open a seller account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[230px_1fr]">
      <aside className="card-dark h-fit space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">Seller portal</p>
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className={`block rounded-2xl px-3 py-2 text-sm ${pathname === href ? "bg-white text-leaf-dark" : "hover:bg-white/10"}`}
          >
            {label}
          </Link>
        ))}
      </aside>
      <div>{children}</div>
    </div>
  );
}
