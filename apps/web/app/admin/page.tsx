"use client";

import { useEffect, useMemo, useState } from "react";
import { api, apiBlob, rupees } from "../../lib/api";
import { ProductVisual } from "../../components/ProductVisual";

type DocumentFile = { id: string; mimeType: string; byteSize: number };
type SellerDocument = { id: string; docType: string; status: string; documentId: string; document?: DocumentFile };
type ApprovalEvent = { id: string; fromStatus: string; toStatus: string; reason?: string | null; createdAt: string };
type SellerProduct = {
  id: string;
  name: string;
  status: string;
  basePricePaise: number;
  moq: string;
  category: { name: string };
  inventory?: { quantityAvailable: string };
};
type Seller = {
  id: string;
  legalName: string;
  tradeName?: string | null;
  sellerType: string;
  status: string;
  gstin?: string | null;
  pan?: string | null;
  entityType?: string | null;
  contactPerson?: string | null;
  businessAddress?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  licenceNumber?: string | null;
  rejectReason?: string | null;
  owner: { phone: string; displayName: string; email?: string | null };
  documents: SellerDocument[];
  bankAccounts: { accountHolder: string; accountNumberEnc: string; ifsc: string; verificationStatus: string }[];
  approvalEvents: ApprovalEvent[];
  products: SellerProduct[];
  orders: { id: string; orderNumber: string; status: string; subtotalPaise: number }[];
};
type Category = {
  id: string;
  name: string;
  commissionRules: { percentageBps: number; isActive: boolean }[];
  _count?: { products: number };
};
type Product = {
  id: string;
  name: string;
  status: string;
  basePricePaise: number;
  moq: string;
  seller: { legalName: string };
  category: { id: string; name: string };
  inventory?: { quantityAvailable: string };
  images?: { documentId: string }[];
};
type Order = {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  subtotalPaise: number;
  commissionPaise: number;
  sellerPayablePaise: number;
  createdAt: string;
  courierName?: string | null;
  trackingNumber?: string | null;
  seller: { legalName: string };
  buyer: { displayName: string; buyerType: string };
  invoice?: { invoiceNumber: string } | null;
  address?: { fullName: string; villageOrCity: string; state: string; pincode: string } | null;
  items: { id: string; productNameSnapshot: string; quantity: string; unitPricePaise: number; lineTotalPaise: number }[];
};

const DOC_LABELS: Record<string, string> = {
  gst_certificate: "GST Registration Certificate",
  pan_card: "Business PAN Card",
  signatory_id: "Authorised signatory ID",
  cancelled_cheque: "Cancelled cheque or bank proof",
  address_proof: "Business address proof",
  agri_licence: "Agri-input dealer licence",
  kyc: "KYC document",
};

const TABS = ["Sellers", "Categories", "Products", "Orders"] as const;

function statusTone(status: string) {
  if (status === "approved" || status === "paid" || status === "delivered") return "bg-mint text-leaf-dark";
  if (status === "submitted" || status === "packed" || status === "dispatched") return "bg-amber-50 text-amber-800";
  if (status === "rejected" || status === "cancelled") return "bg-red-50 text-red-700";
  return "bg-mist text-emerald-900/70";
}

function prettyLabel(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function paymentMethodLabel(method: string) {
  if (method === "prepaid_stub") return "Prepaid";
  if (method === "cod") return "Cash on delivery";
  return prettyLabel(method);
}

export default function AdminPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Sellers");
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");
  const [bpsByCategory, setBpsByCategory] = useState<Record<string, string>>({});
  const [openSeller, setOpenSeller] = useState<Seller | null>(null);
  const [sellerPanel, setSellerPanel] = useState<"profile" | "status" | "documents">("profile");
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("Documents incomplete");
  const [preview, setPreview] = useState<{ url: string; mime: string; label: string } | null>(null);

  async function load() {
    setSellers(await api<Seller[]>("/admin/sellers"));
    setCategories(await api<Category[]>("/admin/categories"));
    setProducts(await api<Product[]>("/admin/products"));
    setOrders(await api<Order[]>("/admin/orders"));
  }

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, []);

  const categoryProducts = useMemo(
    () => products.filter((product) => product.category.id === openCategory),
    [products, openCategory],
  );

  async function openSellerView(id: string, panel: "profile" | "status" | "documents") {
    const seller = await api<Seller>(`/admin/sellers/${id}`);
    setOpenSeller(seller);
    setSellerPanel(panel);
  }

  async function viewDocument(doc: SellerDocument) {
    const blob = await apiBlob(`/admin/files/${doc.documentId}`);
    const url = URL.createObjectURL(blob);
    setPreview({ url, mime: blob.type || doc.document?.mimeType || "", label: DOC_LABELS[doc.docType] || doc.docType });
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-leaf-dark to-leaf p-6 text-white">
        <p className="text-xs uppercase tracking-[0.2em] text-mint">Admin panel</p>
        <h1 className="font-display text-4xl">Operations desk</h1>
        <p className="mt-2 text-white/80">Review sellers, inspect documents, moderate listings, and follow every order.</p>
      </div>
      {error && <p className="text-red-700">{error}</p>}
      <div className="grid gap-3 md:grid-cols-4">
        {[
          ["Sellers", sellers.length],
          ["Pending approval", sellers.filter((s) => s.status === "submitted").length],
          ["Live products", products.length],
          ["Orders", orders.length],
        ].map(([label, value]) => (
          <div key={String(label)} className="card">
            <p className="text-sm text-emerald-900/60">{label}</p>
            <p className="font-display text-3xl">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {TABS.map((item) => (
          <button key={item} className={tab === item ? "chip chip-active" : "chip"} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>

      {tab === "Sellers" && (
        <section className="space-y-3">
          {sellers.map((seller) => (
            <article key={seller.id} className="card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-2xl">{seller.legalName}</p>
                  <p className="mt-1 text-sm capitalize text-emerald-900/65">
                    {seller.sellerType} · {seller.owner.displayName} · {seller.owner.phone}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusTone(seller.status)}`}>
                  {seller.status}
                </span>
              </div>
              <div className="mt-4 grid gap-2 text-sm md:grid-cols-3">
                <p>GSTIN: {seller.gstin || "Not provided"}</p>
                <p>PAN: {seller.pan || "Not provided"}</p>
                <p>Documents: {seller.documents.length}</p>
                <p>Products: {seller.products.length}</p>
                <p>Orders: {seller.orders.length}</p>
                <p>
                  Bank: {seller.bankAccounts[0] ? `${seller.bankAccounts[0].accountHolder} · ${seller.bankAccounts[0].ifsc}` : "Not provided"}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="btn" onClick={() => openSellerView(seller.id, "profile")}>
                  View this seller
                </button>
                <button className="btn-ghost" onClick={() => openSellerView(seller.id, "status")}>
                  See the approval status
                </button>
                <button className="btn-ghost" onClick={() => openSellerView(seller.id, "documents")}>
                  See their documents
                </button>
                {seller.status === "submitted" && (
                  <>
                    <button className="btn" onClick={() => api(`/admin/sellers/${seller.id}/approve`, { method: "POST" }).then(load)}>
                      Approve
                    </button>
                    <button
                      className="btn-ghost"
                      onClick={() =>
                        api(`/admin/sellers/${seller.id}/reject`, {
                          method: "POST",
                          body: JSON.stringify({ reason: rejectReason }),
                        }).then(load)
                      }
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </article>
          ))}
          <div className="card">
            <label className="text-sm font-semibold">Rejection reason</label>
            <input className="mt-2" value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} />
          </div>
        </section>
      )}

      {tab === "Categories" && (
        <section className="space-y-3">
          {categories.map((category) => (
            <article key={category.id} className="card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-2xl">{category.name}</p>
                  <p className="text-sm text-emerald-900/65">
                    Commission {category.commissionRules.find((r) => r.isActive)?.percentageBps ?? "unset"} bps ·{" "}
                    {category._count?.products ?? products.filter((p) => p.category.id === category.id).length} products
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <input
                    className="w-36"
                    placeholder="Commission bps"
                    value={bpsByCategory[category.id] ?? ""}
                    onChange={(e) => setBpsByCategory({ ...bpsByCategory, [category.id]: e.target.value })}
                  />
                  <button
                    className="btn-ghost"
                    onClick={() =>
                      api("/admin/commission", {
                        method: "POST",
                        body: JSON.stringify({
                          categoryId: category.id,
                          percentageBps: Number(bpsByCategory[category.id] || 0),
                        }),
                      }).then(load)
                    }
                  >
                    Set commission
                  </button>
                  <button className="btn" onClick={() => setOpenCategory(openCategory === category.id ? null : category.id)}>
                    See products
                  </button>
                </div>
              </div>
              {openCategory === category.id && (
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {categoryProducts.map((product) => (
                    <div key={product.id} className="rounded-2xl bg-mist p-3">
                      <ProductVisual name={product.name} category={product.category.name} images={product.images} size="sm" />
                      <p className="mt-2 font-semibold">{product.name}</p>
                      <p className="text-sm text-emerald-900/65">
                        {product.seller.legalName} · {rupees(product.basePricePaise)} · stock {product.inventory?.quantityAvailable}
                      </p>
                    </div>
                  ))}
                  {!categoryProducts.length && <p className="text-sm text-emerald-900/65">No products in this category.</p>}
                </div>
              )}
            </article>
          ))}
        </section>
      )}

      {tab === "Products" && (
        <section className="space-y-3">
          <div className="card">
            <h2 className="font-semibold">Product moderation</h2>
            <p className="mt-1 text-sm text-emerald-900/65">
              Approved sellers list without per-product approval. Admin can inspect every listing and remove it.
            </p>
          </div>
          {products.map((product) => (
            <article key={product.id} className="card flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-24">
                  <ProductVisual name={product.name} category={product.category.name} images={product.images} size="sm" />
                </div>
                <div>
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-sm text-emerald-900/65">
                    {product.category.name} · {product.seller.legalName} · MOQ {product.moq} · {rupees(product.basePricePaise)} · stock{" "}
                    {product.inventory?.quantityAvailable}
                  </p>
                </div>
              </div>
              <button className="btn-ghost" onClick={() => api(`/admin/products/${product.id}`, { method: "DELETE" }).then(load)}>
                Delete
              </button>
            </article>
          ))}
        </section>
      )}

      {tab === "Orders" && (
        <section className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-leaf">Order</p>
                  <h2 className="font-display text-2xl">{order.orderNumber}</h2>
                  <p className="text-sm text-emerald-900/65">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusTone(order.status)}`}>{prettyLabel(order.status)}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusTone(order.paymentStatus)}`}>
                    {prettyLabel(order.paymentStatus)}
                  </span>
                </div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-mist p-3">
                  <p className="text-xs uppercase tracking-wide text-emerald-900/50">Buyer</p>
                  <p className="font-semibold">{order.buyer.displayName}</p>
                  <p className="text-sm text-emerald-900/65">{prettyLabel(order.buyer.buyerType)}</p>
                </div>
                <div className="rounded-2xl bg-mist p-3">
                  <p className="text-xs uppercase tracking-wide text-emerald-900/50">Seller</p>
                  <p className="font-semibold">{order.seller.legalName}</p>
                  <p className="text-sm text-emerald-900/65">{paymentMethodLabel(order.paymentMethod)}</p>
                </div>
                <div className="rounded-2xl bg-mist p-3">
                  <p className="text-xs uppercase tracking-wide text-emerald-900/50">Delivery</p>
                  <p className="font-semibold">{order.address?.fullName || "Address pending"}</p>
                  <p className="text-sm text-emerald-900/65">
                    {order.address ? `${order.address.villageOrCity}, ${order.address.state} ${order.address.pincode}` : "—"}
                  </p>
                </div>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-emerald-100">
                <div className="grid grid-cols-4 bg-mint px-3 py-2 text-xs font-semibold uppercase tracking-wide text-leaf-dark">
                  <span>Item</span>
                  <span>Qty</span>
                  <span>Unit</span>
                  <span>Line</span>
                </div>
                {order.items.map((item) => (
                  <div key={item.id} className="grid grid-cols-4 border-t border-emerald-50 px-3 py-2 text-sm">
                    <span>{item.productNameSnapshot}</span>
                    <span>{item.quantity}</span>
                    <span>{rupees(item.unitPricePaise)}</span>
                    <span>{rupees(item.lineTotalPaise)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-2 text-sm md:grid-cols-4">
                <p>Subtotal {rupees(order.subtotalPaise)}</p>
                <p>Commission {rupees(order.commissionPaise)}</p>
                <p>Seller payable {rupees(order.sellerPayablePaise)}</p>
                <p>Invoice {order.invoice?.invoiceNumber || "Pending"}</p>
              </div>
              {(order.courierName || order.trackingNumber) && (
                <p className="mt-2 text-sm text-emerald-900/65">
                  Dispatch: {order.courierName} · {order.trackingNumber}
                </p>
              )}
            </article>
          ))}
          {!orders.length && <div className="card">No orders yet.</div>}
        </section>
      )}

      {openSeller && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4 md:items-center">
          <div className="card max-h-[90vh] w-full max-w-3xl overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="section-kicker">Seller profile</p>
                <h2 className="font-display text-3xl">{openSeller.legalName}</h2>
              </div>
              <button className="btn-ghost" onClick={() => setOpenSeller(null)}>
                Close
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className={sellerPanel === "profile" ? "chip chip-active" : "chip"} onClick={() => setSellerPanel("profile")}>
                View this seller
              </button>
              <button className={sellerPanel === "status" ? "chip chip-active" : "chip"} onClick={() => setSellerPanel("status")}>
                See the approval status
              </button>
              <button className={sellerPanel === "documents" ? "chip chip-active" : "chip"} onClick={() => setSellerPanel("documents")}>
                See their documents
              </button>
            </div>

            {sellerPanel === "profile" && (
              <div className="mt-4 grid gap-2 text-sm md:grid-cols-2">
                <p>Trade name: {openSeller.tradeName || "—"}</p>
                <p className="capitalize">Seller type: {openSeller.sellerType}</p>
                <p>Entity: {openSeller.entityType || "—"}</p>
                <p>Contact: {openSeller.contactPerson || openSeller.owner.displayName}</p>
                <p>Phone: {openSeller.owner.phone}</p>
                <p>Email: {openSeller.owner.email || "—"}</p>
                <p>GSTIN: {openSeller.gstin || "—"}</p>
                <p>PAN: {openSeller.pan || "—"}</p>
                <p>Licence: {openSeller.licenceNumber || "—"}</p>
                <p>
                  Address: {[openSeller.businessAddress, openSeller.city, openSeller.state, openSeller.pincode].filter(Boolean).join(", ") || "—"}
                </p>
                <p>
                  Bank:{" "}
                  {openSeller.bankAccounts[0]
                    ? `${openSeller.bankAccounts[0].accountHolder} · ${openSeller.bankAccounts[0].accountNumberEnc} · ${openSeller.bankAccounts[0].ifsc}`
                    : "—"}
                </p>
                <p>Listed products: {openSeller.products.length}</p>
                <div className="md:col-span-2">
                  <p className="mt-2 font-semibold">Products</p>
                  {openSeller.products.map((product) => (
                    <p key={product.id} className="text-emerald-900/70">
                      {product.name} · {product.category.name} · {rupees(product.basePricePaise)} · stock {product.inventory?.quantityAvailable}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {sellerPanel === "status" && (
              <div className="mt-4 space-y-3">
                <p>
                  Current status: <span className="font-semibold capitalize">{openSeller.status}</span>
                </p>
                {openSeller.rejectReason && <p className="text-red-700">Reject reason: {openSeller.rejectReason}</p>}
                {openSeller.approvalEvents.map((event) => (
                  <div key={event.id} className="rounded-2xl bg-mist p-3 text-sm">
                    <p className="font-semibold capitalize">
                      {event.fromStatus} → {event.toStatus}
                    </p>
                    <p className="text-emerald-900/65">{new Date(event.createdAt).toLocaleString()}</p>
                    {event.reason && <p>{event.reason}</p>}
                  </div>
                ))}
                {!openSeller.approvalEvents.length && <p className="text-sm text-emerald-900/65">No approval events recorded yet.</p>}
              </div>
            )}

            {sellerPanel === "documents" && (
              <div className="mt-4 space-y-3">
                {openSeller.documents.map((doc) => (
                  <div key={doc.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-mist p-3">
                    <div>
                      <p className="font-semibold">{DOC_LABELS[doc.docType] || doc.docType}</p>
                      <p className="text-sm text-emerald-900/65">
                        {doc.document?.mimeType || "file"} · {doc.status}
                      </p>
                    </div>
                    <button className="btn-ghost" onClick={() => viewDocument(doc).catch((err) => setError(err.message))}>
                      Open document
                    </button>
                  </div>
                ))}
                {!openSeller.documents.length && <p className="text-sm text-emerald-900/65">This seller has not uploaded documents yet.</p>}
              </div>
            )}
          </div>
        </div>
      )}

      {preview && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/50 p-4">
          <div className="card max-h-[90vh] w-full max-w-3xl overflow-y-auto">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-semibold">{preview.label}</p>
              <button
                className="btn-ghost"
                onClick={() => {
                  URL.revokeObjectURL(preview.url);
                  setPreview(null);
                }}
              >
                Close
              </button>
            </div>
            {preview.mime.startsWith("image/") ? (
              <img src={preview.url} alt={preview.label} className="max-h-[70vh] w-full object-contain" />
            ) : (
              <iframe title={preview.label} src={preview.url} className="h-[70vh] w-full rounded-2xl" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
