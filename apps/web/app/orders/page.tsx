"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, rupees } from "../../lib/api";

type Order = {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  subtotalPaise: number;
  seller: { legalName: string };
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Order[]>("/buyer/orders")
      .then(setOrders)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <p className="section-kicker">Buyer portal</p>
      <h1 className="font-display text-4xl">Orders</h1>
      {error && <p className="mt-3 text-red-700">{error}</p>}
      <div className="mt-6 grid gap-3">
        {orders.map((order) => (
          <Link key={order.id} href={`/orders/${order.id}`} className="card flex items-center justify-between transition hover:-translate-y-0.5 hover:shadow-lift">
            <div>
              <div className="font-semibold">{order.orderNumber}</div>
              <div className="text-sm text-emerald-900/60">
                {order.seller.legalName} · {order.status} · {order.paymentStatus}
              </div>
            </div>
            <div className="font-semibold text-leaf-dark">{rupees(order.subtotalPaise)}</div>
          </Link>
        ))}
        {!error && !orders.length && <div className="card">No orders yet.</div>}
      </div>
    </div>
  );
}
