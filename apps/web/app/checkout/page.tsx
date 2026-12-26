"use client";

import { FormEvent, useState } from "react";
import { api } from "../../lib/api";

const labels: Record<string, string> = {
  fullName: "Full name",
  phone: "Phone",
  line1: "Address line",
  villageOrCity: "Village / city",
  district: "District",
  state: "State",
  pincode: "PIN",
  landmark: "Landmark",
};

export default function CheckoutPage() {
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    line1: "",
    villageOrCity: "",
    district: "",
    state: "",
    pincode: "",
    landmark: "",
  });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const data = await api<{ warning: string; orders: { orderNumber: string }[] }>("/buyer/checkout", {
        method: "POST",
        body: JSON.stringify({ address: form }),
      });
      setResult(`${data.warning} Orders: ${data.orders.map((o) => o.orderNumber).join(", ")}`);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:grid-cols-2">
      <div className="card-dark">
        <p className="text-xs uppercase tracking-[0.2em] text-mint">Buyer portal</p>
        <h1 className="mt-2 font-display text-4xl">Checkout</h1>
        <p className="mt-3 text-sm text-white/80">
          Local non-production payment stub. COD stays disabled until the rupee limit is confirmed. Multi-seller carts create separate orders.
        </p>
        <ul className="mt-6 space-y-2 text-sm text-white/75">
          <li>Inventory is reserved only after payment succeeds.</li>
          <li>Each seller receives their own order and invoice trail.</li>
          <li>Cancel window is 5 to 7 hours after placing the order.</li>
        </ul>
      </div>
      <form onSubmit={onSubmit} className="card grid gap-3 sm:grid-cols-2">
        {Object.entries(form).map(([key, value]) => (
          <input
            key={key}
            className={key === "line1" || key === "landmark" ? "sm:col-span-2" : ""}
            placeholder={labels[key]}
            value={value}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          />
        ))}
        {error && <p className="text-red-700 sm:col-span-2">{error}</p>}
        {result && <p className="text-leaf-dark sm:col-span-2">{result}</p>}
        <button className="btn sm:col-span-2">Pay with local stub</button>
      </form>
    </div>
  );
}
