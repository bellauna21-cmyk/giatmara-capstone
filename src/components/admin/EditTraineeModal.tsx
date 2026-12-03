"use client";

import React, { useState } from "react";
import {
  MALAYSIA_DISTRICTS_BY_STATE,
  MALAYSIA_STATES,
  PlanTier,
  TraineeListing,
  TrialStatus,
} from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";
import { CustomSelect } from "@/components/ui/CustomSelect";

interface EditTraineeModalProps {
  trainee: TraineeListing;
  language: Language;
  onClose: () => void;
  onSave: (id: string, updates: Partial<TraineeListing>) => void;
}

export function EditTraineeModal({
  trainee,
  language,
  onClose,
  onSave,
}: EditTraineeModalProps) {
  const [draft, setDraft] = useState<TraineeListing>(trainee);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const shouldHide = draft.trialStatus === "EXPIRED";
    onSave(draft.id, {
      ...draft,
      isPubliclyListed: shouldHide ? false : draft.isPubliclyListed,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
          <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100">
            {language === "ms" ? "Kemaskini Pakar:" : "Edit Specialist:"}{" "}
            {draft.name}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-bold text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-sm">
          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Nama Penuh" : "Full Name"}
            </label>
            <input
              type="text"
              maxLength={60}
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Tajuk Kepakaran" : "Headline"}
            </label>
            <input
              type="text"
              maxLength={80}
              value={draft.headline}
              onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                {language === "ms"
                  ? "Pakej Langganan (Maks RM30)"
                  : "Package Tier"}
              </label>
              <CustomSelect
                value={draft.planTier}
                onChange={(val) =>
                  setDraft({ ...draft, planTier: val as PlanTier })
                }
                searchable={false}
                options={[
                  { value: "TRIAL", label: "Percubaan Percuma (RM0)" },
                  { value: "BASIC", label: "Pakej Asas (RM15 / bln)" },
                  { value: "PRO", label: "Pakej Pro (RM30 / bln)" },
                ]}
              />
            </div>

            <div>
              <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                {language === "ms"
                  ? "Status Tempoh Percubaan"
                  : "Trial Status"}
              </label>
              <CustomSelect
                value={draft.trialStatus || "ACTIVE"}
                onChange={(val) =>
                  setDraft({ ...draft, trialStatus: val as TrialStatus })
                }
                searchable={false}
                options={[
                  { value: "ACTIVE", label: "Aktif" },
                  {
                    value: "EXPIRING_SOON",
                    label: "Hampir Tamat (Perlu Peringatan)",
                  },
                  {
                    value: "EXPIRED",
                    label: "Tamat Tempoh (Sembunyikan Sementara)",
                  },
                ]}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                {language === "ms" ? "Negeri" : "State"}
              </label>
              <CustomSelect
                value={draft.state}
                onChange={(st) => {
                  const dists = MALAYSIA_DISTRICTS_BY_STATE[st] || [];
                  setDraft({ ...draft, state: st, district: dists[0] || "" });
                }}
                options={MALAYSIA_STATES.map((st) => ({
                  value: st,
                  label: st,
                }))}
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                {language === "ms" ? "Daerah" : "District"}
              </label>
              <CustomSelect
                value={draft.district || ""}
                onChange={(val) =>
                  setDraft({ ...draft, district: val, city: val })
                }
                options={(
                  MALAYSIA_DISTRICTS_BY_STATE[draft.state] || []
                ).map((d) => ({ value: d, label: d }))}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              {language === "ms" ? "Batal" : "Cancel"}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#0170B9] px-5 py-2 font-semibold text-white hover:bg-[#005a96] dark:bg-sky-600"
            >
              {language === "ms" ? "Simpan" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
