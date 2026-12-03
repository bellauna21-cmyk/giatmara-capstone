// src/components/directory/TraineeCard.tsx
"use client";

import React from "react";
import {
  MapPin,
  CheckCircle2,
  MessageCircle,
  Clock,
  Phone,
  Lock,
  ArrowUpRight,
  Award,
  Zap,
} from "lucide-react";
import { TraineeListing } from "@/lib/giatmara-data";
import { getInitials } from "@/lib/avatar-utils";
import { usePlatform } from "@/context/PlatformContext";
import { TRANSLATIONS } from "@/lib/i18n";
import { TRADE_ICON_CONFIG } from "./SkillIcons";

interface TraineeCardProps {
  trainee: TraineeListing;
  onSelect: (trainee: TraineeListing) => void;
}

export function TraineeCard({ trainee, onSelect }: TraineeCardProps) {
  const { language, skillsList } = usePlatform();
  const t = TRANSLATIONS[language];

  const primarySkillSlug = trainee.skills[0] || "electrical-wiring";
  const primarySkill = skillsList.find((s) => s.slug === primarySkillSlug);
  const tradeConfig =
    TRADE_ICON_CONFIG[primarySkillSlug] || TRADE_ICON_CONFIG["ALL"];

  const displaySkillName =
    language === "ms"
      ? tradeConfig.labelMs || primarySkill?.shortMalay || primarySkillSlug
      : tradeConfig.labelEn || primarySkill?.shortEn || primarySkillSlug;

  const districtDisplay = trainee.district || trainee.city;

  const scheduleSummary = trainee.workingHours
    ? trainee.workingHours
    : language === "ms"
    ? "Isnin - Sabtu • 08:30 PG - 06:00 PTG"
    : "Mon - Sat • 8:30 AM - 6:00 PM";

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-sm transition-all duration-200 hover:border-[#0170B9]/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700/70">
      <div>
        {/* 1. Balanced Top Row: Brand Blue Skill Badge & Rose 24/7 Emergency Tag */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-lg border border-blue-200/80 bg-blue-50 px-3 py-1 text-xs sm:text-[13px] font-semibold text-[#0170B9] dark:border-sky-800/70 dark:bg-sky-950/60 dark:text-sky-300">
            {displaySkillName}
          </span>

          {trainee.emergencyAvailable && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-600 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-300">
              <Zap className="h-3 w-3" />
              24/7
            </span>
          )}
        </div>

        {/* 2. Specialist Identity, Avatar & Verified Check */}
        <div className="mt-4 flex items-start gap-3.5">
          <div className="flex h-12 w-12 aspect-square shrink-0 items-center justify-center rounded-xl bg-blue-50 font-heading text-sm font-bold text-[#0170B9] ring-1 ring-blue-200/70 dark:bg-sky-950/70 dark:text-sky-300 dark:ring-sky-800/70">
            {getInitials(trainee.name)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h3
                onClick={() => onSelect(trainee)}
                className="cursor-pointer truncate font-heading text-base sm:text-[17px] font-bold text-slate-900 transition group-hover:text-[#0170B9] dark:text-slate-100 dark:group-hover:text-sky-300"
              >
                {trainee.name}
              </h3>
              {trainee.isVerified && (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-label="Verified"
                />
              )}
            </div>

            <p className="mt-0.5 line-clamp-2 text-[13px] sm:text-sm leading-snug text-slate-600 dark:text-slate-400">
              {trainee.headline}
            </p>
          </div>
        </div>

        {/* 3. Clean, Easy-to-Scan Details List */}
        <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-[13px] sm:text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0170B9] dark:text-sky-400" />
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {districtDisplay}, {trainee.state}
            </span>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
            <span>{scheduleSummary}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
            <span className="font-medium text-slate-700 dark:text-slate-200">
              +{trainee.whatsapp}
            </span>
          </div>

          <div className="flex items-start gap-2.5">
            <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span className="line-clamp-1">
              <strong className="font-semibold text-slate-700 dark:text-slate-200">
                {trainee.experienceYears || 3}{" "}
                {language === "ms" ? "Thn Pengalaman" : "Yrs Exp"}
              </strong>{" "}
              • {trainee.certifications[0]}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400">
            <Lock className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
            <span className="text-xs sm:text-[13px]">
              {t.cardRateLabel}: {t.cardRateConfidential}
            </span>
          </div>
        </div>
      </div>

      {/* 4. Action Buttons: Clean Profile Button + Signature Green WhatsApp Button */}
      <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onSelect(trainee)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] sm:text-sm font-semibold text-slate-700 transition hover:border-[#0170B9] hover:text-[#0170B9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:text-sky-300"
        >
          <span>{language === "ms" ? "Profil Detail" : "Full Profile"}</span>
          <ArrowUpRight className="h-4 w-4 opacity-70" />
        </button>

        <a
          href={`https://wa.me/${trainee.whatsapp}?text=${encodeURIComponent(
            language === "ms"
              ? `Salam ${trainee.name}, saya melihat profil perkhidmatan anda di SkillHub dan ingin berbincang mengenai kerja.`
              : `Hello ${trainee.name}, I saw your service profile on SkillHub and would like to inquire about a job.`
          )}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1FAF54] px-4 py-2.5 text-[13px] sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#189847]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{t.cardWhatsapp}</span>
        </a>
      </div>
    </article>
  );
}
