"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, rupees } from "../../lib/api";
import { ProductVisual } from "../../components/ProductVisual";

type CartItem = {
  id: string;
  quantity: string;
  product: {
    name: string;
    moq: string;
    unit: string;
    basePricePaise: number;
    category?: { name: string };
    inventory?: { quantityAvailable: string };
    images?: { documentId: string }[];
    seller: { legalName: string };
  };
};

type Cart = {
  cart: {
    items: CartItem[];
  };
};

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  async function load() {
    try {
      const data = await api<Cart>("/buyer/cart");
      setCart(data);
      setDrafts(Object.fromEntries((data.cart?.items || []).map((item) => [item.id, String(Number(item.quantity))])));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id: string) {
    await api(`/buyer/cart/${id}`, { method: "DELETE" });
    load();
  }

  async function changeQty(item: CartItem, next: number) {
    const moq = Number(item.product.moq);
    const stock = Number(item.product.inventory?.quantityAvailable || 0);
    const quantity = Math.min(stock, Math.max(moq, next));
    setBusyId(item.id);
    setError("");
    try {
      await api(`/buyer/cart/${item.id}`, { method: "PATCH", body: JSON.stringify({ quantity }) });
      await load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusyId("");
    }
  }

  const items = cart?.cart?.items || [];
  const groups = items.reduce<Record<string, typeof items>>((acc, item) => {
    const key = item.product.seller.legalName;
    acc[key] = acc[key] || [];
    acc[key].push(item);
    return acc;
  }, {});
  const total = items.reduce((sum, item) => sum + item.product.basePricePaise * Number(item.quantity), 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <p className="section-kicker">Buyer portal</p>
      <h1 className="font-display text-4xl">Cart</h1>
      <p className="mt-1 text-emerald-900/70">Each seller is checked out as a separate order. Quantity cannot go below the product MOQ.</p>
      {error && <p className="mt-4 text-red-700">{error}. Login with a buyer account. Guest checkout is not available.</p>}
      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_280px]">
        <div className="space-y-4">
          {Object.entries(groups).map(([seller, sellerItems]) => (
            <section key={seller} className="card space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">{seller}</h2>
                <span className="rounded-full bg-mint px-2 py-1 text-xs font-semibold text-leaf-dark">Separate order</span>
              </div>
              {sellerItems.map((item) => {
                const qty = Number(item.quantity);
                const moq = Number(item.product.moq);
                const stock = Number(item.product.inventory?.quantityAvailable || 0);
                return (
                  <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist p-2">
                    <div className="flex items-center gap-3">
                      <div className="w-24">
                        <ProductVisual
                          name={item.product.name}
                          category={item.product.category?.name}
                          images={item.product.images}
                          size="sm"
                        />
                      </div>
                      <div>
                        <p className="font-semibold">{item.product.name}</p>
                        <p className="text-sm text-emerald-900/60">
                          {rupees(item.product.basePricePaise)} / {item.product.unit} · MOQ {item.product.moq} · stock {stock}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center rounded-2xl border border-emerald-100 bg-white">
                        <button
                          type="button"
                          className="px-3"
                          disabled={busyId === item.id || qty <= moq}
                          onClick={() => changeQty(item, qty - 1)}
                        >
                          -
                        </button>
                        <input
                          className="w-16 border-0 px-1 py-2 text-center shadow-none focus:ring-0"
                          inputMode="numeric"
                          value={drafts[item.id] ?? String(qty)}
                          onChange={(e) => setDrafts({ ...drafts, [item.id]: e.target.value })}
                          onBlur={() => changeQty(item, Number(drafts[item.id] ?? qty))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              changeQty(item, Number(drafts[item.id] ?? qty));
                            }
                          }}
                        />
                        <button
                          type="button"
                          className="px-3"
                          disabled={busyId === item.id || qty >= stock}
                          onClick={() => changeQty(item, qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button className="btn-ghost" onClick={() => remove(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>
          ))}
          {!error && !items.length && (
            <div className="card">
              <p>Cart is empty.</p>
              <Link href="/marketplace" className="btn mt-4">
                Browse marketplace
              </Link>
            </div>
          )}
        </div>
        {items.length > 0 && (
          <aside className="card h-fit">
            <p className="text-sm text-emerald-900/60">Estimated total</p>
            <p className="font-display text-3xl">{rupees(total)}</p>
            <p className="mt-2 text-sm text-emerald-900/60">
              {Object.keys(groups).length} seller {Object.keys(groups).length === 1 ? "order" : "orders"} will be created.
            </p>
            <Link className="btn mt-4 inline-block" href="/checkout">
              Checkout seller-wise
            </Link>
          </aside>
        )}
      </div>
    </div>
  );
}
