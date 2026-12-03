"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, LogOut, Power, Trash2 } from "lucide-react";
import { TraineeListing } from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";

interface AccountSectionProps {
  language: Language;
  activeTrainee: TraineeListing;
  onUpdateTrainee: (id: string, updates: Partial<TraineeListing>) => void;
  onDeleteAccount: (id: string) => void;
  onLogout: () => void;
}

export function AccountSection({
  language,
  activeTrainee,
  onUpdateTrainee,
  onDeleteAccount,
  onLogout,
}: AccountSectionProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
  }, [activeTrainee]);

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
        <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">
          {language === "ms"
            ? "4. Tetapan & Kawalan Akaun"
            : "4. Account Settings & Controls"}
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {language === "ms"
            ? "Urus status aktif akaun anda di direktori awam atau padam akaun."
            : "Manage your profile visibility in the directory or delete your account."}
        </p>
      </div>

      {/* Set Account Inactive / Active */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/40 p-4 sm:flex-row sm:items-center dark:border-amber-900/60 dark:bg-amber-950/20">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {language === "ms"
              ? "Rehatkan / Nyahaktifkan Akaun Sementara"
              : "Temporarily Deactivate Account"}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {language === "ms"
              ? "Sembunyikan profil anda daripada carian pelanggan buat sementara waktu tanpa memadam akaun."
              : "Hide your profile from public search temporarily."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            const nextState = !(
              activeTrainee.isPubliclyListed &&
              activeTrainee.isAccountActive !== false
            );
            onUpdateTrainee(activeTrainee.id, {
              isPubliclyListed: nextState,
              isAccountActive: nextState,
            });
          }}
          className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            activeTrainee.isPubliclyListed &&
            activeTrainee.isAccountActive !== false
              ? "border border-amber-300 bg-amber-100 text-amber-900 hover:bg-amber-200 dark:border-amber-700 dark:bg-amber-900/50 dark:text-amber-200"
              : "bg-emerald-600 text-white hover:bg-emerald-700"
          }`}
        >
          <Power className="h-4 w-4" />
          <span>
            {activeTrainee.isPubliclyListed &&
            activeTrainee.isAccountActive !== false
              ? language === "ms"
                ? "Jadikan Tidak Aktif"
                : "Set Inactive"
              : language === "ms"
              ? "Aktifkan Semula Akaun"
              : "Reactivate Account"}
          </span>
        </button>
      </div>

      {/* Delete Account Permanently */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/50 p-4 sm:flex-row sm:items-center dark:border-rose-900/60 dark:bg-rose-950/30">
        <div>
          <p className="text-sm font-semibold text-rose-900 dark:text-rose-200">
            {language === "ms"
              ? "Padam Akaun Secara Kekal"
              : "Delete Account Permanently"}
          </p>
          <p className="text-xs sm:text-sm text-rose-700 dark:text-rose-300">
            {language === "ms"
              ? "Profil dan rekod anda akan dipadamkan sepenuhnya daripada direktori."
              : "Permanently remove your profile from SkillHub."}
          </p>
        </div>

        {!confirmDelete ? (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-rose-300 bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white dark:border-rose-800 dark:bg-slate-900 dark:text-rose-400"
          >
            <Trash2 className="h-4 w-4" />
            <span>{language === "ms" ? "Padam Akaun" : "Delete Account"}</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onDeleteAccount(activeTrainee.id)}
              className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-rose-700"
            >
              <AlertTriangle className="h-4 w-4" />
              <span>{language === "ms" ? "Sahkan Padam" : "Confirm"}</span>
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {language === "ms" ? "Batal" : "Cancel"}
            </button>
          </div>
        )}
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-300"
        >
          <LogOut className="h-4 w-4" />
          <span>{language === "ms" ? "Log Keluar Akaun" : "Log Out"}</span>
        </button>
      </div>
    </div>
  );
}
