"use client";

import React from "react";
import { Zap } from "lucide-react";
import {
  DAYS_OF_WEEK,
  TIME_SLOTS,
  TraineeListing,
} from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";
import { CustomSelect } from "@/components/ui/CustomSelect";

interface ScheduleSectionProps {
  language: Language;
  activeTrainee: TraineeListing;
  selectedDays: string[];
  startTime: string;
  endTime: string;
  onToggleDay: (dayId: string) => void;
  onStartTimeChange: (value: string) => void;
  onEndTimeChange: (value: string) => void;
  onUpdateTrainee: (id: string, updates: Partial<TraineeListing>) => void;
}

export function ScheduleSection({
  language,
  activeTrainee,
  selectedDays,
  startTime,
  endTime,
  onToggleDay,
  onStartTimeChange,
  onEndTimeChange,
  onUpdateTrainee,
}: ScheduleSectionProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
        <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">
          {language === "ms"
            ? "2. Edit Jadual & Masa Operasi"
            : "2. Edit Schedule & Working Hours"}
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {language === "ms"
            ? "Pilih hari bekerja dan waktu operasi anda."
            : "Select your working days and operating hours."}
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2.5">
          {language === "ms" ? "Pilih Hari Beroperasi" : "Select Working Days"}
        </label>
        <div className="flex flex-wrap gap-2">
          {DAYS_OF_WEEK.map((day) => {
            const isSelected = selectedDays.includes(day.id);
            return (
              <button
                type="button"
                key={day.id}
                onClick={() => onToggleDay(day.id)}
                className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                  isSelected
                    ? "border-[#0170B9] bg-[#0170B9] text-white shadow-sm dark:border-sky-500 dark:bg-sky-600"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {language === "ms" ? day.ms : day.en}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Waktu Mula" : "Start Time"}
            </label>
            <CustomSelect
              value={startTime}
              onChange={onStartTimeChange}
              searchable={false}
              options={TIME_SLOTS.map((slot) => ({
                value: slot,
                label: slot,
              }))}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Waktu Tamat" : "End Time"}
            </label>
            <CustomSelect
              value={endTime}
              onChange={onEndTimeChange}
              searchable={false}
              options={TIME_SLOTS.map((slot) => ({
                value: slot,
                label: slot,
              }))}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200/70 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
        <div className="flex items-start gap-2.5">
          <Zap className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {language === "ms"
                ? "Panggilan Kecemasan 24/7"
                : "24/7 Emergency Callout"}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === "ms"
                ? "Papar tag merah 24/7 pada kad profil anda."
                : "Show 24/7 emergency tag on your directory card."}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            onUpdateTrainee(activeTrainee.id, {
              emergencyAvailable: !activeTrainee.emergencyAvailable,
            })
          }
          className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition ${
            activeTrainee.emergencyAvailable
              ? "bg-rose-600 text-white shadow-sm hover:bg-rose-700"
              : "border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          {activeTrainee.emergencyAvailable
            ? language === "ms"
              ? "Aktif (24/7)"
              : "Enabled"
            : language === "ms"
            ? "Tidak Aktif"
            : "Disabled"}
        </button>
      </div>
    </div>
  );
}
