"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "../../lib/api";
import type { Category, Product } from "../../lib/catalog";
import { ProductCard } from "../../components/ProductCard";

function MarketplaceInner() {
  const params = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [q, setQ] = useState(params.get("q") || "");
  const [categoryId, setCategoryId] = useState(params.get("categoryId") || "");
  const [sellerType, setSellerType] = useState("");
  const [sort, setSort] = useState("new");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load(nextQ = q, nextCategory = categoryId) {
    setLoading(true);
    try {
      const search = new URLSearchParams();
      if (nextQ) search.set("q", nextQ);
      if (nextCategory) search.set("categoryId", nextCategory);
      setProducts(await api<Product[]>(`/catalog/products?${search.toString()}`));
      setError("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    api<Category[]>("/catalog/categories").then(setCategories);
  }, []);

  useEffect(() => {
    const nextQ = params.get("q") || "";
    const nextCategory = params.get("categoryId") || "";
    setQ(nextQ);
    setCategoryId(nextCategory);
    load(nextQ, nextCategory);
  }, [params.toString()]);

  useEffect(() => {
    const handle = setTimeout(() => {
      const search = new URLSearchParams();
      if (q) search.set("q", q);
      if (categoryId) search.set("categoryId", categoryId);
      const next = search.toString();
      const current = params.toString();
      if (next !== current) router.replace(next ? `/marketplace?${next}` : "/marketplace");
    }, 280);
    return () => clearTimeout(handle);
  }, [q, categoryId]);

  const visible = useMemo(() => {
    const filtered = products.filter((p) => !sellerType || p.seller.sellerType === sellerType);
    return [...filtered].sort((a, b) => {
      if (sort === "low") return a.basePricePaise - b.basePricePaise;
      if (sort === "high") return b.basePricePaise - a.basePricePaise;
      return 0;
    });
  }, [products, sellerType, sort]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-leaf-dark via-leaf to-emerald-500 p-6 text-white shadow-lift md:p-8">
        <p className="text-xs uppercase tracking-[0.22em] text-mint">Buyer portal</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Marketplace</h1>
        <p className="mt-2 max-w-2xl text-white/80">
          Search live stock from approved manufacturers, distributors, and retailers. Out-of-stock items stay hidden.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="card h-fit space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">Search</p>
            <input className="mt-2" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Seeds, urea, drip..." />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">Category</p>
            <div className="mt-2 flex flex-wrap gap-2 lg:flex-col">
              <button className={`chip ${!categoryId ? "chip-active" : ""}`} onClick={() => setCategoryId("")}>
                All categories
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`chip ${categoryId === category.id ? "chip-active" : ""}`}
                  onClick={() => setCategoryId(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">Seller type</p>
            <div className="mt-2 flex flex-wrap gap-2 lg:flex-col">
              {["", "manufacturer", "distributor", "retailer"].map((type) => (
                <button key={type || "all"} className={`chip ${sellerType === type ? "chip-active" : ""}`} onClick={() => setSellerType(type)}>
                  {type || "All sellers"}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-emerald-900/70">{loading ? "Loading live stock..." : `${visible.length} products in stock`}</p>
            <select className="max-w-[220px]" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="new">Newest</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </div>
          {error && <p className="text-red-700">{error}</p>}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {!loading && !visible.length && <p className="mt-6">No in-stock products match these filters.</p>}
        </div>
      </div>
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-4 py-10">Loading marketplace...</p>}>
      <MarketplaceInner />
    </Suspense>
  );
}
