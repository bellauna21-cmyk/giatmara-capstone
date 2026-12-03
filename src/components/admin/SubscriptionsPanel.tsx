"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { GiatmaraSkill, TraineeListing } from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";
import {
  buildTrialReminderWhatsappUrl,
  getPlanBadgeStyle,
  getPlanDisplayLabel,
  getSkillLabels,
  getTierPrice,
} from "./admin-utils";

interface SubscriptionsPanelProps {
  trainees: TraineeListing[];
  language: Language;
  skillsCatalog: GiatmaraSkill[];
  onUpdateTrainee: (id: string, updates: Partial<TraineeListing>) => void;
}

export function SubscriptionsPanel({
  trainees,
  language,
  skillsCatalog,
  onUpdateTrainee,
}: SubscriptionsPanelProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50 text-xs font-bold uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th className="px-5 py-3.5">
                {language === "ms" ? "Nama Pakar & Rujukan" : "Specialist & Ref"}
              </th>
              <th className="px-5 py-3.5">
                {language === "ms" ? "Kemahiran & Lokasi" : "Skill & Location"}
              </th>
              <th className="px-5 py-3.5">
                {language === "ms" ? "Pakej" : "Package"}
              </th>
              <th className="px-5 py-3.5">
                {language === "ms" ? "Kadar" : "Amount"}
              </th>
              <th className="px-5 py-3.5">
                {language === "ms" ? "Status Pakej" : "Plan Status"}
              </th>
              <th className="px-5 py-3.5 text-right">
                {language === "ms" ? "Tindakan Admin" : "Admin Action"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {trainees.map((t) => {
              const tierPrice = getTierPrice(t.planTier);
              const isExpired = t.trialStatus === "EXPIRED";
              const isExpiringSoon = t.trialStatus === "EXPIRING_SOON";
              const isPendingQr = t.paymentProofStatus === "PENDING";

              return (
                <tr
                  key={t.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {t.name}
                    </p>
                    <p className="font-mono-code text-xs text-slate-500">
                      {t.phone}
                      {t.paymentReference
                        ? ` • Ref: ${t.paymentReference}`
                        : ""}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-[#0170B9] dark:text-sky-400">
                      {getSkillLabels(t.skills, skillsCatalog, language)}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {t.district || t.city}, {t.state}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-md px-2.5 py-1 font-mono-code text-xs font-bold ${getPlanBadgeStyle(
                        t.planTier
                      )}`}
                    >
                      {getPlanDisplayLabel(t.planTier)}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-mono-code font-semibold text-slate-800 dark:text-slate-200">
                    {t.planTier === "TRIAL"
                      ? "RM 0 (3 Bulan)"
                      : `RM ${tierPrice}.00 / bln`}
                  </td>
                  <td className="px-5 py-4">
                    {isExpired ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                        Tamat Tempoh (Disembunyikan)
                      </span>
                    ) : isExpiringSoon ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                        {t.trialEndsAt || "Hampir Tamat"}
                      </span>
                    ) : isPendingQr ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                        Menunggu Semakan QR
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        {t.planTier === "TRIAL"
                          ? "Percubaan Aktif"
                          : "Bayaran Disahkan ✓"}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex flex-wrap justify-end gap-1.5">
                      {isPendingQr && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateTrainee(t.id, {
                              paymentProofStatus: "VERIFIED",
                              trialStatus: "ACTIVE",
                              isVerified: true,
                              isPubliclyListed: true,
                              isAccountActive: true,
                            })
                          }
                          className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700"
                        >
                          {language === "ms" ? "Luluskan QR" : "Approve QR"}
                        </button>
                      )}

                      {(isExpired || isExpiringSoon) && (
                        <a
                          href={buildTrialReminderWhatsappUrl(t)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-xl bg-[#1FAF54] px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#189847]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>
                            {language === "ms"
                              ? "WhatsApp Peringatan"
                              : "Remind via WA"}
                          </span>
                        </a>
                      )}

                      {t.planTier === "TRIAL" && !isExpired && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateTrainee(t.id, {
                              trialStatus: "EXPIRED",
                              trialEndsAt: "Tamat Tempoh 3 Bulan",
                              isPubliclyListed: false,
                            })
                          }
                          className="rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
                        >
                          {language === "ms"
                            ? "Tanda Tamat (Sembunyi)"
                            : "Mark Expired"}
                        </button>
                      )}

                      {isExpired && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateTrainee(t.id, {
                              planTier: "BASIC",
                              trialStatus: "ACTIVE",
                              trialEndsAt: "Aktif Bulanan",
                              paymentProofStatus: "VERIFIED",
                              isPubliclyListed: true,
                              isAccountActive: true,
                            })
                          }
                          className="rounded-xl bg-[#0170B9] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#005a96]"
                        >
                          {language === "ms"
                            ? "Aktifkan RM15"
                            : "Activate RM15"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
