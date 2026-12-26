"use client";

import { FormEvent, useEffect, useState } from "react";
import { api, isSellerSession, rupees } from "../../../lib/api";
import { SellerShell } from "../../../components/SellerShell";
import { ProductVisual } from "../../../components/ProductVisual";

type Category = { id: string; name: string };
type Product = {
  id: string;
  name: string;
  moq: string;
  unit: string;
  basePricePaise: number;
  category?: { name: string };
  inventory: { quantityAvailable: string };
  images?: { documentId: string }[];
};

export default function SellerProductsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [edits, setEdits] = useState<Record<string, { price: string; stock: string }>>({});
  const [imageFiles, setImageFiles] = useState<Record<string, File | null>>({});
  const [form, setForm] = useState({
    categoryId: "",
    name: "",
    unit: "kg",
    moq: "1",
    price: "100",
    quantityAvailable: "10",
    bulkMin: "10",
    bulkPrice: "90",
  });
  const [createImage, setCreateImage] = useState<File | null>(null);

  async function load() {
    setCategories(await api<Category[]>("/catalog/categories"));
    const list = await api<Product[]>("/seller/products");
    setProducts(list);
    setEdits(
      Object.fromEntries(
        list.map((product) => [
          product.id,
          { price: String(product.basePricePaise / 100), stock: String(product.inventory?.quantityAvailable || 0) },
        ]),
      ),
    );
  }

  useEffect(() => {
    if (!isSellerSession()) return;
    load().catch((err) => setError(err.message));
  }, []);

  async function create(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const created = await api<Product>("/seller/products", {
        method: "POST",
        body: JSON.stringify({
          categoryId: form.categoryId || categories[0]?.id,
          name: form.name,
          unit: form.unit,
          moq: Number(form.moq),
          basePricePaise: Math.round(Number(form.price) * 100),
          quantityAvailable: Number(form.quantityAvailable),
          priceTiers: [{ minQty: Number(form.bulkMin), unitPricePaise: Math.round(Number(form.bulkPrice) * 100) }],
        }),
      });
      if (createImage) {
        const body = new FormData();
        body.append("file", createImage);
        await api(`/seller/products/${created.id}/images`, { method: "POST", body });
      }
      setMessage("Product listed");
      setCreateImage(null);
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function saveProduct(product: Product) {
    const edit = edits[product.id];
    if (!edit) return;
    setError("");
    try {
      await api(`/seller/products/${product.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          basePricePaise: Math.round(Number(edit.price) * 100),
          quantityAvailable: Number(edit.stock),
        }),
      });
      setMessage(`Updated price and stock for ${product.name}`);
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function uploadImage(productId: string) {
    const file = imageFiles[productId];
    if (!file) {
      setError("Choose a product image first");
      return;
    }
    const body = new FormData();
    body.append("file", file);
    try {
      await api(`/seller/products/${productId}/images`, { method: "POST", body });
      setMessage("Product image uploaded");
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <SellerShell>
      <p className="section-kicker">Seller portal</p>
      <h1 className="font-display text-4xl">Catalogue</h1>
      <p className="mt-1 text-sm text-emerald-900/70">Add a product image, then edit price and stock from this screen. Listings go live after seller approval.</p>
      <form onSubmit={create} className="card mt-4 grid gap-2 md:grid-cols-2">
        <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
          <option value="">Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Unit" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
        <input placeholder="MOQ" value={form.moq} onChange={(e) => setForm({ ...form, moq: e.target.value })} />
        <input placeholder="Price ₹" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Stock" value={form.quantityAvailable} onChange={(e) => setForm({ ...form, quantityAvailable: e.target.value })} />
        <input placeholder="Bulk min qty" value={form.bulkMin} onChange={(e) => setForm({ ...form, bulkMin: e.target.value })} />
        <input placeholder="Bulk price ₹" value={form.bulkPrice} onChange={(e) => setForm({ ...form, bulkPrice: e.target.value })} />
        <div className="md:col-span-2">
          <p className="mb-2 text-sm font-semibold">Product image</p>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setCreateImage(e.target.files?.[0] || null)} />
        </div>
        <button className="btn">List product</button>
      </form>
      {message && <p className="mt-3 text-leaf-dark">{message}</p>}
      {error && <p className="mt-3 text-red-700">{error}</p>}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {products.map((product) => (
          <div key={product.id} className="card space-y-3">
            <ProductVisual category={product.category?.name} name={product.name} images={product.images} />
            <p className="font-semibold">{product.name}</p>
            <p className="text-sm text-emerald-900/60">
              MOQ {product.moq} · {rupees(product.basePricePaise)} · stock {product.inventory?.quantityAvailable}
            </p>
            <div className="grid gap-2 md:grid-cols-2">
              <input
                placeholder="Price ₹"
                value={edits[product.id]?.price || ""}
                onChange={(e) => setEdits({ ...edits, [product.id]: { ...edits[product.id], price: e.target.value } })}
              />
              <input
                placeholder="Stock"
                value={edits[product.id]?.stock || ""}
                onChange={(e) => setEdits({ ...edits, [product.id]: { ...edits[product.id], stock: e.target.value } })}
              />
            </div>
            <button className="btn" type="button" onClick={() => saveProduct(product)}>
              Save price and stock
            </button>
            <div>
              <p className="mb-2 text-sm font-semibold">Upload product image</p>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setImageFiles({ ...imageFiles, [product.id]: e.target.files?.[0] || null })}
              />
              <button className="btn-ghost mt-2" type="button" onClick={() => uploadImage(product.id)}>
                Save image
              </button>
            </div>
          </div>
        ))}
      </div>
    </SellerShell>
  );
}
