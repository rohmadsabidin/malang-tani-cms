import type { OrderStatus } from "./types";

export function statusBadge(status: OrderStatus) {
  const styles: Record<OrderStatus, string> = {
    MENUNGGU: "bg-amber-100 text-amber-700",
    DIPROSES: "bg-blue-100 text-blue-700",
    SELESAI: "bg-leaf-100 text-leaf-700",
    BATAL: "bg-red-100 text-red-700",
  };
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status] ?? "bg-stone-100 text-stone-600"}`}
    >
      {status}
    </span>
  );
}

export const ORDER_STATUSES: OrderStatus[] = [
  "MENUNGGU",
  "DIPROSES",
  "SELESAI",
  "BATAL",
];
