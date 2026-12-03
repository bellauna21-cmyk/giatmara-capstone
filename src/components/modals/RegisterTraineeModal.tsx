// src/components/modals/RegisterTraineeModal.tsx
"use client";

import React, { useState } from "react";
import { Wrench, X, Sparkles } from "lucide-react";
import {
  MALAYSIA_STATES,
  MALAYSIA_DISTRICTS_BY_STATE,
  TIME_SLOTS,
} from "@/lib/giatmara-data";
import { usePlatform } from "@/context/PlatformContext";
import { CustomSelect } from "@/components/ui/CustomSelect";

interface RegisterTraineeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegistered: () => void;
}

export function RegisterTraineeModal({
  isOpen,
  onClose,
  onRegistered,
}: RegisterTraineeModalProps) {
  const { registerTrainee, language, skillsList } = usePlatform();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "+601",
    state: "Perak",
    district: "Kuala Kangsar",
    experienceYears: 3,
    certification: "Sijil Kemahiran / Pengalaman Kerja Profesional",
    headline: "",
    skillSlug: "electrical-wiring",
    startTime: "09:00 PG",
    endTime: "06:00 PTG",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultDays = [
      "Isnin",
      "Selasa",
      "Rabu",
      "Khamis",
      "Jumaat",
      "Sabtu",
    ];
    registerTrainee({
      name: form.name,
      email: form.email,
      headline:
        form.headline ||
        (language === "ms"
          ? "Pakar Kemahiran Berpengalaman"
          : "Skilled Specialist"),
      bio:
        language === "ms"
          ? `Pakar kemahiran berpengalaman selama ${form.experienceYears} tahun menyediakan perkhidmatan di sekitar ${form.district}, ${form.state}.`
          : `Experienced skilled specialist (${form.experienceYears} years) serving clients in ${form.district}, ${form.state}.`,
      phone: form.phone,
      whatsapp: form.phone.replace(/[^0-9]/g, ""),
      state: form.state,
      district: form.district,
      city: form.district,
      giatmaraCenter: form.district,
      graduationYear: 2023,
      experienceYears: Number(form.experienceYears) || 2,
      studentId: `SH-${Date.now().toString().slice(-4)}`,
      certifications: [
        (form.certification || "Pakar Kemahiran Berpengalaman").slice(0, 70),
      ],
      portfolio: [],
      isVerified: false,
      isPubliclyListed: true,
      isAccountActive: true,
      planTier: "TRIAL",
      trialEndsAt: "2027-03-03",
      trialStatus: "ACTIVE",
      paymentProofStatus: "NONE",
      availability: "AVAILABLE",
      availableDays: defaultDays,
      startTime: form.startTime,
      endTime: form.endTime,
      workingHours: `Isnin - Sabtu • ${form.startTime} - ${form.endTime}`,
      emergencyAvailable: false,
      startingRateRM: 50,
      skills: [form.skillSlug],
      rating: 5.0,
      completedJobs: 0,
    });
    onRegistered();
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0170B9] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0170B9] dark:bg-sky-950/70 dark:text-sky-300">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                {language === "ms"
                  ? "Daftar Sebagai Pakar SkillHub"
                  : "Register as SkillHub Specialist"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === "ms"
                  ? "Percubaan Percuma 3 Bulan Pertama"
                  : "Includes 3-Month Free Trial"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 p-5 text-sm sm:grid-cols-2 sm:p-6">
          <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs sm:text-sm text-emerald-900 sm:col-span-2 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
            <Sparkles className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="font-semibold">
              {language === "ms"
                ? "Akaun anda akan terus disenaraikan secara PERCUMA selama 3 bulan pertama!"
                : "Your profile will be listed FREE for the first 3 months!"}
            </span>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Nama Penuh Pakar" : "Full Name"}
            </label>
            <input
              required
              type="text"
              maxLength={60}
              placeholder="Ahmad Firdaus bin Zainal"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Alamat Emel" : "Email Address"}
            </label>
            <input
              required
              type="email"
              placeholder="firdaus@gmail.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms"
                ? "No. Telefon / WhatsApp"
                : "Phone / WhatsApp"}
            </label>
            <input
              required
              type="text"
              maxLength={16}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Negeri" : "State"}
            </label>
            <CustomSelect
              value={form.state}
              onChange={(st) => {
                const dists = MALAYSIA_DISTRICTS_BY_STATE[st] || [];
                setForm({
                  ...form,
                  state: st,
                  district: dists[0] || "",
                });
              }}
              options={MALAYSIA_STATES.map((st) => ({ value: st, label: st }))}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Daerah" : "District"}
            </label>
            <CustomSelect
              value={form.district}
              onChange={(val) => setForm({ ...form, district: val })}
              options={(MALAYSIA_DISTRICTS_BY_STATE[form.state] || []).map(
                (d) => ({ value: d, label: d })
              )}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Bidang Kemahiran Utama" : "Primary Skill"}
            </label>
            <CustomSelect
              value={form.skillSlug}
              onChange={(val) => setForm({ ...form, skillSlug: val })}
              searchable={false}
              options={skillsList.map((sk) => ({
                value: sk.slug,
                label: language === "ms" ? sk.shortMalay : sk.shortEn,
              }))}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Tahun Pengalaman" : "Years Experience"}
            </label>
            <input
              required
              type="number"
              min={1}
              max={45}
              value={form.experienceYears}
              onChange={(e) =>
                setForm({ ...form, experienceYears: Number(e.target.value) })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Waktu Mula" : "Start Time"}
            </label>
            <CustomSelect
              value={form.startTime}
              onChange={(val) => setForm({ ...form, startTime: val })}
              searchable={false}
              options={TIME_SLOTS.map((slot) => ({ value: slot, label: slot }))}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Waktu Tamat" : "End Time"}
            </label>
            <CustomSelect
              value={form.endTime}
              onChange={(val) => setForm({ ...form, endTime: val })}
              searchable={false}
              options={TIME_SLOTS.map((slot) => ({ value: slot, label: slot }))}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms"
                ? "Sijil / Kelayakan Kemahiran (Maks 70 Aksara)"
                : "Certificate / Qualification (Max 70 Chars)"}
            </label>
            <input
              required
              type="text"
              maxLength={70}
              value={form.certification}
              onChange={(e) =>
                setForm({ ...form, certification: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <div className="mb-1 flex items-center justify-between">
              <label className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                {language === "ms"
                  ? "Tajuk Ringkas Perkhidmatan"
                  : "Short Service Headline"}
              </label>
              <span className="text-xs text-slate-400">
                {form.headline.length}/80
              </span>
            </div>
            <input
              required
              type="text"
              maxLength={80}
              placeholder={
                language === "ms"
                  ? "cth: Pendawai Elektrik PW2 & Servis Aircond Rumah"
                  : "e.g. Certified Electrician & Aircond Specialist"
              }
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-3 sm:col-span-2 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {language === "ms" ? "Batal" : "Cancel"}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#0170B9] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#005a96] dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              {language === "ms"
                ? "Daftar & Masuk Panel Pakar"
                : "Register & Open Panel"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
