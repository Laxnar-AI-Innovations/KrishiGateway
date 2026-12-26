"use client";

import { FormEvent, useState } from "react";
import { api, setSession } from "../../lib/api";

export default function RegisterPage() {
  const [accountKind, setAccountKind] = useState<"buyer" | "seller">("buyer");
  const [role, setRole] = useState("farmer");
  const [phone, setPhone] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [otp, setOtp] = useState("");
  const [devOtp, setDevOtp] = useState("");
  const [error, setError] = useState("");

  const roles =
    accountKind === "buyer"
      ? [
          ["farmer", "Farmer"],
          ["micro_entrepreneur", "Micro-Entrepreneur"],
          ["distributor", "Distributor buyer"],
          ["retailer", "Retailer buyer"],
        ]
      : [
          ["manufacturer", "Manufacturer"],
          ["distributor", "Distributor"],
          ["retailer", "Retailer"],
        ];

  async function requestOtp() {
    setError("");
    try {
      const data = await api<{ devOtp?: string }>("/auth/otp/request", {
        method: "POST",
        body: JSON.stringify({ phone, purpose: "register" }),
      });
      if (data.devOtp) setDevOtp(data.devOtp);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const data = await api<{ accessToken: string; user: unknown }>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ phone, otp, role, accountKind, displayName }),
      });
      setSession(data.accessToken, data.user);
      window.location.href = accountKind === "seller" ? "/seller" : "/marketplace";
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-6 px-4 py-12 md:grid-cols-2">
      <div className="card">
        <p className="section-kicker">Create account</p>
        <h1 className="mt-2 font-display text-4xl">Choose your portal</h1>
        <p className="mt-3 text-emerald-900/70">Buyer and seller accounts stay separate. Farmers cannot register as sellers.</p>
        <div className="mt-6 grid gap-3">
          <button
            type="button"
            className={`rounded-3xl border p-5 text-left transition ${accountKind === "buyer" ? "border-leaf bg-mint shadow-lift" : "border-emerald-100 hover:bg-mist"}`}
            onClick={() => {
              setAccountKind("buyer");
              setRole("farmer");
            }}
          >
            <p className="font-semibold">Buyer portal</p>
            <p className="text-sm text-emerald-900/60">Browse live stock, cart, seller-wise checkout</p>
          </button>
          <button
            type="button"
            className={`rounded-3xl border p-5 text-left transition ${accountKind === "seller" ? "border-leaf bg-mint shadow-lift" : "border-emerald-100 hover:bg-mist"}`}
            onClick={() => {
              setAccountKind("seller");
              setRole("manufacturer");
            }}
          >
            <p className="font-semibold">Seller portal</p>
            <p className="text-sm text-emerald-900/60">Onboard, list products after approval, fulfil orders</p>
          </button>
        </div>
      </div>
      <form onSubmit={onSubmit} className="card space-y-3">
        <h2 className="font-display text-2xl">{accountKind === "buyer" ? "Buyer details" : "Seller details"}</h2>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          {roles.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <input placeholder="Display name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
        <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <button type="button" className="btn" onClick={requestOtp}>
          Send OTP
        </button>
        {devOtp && <p className="text-sm text-clay">Local OTP fallback: {devOtp}</p>}
        <input placeholder="OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button className="btn" type="submit">
          Create account
        </button>
      </form>
    </div>
  );
}
