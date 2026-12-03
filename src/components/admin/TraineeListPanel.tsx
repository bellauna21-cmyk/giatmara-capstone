"use client";

import React from "react";
import {
  CheckCircle2,
  Edit3,
  MapPin,
  MessageCircle,
  Trash2,
} from "lucide-react";
import { GiatmaraSkill, TraineeListing } from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";
import {
  buildTrialReminderWhatsappUrl,
  getPlanBadgeStyle,
  getPlanDisplayLabel,
  getSkillLabels,
} from "./admin-utils";

interface TraineeListPanelProps {
  trainees: TraineeListing[];
  language: Language;
  skillsCatalog: GiatmaraSkill[];
  onVerifyToggle: (id: string) => void;
  onListingToggle: (id: string) => void;
  onEdit: (trainee: TraineeListing) => void;
  onDelete: (id: string) => void;
}

export function TraineeListPanel({
  trainees,
  language,
  skillsCatalog,
  onVerifyToggle,
  onListingToggle,
  onEdit,
  onDelete,
}: TraineeListPanelProps) {
  return (
    <>
      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {trainees.map((t) => {
          const isListed =
            t.isPubliclyListed &&
            t.isAccountActive !== false &&
            t.trialStatus !== "EXPIRED";
          const needsReminder =
            t.trialStatus === "EXPIRED" || t.trialStatus === "EXPIRING_SOON";

          return (
            <div
              key={t.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 break-words">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#0170B9] dark:text-sky-400">
                    {getSkillLabels(t.skills, skillsCatalog, language)}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {t.district || t.city}, {t.state}
                  </p>
                  <p className="font-mono-code mt-0.5 text-xs text-slate-500">
                    {t.phone}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-md px-2 py-0.5 font-mono-code text-[11px] font-bold ${getPlanBadgeStyle(
                    t.planTier
                  )}`}
                >
                  {getPlanDisplayLabel(t.planTier)}
                </span>
              </div>

              {needsReminder && (
                <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                  <span className="font-semibold">
                    {t.trialStatus === "EXPIRED"
                      ? "Tamat Percubaan (Disembunyikan)"
                      : t.trialEndsAt}
                  </span>
                  <a
                    href={buildTrialReminderWhatsappUrl(t)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#1FAF54] px-2.5 py-1 font-bold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Ingatkan
                  </a>
                </div>
              )}

              <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onVerifyToggle(t.id)}
                  className={`inline-flex items-center justify-center gap-1 rounded-xl py-2 text-xs font-semibold ${
                    t.isVerified
                      ? "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                      : "border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    {t.isVerified
                      ? language === "ms"
                        ? "Disahkan ✓"
                        : "Verified ✓"
                      : language === "ms"
                      ? "Sahkan"
                      : "Verify"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onListingToggle(t.id)}
                  className={`rounded-xl py-2 text-xs font-semibold ${
                    isListed
                      ? "border border-blue-200 bg-blue-50 text-[#0170B9] dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
                      : "border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
                  }`}
                >
                  {isListed
                    ? language === "ms"
                      ? "Aktif"
                      : "Active"
                    : language === "ms"
                    ? "Sembunyi / Tamat"
                    : "Hidden"}
                </button>

                <button
                  type="button"
                  onClick={() => onEdit(t)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(t.id)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 py-2 text-xs font-semibold text-rose-600 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{language === "ms" ? "Padam" : "Delete"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-xs font-bold uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">
                  {language === "ms"
                    ? "Pakar & Kemahiran"
                    : "Specialist & Skill"}
                </th>
                <th className="px-5 py-3.5">
                  {language === "ms" ? "Daerah & Negeri" : "District & State"}
                </th>
                <th className="px-5 py-3.5">
                  {language === "ms" ? "Pakej Bayaran" : "Package"}
                </th>
                <th className="px-5 py-3.5">
                  {language === "ms" ? "Pengesahan" : "Verification"}
                </th>
                <th className="px-5 py-3.5">
                  {language === "ms" ? "Status Direktori" : "Listing"}
                </th>
                <th className="px-5 py-3.5 text-right">
                  {language === "ms" ? "Tindakan" : "Actions"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {trainees.map((t) => {
                const isListed =
                  t.isPubliclyListed &&
                  t.isAccountActive !== false &&
                  t.trialStatus !== "EXPIRED";
                const needsReminder =
                  t.trialStatus === "EXPIRED" ||
                  t.trialStatus === "EXPIRING_SOON";

                return (
                  <tr
                    key={t.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {t.name}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#0170B9] dark:text-sky-400">
                        {getSkillLabels(t.skills, skillsCatalog, language)}
                      </p>
                      <p className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                        {t.phone} • {t.experienceYears || 3} Thn
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-800 dark:text-slate-200">
                        {t.district || t.city}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t.state}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-md px-2.5 py-1 font-mono-code text-xs font-bold ${getPlanBadgeStyle(
                          t.planTier
                        )}`}
                      >
                        {getPlanDisplayLabel(t.planTier)}
                      </span>
                      {needsReminder && (
                        <p className="mt-1 text-[11px] font-bold text-rose-600 dark:text-amber-400">
                          {t.trialStatus === "EXPIRED"
                            ? "⚠ Tamat Percubaan 3 Bln"
                            : `⚠ ${t.trialEndsAt}`}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => onVerifyToggle(t.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
                          t.isVerified
                            ? "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                            : "border border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.isVerified
                          ? language === "ms"
                            ? "Disahkan"
                            : "Verified"
                          : language === "ms"
                          ? "Sahkan"
                          : "Verify"}
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => onListingToggle(t.id)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                          isListed
                            ? "border border-blue-200 bg-blue-50 text-[#0170B9] dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
                            : "border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
                        }`}
                      >
                        {isListed
                          ? language === "ms"
                            ? "Aktif"
                            : "Active"
                          : t.trialStatus === "EXPIRED"
                          ? language === "ms"
                            ? "Sembunyi (Tamat)"
                            : "Hidden (Expired)"
                          : language === "ms"
                          ? "Tidak Aktif"
                          : "Inactive"}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {needsReminder && (
                          <a
                            href={buildTrialReminderWhatsappUrl(t)}
                            target="_blank"
                            rel="noreferrer"
                            title="Hantar Peringatan Pembaharuan WhatsApp"
                            className="inline-flex items-center gap-1 rounded-lg bg-[#1FAF54] px-2.5 py-2 text-xs font-semibold text-white hover:bg-[#189847]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span className="hidden xl:inline">Ingatkan</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onEdit(t)}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-[#0170B9] hover:text-[#0170B9] dark:border-slate-700 dark:text-slate-300"
                          title="Edit Pakar"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(t.id)}
                          className="rounded-lg border border-rose-200 p-2 text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400 dark:hover:bg-rose-950/40"
                          title="Padam Pakar"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
