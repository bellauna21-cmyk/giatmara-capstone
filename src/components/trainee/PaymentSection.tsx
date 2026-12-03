"use client";

import React from "react";
import { CheckCircle2, Info, Sparkles } from "lucide-react";
import {
  PlanTier,
  SUBSCRIPTION_TIERS,
  TraineeListing,
} from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";

interface PaymentSectionProps {
  language: Language;
  activeTrainee: TraineeListing;
  isTrialExpired: boolean;
  onOpenPaymentModal: (tier: PlanTier) => void;
}

export function PaymentSection({
  language,
  activeTrainee,
  isTrialExpired,
  onOpenPaymentModal,
}: PaymentSectionProps) {
  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
        <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">
          {language === "ms"
            ? "3. Pelan Langganan (Maksimum RM30) & Bayaran QR"
            : "3. Subscription Plans (Max RM30) & QR Billing"}
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {language === "ms"
            ? "Percuma 3 bulan pertama. Selepas tamat percubaan, kekal aktif serendah RM15 atau RM30 sebulan."
            : "First 3 months free. Stay active afterwards for just RM15 or RM30/month."}
        </p>
      </div>

      {/* Current Plan Status Box */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-sm text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span className="font-semibold">
            {language === "ms"
              ? `Pelan Semasa Anda: ${
                  activeTrainee.planTier === "TRIAL"
                    ? "Percubaan Percuma (RM0)"
                    : activeTrainee.planTier === "BASIC"
                    ? "Pakej Asas (RM15/bln)"
                    : "Pakej Pro (RM30/bln)"
                }`
              : `Your Current Plan: ${activeTrainee.planTier}`}
          </span>
        </div>
        <span className="font-mono-code text-xs font-bold text-emerald-700 dark:text-emerald-300">
          {activeTrainee.trialEndsAt || "Aktif"}
        </span>
      </div>

      {/* 3 Packages Grid (RM0, RM15, RM30) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {SUBSCRIPTION_TIERS.map((plan) => {
          const isCurrent =
            activeTrainee.planTier === plan.tier &&
            activeTrainee.isPubliclyListed &&
            !isTrialExpired;
          const isFreeTrial = plan.tier === "TRIAL";

          return (
            <div
              key={plan.tier}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                plan.popular
                  ? "border-2 border-[#0170B9] bg-blue-50/20 shadow-sm dark:border-sky-500 dark:bg-sky-950/20"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-code rounded-md px-2.5 py-0.5 text-xs font-bold ${
                      plan.tier === "TRIAL"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
                        : plan.tier === "BASIC"
                        ? "bg-blue-50 text-[#0170B9] border border-blue-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800"
                        : "bg-amber-50 text-amber-800 border border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800"
                    }`}
                  >
                    {plan.tier}
                  </span>
                  {plan.popular && (
                    <span className="rounded-full bg-[#0170B9] px-2.5 py-0.5 text-xs font-semibold text-white dark:bg-sky-600">
                      {language === "ms" ? "Pilihan Utama" : "Popular"}
                    </span>
                  )}
                </div>
                <h4 className="mt-2.5 font-heading text-base font-bold text-slate-900 dark:text-slate-100">
                  {language === "ms" ? plan.name : plan.nameEn}
                </h4>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="font-mono-code text-2xl font-extrabold text-[#0170B9] dark:text-sky-400">
                    RM {plan.priceRM}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {language === "ms" ? plan.period : plan.periodEn}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs sm:text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  {(language === "ms" ? plan.features : plan.featuresEn).map(
                    (feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenPaymentModal(plan.tier)}
                className={`mt-5 w-full rounded-xl py-2.5 text-sm font-semibold transition ${
                  isCurrent
                    ? "border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                    : "bg-[#0170B9] text-white shadow-sm hover:bg-[#005a96] dark:bg-sky-600 dark:hover:bg-sky-500"
                }`}
              >
                {isCurrent
                  ? language === "ms"
                    ? "Pelan Semasa ✓"
                    : "Current Plan ✓"
                  : isFreeTrial
                  ? language === "ms"
                    ? "Percubaan 3 Bulan"
                    : "3-Month Trial"
                  : language === "ms"
                  ? `Langgan RM${plan.priceRM} (QR)`
                  : `Select RM${plan.priceRM} (QR)`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Clear Explanation of What Happens After 3-Month Free Trial */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 text-xs sm:text-sm text-slate-700 dark:border-sky-900/70 dark:bg-sky-950/30 dark:text-slate-300">
        <div className="flex items-center gap-2 font-bold text-[#0170B9] dark:text-sky-300">
          <Info className="h-4 w-4 shrink-0" />
          <span>
            {language === "ms"
              ? "Apa berlaku selepas tamat Percubaan Percuma 3 Bulan?"
              : "What happens after the 3-Month Free Trial ends?"}
          </span>
        </div>
        <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed">
          <li>
            {language === "ms"
              ? "Peringatan Awal: Sistem & Admin akan memaparkan notis peringatan sebelum tempoh 3 bulan tamat."
              : "Advance Reminder: You receive an early renewal reminder before your 3-month trial expires."}
          </li>
          <li>
            {language === "ms"
              ? "Tidak Dipadamkan Automatik: Jika belum bayar selepas tamat 3 bulan, akaun anda TIDAK akan dipadamkan — profil hanya disembunyikan sementara (Auto-Hide) daripada carian pelanggan awam."
              : "Never Auto-Deleted: If unpaid after 3 months, your account is NOT deleted — your listing is simply auto-hidden from public search."}
          </li>
          <li>
            {language === "ms"
              ? "Aktif Semula Bila-bila Masa: Anda boleh log masuk semula pada bila-bila masa dan bayar Pakej Asas (RM15) atau Pakej Pro (RM30) untuk muncul semula di direktori."
              : "Reactivate Anytime: Log back in whenever you're ready and subscribe to RM15 or RM30 to reappear immediately."}
          </li>
        </ul>
      </div>
    </div>
  );
}
