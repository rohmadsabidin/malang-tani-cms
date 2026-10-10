"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Category } from "@/lib/types";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function load() {
    api<Category[]>("/categories")
      .then(setCategories)
      .catch((err) => setError(err.message));
  }

  useEffect(load, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await api("/categories", {
        method: "POST",
        body: JSON.stringify({ name, description: description || undefined }),
      });
      setName("");
      setDescription("");
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menambah kategori");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(category: Category) {
    if (!window.confirm(`Hapus kategori "${category.name}"?`)) return;
    try {
      await api(`/categories/${category.id}`, { method: "DELETE" });
      load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal menghapus kategori (mungkin masih dipakai produk).",
      );
    }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-leaf-500";

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-800">Kategori</h1>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <form
        onSubmit={handleCreate}
        className="mt-4 grid max-w-2xl gap-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:grid-cols-[1fr_2fr_auto] sm:items-end"
      >
        <div>
          <label className="text-sm font-medium text-stone-600">Nama *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            placeholder="Pupuk"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-stone-600">
            Keterangan
          </label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={inputClass}
            placeholder="Pupuk organik & anorganik"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="h-[38px] rounded-lg bg-leaf-600 px-4 py-2 text-sm font-semibold text-white hover:bg-leaf-700 disabled:opacity-60"
        >
          {saving ? "…" : "+ Tambah"}
        </button>
      </form>

      <div className="mt-6 overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-stone-100 text-xs uppercase text-stone-400">
            <tr>
              <th className="px-4 py-3">Nama</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Keterangan</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {categories.map((category) => (
              <tr key={category.id} className="hover:bg-stone-50">
                <td className="px-4 py-3 font-medium text-stone-700">
                  {category.name}
                </td>
                <td className="px-4 py-3 text-xs text-stone-400">
                  /{category.slug}
                </td>
                <td className="px-4 py-3 text-stone-500">
                  {category.description ?? "-"}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDelete(category)}
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-50"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-stone-400">
                  Belum ada kategori.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
