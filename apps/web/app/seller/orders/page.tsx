"use client";

import { useEffect, useState } from "react";
import { api, isSellerSession, rupees } from "../../../lib/api";
import { SellerShell } from "../../../components/SellerShell";

type Order = {
  id: string;
  orderNumber: string;
  status: string;
  subtotalPaise: number;
};

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");

  async function load() {
    setOrders(await api<Order[]>("/seller/orders"));
  }

  useEffect(() => {
    if (!isSellerSession()) return;
    load().catch((err) => setError(err.message));
  }, []);

  async function dispatch(id: string) {
    await api(`/seller/orders/${id}/dispatch`, {
      method: "POST",
      body: JSON.stringify({ courierName: "Local courier", trackingNumber: `TRK-${id.slice(0, 6)}` }),
    });
    load();
  }

  async function replace(id: string) {
    await api(`/seller/orders/${id}/replacement`, {
      method: "POST",
      body: JSON.stringify({ status: "replaced" }),
    });
    load();
  }

  return (
    <SellerShell>
      <p className="section-kicker">Seller portal</p>
      <h1 className="font-display text-4xl">Orders</h1>
      {error && <p className="text-red-700">{error}</p>}
      <div className="mt-4 space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="card space-y-2">
            <div className="flex justify-between">
              <span className="font-semibold">{order.orderNumber}</span>
              <span>{rupees(order.subtotalPaise)}</span>
            </div>
            <p className="text-sm capitalize text-emerald-900/60">{order.status}</p>
            <button className="btn" onClick={() => dispatch(order.id)}>
              Mark dispatched
            </button>
            {order.status === "replacement_requested" && (
              <button className="btn-ghost" onClick={() => replace(order.id)}>
                Mark replaced
              </button>
            )}
          </div>
        ))}
      </div>
    </SellerShell>
  );
}
