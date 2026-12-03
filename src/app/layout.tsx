import type { Metadata } from "next";
import "./globals.css";
import { PlatformProvider } from "@/context/PlatformContext";

export const metadata: Metadata = {
  title: "SkillHub | Direktori Pakar Kemahiran Malaysia",
  description:
    "Platform direktori terbuka untuk mencari dan menghubungi terus pakar kemahiran tempatan di seluruh Malaysia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ms">
      <body className="antialiased bg-slate-50 text-slate-900">
        <PlatformProvider>{children}</PlatformProvider>
      </body>
    </html>
  );
}
