// src/components/modals/TraineeDetailModal.tsx
"use client";

import React from "react";
import {
  CheckCircle2,
  MapPin,
  Clock,
  Award,
  Briefcase,
  Phone,
  MessageCircle,
  X,
  ShieldAlert,
  Lock,
  Calendar,
} from "lucide-react";
import { TraineeListing } from "@/lib/giatmara-data";
import { getInitials } from "@/lib/avatar-utils";
import { usePlatform } from "@/context/PlatformContext";
import { TRANSLATIONS } from "@/lib/i18n";

interface TraineeDetailModalProps {
  trainee: TraineeListing | null;
  onClose: () => void;
}

export function TraineeDetailModal({
  trainee,
  onClose,
}: TraineeDetailModalProps) {
  const { language, skillsList } = usePlatform();
  const t = TRANSLATIONS[language];

  if (!trainee) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 bg-white px-5 py-4 sm:px-6 sm:py-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 aspect-square shrink-0 items-center justify-center rounded-2xl bg-blue-50 font-heading text-base sm:text-lg font-extrabold text-[#0170B9] ring-1 ring-blue-200 dark:bg-sky-950/70 dark:text-sky-300 dark:ring-sky-800">
              {getInitials(trainee.name)}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {trainee.isVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {language === "ms" ? "Pakar Disahkan" : "Verified"}
                  </span>
                )}
                <span className="rounded-md border border-blue-200/80 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#0170B9] dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                  {trainee.experienceYears || 3} {t.cardYearsExp}
                </span>
              </div>
              <h3 className="mt-1.5 font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 break-words">
                {trainee.name}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-400 break-words">
                {trainee.headline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 shrink-0"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body Content — ZERO Truncation on Phone or Desktop */}
        <div className="space-y-5 p-5 sm:p-6">
          {/* Full Description */}
          <div>
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0170B9] dark:text-sky-400">
              {language === "ms"
                ? "Penerangan Perkhidmatan & Pengalaman"
                : "Service Overview & Experience"}
            </span>
            <p className="whitespace-pre-line break-words text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
              {trainee.bio}
            </p>
          </div>

          {/* Info Grid: Location, Schedule, Phone, Rate */}
          <div className="grid grid-cols-1 gap-3.5 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0170B9] dark:text-sky-400" />
              <div>
                <span className="block text-xs font-semibold text-slate-400">
                  {language === "ms"
                    ? "Daerah & Negeri"
                    : "District & State"}
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 break-words">
                  {trainee.district || trainee.city}, {trainee.state}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <span className="block text-xs font-semibold text-slate-400">
                  {language === "ms" ? "No. Telefon" : "Phone Number"}
                </span>
                <span className="font-mono-code font-semibold text-slate-900 dark:text-slate-100">
                  {trainee.phone}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0170B9] dark:text-sky-400" />
              <div>
                <span className="block text-xs font-semibold text-slate-400">
                  {t.cardAvailableTime}
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {trainee.startTime || "09:00 PG"} -{" "}
                  {trainee.endTime || "06:00 PTG"}
                </span>
                {trainee.availableDays && trainee.availableDays.length > 0 && (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 break-words">
                    <Calendar className="mr-1 inline h-3.5 w-3.5" />
                    {trainee.availableDays.join(", ")}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
              <div>
                <span className="block text-xs font-semibold text-slate-400">
                  {t.cardRateLabel}
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {t.cardRateConfidential}
                </span>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {t.cardGeneralSkill}
            </span>
            <div className="flex flex-wrap gap-2">
              {trainee.skills.map((slug) => {
                const sk = skillsList.find((s) => s.slug === slug);
                return (
                  <span
                    key={slug}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs sm:text-sm font-semibold text-[#0170B9] dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
                  >
                    {sk ? (language === "ms" ? sk.malayName : sk.name) : slug}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <span className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              {t.cardCertExp}
            </span>
            <ul className="space-y-2 text-sm">
              {trainee.certifications.map((c, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 font-medium text-slate-800 break-words dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="break-words">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Portfolio */}
          {trainee.portfolio && trainee.portfolio.length > 0 && (
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <Briefcase className="h-4 w-4 text-[#0170B9] dark:text-sky-400" />
                {language === "ms"
                  ? "Contoh Kerja Selesai"
                  : "Completed Work"}
              </span>
              <div className="space-y-2">
                {trainee.portfolio.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <p className="font-semibold text-slate-900 dark:text-slate-100 break-words">
                      {proj.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 break-words">
                      {proj.clientLocation || proj.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Striking Safety Precaution */}
          <div className="flex items-start gap-2.5 rounded-xl border-2 border-amber-400 border-l-8 border-l-red-600 bg-amber-50 p-3.5 text-xs sm:text-[13px] text-amber-950 dark:border-amber-500/70 dark:border-l-red-500 dark:bg-amber-950/70 dark:text-amber-100">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-amber-400" />
            <p className="leading-relaxed break-words">
              <strong className="font-extrabold text-red-900 dark:text-amber-200">
                {t.safetyBannerTitle}
              </strong>{" "}
              {t.safetyBannerDesc}
            </p>
          </div>

          {/* Bottom Contact Buttons */}
          <div className="flex flex-col gap-2.5 border-t border-slate-100 pt-4 sm:flex-row dark:border-slate-800">
            <a
              href={`tel:${trainee.phone}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#0170B9] hover:text-[#0170B9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:text-sky-300"
            >
              <Phone className="h-4 w-4" />
              <span>
                {language === "ms" ? "Hubungi" : "Call"} {trainee.phone}
              </span>
            </a>
            <a
              href={`https://wa.me/${trainee.whatsapp}?text=${encodeURIComponent(
                language === "ms"
                  ? `Salam ${trainee.name}, saya melihat profil anda di SkillHub (${trainee.district}, ${trainee.state}) dan ingin bertanya mengenai perkhidmatan anda.`
                  : `Hi ${trainee.name}, I saw your profile on SkillHub and would like to inquire about your service.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1FAF54] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#189847]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {language === "ms"
                  ? "WhatsApp Pakar Terus"
                  : "WhatsApp Specialist"}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
