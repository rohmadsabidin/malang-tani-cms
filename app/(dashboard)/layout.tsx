"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clearSession, getToken } from "@/lib/api";

const menu = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/products", label: "Produk", icon: "🌾" },
  { href: "/categories", label: "Kategori", icon: "🏷️" },
  { href: "/orders", label: "Pesanan", icon: "📦" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
    } else {
      setChecked(true);
    }
  }, [router]);

  if (!checked) {
    return (
      <div className="grid min-h-screen place-items-center text-stone-400">
        Memuat panel…
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 flex-col bg-leaf-900 text-leaf-100 md:flex">
        <div className="flex items-center gap-2 px-5 py-5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf-700 text-lg">
            🌱
          </span>
          <div>
            <p className="font-bold leading-tight text-white">Malang Tani</p>
            <p className="text-xs text-leaf-300">Panel Admin</p>
          </div>
        </div>
        <nav className="mt-2 flex-1 space-y-1 px-3">
          {menu.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-leaf-600 text-white"
                    : "text-leaf-200 hover:bg-leaf-800"
                }`}
              >
                <span aria-hidden>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={() => {
            clearSession();
            router.replace("/login");
          }}
          className="m-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-leaf-200 hover:bg-leaf-800"
        >
          🚪 Keluar
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3 md:hidden">
          <p className="font-bold text-leaf-800">🌱 Malang Tani CMS</p>
          <button
            onClick={() => {
              clearSession();
              router.replace("/login");
            }}
            className="text-sm text-stone-500 hover:text-red-500"
          >
            Keluar
          </button>
        </header>
        <nav className="flex gap-1 overflow-x-auto border-b border-stone-200 bg-white px-2 py-2 md:hidden">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm ${
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href))
                  ? "bg-leaf-600 text-white"
                  : "text-stone-600"
              }`}
            >
              {item.icon} {item.label}
            </Link>
          ))}
        </nav>
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
