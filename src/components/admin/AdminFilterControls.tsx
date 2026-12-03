"use client";

import React from "react";
import { AlertTriangle, Filter, RotateCcw, Search } from "lucide-react";
import {
  GiatmaraSkill,
  MALAYSIA_STATES,
} from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";
import { CustomSelect } from "@/components/ui/CustomSelect";
import {
  AdminCounts,
  PackageFilterTab,
  StatusFilterOption,
} from "./admin-types";

interface AdminFilterControlsProps {
  language: Language;
  packageFilter: PackageFilterTab;
  onPackageFilterChange: (tab: PackageFilterTab) => void;
  totalTrainees: number;
  filteredCount: number;
  counts: AdminCounts;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  skillFilter: string;
  onSkillFilterChange: (value: string) => void;
  stateFilter: string;
  onStateFilterChange: (value: string) => void;
  districtFilter: string;
  onDistrictFilterChange: (value: string) => void;
  statusFilter: StatusFilterOption;
  onStatusFilterChange: (value: StatusFilterOption) => void;
  skillsCatalog: GiatmaraSkill[];
  availableDistricts: string[];
  hasActiveFilters: boolean;
  onReset: () => void;
}

export function AdminFilterControls({
  language,
  packageFilter,
  onPackageFilterChange,
  totalTrainees,
  filteredCount,
  counts,
  searchQuery,
  onSearchChange,
  skillFilter,
  onSkillFilterChange,
  stateFilter,
  onStateFilterChange,
  districtFilter,
  onDistrictFilterChange,
  statusFilter,
  onStatusFilterChange,
  skillsCatalog,
  availableDistricts,
  hasActiveFilters,
  onReset,
}: AdminFilterControlsProps) {
  return (
    <div className="mb-5 space-y-4">
      {/* 1. Separate by Payment Package Tabs */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0170B9] dark:text-sky-400">
          {language === "ms"
            ? "Asingkan Mengikut Pakej Bayaran (Maksimum RM30):"
            : "Separate by Subscription Package (Max RM30):"}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          <button
            type="button"
            onClick={() => onPackageFilterChange("ALL")}
            className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
              packageFilter === "ALL"
                ? "border-[#0170B9] bg-[#0170B9] text-white shadow-sm dark:border-sky-500 dark:bg-sky-600"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200"
            }`}
          >
            <span className="text-xs font-bold">
              {language === "ms" ? "Semua Pakej" : "All Packages"}
            </span>
            <span
              className={`mt-0.5 font-mono-code text-base font-extrabold ${
                packageFilter === "ALL"
                  ? "text-white"
                  : "text-slate-900 dark:text-slate-100"
              }`}
            >
              {totalTrainees} Pakar
            </span>
          </button>

          <button
            type="button"
            onClick={() => onPackageFilterChange("TRIAL")}
            className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
              packageFilter === "TRIAL"
                ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                : "border-emerald-200 bg-emerald-50/60 text-emerald-900 hover:bg-emerald-50 dark:border-emerald-900/70 dark:bg-emerald-950/30 dark:text-emerald-300"
            }`}
          >
            <span className="text-xs font-bold">
              {language === "ms" ? "Percubaan (RM0)" : "Free Trial (RM0)"}
            </span>
            <span className="mt-0.5 font-mono-code text-base font-extrabold">
              {counts.trial} Pakar
            </span>
          </button>

          <button
            type="button"
            onClick={() => onPackageFilterChange("BASIC")}
            className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
              packageFilter === "BASIC"
                ? "border-[#0170B9] bg-[#0170B9] text-white shadow-sm"
                : "border-blue-200 bg-blue-50/60 text-[#0170B9] hover:bg-blue-50 dark:border-sky-900/70 dark:bg-sky-950/30 dark:text-sky-300"
            }`}
          >
            <span className="text-xs font-bold">
              {language === "ms" ? "Pakej Asas (RM15)" : "Basic Plan (RM15)"}
            </span>
            <span className="mt-0.5 font-mono-code text-base font-extrabold">
              {counts.basic} Pakar
            </span>
          </button>

          <button
            type="button"
            onClick={() => onPackageFilterChange("PRO")}
            className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
              packageFilter === "PRO"
                ? "border-amber-600 bg-amber-600 text-white shadow-sm"
                : "border-amber-300 bg-amber-50/70 text-amber-900 hover:bg-amber-50 dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-300"
            }`}
          >
            <span className="text-xs font-bold">
              {language === "ms" ? "Pakej Pro (RM30)" : "Pro Plan (RM30)"}
            </span>
            <span className="mt-0.5 font-mono-code text-base font-extrabold">
              {counts.pro} Pakar
            </span>
          </button>

          <button
            type="button"
            onClick={() => onPackageFilterChange("ATTENTION")}
            className={`col-span-2 sm:col-span-1 flex flex-col items-start rounded-xl border p-3 text-left transition ${
              packageFilter === "ATTENTION"
                ? "border-rose-600 bg-rose-600 text-white shadow-sm"
                : "border-rose-300 bg-rose-50/80 text-rose-800 hover:bg-rose-100/70 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-300"
            }`}
          >
            <span className="inline-flex items-center gap-1 text-xs font-bold">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              {language === "ms"
                ? "Tamat / Peringatan"
                : "Expired / Attention"}
            </span>
            <span className="mt-0.5 font-mono-code text-base font-extrabold">
              {counts.attention} Pakar
            </span>
          </button>
        </div>
      </div>

      {/* 2. Filter by Skill, State, District, Status & Keyword Search */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            <Filter className="h-3.5 w-3.5 text-[#0170B9] dark:text-sky-400" />
            {language === "ms"
              ? "Tapis Mengikut Kemahiran, Negeri, Daerah & Carian Pantas:"
              : "Filter by Skill, State, District & Search:"}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:underline dark:text-rose-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {language === "ms" ? "Reset Tapisan" : "Reset Filters"}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
          {/* Search Input */}
          <div className="relative lg:col-span-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                language === "ms"
                  ? "Cari nama, telefon, emel, resit..."
                  : "Search name, phone, ref..."
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs sm:text-sm text-slate-900 focus:border-[#0170B9] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          {/* Skill Category Filter */}
          <div className="min-w-0 lg:col-span-3">
            <CustomSelect
              value={skillFilter}
              onChange={onSkillFilterChange}
              searchable={false}
              options={[
                {
                  value: "ALL",
                  label:
                    language === "ms" ? "Semua Kemahiran" : "All Skills",
                },
                ...skillsCatalog.map((sk) => ({
                  value: sk.slug,
                  label: language === "ms" ? sk.shortMalay : sk.shortEn,
                })),
              ]}
            />
          </div>

          {/* Negeri Filter */}
          <div className="min-w-0 lg:col-span-2">
            <CustomSelect
              value={stateFilter}
              onChange={onStateFilterChange}
              options={[
                {
                  value: "ALL",
                  label: language === "ms" ? "Semua Negeri" : "All States",
                },
                ...MALAYSIA_STATES.map((st) => ({ value: st, label: st })),
              ]}
            />
          </div>

          {/* Daerah Filter */}
          <div className="min-w-0 lg:col-span-2">
            <CustomSelect
              value={districtFilter}
              onChange={onDistrictFilterChange}
              searchable={true}
              searchPlaceholder={
                language === "ms" ? "Cari daerah..." : "Search district..."
              }
              options={[
                {
                  value: "ALL",
                  label: language === "ms" ? "Semua Daerah" : "All Districts",
                },
                ...availableDistricts.map((d) => ({ value: d, label: d })),
              ]}
            />
          </div>

          {/* Status Filter */}
          <div className="min-w-0 lg:col-span-2">
            <CustomSelect
              value={statusFilter}
              onChange={(val) =>
                onStatusFilterChange(val as StatusFilterOption)
              }
              searchable={false}
              options={[
                {
                  value: "ALL",
                  label: language === "ms" ? "Semua Status" : "All Statuses",
                },
                {
                  value: "ACTIVE",
                  label:
                    language === "ms" ? "Aktif di Direktori" : "Active Listed",
                },
                {
                  value: "HIDDEN_EXPIRED",
                  label:
                    language === "ms"
                      ? "Tamat Tempoh / Disembunyikan"
                      : "Expired / Hidden",
                },
                {
                  value: "PENDING_QR",
                  label:
                    language === "ms" ? "Menunggu Semakan QR" : "Pending QR",
                },
                {
                  value: "UNVERIFIED",
                  label: language === "ms" ? "Belum Disahkan" : "Unverified",
                },
              ]}
            />
          </div>
        </div>

        <p className="mt-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          {language === "ms"
            ? `Menunjukkan ${filteredCount} daripada ${totalTrainees} rekod pakar.`
            : `Showing ${filteredCount} of ${totalTrainees} specialist records.`}
        </p>
      </div>
    </div>
  );
}
