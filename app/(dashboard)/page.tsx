"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, formatDateTime, formatRupiah } from "@/lib/api";
import type { Category, Order, Product } from "@/lib/types";
import { statusBadge } from "@/lib/status";

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      api<Product[]>("/products"),
      api<Category[]>("/categories"),
      api<Order[]>("/orders"),
    ])
      .then(([p, c, o]) => {
        setProducts(p);
        setCategories(c);
        setOrders(o);
      })
      .catch((err) => setError(err.message));
  }, []);

  const pendingOrders = orders.filter((o) => o.status === "MENUNGGU").length;
  const revenue = orders
    .filter((o) => o.status === "SELESAI")
    .reduce((sum, o) => sum + Number(o.total), 0);
  const lowStock = products.filter((p) => p.stock <= 5);

  const stats = [
    { label: "Total Produk", value: products.length, icon: "🌾", href: "/products" },
    { label: "Kategori", value: categories.length, icon: "🏷️", href: "/categories" },
    { label: "Pesanan Baru", value: pendingOrders, icon: "📦", href: "/orders" },
    { label: "Total Pesanan", value: orders.length, icon: "🧾", href: "/orders" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-800">Dashboard</h1>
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

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm hover:shadow"
          >
            <p className="text-2xl" aria-hidden>
              {stat.icon}
            </p>
            <p className="mt-2 text-2xl font-bold text-stone-800">{stat.value}</p>
            <p className="text-sm text-stone-500">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-stone-800">Pendapatan (Selesai)</h2>
          <p className="mt-2 text-3xl font-bold text-leaf-700">
            {formatRupiah(revenue)}
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Dari pesanan berstatus SELESAI.
          </p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-stone-800">Stok Menipis (≤ 5)</h2>
          {lowStock.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">Semua stok aman. 👍</p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm">
              {lowStock.slice(0, 5).map((p) => (
                <li key={p.id} className="flex justify-between">
                  <span className="text-stone-600">
                    {p.emoji} {p.name}
                  </span>
                  <span className="font-semibold text-amber-600">
                    sisa {p.stock}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-stone-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-100 p-5">
          <h2 className="font-bold text-stone-800">Pesanan Terbaru</h2>
          <Link
            href="/orders"
            className="text-sm font-semibold text-leaf-700 hover:underline"
          >
            Lihat semua →
          </Link>
        </div>
        {orders.length === 0 ? (
          <p className="p-5 text-sm text-stone-500">Belum ada pesanan masuk.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-stone-400">
              <tr>
                <th className="px-5 py-3">Pemesan</th>
                <th className="px-5 py-3">Tanggal</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id}>
                  <td className="px-5 py-3 font-medium text-stone-700">
                    {order.customerName}
                  </td>
                  <td className="px-5 py-3 text-stone-500">
                    {formatDateTime(order.createdAt)}
                  </td>
                  <td className="px-5 py-3 text-stone-700">
                    {formatRupiah(Number(order.total))}
                  </td>
                  <td className="px-5 py-3">{statusBadge(order.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
