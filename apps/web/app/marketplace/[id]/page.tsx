"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { api, currentUser, rupees } from "../../../lib/api";
import type { Product } from "../../../lib/catalog";
import { ProductVisual } from "../../../components/ProductVisual";
import { ProductCard } from "../../../components/ProductCard";

export default function ProductPage() {
  const params = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState<ReturnType<typeof currentUser>>(null);

  useEffect(() => {
    setUser(currentUser());
  }, []);

  useEffect(() => {
    api<Product>(`/catalog/products/${params.id}`)
      .then((data) => {
        setProduct(data);
        setQty(Number(data.moq));
        return api<Product[]>(data.category.id ? `/catalog/products?categoryId=${data.category.id}` : "/catalog/products");
      })
      .then((items) => setRelated(items.filter((item) => item.id !== params.id).slice(0, 4)))
      .catch((err) => setError(err.message));
  }, [params.id]);

  async function add(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api("/buyer/cart", { method: "POST", body: JSON.stringify({ productId: params.id, quantity: qty }) });
      setMessage("Added to cart");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function enquire() {
    if (!product) return;
    try {
      await api("/buyer/enquiries", {
        method: "POST",
        body: JSON.stringify({
          sellerBusinessId: product.seller.id,
          productId: product.id,
          message: "Please share more details about this product.",
        }),
      });
      setMessage("Enquiry sent");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  const tier = useMemo(() => {
    if (!product?.priceTiers) return undefined;
    return [...product.priceTiers].reverse().find((item) => qty >= Number(item.minQty));
  }, [product, qty]);

  if (!product) return <p className="mx-auto max-w-6xl px-4 py-10">{error || "Loading listing..."}</p>;
  const price = tier ? tier.unitPricePaise : product.basePricePaise;
  const stock = Number(product.inventory?.quantityAvailable || 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-sm text-emerald-900/60">
        <Link href="/marketplace">Marketplace</Link> / {product.category.name} / {product.name}
      </p>
      <div className="mt-4 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="card p-4">
          <ProductVisual category={product.category.name} name={product.name} images={product.images} size="lg" />
        </div>
        <div className="card space-y-4">
          <p className="section-kicker">{product.category.name}</p>
          <h1 className="font-display text-4xl">{product.name}</h1>
          <p className="text-emerald-900/70">{product.description || "Approved seller listing with MOQ and live stock."}</p>
          <div className="rounded-3xl bg-mist p-4">
            <p className="text-sm text-emerald-900/60">Sold by</p>
            <p className="font-semibold">{product.seller.legalName}</p>
            <p className="text-sm capitalize text-leaf-dark">{product.seller.sellerType}</p>
          </div>
          <p className="font-display text-4xl text-leaf-dark">
            {rupees(price)} <span className="text-base font-sans text-emerald-900/60">/ {product.unit}</span>
          </p>
          <div>
            <div className="mb-1 flex justify-between text-sm">
              <span>MOQ {product.moq}</span>
              <span>Stock {product.inventory?.quantityAvailable}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-mint">
              <div className="h-full rounded-full bg-leaf" style={{ width: `${Math.min(100, stock)}%` }} />
            </div>
          </div>
          {!!product.priceTiers?.length && (
            <div className="overflow-hidden rounded-2xl border border-emerald-100">
              <div className="grid grid-cols-2 bg-mint px-3 py-2 text-xs font-semibold uppercase tracking-wide text-leaf-dark">
                <span>Quantity</span>
                <span>Unit price</span>
              </div>
              <div className="grid grid-cols-2 px-3 py-2 text-sm">
                <span>{product.moq}+</span>
                <span>{rupees(product.basePricePaise)}</span>
              </div>
              {product.priceTiers.map((item) => (
                <div key={item.minQty} className="grid grid-cols-2 border-t border-emerald-50 px-3 py-2 text-sm">
                  <span>{item.minQty}+</span>
                  <span>{rupees(item.unitPricePaise)}</span>
                </div>
              ))}
            </div>
          )}
          {user?.accountKind === "buyer" ? (
            <form onSubmit={add} className="flex flex-wrap items-center gap-2">
              <div className="flex items-center rounded-2xl border border-emerald-100 bg-white">
                <button type="button" className="px-3" onClick={() => setQty((v) => Math.max(Number(product.moq), v - 1))}>
                  -
                </button>
                <span className="min-w-10 text-center">{qty}</span>
                <button type="button" className="px-3" onClick={() => setQty((v) => v + 1)}>
                  +
                </button>
              </div>
              <button className="btn">Add to cart</button>
              <button type="button" className="btn-ghost" onClick={enquire}>
                Enquire
              </button>
            </form>
          ) : (
            <p className="text-sm">
              <Link href="/login" className="font-semibold text-leaf">
                Login
              </Link>{" "}
              with a buyer account to purchase. Guest checkout is not available.
            </p>
          )}
          {message && <p className="text-leaf-dark">{message}</p>}
          {error && <p className="text-red-700">{error}</p>}
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-3xl">More in {product.category.name}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
