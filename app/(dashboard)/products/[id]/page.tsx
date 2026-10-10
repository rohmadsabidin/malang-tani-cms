"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Product>(`/products/${params.id}`).catch((err) => setError(err.message));
  }, [params.id]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-800">Edit Produk</h1>
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}
      <div className="mt-6">
        {product ? (
          <ProductForm product={product} />
        ) : (
          !error && <p className="text-sm text-stone-500">Memuat produk…</p>
        )}
      </div>
    </div>
  );
}
