import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-emerald-100 bg-leaf-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="inline-flex rounded-2xl bg-white px-3 py-2">
            <Logo />
          </div>
          <p className="mt-4 max-w-md text-sm text-white/75">
            KrishiGateway is a light-green farm-input marketplace. Buyers browse live stock from approved sellers. Sellers list after approval and fulfil their own orders.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-mint">Buyer portal</p>
          <div className="mt-3 flex flex-col gap-2 text-white/75">
            <Link href="/marketplace">Marketplace</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/orders">Orders</Link>
            <Link href="/login">Buyer login</Link>
          </div>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-mint">Seller portal</p>
          <div className="mt-3 flex flex-col gap-2 text-white/75">
            <Link href="/seller">Dashboard</Link>
            <Link href="/seller/products">Catalogue</Link>
            <Link href="/seller/orders">Fulfilment</Link>
            <Link href="/register">Open a seller account</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
