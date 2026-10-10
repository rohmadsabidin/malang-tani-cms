"use client";

import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-800">Tambah Produk</h1>
      <p className="mt-1 text-sm text-stone-500">
        Lengkapi informasi produk baru untuk toko.
      </p>
      <div className="mt-6">
        <ProductForm />
      </div>
    </div>
  );
}
