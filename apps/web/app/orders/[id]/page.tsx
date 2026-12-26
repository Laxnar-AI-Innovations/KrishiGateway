"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api, rupees } from "../../../lib/api";

type Order = {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  subtotalPaise: number;
  courierName?: string;
  trackingNumber?: string;
  items: { productNameSnapshot: string; quantity: string; lineTotalPaise: number }[];
};

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    setOrder(await api<Order>(`/buyer/orders/${params.id}`));
  }

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, [params.id]);

  async function cancel() {
    try {
      await api(`/buyer/orders/${params.id}/cancel`, { method: "POST", body: JSON.stringify({ reason: "Buyer cancelled within window" }) });
      setMessage("Order cancelled. Refund is net of charges.");
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function replace() {
    try {
      await api(`/buyer/orders/${params.id}/replace`, { method: "POST", body: JSON.stringify({ reason: "Damaged or incorrect item" }) });
      setMessage("Replacement requested. Returns with refund are not offered.");
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function invoice() {
    const blob = await api<Blob>(`/buyer/orders/${params.id}/invoice`);
    window.open(URL.createObjectURL(blob), "_blank");
  }

  if (!order) return <p className="mx-auto max-w-6xl px-4 py-10">{error || "Loading..."}</p>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="card space-y-4">
        <p className="section-kicker">Buyer portal</p>
        <h1 className="font-display text-3xl">{order.orderNumber}</h1>
        <p>
          {order.status} · {order.paymentStatus} · {rupees(order.subtotalPaise)}
        </p>
        {order.trackingNumber && (
          <p>
            {order.courierName} {order.trackingNumber}
          </p>
        )}
        <ul className="space-y-2">
          {order.items.map((item) => (
            <li key={item.productNameSnapshot} className="rounded-2xl bg-mist px-3 py-2">
              {item.productNameSnapshot} × {item.quantity} · {rupees(item.lineTotalPaise)}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          <button className="btn" onClick={cancel}>
            Cancel within 5 to 7 hours
          </button>
          <button className="btn-ghost" onClick={replace}>
            Request replacement
          </button>
          <button className="btn-ghost" onClick={invoice}>
            Download invoice
          </button>
        </div>
        {message && <p className="text-leaf-dark">{message}</p>}
        {error && <p className="text-red-700">{error}</p>}
      </div>
    </div>
  );
}
