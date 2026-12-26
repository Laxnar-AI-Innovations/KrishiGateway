"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { clearSession, currentUser } from "../lib/api";
import { Logo } from "./Logo";

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<ReturnType<typeof currentUser>>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    setUser(currentUser());
    setReady(true);
    setOpen(false);
  }, [pathname]);

  const sellerArea = pathname.startsWith("/seller");

  function search(e: FormEvent) {
    e.preventDefault();
    router.push(q.trim() ? `/marketplace?q=${encodeURIComponent(q.trim())}` : "/marketplace");
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-leaf-dark text-[11px] font-semibold tracking-wide text-mint">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5">
          <p>Approved sellers · MOQ and bulk prices · Seller-wise orders</p>
          <p className="hidden sm:block">Buyer portal and seller portal stay separate</p>
        </div>
      </div>
      <div className="border-b border-emerald-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link href={sellerArea ? "/seller" : "/"} className="shrink-0">
            <Logo />
          </Link>
          {!sellerArea && (
            <form onSubmit={search} className="hidden min-w-0 flex-1 md:flex">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search wheat seed, urea, drip kits..."
                className="rounded-r-none"
              />
              <button className="btn rounded-l-none px-5" type="submit">
                Search
              </button>
            </form>
          )}
          <button className="btn-ghost ml-auto md:hidden" onClick={() => setOpen((v) => !v)}>
            Menu
          </button>
          <nav
            className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-3 border-b border-emerald-100 bg-white p-4 md:static md:ml-auto md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
          >
            {!sellerArea && (
              <Link className="text-sm font-semibold text-leaf-dark hover:text-leaf" href="/marketplace">
                Marketplace
              </Link>
            )}
            <Link className="text-sm font-semibold text-leaf-dark hover:text-leaf" href="/seller">
              Seller desk
            </Link>
            {user?.accountKind === "buyer" && (
              <Link className="text-sm font-semibold text-leaf-dark hover:text-leaf" href="/cart">
                Cart
              </Link>
            )}
            {user?.accountKind === "buyer" && (
              <Link className="text-sm font-semibold text-leaf-dark hover:text-leaf" href="/orders">
                Orders
              </Link>
            )}
            {user?.roles?.includes("admin") && (
              <Link className="text-sm font-semibold text-leaf-dark hover:text-leaf" href="/admin">
                Admin
              </Link>
            )}
            {ready && !user && (
              <>
                <Link className="text-sm font-semibold text-leaf-dark" href="/login">
                  Login
                </Link>
                <Link className="btn" href="/register">
                  Join
                </Link>
              </>
            )}
            {ready && user && (
              <button
                className="btn-ghost"
                onClick={() => {
                  clearSession();
                  window.location.href = "/";
                }}
              >
                Logout
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
