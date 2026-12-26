"use client";

import { useEffect, useState } from "react";
import { api, isSellerSession, rupees } from "../../../lib/api";
import { SellerShell } from "../../../components/SellerShell";

export default function SellerFinancePage() {
  const [data, setData] = useState<{ salesPaise: number; commissionPaise: number; payablePaise: number } | null>(null);
  useEffect(() => {
    if (!isSellerSession()) return;
    api<{ salesPaise: number; commissionPaise: number; payablePaise: number }>("/seller/finance").then(setData);
  }, []);
  if (!data) {
    return (
      <SellerShell>
        <p>Loading...</p>
      </SellerShell>
    );
  }
  return (
    <SellerShell>
      <p className="section-kicker">Seller portal</p>
      <h1 className="font-display text-4xl">Sales and settlement</h1>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="card">
          <p className="text-sm text-emerald-900/60">Sales</p>
          <p className="font-display text-3xl">{rupees(data.salesPaise)}</p>
        </div>
        <div className="card">
          <p className="text-sm text-emerald-900/60">Commission</p>
          <p className="font-display text-3xl">{rupees(data.commissionPaise)}</p>
        </div>
        <div className="card">
          <p className="text-sm text-emerald-900/60">Payable</p>
          <p className="font-display text-3xl">{rupees(data.payablePaise)}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-emerald-900/60">Settlement follows the Razorpay cycle. Route if approved, otherwise manual UTR.</p>
    </SellerShell>
  );
}
