// src/components/directory/ClientDirectory.tsx
"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  RotateCcw,
  Clock,
  Zap,
  ShieldAlert,
  Users,
  ArrowLeft,
  MapPin,
} from "lucide-react";
import {
  MALAYSIA_STATES,
  MALAYSIA_DISTRICTS_BY_STATE,
  TraineeListing,
} from "@/lib/giatmara-data";
import { TraineeCard } from "./TraineeCard";
import { usePlatform } from "@/context/PlatformContext";
import { TRANSLATIONS } from "@/lib/i18n";
import { TRADE_ICON_CONFIG } from "./SkillIcons";
import { CustomSelect } from "@/components/ui/CustomSelect";

interface ClientDirectoryProps {
  trainees: TraineeListing[];
  onSelectTrainee: (trainee: TraineeListing) => void;
}

export function ClientDirectory({
  trainees = [],
  onSelectTrainee,
}: ClientDirectoryProps) {
  const { language, skillsList } = usePlatform();
  const t = TRANSLATIONS[language];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("ALL");
  const [selectedState, setSelectedState] = useState("ALL");
  const [selectedDistrict, setSelectedDistrict] = useState("ALL");
  const [onlyAvailableNow, setOnlyAvailableNow] = useState(false);
  const [onlyEmergency, setOnlyEmergency] = useState(false);

  const availableDistricts = useMemo(() => {
    if (selectedState === "ALL") {
      return Object.values(MALAYSIA_DISTRICTS_BY_STATE).flat();
    }
    return MALAYSIA_DISTRICTS_BY_STATE[selectedState] || [];
  }, [selectedState]);

  const stateOptions = useMemo(
    () => [
      { value: "ALL", label: t.allStates },
      ...MALAYSIA_STATES.map((st) => ({ value: st, label: st })),
    ],
    [t.allStates]
  );

  const districtOptions = useMemo(
    () => [
      {
        value: "ALL",
        label:
          selectedState !== "ALL"
            ? `${t.allDistricts} (${selectedState})`
            : t.allDistricts,
      },
      ...availableDistricts.map((dst) => ({ value: dst, label: dst })),
    ],
    [availableDistricts, selectedState, t.allDistricts]
  );

  const filteredTrainees = useMemo(() => {
    const tierPriority: Record<string, number> = {
      PRO: 3,
      BASIC: 2,
      TRIAL: 1,
    };

    return trainees
      .filter((tr) => {
        if (!tr.isPubliclyListed) return false;
        if (tr.isAccountActive === false) return false;
        if (tr.trialStatus === "EXPIRED") return false;
        if (selectedState !== "ALL" && tr.state !== selectedState) return false;
        if (
          selectedDistrict !== "ALL" &&
          tr.district !== selectedDistrict &&
          !tr.city.toLowerCase().includes(selectedDistrict.toLowerCase())
        ) {
          return false;
        }
        if (selectedSkill !== "ALL" && !tr.skills.includes(selectedSkill))
          return false;
        if (onlyAvailableNow && tr.availability !== "AVAILABLE") return false;
        if (onlyEmergency && !tr.emergencyAvailable) return false;

        if (searchQuery.trim() !== "") {
          const q = searchQuery.toLowerCase();
          return (
            tr.name.toLowerCase().includes(q) ||
            tr.headline.toLowerCase().includes(q) ||
            tr.bio.toLowerCase().includes(q) ||
            tr.certifications.some((c) => c.toLowerCase().includes(q)) ||
            (tr.district || "").toLowerCase().includes(q) ||
            tr.city.toLowerCase().includes(q) ||
            tr.state.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort(
        (a, b) =>
          (tierPriority[b.planTier] || 1) - (tierPriority[a.planTier] || 1)
      );
  }, [
    trainees,
    searchQuery,
    selectedSkill,
    selectedState,
    selectedDistrict,
    onlyAvailableNow,
    onlyEmergency,
  ]);

  const handleSelectSkill = (slug: string) => {
    setSelectedSkill(slug);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedSkill("ALL");
    setSelectedState("ALL");
    setSelectedDistrict("ALL");
    setOnlyAvailableNow(false);
    setOnlyEmergency(false);
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedSkill !== "ALL" ||
    selectedState !== "ALL" ||
    selectedDistrict !== "ALL" ||
    onlyAvailableNow ||
    onlyEmergency;

  const allConfig = TRADE_ICON_CONFIG["ALL"];
  const totalActiveCount = trainees.filter(
    (x) =>
      x.isPubliclyListed &&
      x.isAccountActive !== false &&
      x.trialStatus !== "EXPIRED"
  ).length;

  const activeSkillObj = skillsList.find((s) => s.slug === selectedSkill);
  const activeSkillConfig =
    TRADE_ICON_CONFIG[selectedSkill] || TRADE_ICON_CONFIG["ALL"];
  const activeSkillTitle = activeSkillObj
    ? language === "ms"
      ? activeSkillObj.malayName
      : activeSkillObj.name
    : t.allSkills;

  // Mobile-Safe Filter Controls Block (CustomSelect stays 100% within phone width!)
  const renderFilterBar = () => (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0170B9] dark:text-sky-400">
        <MapPin className="h-3.5 w-3.5 shrink-0" />
        <span className="break-words">
          {language === "ms"
            ? "Tapis Mengikut Negeri, Daerah & Kata Kunci"
            : "Filter by State, District & Keyword"}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 items-center">
        {/* Filter Negeri */}
        <div className="min-w-0 lg:col-span-3">
          <CustomSelect
            value={selectedState}
            onChange={(val) => {
              setSelectedState(val);
              setSelectedDistrict("ALL");
            }}
            options={stateOptions}
            searchPlaceholder={
              language === "ms" ? "Cari negeri..." : "Search state..."
            }
          />
        </div>

        {/* Filter Daerah */}
        <div className="min-w-0 lg:col-span-3">
          <CustomSelect
            value={selectedDistrict}
            onChange={(val) => setSelectedDistrict(val)}
            options={districtOptions}
            searchable={true}
            searchPlaceholder={
              language === "ms" ? "Cari daerah..." : "Search district..."
            }
          />
        </div>

        {/* Search Input */}
        <div className="relative min-w-0 sm:col-span-2 lg:col-span-3">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-[#0170B9] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-500"
          />
        </div>

        {/* Status Quick Toggles & Reset (Mobile-safe grid/flex) */}
        <div className="flex flex-wrap items-center gap-2 min-w-0 sm:col-span-2 lg:col-span-3 lg:flex-nowrap lg:justify-end">
          <button
            type="button"
            onClick={() => setOnlyAvailableNow(!onlyAvailableNow)}
            className={`inline-flex flex-1 min-w-0 justify-center items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition lg:flex-none ${
              onlyAvailableNow
                ? "bg-emerald-600 text-white shadow-sm hover:bg-emerald-700"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            <Clock className="h-4 w-4 shrink-0" />
            <span className="truncate">{t.availableNowFilter}</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyEmergency(!onlyEmergency)}
            className={`inline-flex shrink-0 justify-center items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition ${
              onlyEmergency
                ? "bg-rose-600 text-white shadow-sm hover:bg-rose-700"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            <Zap className="h-4 w-4 shrink-0" />
            <span>24/7</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              title={t.resetFilter}
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  // Striking Safety Precaution Banner (High Visibility in Light & Dark Mode)
  const renderSafetyBanner = () => (
    <div className="flex items-start gap-3.5 rounded-2xl border-2 border-amber-400 border-l-8 border-l-red-600 bg-gradient-to-r from-amber-50 via-orange-50/90 to-amber-50 p-4 sm:px-5 sm:py-4 shadow-sm dark:border-amber-500/80 dark:border-l-red-500 dark:from-amber-950/80 dark:via-orange-950/60 dark:to-amber-950/80">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-sm">
        <ShieldAlert className="h-5 w-5" />
      </div>
      <div className="min-w-0 text-[13px] sm:text-sm leading-relaxed">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
            {language === "ms" ? "Penting" : "Important"}
          </span>
          <span className="font-extrabold text-red-900 dark:text-amber-200">
            {t.safetyBannerTitle}
          </span>
        </div>
        <p className="mt-1 font-medium text-amber-950 dark:text-amber-100/95 break-words">
          {t.safetyBannerDesc}
        </p>
      </div>
    </div>
  );

  return (
    <div className="pb-20 bg-[#F8FAFC] dark:bg-[#0B1120] transition-colors">
      {/* MODE A: FOCUSED SKILL VIEW — Immediately show Top Filter Bar & Results without scrolling! */}
      {selectedSkill !== "ALL" ? (
        <section className="border-b border-slate-200/80 bg-white pt-5 pb-6 dark:border-slate-800 dark:bg-slate-900/80 transition-colors">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
            {/* Compact Top Header + Back to All Skills */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => handleSelectSkill("ALL")}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-bold text-slate-700 transition hover:border-[#0170B9] hover:text-[#0170B9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t.allSkills}</span>
                </button>

                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={activeSkillConfig.imageSrc}
                    alt={activeSkillTitle}
                    className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-xl object-cover ring-2 ring-[#0170B9]/30 dark:ring-sky-500/40"
                  />
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#0170B9] dark:text-sky-400">
                      {language === "ms"
                        ? "Bidang Kemahiran Dipilih"
                        : "Selected Skill Category"}
                    </span>
                    <h1 className="font-heading text-base sm:text-xl lg:text-2xl font-extrabold text-slate-900 dark:text-slate-50 break-words">
                      {activeSkillTitle}
                    </h1>
                  </div>
                </div>
              </div>

              {/* Quick Switch Skill Pills (Contained Scroll on Mobile) */}
              <div className="w-full max-w-full overflow-x-auto pb-1 lg:w-auto lg:pb-0">
                <div className="flex items-center gap-1.5">
                  {skillsList.map((sk) => {
                    const isAct = selectedSkill === sk.slug;
                    const cfg =
                      TRADE_ICON_CONFIG[sk.slug] || TRADE_ICON_CONFIG["ALL"];
                    const shortLabel =
                      language === "ms"
                        ? cfg.labelMs || sk.shortMalay
                        : cfg.labelEn || sk.shortEn;
                    return (
                      <button
                        type="button"
                        key={sk.id}
                        onClick={() => handleSelectSkill(sk.slug)}
                        className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                          isAct
                            ? "bg-[#0170B9] text-white shadow-sm dark:bg-sky-600"
                            : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Immediate State & District Search Bar RIGHT AT THE TOP */}
            {renderFilterBar()}
          </div>
        </section>
      ) : (
        /* MODE B: DEFAULT ALL-SKILLS LANDING — Hero + Real-Life Photo Category Grid */
        <section className="border-b border-slate-200/80 bg-white pt-7 pb-8 sm:pt-10 sm:pb-10 dark:border-slate-800 dark:bg-slate-900/70 transition-colors">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-[#0170B9] dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                {language === "ms"
                  ? "Direktori Pakar Kemahiran Seluruh Malaysia"
                  : "Malaysia Skilled Specialist Directory"}
              </span>
              <h1 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-tight">
                {t.heroHeadline}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                {t.heroSubline}
              </p>
            </div>

            {/* REAL-LIFE PHOTO SKILL CATEGORY GRID */}
            <div className="mt-7 sm:mt-8">
              <div className="mb-3.5 flex items-center justify-between">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0170B9] dark:text-sky-400">
                  {language === "ms"
                    ? "Pilih Bidang Kemahiran (Terus Tapis Ikut Negeri & Daerah):"
                    : "Select Skill Category (Jump Straight to State & District Results):"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                {/* Tile 0: Semua Kemahiran */}
                <button
                  type="button"
                  onClick={() => handleSelectSkill("ALL")}
                  className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#0170B9] bg-[#0170B9] text-white shadow-md ring-2 ring-[#0170B9]/20 text-left transition-all dark:border-sky-500 dark:bg-sky-600"
                >
                  <div className="relative h-24 sm:h-28 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={allConfig.imageSrc}
                      alt={t.allSkills}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3">
                    <span className="text-[13px] sm:text-sm font-bold leading-snug break-words">
                      {t.allSkills}
                    </span>
                    <span className="mt-1 text-xs font-medium text-blue-100">
                      {totalActiveCount}{" "}
                      {language === "ms" ? "Pakar" : "Experts"}
                    </span>
                  </div>
                </button>

                {/* Tiles 1-10: Real-Life Trade Photos */}
                {skillsList.map((skill) => {
                  const config =
                    TRADE_ICON_CONFIG[skill.slug] || TRADE_ICON_CONFIG["ALL"];
                  const count = trainees.filter(
                    (tr) =>
                      tr.isPubliclyListed &&
                      tr.isAccountActive !== false &&
                      tr.trialStatus !== "EXPIRED" &&
                      tr.skills.includes(skill.slug)
                  ).length;

                  const displayName =
                    language === "ms"
                      ? config.labelMs || skill.shortMalay || skill.malayName
                      : config.labelEn || skill.shortEn || skill.name;

                  return (
                    <button
                      type="button"
                      key={skill.id}
                      onClick={() => handleSelectSkill(skill.slug)}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800 text-left transition-all hover:border-[#0170B9] hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-500"
                    >
                      <div className="relative h-24 sm:h-28 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <img
                          src={config.imageSrc}
                          alt={displayName}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-3">
                        <span className="text-[13px] sm:text-sm font-bold leading-snug break-words group-hover:text-[#0170B9] dark:group-hover:text-sky-300">
                          {displayName}
                        </span>
                        <span className="mt-1 text-xs font-semibold text-[#0170B9] dark:text-sky-400">
                          {count} {language === "ms" ? "Pakar" : "Experts"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Striking Safety Precaution Banner */}
        {renderSafetyBanner()}

        {/* Show Filter Bar here only when in ALL mode */}
        {selectedSkill === "ALL" && renderFilterBar()}

        {/* Results Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <h2 className="font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            {t.showingResults}{" "}
            <span className="text-[#0170B9] underline decoration-blue-300 underline-offset-4 dark:text-sky-400 dark:decoration-sky-700">
              {filteredTrainees.length}
            </span>{" "}
            {t.expertsCountLabel}
            {selectedState !== "ALL" && (
              <span className="text-slate-600 dark:text-slate-300">
                {" "}
                • {selectedDistrict !== "ALL" ? `${selectedDistrict}, ` : ""}
                {selectedState}
              </span>
            )}
          </h2>
        </div>

        {/* Cards Grid */}
        {filteredTrainees.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
            <Users className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
            <h3 className="mt-3 font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              {t.noResultsTitle}
            </h3>
            <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              {t.noResultsDesc}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#0170B9] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#005a96] dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t.resetFilter}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredTrainees.map((trainee) => (
              <TraineeCard
                key={trainee.id}
                trainee={trainee}
                onSelect={onSelectTrainee}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
