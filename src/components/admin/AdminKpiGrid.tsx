"use client";

import React from "react";
import { Language } from "@/lib/i18n";

interface AdminKpiGridProps {
  totalTrainees: number;
  paidActive: number;
  attention: number;
  monthlyRevenue: number;
  language: Language;
}

export function AdminKpiGrid({
  totalTrainees,
  paidActive,
  attention,
  monthlyRevenue,
  language,
}: AdminKpiGridProps) {
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <div className="rounded-2xl border border-slate-200 border-l-4 border-l-[#0170B9] bg-white p-4 sm:p-5 shadow-sm dark:border-slate-800 dark:border-l-sky-500 dark:bg-slate-900">
        <p className="text-xs sm:text-sm font-semibold text-[#0170B9] dark:text-sky-400">
          {language === "ms" ? "Jumlah Pakar Berdaftar" : "Total Specialists"}
        </p>
        <p className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {totalTrainees}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 border-l-4 border-l-emerald-600 bg-white p-4 sm:p-5 shadow-sm dark:border-slate-800 dark:border-l-emerald-500 dark:bg-slate-900">
        <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
          {language === "ms"
            ? "Pakej Berbayar (RM15 & RM30)"
            : "Paid Plans (RM15 & RM30)"}
        </p>
        <p className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {paidActive}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 border-l-4 border-l-amber-500 bg-white p-4 sm:p-5 shadow-sm dark:border-slate-800 dark:border-l-amber-400 dark:bg-slate-900">
        <p className="text-xs sm:text-sm font-semibold text-amber-700 dark:text-amber-400">
          {language === "ms"
            ? "Perlu Peringatan / Semakan"
            : "Needs Reminder / Review"}
        </p>
        <p className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-rose-600 dark:text-rose-400">
          {attention}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 border-l-4 border-l-indigo-600 bg-white p-4 sm:p-5 shadow-sm dark:border-slate-800 dark:border-l-indigo-400 dark:bg-slate-900">
        <p className="text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-400">
          {language === "ms" ? "Kutipan Bulanan QR" : "Monthly QR Revenue"}
        </p>
        <p className="mt-1 font-mono-code text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
          RM {monthlyRevenue}
        </p>
      </div>
    </div>
  );
}
