// src/components/admin/AdminConsole.tsx
"use client";

import React, { useMemo, useState } from "react";
import { Award, QrCode, RotateCcw, Users } from "lucide-react";
import {
  GiatmaraSkill,
  MALAYSIA_DISTRICTS_BY_STATE,
  SUBSCRIPTION_TIERS,
  TraineeListing,
} from "@/lib/giatmara-data";
import { usePlatform } from "@/context/PlatformContext";
import { AdminKpiGrid } from "./AdminKpiGrid";
import { AdminFilterControls } from "./AdminFilterControls";
import { TraineeListPanel } from "./TraineeListPanel";
import { SubscriptionsPanel } from "./SubscriptionsPanel";
import { SkillsPanel } from "./SkillsPanel";
import { EditTraineeModal } from "./EditTraineeModal";
import {
  AdminCounts,
  PackageFilterTab,
  StatusFilterOption,
} from "./admin-types";

interface AdminConsoleProps {
  trainees: TraineeListing[];
  skillsCatalog: GiatmaraSkill[];
  onVerifyToggle: (id: string) => void;
  onListingToggle: (id: string) => void;
  onDeleteTrainee: (id: string) => void;
  onUpdateTrainee: (id: string, updates: Partial<TraineeListing>) => void;
  onAddSkill: (name: string, cluster: string) => void;
  onDeleteSkill: (id: string) => void;
  onResetDemoData: () => void;
}

export function AdminConsole({
  trainees,
  skillsCatalog,
  onVerifyToggle,
  onListingToggle,
  onDeleteTrainee,
  onUpdateTrainee,
  onAddSkill,
  onDeleteSkill,
  onResetDemoData,
}: AdminConsoleProps) {
  const { language } = usePlatform();
  const [adminTab, setAdminTab] = useState<
    "TRAINEES" | "SUBSCRIPTIONS" | "SKILLS"
  >("TRAINEES");

  const [packageFilter, setPackageFilter] = useState<PackageFilterTab>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [skillFilter, setSkillFilter] = useState("ALL");
  const [stateFilter, setStateFilter] = useState("ALL");
  const [districtFilter, setDistrictFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilterOption>("ALL");

  const [editingTrainee, setEditingTrainee] = useState<TraineeListing | null>(
    null
  );

  const availableDistricts = useMemo(() => {
    if (stateFilter === "ALL") {
      return Object.values(MALAYSIA_DISTRICTS_BY_STATE).flat();
    }
    return MALAYSIA_DISTRICTS_BY_STATE[stateFilter] || [];
  }, [stateFilter]);

  const counts = useMemo<AdminCounts>(() => {
    const trial = trainees.filter((t) => t.planTier === "TRIAL").length;
    const basic = trainees.filter((t) => t.planTier === "BASIC").length;
    const pro = trainees.filter((t) => t.planTier === "PRO").length;
    const attention = trainees.filter(
      (t) =>
        t.trialStatus === "EXPIRED" ||
        t.trialStatus === "EXPIRING_SOON" ||
        t.paymentProofStatus === "PENDING"
    ).length;
    const paidActive = trainees.filter(
      (t) =>
        (t.planTier === "BASIC" || t.planTier === "PRO") &&
        t.isPubliclyListed &&
        t.isAccountActive !== false
    ).length;
    return { trial, basic, pro, attention, paidActive };
  }, [trainees]);

  const monthlyRevenue = useMemo(() => {
    return trainees
      .filter(
        (t) =>
          t.isPubliclyListed &&
          t.isAccountActive !== false &&
          t.trialStatus !== "EXPIRED"
      )
      .reduce((acc, t) => {
        const tierObj = SUBSCRIPTION_TIERS.find((s) => s.tier === t.planTier);
        return acc + (tierObj ? tierObj.priceRM : 0);
      }, 0);
  }, [trainees]);

  const filteredTrainees = useMemo(() => {
    return trainees.filter((tr) => {
      if (packageFilter === "TRIAL" && tr.planTier !== "TRIAL") return false;
      if (packageFilter === "BASIC" && tr.planTier !== "BASIC") return false;
      if (packageFilter === "PRO" && tr.planTier !== "PRO") return false;
      if (
        packageFilter === "ATTENTION" &&
        tr.trialStatus !== "EXPIRED" &&
        tr.trialStatus !== "EXPIRING_SOON" &&
        tr.paymentProofStatus !== "PENDING"
      ) {
        return false;
      }

      if (skillFilter !== "ALL" && !tr.skills.includes(skillFilter)) {
        return false;
      }

      if (stateFilter !== "ALL" && tr.state !== stateFilter) return false;
      if (
        districtFilter !== "ALL" &&
        tr.district !== districtFilter &&
        !tr.city.toLowerCase().includes(districtFilter.toLowerCase())
      ) {
        return false;
      }

      const isCurrentlyActive =
        tr.isPubliclyListed &&
        tr.isAccountActive !== false &&
        tr.trialStatus !== "EXPIRED";
      if (statusFilter === "ACTIVE" && !isCurrentlyActive) return false;
      if (statusFilter === "HIDDEN_EXPIRED" && isCurrentlyActive) return false;
      if (statusFilter === "PENDING_QR" && tr.paymentProofStatus !== "PENDING")
        return false;
      if (statusFilter === "UNVERIFIED" && tr.isVerified) return false;

      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        return (
          tr.name.toLowerCase().includes(q) ||
          tr.phone.toLowerCase().includes(q) ||
          tr.email.toLowerCase().includes(q) ||
          tr.headline.toLowerCase().includes(q) ||
          (tr.district || "").toLowerCase().includes(q) ||
          tr.city.toLowerCase().includes(q) ||
          tr.state.toLowerCase().includes(q) ||
          (tr.paymentReference || "").toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [
    trainees,
    packageFilter,
    skillFilter,
    stateFilter,
    districtFilter,
    statusFilter,
    searchQuery,
  ]);

  const resetAdminFilters = () => {
    setPackageFilter("ALL");
    setSearchQuery("");
    setSkillFilter("ALL");
    setStateFilter("ALL");
    setDistrictFilter("ALL");
    setStatusFilter("ALL");
  };

  const hasActiveAdminFilters =
    packageFilter !== "ALL" ||
    searchQuery.trim() !== "" ||
    skillFilter !== "ALL" ||
    stateFilter !== "ALL" ||
    districtFilter !== "ALL" ||
    statusFilter !== "ALL";

  const handleStateFilterChange = (value: string) => {
    setStateFilter(value);
    setDistrictFilter("ALL");
  };

  const filterControls = (
    <AdminFilterControls
      language={language}
      packageFilter={packageFilter}
      onPackageFilterChange={setPackageFilter}
      totalTrainees={trainees.length}
      filteredCount={filteredTrainees.length}
      counts={counts}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      skillFilter={skillFilter}
      onSkillFilterChange={setSkillFilter}
      stateFilter={stateFilter}
      onStateFilterChange={handleStateFilterChange}
      districtFilter={districtFilter}
      onDistrictFilterChange={setDistrictFilter}
      statusFilter={statusFilter}
      onStatusFilterChange={setStatusFilter}
      skillsCatalog={skillsCatalog}
      availableDistricts={availableDistricts}
      hasActiveFilters={hasActiveAdminFilters}
      onReset={resetAdminFilters}
    />
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 pb-20">
      <AdminKpiGrid
        totalTrainees={trainees.length}
        paidActive={counts.paidActive}
        attention={counts.attention}
        monthlyRevenue={monthlyRevenue}
        language={language}
      />

      {/* Sub-navigation Pills + Reset */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              {
                id: "TRAINEES",
                label:
                  language === "ms"
                    ? `Senarai Pakar (${trainees.length})`
                    : `Specialists (${trainees.length})`,
                icon: Users,
              },
              {
                id: "SUBSCRIPTIONS",
                label:
                  language === "ms"
                    ? "Pakej Bayaran & Peringatan Percubaan"
                    : "Packages & Trial Reminders",
                icon: QrCode,
              },
              {
                id: "SKILLS",
                label:
                  language === "ms"
                    ? `Kategori Kemahiran (${skillsCatalog.length})`
                    : `Skill Categories (${skillsCatalog.length})`,
                icon: Award,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = adminTab === tab.id;
            return (
              <button
                type="button"
                key={tab.id}
                onClick={() => setAdminTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition ${
                  active
                    ? "bg-[#0170B9] text-white shadow-sm dark:bg-sky-600"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-[#0170B9] hover:text-[#0170B9] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onResetDemoData}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{language === "ms" ? "Reset Data Asal" : "Reset Data"}</span>
        </button>
      </div>

      {adminTab === "TRAINEES" && (
        <>
          {filterControls}
          <TraineeListPanel
            trainees={filteredTrainees}
            language={language}
            skillsCatalog={skillsCatalog}
            onVerifyToggle={onVerifyToggle}
            onListingToggle={onListingToggle}
            onEdit={setEditingTrainee}
            onDelete={onDeleteTrainee}
          />
        </>
      )}

      {adminTab === "SUBSCRIPTIONS" && (
        <>
          {filterControls}
          <SubscriptionsPanel
            trainees={filteredTrainees}
            language={language}
            skillsCatalog={skillsCatalog}
            onUpdateTrainee={onUpdateTrainee}
          />
        </>
      )}

      {adminTab === "SKILLS" && (
        <SkillsPanel
          skillsCatalog={skillsCatalog}
          language={language}
          onAddSkill={onAddSkill}
          onDeleteSkill={onDeleteSkill}
        />
      )}

      {editingTrainee && (
        <EditTraineeModal
          key={editingTrainee.id}
          trainee={editingTrainee}
          language={language}
          onClose={() => setEditingTrainee(null)}
          onSave={onUpdateTrainee}
        />
      )}
    </div>
  );
}
