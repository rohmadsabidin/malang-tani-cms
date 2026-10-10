import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Malang Tani CMS — Panel Admin",
  description: "Panel admin toko pertanian Malang Tani.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
