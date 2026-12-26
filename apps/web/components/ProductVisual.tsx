"use client";

import { useState } from "react";
import { fileUrl } from "../lib/api";
import { catalogImages } from "../lib/catalog";
import { ProductArt } from "./ProductArt";

type Props = {
  name: string;
  category?: string;
  images?: { documentId: string }[];
  size?: "sm" | "md" | "lg";
};

export function ProductVisual({ name, category, images, size = "md" }: Props) {
  const uploaded = images?.[0]?.documentId ? fileUrl(images[0].documentId) : "";
  const catalog = catalogImages[name] || "";
  const [failed, setFailed] = useState(false);
  const src = !failed ? uploaded || catalog : "";
  const height = size === "lg" ? "h-80" : size === "sm" ? "h-20" : "h-44";

  if (!src) {
    return <ProductArt category={category} name={name} size={size} />;
  }

  return (
    <div className={`overflow-hidden rounded-[1.4rem] bg-mint ${height}`}>
      <img
        src={src}
        alt={name}
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
