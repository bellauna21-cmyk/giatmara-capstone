"use client";

import React from "react";
import { Clock, Eye, QrCode, Settings, UserCheck } from "lucide-react";
import { TraineeListing } from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";
import { StudioSection } from "./studio-constants";

interface StudioSidebarProps {
  language: Language;
  activeTrainee: TraineeListing;
  section: StudioSection;
  isListed: boolean;
  isTrialExpired: boolean;
  isTrialExpiringSoon: boolean;
  onSectionChange: (section: StudioSection) => void;
  onPreview: () => void;
}

export function StudioSidebar({
  language,
  activeTrainee,
  section,
  isListed,
  isTrialExpired,
  isTrialExpiringSoon,
  onSectionChange,
  onPreview,
}: StudioSidebarProps) {
  const menuOptions = [
    {
      id: "PROFILE" as const,
      num: "1",
      label:
        language === "ms"
          ? "Edit Profil & Pengalaman"
          : "Edit Profile & Experience",
      icon: UserCheck,
    },
    {
      id: "SCHEDULE" as const,
      num: "2",
      label:
        language === "ms"
          ? "Edit Jadual & Masa"
          : "Edit Schedule & Hours",
      icon: Clock,
    },
    {
      id: "PAYMENT" as const,
      num: "3",
      label: language === "ms" ? "Pelan & Bayaran" : "Plans & Payment",
      icon: QrCode,
    },
    {
      id: "ACCOUNT" as const,
      num: "4",
      label: language === "ms" ? "Tetapan Akaun" : "Account Settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="lg:col-span-4 xl:col-span-3 space-y-3 lg:sticky lg:top-24">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="pb-3.5 mb-3.5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0170B9] dark:text-sky-400">
              {language === "ms" ? "Menu Panel Pakar" : "Expert Menu"}
            </p>
            <button
              type="button"
              onClick={onPreview}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#0170B9] hover:bg-blue-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{language === "ms" ? "Lihat" : "View"}</span>
            </button>
          </div>
          <p className="mt-1.5 break-words text-sm sm:text-base font-bold leading-snug text-slate-900 dark:text-slate-100">
            {activeTrainee.name}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 break-words">
            {activeTrainee.email}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                isListed
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
                  : "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800"
              }`}
            >
              {isListed
                ? language === "ms"
                  ? "● Aktif di Direktori"
                  : "● Active"
                : isTrialExpired
                ? language === "ms"
                  ? "● Tamat Tempoh (Sembunyi)"
                  : "● Expired (Hidden)"
                : language === "ms"
                ? "● Tidak Aktif"
                : "● Inactive"}
            </span>

            <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono-code text-[11px] font-bold text-[#0170B9] dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
              {activeTrainee.planTier === "TRIAL"
                ? "PERCUBAAN RM0"
                : activeTrainee.planTier === "BASIC"
                ? "ASAS RM15"
                : "PRO RM30"}
            </span>
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
          {menuOptions.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            const needsAttention =
              item.id === "PAYMENT" &&
              (isTrialExpired || isTrialExpiringSoon);
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs sm:text-sm font-semibold transition ${
                  active
                    ? "bg-[#0170B9] text-white shadow-sm dark:bg-sky-600"
                    : "text-slate-700 hover:bg-blue-50/60 hover:text-[#0170B9] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-300"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-blue-50 text-[#0170B9] dark:bg-slate-800 dark:text-sky-300"
                    }`}
                  >
                    {item.num}
                  </span>
                  <Icon className="h-4 w-4 shrink-0 hidden sm:block" />
                  <span className="leading-snug">{item.label}</span>
                </span>
                {needsAttention && !active && (
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
