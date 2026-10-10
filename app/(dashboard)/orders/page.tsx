"use client";

import { useEffect, useState } from "react";
import { api, formatDateTime, formatRupiah } from "@/lib/api";
import { ORDER_STATUSES, statusBadge } from "@/lib/status";
import type { Order, OrderStatus } from "@/lib/types";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);

  function load() {
    api<Order[]>("/orders")
      .then(setOrders)
      .catch((err) => setError(err.message));
  }

  useEffect(load, []);

  async function updateStatus(order: Order, status: OrderStatus) {
    try {
      await api(`/orders/${order.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memperbarui status");
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-800">Pesanan</h1>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="mt-4 overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-stone-100 text-xs uppercase text-stone-400">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Pemesan</th>
              <th className="px-4 py-3">Tanggal</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Ubah Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {orders.map((order) => (
              <>
                <tr key={order.id} className="hover:bg-stone-50">
                  <td className="px-4 py-3 text-stone-400">{order.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-stone-700">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-stone-400">{order.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-stone-500">
                    {formatDateTime(order.createdAt)}
                  </td>
                  <td className="px-4 py-3 font-medium text-stone-700">
                    {formatRupiah(Number(order.total))}
                  </td>
                  <td className="px-4 py-3">{statusBadge(order.status)}</td>
                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order, e.target.value as OrderStatus)
                      }
                      className="rounded-lg border border-stone-300 px-2 py-1.5 text-xs outline-none focus:border-leaf-500"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() =>
                        setOpenId(openId === order.id ? null : order.id)
                      }
                      className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-600 hover:border-leaf-500 hover:text-leaf-700"
                    >
                      {openId === order.id ? "Tutup" : "Detail"}
                    </button>
                  </td>
                </tr>
                {openId === order.id && (
                  <tr key={`${order.id}-detail`} className="bg-stone-50">
                    <td colSpan={7} className="px-4 py-4">
                      <p className="text-xs uppercase font-semibold text-stone-400">
                        Alamat
                      </p>
                      <p className="mt-1 text-stone-600">{order.address}</p>
                      <p className="mt-3 text-xs uppercase font-semibold text-stone-400">
                        Item
                      </p>
                      <ul className="mt-1 space-y-1">
                        {order.items.map((item) => (
                          <li
                            key={item.id}
                            className="flex justify-between text-sm text-stone-600"
                          >
                            <span>
                              {item.productName ?? `Produk #${item.productId}`} ×{" "}
                              {item.qty}
                            </span>
                            <span>
                              {formatRupiah(Number(item.price) * item.qty)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                )}
              </>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-stone-400">
                  Belum ada pesanan masuk.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
