"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import type { Category, Product } from "@/lib/types";

export interface ProductFormValues {
  name: string;
  slug: string;
  description: string;
  price: number | "";
  stock: number | "";
  emoji: string;
  categoryId: number | "";
}

export default function ProductForm({
  product,
}: {
  product?: Product;
}) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [values, setValues] = useState<ProductFormValues>({
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    description: product?.description ?? "",
    price: product?.price ?? "",
    stock: product?.stock ?? "",
    emoji: product?.emoji ?? "🌾",
    categoryId: product?.categoryId ?? "",
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api<Category[]>("/categories")
      .then(setCategories)
      .catch((err) => setError(err.message));
  }, []);

  function set<K extends keyof ProductFormValues>(
    key: K,
    value: ProductFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    const body = {
      name: values.name,
      slug: values.slug || undefined,
      description: values.description || undefined,
      price: Number(values.price),
      stock: Number(values.stock),
      emoji: values.emoji || "🌾",
      categoryId: Number(values.categoryId),
    };
    try {
      if (product) {
        await api(`/products/${product.id}`, {
          method: "PATCH",
          body: JSON.stringify(body),
        });
      } else {
        await api("/products", { method: "POST", body: JSON.stringify(body) });
      }
      router.push("/products");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan produk");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-leaf-500";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-4 rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-stone-600">
            Nama Produk *
          </label>
          <input
            required
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputClass}
            placeholder="Benih Cabai Merah Keriting"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-stone-600">
            Slug (opsional)
          </label>
          <input
            value={values.slug}
            onChange={(e) => set("slug", e.target.value)}
            className={inputClass}
            placeholder="benih-cabai-merah"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-stone-600">Deskripsi</label>
        <textarea
          rows={3}
          value={values.description}
          onChange={(e) => set("description", e.target.value)}
          className={inputClass}
          placeholder="Deskripsi produk…"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <div>
          <label className="text-sm font-medium text-stone-600">Harga (Rp) *</label>
          <input
            required
            type="number"
            min={0}
            value={values.price}
            onChange={(e) => set("price", e.target.value ? Number(e.target.value) : "")}
            className={inputClass}
            placeholder="25000"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-stone-600">Stok *</label>
          <input
            required
            type="number"
            min={0}
            value={values.stock}
            onChange={(e) => set("stock", e.target.value ? Number(e.target.value) : "")}
            className={inputClass}
            placeholder="100"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-stone-600">Emoji</label>
          <input
            value={values.emoji}
            onChange={(e) => set("emoji", e.target.value)}
            className={inputClass}
            placeholder="🌱"
            maxLength={4}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-stone-600">Kategori *</label>
          <select
            required
            value={String(values.categoryId)}
            onChange={(e) =>
              set("categoryId", e.target.value ? Number(e.target.value) : "")
            }
            className={inputClass}
          >
            <option value="">Pilih…</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-leaf-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-leaf-700 disabled:opacity-60"
        >
          {saving ? "Menyimpan…" : product ? "Simpan Perubahan" : "Simpan Produk"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/products")}
          className="rounded-lg border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-600 hover:bg-stone-50"
        >
          Batal
        </button>
      </div>
    </form>
  );
}
