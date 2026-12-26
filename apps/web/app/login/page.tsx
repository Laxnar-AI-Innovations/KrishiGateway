"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { api, setSession } from "../../lib/api";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [devOtp, setDevOtp] = useState("");
  const [staff, setStaff] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function requestOtp() {
    setError("");
    try {
      const data = await api<{ devOtp?: string }>("/auth/otp/request", {
        method: "POST",
        body: JSON.stringify({ phone, purpose: "login" }),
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
      const data = staff
        ? await api<{ accessToken: string; user: { accountKind: string } }>("/auth/staff/login", {
            method: "POST",
            body: JSON.stringify({ phone, password, otp }),
          })
        : await api<{ accessToken: string; user: { accountKind: string } }>("/auth/login", {
            method: "POST",
            body: JSON.stringify({ phone, otp }),
          });
      setSession(data.accessToken, data.user);
      const next = new URLSearchParams(window.location.search).get("next");
      if (staff) window.location.href = "/admin";
      else if (data.user.accountKind === "seller") window.location.href = next?.startsWith("/seller") ? next : "/seller";
      else window.location.href = "/marketplace";
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-6 px-4 py-12 md:grid-cols-2">
      <div className="card-dark overflow-hidden">
        <p className="text-xs uppercase tracking-[0.2em] text-mint">Welcome back</p>
        <h1 className="mt-2 font-display text-4xl">Enter your portal</h1>
        <p className="mt-3 text-white/80">Buyer and seller accounts stay separate. After login, each role lands on its own desk.</p>
        <div className="mt-6 grid gap-3 text-sm">
          <div className="rounded-2xl bg-white/10 p-3">Farmer buyer · 9000000004</div>
          <div className="rounded-2xl bg-white/10 p-3">Manufacturer seller · 9000000001</div>
          <div className="rounded-2xl bg-white/10 p-3">Distributor seller · 9000000002</div>
        </div>
        <Link href="/register" className="mt-6 inline-block text-sm font-semibold text-mint">
          Need an account? Join
        </Link>
      </div>
      <form onSubmit={onSubmit} className="card space-y-3">
        <h2 className="font-display text-2xl">Login</h2>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={staff} onChange={(e) => setStaff(e.target.checked)} className="w-auto" />
          Staff / admin login
        </label>
        <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        {staff && <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />}
        <button type="button" className="btn" onClick={requestOtp}>
          Send OTP
        </button>
        {devOtp && <p className="text-sm text-clay">Local OTP fallback: {devOtp}</p>}
        <input placeholder="OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button className="btn" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
