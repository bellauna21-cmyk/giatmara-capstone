// src/components/layout/Footer.tsx
"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, Wrench, CheckCircle2 } from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { TRANSLATIONS } from "@/lib/i18n";

export function Footer() {
  const { language } = usePlatform();
  const t = TRANSLATIONS[language];

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white pb-10 text-slate-600 transition-colors dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Col 1: Brand Overview (5 cols) */}
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0170B9] text-white dark:bg-sky-600">
                <Wrench className="h-4 w-4" />
              </div>
              <div>
                <span className="font-heading text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 block">
                  Skill<span className="text-[#0170B9] dark:text-sky-400">Hub</span>
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.brandSubtitle}
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {language === "ms"
                ? "Platform direktori terbuka untuk menghubungkan pakar kemahiran tempatan, tukang profesional, dan penyedia perkhidmatan terus dengan pelanggan mengikut daerah tanpa orang tengah."
                : "Open directory connecting local skilled specialists, tradespeople, and independent service providers directly with clients by district without middlemen."}
            </p>
          </div>

          {/* Col 2: Quick Portal Navigation & Benefits (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-1.5">
                {language === "ms" ? "Akses Halaman" : "Portal Links"}
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm font-medium">
                <li>
                  <Link
                    href="/"
                    className="text-slate-600 hover:text-[#0170B9] dark:text-slate-400 dark:hover:text-sky-400"
                  >
                    →{" "}
                    {language === "ms"
                      ? "Halaman Pengguna (Cari Pakar)"
                      : "User Page (Find Experts)"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pakar"
                    className="text-slate-600 hover:text-[#0170B9] dark:text-slate-400 dark:hover:text-sky-400"
                  >
                    →{" "}
                    {language === "ms"
                      ? "Halaman Panel Pakar"
                      : "Specialist Panel Page"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="text-slate-600 hover:text-[#0170B9] dark:text-slate-400 dark:hover:text-sky-400"
                  >
                    →{" "}
                    {language === "ms"
                      ? "Halaman Admin Direktori"
                      : "Directory Admin Page"}
                  </Link>
                </li>
              </ul>
            </div>

            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-1">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {language === "ms"
                    ? "Percubaan Percuma 3 Bulan"
                    : "3-Month Free Trial"}
                </span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {language === "ms"
                    ? "Pakej Mampu Milik Maks RM30/Bln"
                    : "Affordable Plans Max RM30/Mo"}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 3: Striking Safety Precaution Box (4 cols) */}
          <div className="md:col-span-4">
            <div className="rounded-2xl border-2 border-amber-400 border-l-8 border-l-red-600 bg-amber-50/90 p-4 dark:border-amber-500/70 dark:border-l-red-500 dark:bg-amber-950/60">
              <div className="flex items-center gap-2 text-sm font-extrabold text-red-900 dark:text-amber-200">
                <ShieldAlert className="h-4 w-4 shrink-0 text-red-600 dark:text-amber-400" />
                <span>{t.safetyBannerTitle}</span>
              </div>
              <p className="mt-2 text-xs sm:text-[13px] font-medium leading-relaxed text-amber-950 dark:text-amber-100">
                {t.safetyBannerDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} SkillHub Malaysia.</p>
          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <Link href="/" className="hover:text-[#0170B9] hover:underline">
              Pengguna
            </Link>
            <span>•</span>
            <Link href="/pakar" className="hover:text-[#0170B9] hover:underline">
              Panel Pakar
            </Link>
            <span>•</span>
            <Link href="/admin" className="hover:text-[#0170B9] hover:underline">
              Panel Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
