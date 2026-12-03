// src/components/modals/ManualQrPaymentModal.tsx
"use client";

import React, { useState } from "react";
import { QrCode, X, MessageCircle, CheckCircle2, Sparkles } from "lucide-react";
import { PlanTier } from "@/lib/giatmara-data";
import { usePlatform } from "@/context/PlatformContext";

interface ManualQrPaymentModalProps {
  checkoutPlan: { tier: PlanTier; name: string; priceRM: number } | null;
  expertName: string;
  onClose: () => void;
  onSuccess: (
    tier: PlanTier,
    name: string,
    priceRM: number,
    refCode: string
  ) => void;
}

export function ManualQrPaymentModal({
  checkoutPlan,
  expertName,
  onClose,
  onSuccess,
}: ManualQrPaymentModalProps) {
  const { language } = usePlatform();
  const [referenceNo, setReferenceNo] = useState("");

  if (!checkoutPlan) return null;

  const isFreeTrial =
    checkoutPlan.tier === "TRIAL" || checkoutPlan.priceRM === 0;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = isFreeTrial
      ? "TRIAL-3M-FREE"
      : referenceNo.trim() || `QR-${Date.now().toString().slice(-6)}`;

    if (!isFreeTrial) {
      const waMessage =
        language === "ms"
          ? `Salam Admin SkillHub, saya ${expertName} telah membuat bayaran Kod QR sebanyak RM ${checkoutPlan.priceRM}.00 untuk ${checkoutPlan.name}. No Rujukan Transaksi: ${ref}. Mohon pengesahan.`
          : `Hi SkillHub Admin, I (${expertName}) have completed the QR payment of RM ${checkoutPlan.priceRM}.00 for ${checkoutPlan.name}. Reference No: ${ref}.`;
      window.open(
        `https://wa.me/60125438890?text=${encodeURIComponent(waMessage)}`,
        "_blank"
      );
    }

    onSuccess(checkoutPlan.tier, checkoutPlan.name, checkoutPlan.priceRM, ref);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        onSubmit={handleConfirm}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0170B9] dark:bg-sky-950/70 dark:text-sky-300">
              {isFreeTrial ? (
                <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <QrCode className="h-5 w-5" />
              )}
            </div>
            <div>
              <span className="font-mono-code block text-xs font-semibold text-[#0170B9] dark:text-sky-400">
                {isFreeTrial
                  ? language === "ms"
                    ? "Percubaan Percuma"
                    : "Free Trial"
                  : language === "ms"
                  ? "Bayaran Manual Kod QR"
                  : "Manual QR Payment"}
              </span>
              <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                {checkoutPlan.name}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5 text-sm sm:p-6">
          {isFreeTrial ? (
            <div className="space-y-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/50">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-emerald-800 dark:text-emerald-200">
                  {language === "ms" ? "Jumlah Bayaran:" : "Amount Due:"}
                </span>
                <span className="font-mono-code text-lg font-bold text-emerald-700 dark:text-emerald-300">
                  RM 0.00 (3 Bulan)
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-emerald-900/90 dark:text-emerald-100/90">
                {language === "ms"
                  ? "Tiada bayaran dikenakan untuk 3 bulan pertama. Profil anda akan terus disenaraikan di direktori awam serta-merta."
                  : "No payment is required for the first 3 months. Your profile will be listed immediately."}
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 dark:border-sky-800 dark:bg-sky-950/50">
                <span className="font-semibold text-[#0170B9] dark:text-sky-300">
                  {language === "ms" ? "Jumlah Perlu Dibayar" : "Total Amount"}
                </span>
                <span className="font-mono-code text-lg font-bold text-[#0170B9] dark:text-sky-200">
                  RM {checkoutPlan.priceRM}.00
                </span>
              </div>

              <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex h-40 w-40 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                  <QrCode className="h-28 w-28 text-slate-900" />
                  <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#0170B9]">
                    DuitNow QR • SkillHub
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {language === "ms"
                    ? "Imbas Kod QR & masukkan No. Rujukan resit di bawah"
                    : "Scan QR Code & enter receipt reference number below"}
                </p>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                  {language === "ms"
                    ? "No. Rujukan Resit / Transaksi"
                    : "Receipt Reference Number"}
                </label>
                <input
                  required
                  type="text"
                  placeholder="cth: DN202612029821"
                  value={referenceNo}
                  onChange={(e) => setReferenceNo(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono-code text-sm text-slate-900 focus:border-[#0170B9] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </>
          )}

          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {language === "ms" ? "Batal" : "Cancel"}
            </button>

            <button
              type="submit"
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition ${
                isFreeTrial
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-[#1FAF54] hover:bg-[#189847]"
              }`}
            >
              {isFreeTrial ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {language === "ms"
                      ? "Aktifkan Percubaan 3 Bulan"
                      : "Activate 3-Month Trial"}
                  </span>
                </>
              ) : (
                <>
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {language === "ms"
                      ? "Hantar Bukti Transaksi (WhatsApp)"
                      : "Send Payment Proof (WhatsApp)"}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
