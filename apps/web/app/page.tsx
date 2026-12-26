"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../lib/api";
import { categoryCopy, type Category, type Product } from "../lib/catalog";
import { CategoryGlyph } from "../components/CategoryGlyph";
import { ProductVisual } from "../components/ProductVisual";
import { ProductCard } from "../components/ProductCard";

export default function HomePage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    api<Product[]>("/catalog/products").then(setProducts).catch(() => setProducts([]));
    api<Category[]>("/catalog/categories").then(setCategories).catch(() => setCategories([]));
  }, []);

  const sellers = useMemo(() => {
    const map = new Map<string, { name: string; type: string; count: number }>();
    for (const product of products) {
      const current = map.get(product.seller.legalName) || { name: product.seller.legalName, type: product.seller.sellerType, count: 0 };
      current.count += 1;
      map.set(product.seller.legalName, current);
    }
    return [...map.values()];
  }, [products]);

  function search(e: FormEvent) {
    e.preventDefault();
    router.push(q.trim() ? `/marketplace?q=${encodeURIComponent(q.trim())}` : "/marketplace");
  }

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(47,158,87,0.18),transparent_36%),radial-gradient(circle_at_80%_0%,rgba(217,245,225,0.9),transparent_28%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="fade-up">
            <p className="section-kicker">Farm-input marketplace</p>
            <h1 className="mt-3 font-display text-5xl leading-[1.05] text-ink md:text-6xl">
              Buy live stock from approved agri sellers.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-emerald-900/70">
              Seeds, nutrition, crop protection, tools, and irrigation — with MOQ, bulk prices, and seller-wise checkout.
            </p>
            <form onSubmit={search} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="What does the farm need today?" />
              <button className="btn whitespace-nowrap px-6" type="submit">
                Search marketplace
              </button>
            </form>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="btn-ghost" href="/marketplace">
                Enter buyer marketplace
              </Link>
              <Link className="btn-ghost" href="/seller">
                Open seller portal
              </Link>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                [String(products.length || "—"), "Live listings"],
                [String(sellers.length || "—"), "Approved sellers"],
                [String(categories.length || "5"), "Input categories"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm">
                  <p className="font-display text-3xl text-leaf-dark">{value}</p>
                  <p className="text-sm text-emerald-900/60">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-3 md:hidden">
            {products.slice(0, 3).map((product) => (
              <Link key={product.id} href={`/marketplace/${product.id}`} className="card p-3">
                <ProductVisual category={product.category.name} name={product.name} images={product.images} />
                <p className="mt-3 font-semibold">{product.name}</p>
                <p className="text-sm text-emerald-900/60">{product.seller.legalName}</p>
              </Link>
            ))}
          </div>
          <div className="relative hidden min-h-[460px] md:block">
            {products.slice(0, 3).map((product, index) => (
              <Link
                key={product.id}
                href={`/marketplace/${product.id}`}
                className={`card absolute w-[78%] p-3 shadow-lift ${index === 0 ? "left-0 top-4 float-slow" : ""} ${index === 1 ? "right-0 top-28" : ""} ${index === 2 ? "left-10 top-64 float-slow" : ""}`}
                style={{ animationDelay: `${index * 0.4}s` }}
              >
                <ProductVisual category={product.category.name} name={product.name} images={product.images} />
                <p className="mt-3 font-semibold">{product.name}</p>
                <p className="text-sm text-emerald-900/60">{product.seller.legalName}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="section-kicker">Shop by need</p>
            <h2 className="font-display text-3xl">Categories that match the season</h2>
          </div>
          <Link href="/marketplace" className="text-sm font-semibold text-leaf">
            View all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/marketplace?categoryId=${category.id}`}
              className={`card bg-gradient-to-br ${categoryCopy[category.name]?.tone || "from-mint to-white"} transition hover:-translate-y-1 hover:shadow-lift`}
            >
              <CategoryGlyph name={category.name} />
              <h3 className="mt-4 font-semibold">{category.name}</h3>
              <p className="mt-1 text-sm text-emerald-900/65">{categoryCopy[category.name]?.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="section-kicker">Fresh on the desk</p>
            <h2 className="font-display text-3xl">Featured listings</h2>
          </div>
          <Link href="/marketplace" className="text-sm font-semibold text-leaf">
            Browse marketplace
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="overflow-hidden py-8">
        <div className="mx-auto mb-4 max-w-6xl px-4">
          <p className="section-kicker">On the platform</p>
          <h2 className="font-display text-3xl">Approved seller houses</h2>
        </div>
        <div className="flex w-max marquee-track gap-4 px-4">
          {[...sellers, ...sellers].map((seller, index) => (
            <div key={`${seller.name}-${index}`} className="card min-w-[240px]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">{seller.type}</p>
              <p className="mt-2 font-display text-2xl">{seller.name}</p>
              <p className="mt-1 text-sm text-emerald-900/60">
                {seller.count} live {seller.count === 1 ? "product" : "products"}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-2">
        <div className="card-dark">
          <p className="text-xs uppercase tracking-[0.2em] text-mint">Buyer portal</p>
          <h2 className="mt-2 font-display text-3xl">Browse, cart, and check out seller by seller</h2>
          <ol className="mt-5 space-y-3 text-sm text-white/80">
            <li>1. Search live stock. Out-of-stock items stay hidden.</li>
            <li>2. Respect MOQ and unlock bulk prices as quantity rises.</li>
            <li>3. One cart can create separate orders for each seller.</li>
          </ol>
          <Link className="btn mt-6 bg-white text-leaf-dark hover:bg-mint" href="/marketplace">
            Start buying
          </Link>
        </div>
        <div className="card">
          <p className="section-kicker">Seller portal</p>
          <h2 className="mt-2 font-display text-3xl">Onboard once, then list without waiting on each SKU</h2>
          <ol className="mt-5 space-y-3 text-sm text-emerald-900/70">
            <li>1. Register as manufacturer, distributor, or retailer.</li>
            <li>2. Submit KYC. Admin approval unlocks listing.</li>
            <li>3. Set MOQ, bulk tiers, and fulfil your own orders.</li>
          </ol>
          <Link className="btn mt-6" href="/seller">
            Open seller desk
          </Link>
        </div>
      </section>
    </div>
  );
}
