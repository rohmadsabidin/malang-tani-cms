"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, formatRupiah } from "@/lib/api";
import type { Category, Product } from "@/lib/types";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<number | "all">("all");
  const [search, setSearch] = useState("");

  function load() {
    Promise.all([api<Product[]>("/products"), api<Category[]>("/categories")])
      .then(([p, c]) => {
        setProducts(p);
        setCategories(c);
      })
      .catch((err) => setError(err.message));
  }

  useEffect(load, []);

  async function handleDelete(product: Product) {
    if (!window.confirm(`Hapus produk "${product.name}"?`)) return;
    try {
      await api(`/products/${product.id}`, { method: "DELETE" });
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus produk");
    }
  }

  const visible = products
    .filter((p) => (filter === "all" ? true : p.categoryId === filter))
    .filter((p) =>
      search ? p.name.toLowerCase().includes(search.toLowerCase()) : true,
    );

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-800">Produk</h1>
        <Link
          href="/products/new"
          className="rounded-lg bg-leaf-600 px-4 py-2 text-sm font-semibold text-white hover:bg-leaf-700"
        >
          + Produk Baru
        </Link>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari produk…"
          className="w-56 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-leaf-500"
        />
        <select
          value={String(filter)}
          onChange={(e) =>
            setFilter(e.target.value === "all" ? "all" : Number(e.target.value))
          }
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-leaf-500"
        >
          <option value="all">Semua kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-stone-100 text-xs uppercase text-stone-400">
            <tr>
              <th className="px-4 py-3">Produk</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Harga</th>
              <th className="px-4 py-3">Stok</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {visible.map((product) => (
              <tr key={product.id} className="hover:bg-stone-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-leaf-50 text-xl" aria-hidden>
                      {product.emoji || "🌾"}
                    </span>
                    <div>
                      <p className="font-medium text-stone-700">{product.name}</p>
                      <p className="text-xs text-stone-400">/{product.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-stone-500">
                  {product.category?.name ?? "-"}
                </td>
                <td className="px-4 py-3 font-medium text-stone-700">
                  {formatRupiah(product.price)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      product.stock <= 5
                        ? "font-semibold text-amber-600"
                        : "text-stone-600"
                    }
                  >
                    {product.stock}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/products/${product.id}`}
                    className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-600 hover:border-leaf-500 hover:text-leaf-700"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(product)}
                    className="ml-2 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-50"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-stone-400">
                  Tidak ada produk.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
