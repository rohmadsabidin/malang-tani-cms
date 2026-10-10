"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api, API_URL, saveSession } from "@/lib/api";
import type { AdminUser } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Kalau sudah login, langsung ke dashboard
    if (window.localStorage.getItem("malang-tani-cms-token")) {
      router.replace("/");
    }
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        throw new Error("Username atau password salah.");
      }
      const data = (await res.json()) as { access_token: string; user: AdminUser };
      saveSession(data.access_token, data.user);
      router.replace("/");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `Tidak dapat terhubung ke backend (${API_URL}).`,
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-leaf-800 to-leaf-600 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 text-center">
          <span className="grid mx-auto h-14 w-14 place-items-center rounded-full bg-leaf-100 text-3xl">
            🌱
          </span>
          <h1 className="mt-3 text-xl font-bold text-stone-800">
            Malang Tani CMS
          </h1>
          <p className="text-sm text-stone-500">Panel Admin Toko Pertanian</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-stone-600">Username</label>
            <input
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-leaf-500"
              placeholder="admin"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-stone-600">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-leaf-500"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-leaf-600 px-4 py-2.5 font-semibold text-white transition hover:bg-leaf-700 disabled:opacity-60"
          >
            {loading ? "Memproses…" : "Masuk"}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-stone-400">
          Akun default: <span className="font-mono">admin</span> /{" "}
          <span className="font-mono">admin123</span>
        </p>
        <p className="mt-2 text-center text-xs text-stone-400">
          <Link href="/login" className="hover:text-leaf-600">
            Lupa password? Hubungi pengelola toko.
          </Link>
        </p>
      </div>
    </div>
  );
}
