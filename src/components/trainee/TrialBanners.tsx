"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { Language } from "@/lib/i18n";

interface TrialBannersProps {
  language: Language;
  isTrialExpired: boolean;
  isTrialExpiringSoon: boolean;
  trialEndsAt?: string;
  onGoToPayment: () => void;
}

export function TrialBanners({
  language,
  isTrialExpired,
  isTrialExpiringSoon,
  trialEndsAt,
  onGoToPayment,
}: TrialBannersProps) {
  return (
    <>
      {isTrialExpired && (
        <div className="flex flex-col gap-3 rounded-2xl border-2 border-rose-400 border-l-8 border-l-rose-600 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-rose-700 dark:border-l-rose-500 dark:bg-rose-950/60">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
            <div className="text-xs sm:text-sm">
              <p className="font-extrabold text-rose-900 dark:text-rose-200">
                {language === "ms"
                  ? "Tempoh Percubaan Percuma 3 Bulan Telah Tamat (Profil Disembunyikan Sementara)"
                  : "3-Month Free Trial Ended (Profile Temporarily Hidden)"}
              </p>
              <p className="mt-0.5 text-rose-800 dark:text-rose-200/90">
                {language === "ms"
                  ? "Akaun & maklumat anda TIDAK dipadamkan. Untuk memaparkan semula profil anda kepada pelanggan, sila pilih Pakej Asas (RM15) atau Pakej Pro (RM30)."
                  : "Your account is safe and NOT deleted. Choose Basic (RM15) or Pro (RM30) to reappear in public search."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToPayment}
            className="shrink-0 rounded-xl bg-rose-600 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-rose-700"
          >
            {language === "ms" ? "Aktifkan Pakej Sekarang" : "Renew Plan Now"}
          </button>
        </div>
      )}

      {isTrialExpiringSoon && (
        <div className="flex flex-col gap-3 rounded-2xl border-2 border-amber-400 border-l-8 border-l-amber-600 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-amber-600 dark:border-l-amber-500 dark:bg-amber-950/60">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="text-xs sm:text-sm">
              <p className="font-extrabold text-amber-900 dark:text-amber-200">
                {language === "ms"
                  ? `Peringatan: Tempoh Percubaan Percuma Hampir Tamat (${trialEndsAt || "Beberapa Hari Lagi"})`
                  : "Reminder: Your 3-Month Free Trial Is Ending Soon"}
              </p>
              <p className="mt-0.5 text-amber-900/90 dark:text-amber-100/90">
                {language === "ms"
                  ? "Langgan Pakej Asas (RM15/bln) atau Pakej Pro (RM30/bln) lebih awal supaya profil anda tidak disembunyikan apabila tamat tempoh."
                  : "Renew with Basic (RM15/mo) or Pro (RM30/mo) so your listing stays uninterrupted."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToPayment}
            className="shrink-0 rounded-xl bg-amber-600 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-amber-700"
          >
            {language === "ms" ? "Lihat Pakej RM15 / RM30" : "View Plans"}
          </button>
        </div>
      )}
    </>
  );
}
