"use client";

import { FormEvent, useEffect, useState } from "react";
import { sellerDocumentTypes, sellerEntityTypes } from "@krishi/shared";
import { api, isSellerSession, rupees } from "../../lib/api";
import { SellerShell } from "../../components/SellerShell";

type SellerDocument = { id: string; docType: string; document?: { mimeType: string } };
type Seller = {
  id: string;
  status: string;
  sellerType: string;
  legalName: string;
  tradeName?: string | null;
  gstin?: string | null;
  pan?: string | null;
  entityType?: string | null;
  contactPerson?: string | null;
  businessAddress?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  licenceNumber?: string | null;
  rejectReason?: string;
  documents: SellerDocument[];
  bankAccounts: { accountHolder: string; ifsc: string }[];
};

export default function SellerHomePage() {
  const [seller, setSeller] = useState<Seller | null>(null);
  const [finance, setFinance] = useState<{ salesPaise: number; payablePaise: number } | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    legalName: "",
    tradeName: "",
    gstin: "",
    pan: "",
    entityType: "proprietorship",
    contactPerson: "",
    businessAddress: "",
    city: "",
    state: "",
    pincode: "",
    licenceNumber: "",
  });
  const [accountHolder, setAccountHolder] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [files, setFiles] = useState<Record<string, File | null>>({});

  async function load() {
    const data = await api<Seller>("/seller/me");
    setSeller(data);
    setForm({
      legalName: data.legalName || "",
      tradeName: data.tradeName || "",
      gstin: data.gstin || "",
      pan: data.pan || "",
      entityType: data.entityType || "proprietorship",
      contactPerson: data.contactPerson || "",
      businessAddress: data.businessAddress || "",
      city: data.city || "",
      state: data.state || "",
      pincode: data.pincode || "",
      licenceNumber: data.licenceNumber || "",
    });
    if (data.status === "approved") {
      setFinance(await api("/seller/finance"));
    }
  }

  useEffect(() => {
    if (!isSellerSession()) return;
    load().catch((err) => setError(err.message));
  }, []);

  async function saveOnboarding(e: FormEvent) {
    e.preventDefault();
    if (!seller) return;
    setError("");
    try {
      await api("/seller/onboarding", {
        method: "PATCH",
        body: JSON.stringify({ sellerType: seller.sellerType, ...form }),
      });
      setMessage("Business details saved");
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function saveBank(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api("/seller/bank", {
        method: "POST",
        body: JSON.stringify({ accountHolder, accountNumber, ifsc }),
      });
      setMessage("Bank details saved");
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function upload(docType: string) {
    const file = files[docType];
    if (!file) {
      setError("Choose a file for this document first");
      return;
    }
    setError("");
    const body = new FormData();
    body.append("file", file);
    body.append("docType", docType);
    try {
      await api("/seller/documents", { method: "POST", body });
      setMessage("Document uploaded");
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function submit() {
    try {
      await api("/seller/submit", { method: "POST" });
      setMessage("Submitted for approval");
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  if (!seller) {
    return (
      <SellerShell>
        <p>{error || "Loading seller desk..."}</p>
      </SellerShell>
    );
  }

  const uploaded = new Set(seller.documents.map((item) => item.docType));

  return (
    <SellerShell>
      <div className="space-y-4">
        <div className="overflow-hidden rounded-[1.6rem] bg-gradient-to-r from-leaf-dark to-leaf p-5 text-white shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-mint">Seller portal</p>
          <h1 className="font-display text-4xl">{seller.legalName}</h1>
          <p className="mt-2 capitalize">
            {seller.sellerType} · {seller.status}
          </p>
        </div>
        {seller.rejectReason && <p className="text-red-700">Rejected: {seller.rejectReason}. Correct details and resubmit.</p>}
        {seller.status === "approved" && finance && (
          <div className="grid gap-3 md:grid-cols-3">
            <div className="card">
              <p className="text-sm text-emerald-900/60">Sales</p>
              <p className="font-display text-3xl">{rupees(finance.salesPaise)}</p>
            </div>
            <div className="card">
              <p className="text-sm text-emerald-900/60">Payable</p>
              <p className="font-display text-3xl">{rupees(finance.payablePaise)}</p>
            </div>
            <div className="card bg-mint">
              <p className="text-sm text-emerald-900/60">Listing status</p>
              <p className="font-display text-3xl">Live</p>
              <p className="mt-1 text-sm text-emerald-900/60">Approved sellers can list without per-product approval.</p>
            </div>
          </div>
        )}
        {seller.status !== "approved" && (
          <div className="space-y-4">
            <form onSubmit={saveOnboarding} className="card grid gap-2 md:grid-cols-2">
              <h2 className="font-semibold md:col-span-2">Business details</h2>
              <p className="text-sm text-emerald-900/65 md:col-span-2">
                These details are used for seller verification. GSTIN, PAN, address, and agri-input licence number are required before approval.
              </p>
              <input placeholder="Legal business name" value={form.legalName} onChange={(e) => setForm({ ...form, legalName: e.target.value })} />
              <input placeholder="Trade name" value={form.tradeName} onChange={(e) => setForm({ ...form, tradeName: e.target.value })} />
              <select value={form.entityType} onChange={(e) => setForm({ ...form, entityType: e.target.value })}>
                {sellerEntityTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <input
                placeholder="Authorised contact person"
                value={form.contactPerson}
                onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
              />
              <input placeholder="GSTIN" value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} />
              <input placeholder="PAN" value={form.pan} onChange={(e) => setForm({ ...form, pan: e.target.value })} />
              <input
                className="md:col-span-2"
                placeholder="Business address"
                value={form.businessAddress}
                onChange={(e) => setForm({ ...form, businessAddress: e.target.value })}
              />
              <input placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              <input placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
              <input placeholder="PIN code" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} />
              <input
                placeholder="Seed / fertilizer / pesticide licence number"
                value={form.licenceNumber}
                onChange={(e) => setForm({ ...form, licenceNumber: e.target.value })}
              />
              <button className="btn md:col-span-2">Save business details</button>
            </form>
            <form onSubmit={saveBank} className="card space-y-2">
              <h2 className="font-semibold">Bank details</h2>
              <p className="text-sm text-emerald-900/65">Settlement account used after orders are paid. Cancelled cheque must match this account.</p>
              <input placeholder="Account holder" value={accountHolder} onChange={(e) => setAccountHolder(e.target.value)} />
              <input placeholder="Account number" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} />
              <input placeholder="IFSC" value={ifsc} onChange={(e) => setIfsc(e.target.value)} />
              {!!seller.bankAccounts.length && (
                <p className="text-sm text-leaf-dark">
                  Saved: {seller.bankAccounts[0].accountHolder} · {seller.bankAccounts[0].ifsc}
                </p>
              )}
              <button className="btn">Save bank</button>
            </form>
            <div className="card space-y-4">
              <div>
                <h2 className="font-semibold">Verification documents</h2>
                <p className="mt-1 text-sm text-emerald-900/65">
                  Upload each document in its own slot. Admin reviews these files before the seller account is approved. Accepted files: PDF, JPG, PNG.
                </p>
              </div>
              {sellerDocumentTypes.map((doc) => (
                <div key={doc.id} className="rounded-2xl bg-mist p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{doc.label}</p>
                      <p className="mt-1 text-sm text-emerald-900/65">{doc.hint}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${uploaded.has(doc.id) ? "bg-mint text-leaf-dark" : "bg-white text-emerald-900/60"}`}>
                      {uploaded.has(doc.id) ? "Uploaded" : "Required"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold">Upload {doc.label}</p>
                  <input
                    className="mt-2"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    onChange={(e) => setFiles({ ...files, [doc.id]: e.target.files?.[0] || null })}
                  />
                  <button className="btn mt-2" type="button" onClick={() => upload(doc.id)}>
                    Upload {doc.label}
                  </button>
                </div>
              ))}
              <button className="btn" type="button" onClick={submit}>
                Submit for approval
              </button>
            </div>
          </div>
        )}
        {message && <p className="text-leaf-dark">{message}</p>}
        {error && <p className="text-red-700">{error}</p>}
      </div>
    </SellerShell>
  );
}
