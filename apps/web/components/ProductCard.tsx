import Link from "next/link";
import { rupees } from "../lib/api";
import type { Product } from "../lib/catalog";
import { ProductVisual } from "./ProductVisual";

export function ProductCard({ product }: { product: Product }) {
  const bulk = product.priceTiers?.[0];
  return (
    <Link
      href={`/marketplace/${product.id}`}
      className="group card flex h-full flex-col overflow-hidden p-3 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="overflow-hidden rounded-[1.4rem]">
        <div className="transition duration-500 group-hover:scale-[1.04]">
          <ProductVisual category={product.category.name} name={product.name} images={product.images} />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="mb-2 flex flex-wrap gap-2">
          <span className="rounded-full bg-mint px-2 py-0.5 text-[11px] font-semibold capitalize text-leaf-dark">
            {product.seller.sellerType}
          </span>
          <span className="rounded-full bg-mist px-2 py-0.5 text-[11px] font-semibold text-emerald-900/70">MOQ {product.moq}</span>
        </div>
        <h3 className="font-semibold leading-snug text-ink">{product.name}</h3>
        <p className="mt-1 text-sm text-emerald-900/60">{product.seller.legalName}</p>
        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="font-display text-2xl text-leaf-dark">{rupees(product.basePricePaise)}</p>
            <p className="text-xs text-emerald-900/55">
              per {product.unit}
              {bulk ? ` · bulk from ${bulk.minQty}` : ""}
            </p>
          </div>
          <span className="rounded-full bg-leaf px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
            View
          </span>
        </div>
      </div>
    </Link>
  );
}
