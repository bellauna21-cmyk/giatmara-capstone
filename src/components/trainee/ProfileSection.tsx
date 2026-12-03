"use client";

import React, { useEffect, useState } from "react";
import { Award, Briefcase, CheckCircle2, Save, Trash2 } from "lucide-react";
import {
  GiatmaraSkill,
  MALAYSIA_DISTRICTS_BY_STATE,
  MALAYSIA_STATES,
  TraineeListing,
} from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";
import { CustomSelect } from "@/components/ui/CustomSelect";
import {
  DEFAULT_DAYS,
  MAX_BIO_LEN,
  MAX_CERTS_COUNT,
  MAX_CERT_LEN,
  MAX_HEADLINE_LEN,
  MAX_NAME_LEN,
  MAX_PROJECTS_COUNT,
  MAX_PROJ_LOC_LEN,
  MAX_PROJ_TITLE_LEN,
  formatWorkingHoursSummary,
} from "./studio-constants";

interface ProfileSectionProps {
  language: Language;
  activeTrainee: TraineeListing;
  skillsList: GiatmaraSkill[];
  selectedDays: string[];
  startTime: string;
  endTime: string;
  onUpdateTrainee: (id: string, updates: Partial<TraineeListing>) => void;
  onSaved: () => void;
}

export function ProfileSection({
  language,
  activeTrainee,
  skillsList,
  selectedDays,
  startTime,
  endTime,
  onUpdateTrainee,
  onSaved,
}: ProfileSectionProps) {
  const [editName, setEditName] = useState("");
  const [editHeadline, setEditHeadline] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editExpYears, setEditExpYears] = useState(3);
  const [editPhone, setEditPhone] = useState("");
  const [editState, setEditState] = useState("Perak");
  const [editDistrict, setEditDistrict] = useState("");
  const [newCertInput, setNewCertInput] = useState("");
  const [projTitle, setProjTitle] = useState("");
  const [projLocation, setProjLocation] = useState("");

  useEffect(() => {
    setEditName(activeTrainee.name.slice(0, MAX_NAME_LEN));
    setEditHeadline(activeTrainee.headline.slice(0, MAX_HEADLINE_LEN));
    setEditBio(activeTrainee.bio.slice(0, MAX_BIO_LEN));
    setEditExpYears(activeTrainee.experienceYears || 3);
    setEditPhone(activeTrainee.phone);
    setEditState(activeTrainee.state);
    setEditDistrict(
      activeTrainee.district ||
        (MALAYSIA_DISTRICTS_BY_STATE[activeTrainee.state] || [])[0] ||
        activeTrainee.city
    );
  }, [activeTrainee]);

  const handleSaveProfileDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedHours = formatWorkingHoursSummary(
      selectedDays,
      startTime,
      endTime
    );
    onUpdateTrainee(activeTrainee.id, {
      name: editName.trim().slice(0, MAX_NAME_LEN) || activeTrainee.name,
      headline: editHeadline.trim().slice(0, MAX_HEADLINE_LEN),
      bio: editBio.trim().slice(0, MAX_BIO_LEN),
      experienceYears: Math.min(45, Math.max(1, Number(editExpYears) || 1)),
      availableDays: selectedDays,
      startTime,
      endTime,
      workingHours: formattedHours,
      phone: editPhone.trim(),
      whatsapp: editPhone.replace(/[^0-9]/g, ""),
      state: editState,
      district: editDistrict,
      city: editDistrict,
    });
    onSaved();
  };

  const handleToggleSkill = (slug: string) => {
    const exists = activeTrainee.skills.includes(slug);
    const updated = exists
      ? activeTrainee.skills.filter((s) => s !== slug)
      : [...activeTrainee.skills, slug];
    if (updated.length === 0) return;
    onUpdateTrainee(activeTrainee.id, { skills: updated });
  };

  const handleAddCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newCertInput.trim() ||
      activeTrainee.certifications.length >= MAX_CERTS_COUNT
    ) {
      return;
    }
    onUpdateTrainee(activeTrainee.id, {
      certifications: [
        ...activeTrainee.certifications,
        newCertInput.trim().slice(0, MAX_CERT_LEN),
      ],
    });
    setNewCertInput("");
  };

  const handleRemoveCert = (certName: string) => {
    onUpdateTrainee(activeTrainee.id, {
      certifications: activeTrainee.certifications.filter(
        (c) => c !== certName
      ),
    });
  };

  const handleAddPortfolioProject = (e: React.FormEvent) => {
    e.preventDefault();
    const currentList = activeTrainee.portfolio || [];
    if (
      !projTitle.trim() ||
      !projLocation.trim() ||
      currentList.length >= MAX_PROJECTS_COUNT
    ) {
      return;
    }
    const newItem = {
      id: `pf-${Date.now()}`,
      title: projTitle.trim().slice(0, MAX_PROJ_TITLE_LEN),
      location: projLocation.trim().slice(0, MAX_PROJ_LOC_LEN),
      clientLocation: projLocation.trim().slice(0, MAX_PROJ_LOC_LEN),
      costRM: 0,
    };
    onUpdateTrainee(activeTrainee.id, {
      portfolio: [newItem, ...currentList],
      completedJobs: activeTrainee.completedJobs + 1,
    });
    setProjTitle("");
    setProjLocation("");
  };

  const handleDeletePortfolioProject = (projId: string) => {
    onUpdateTrainee(activeTrainee.id, {
      portfolio: (activeTrainee.portfolio || []).filter((p) => p.id !== projId),
    });
  };

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0170B9] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100";

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSaveProfileDetails}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">
            {language === "ms"
              ? "1. Edit Profil & Pengalaman"
              : "1. Edit Profile & Experience"}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {language === "ms"
              ? "Pastikan maklumat ringkas dan padat supaya profil mudah dibaca oleh pelanggan."
              : "Keep details concise and clear so clients can easily read your profile."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {language === "ms" ? "Nama Pakar" : "Full Name"}
              </label>
              <span className="text-xs text-slate-400">
                {editName.length}/{MAX_NAME_LEN}
              </span>
            </div>
            <input
              type="text"
              required
              maxLength={MAX_NAME_LEN}
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "No. Telefon / WhatsApp" : "Phone / WhatsApp"}
            </label>
            <input
              type="text"
              required
              maxLength={16}
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms"
                ? "Tajuk Ringkas Kepakaran"
                : "Short Service Headline"}
            </label>
            <span className="text-xs text-slate-400">
              {editHeadline.length}/{MAX_HEADLINE_LEN}
            </span>
          </div>
          <input
            type="text"
            required
            maxLength={MAX_HEADLINE_LEN}
            value={editHeadline}
            onChange={(e) => setEditHeadline(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms"
                ? "Ringkasan Pengalaman & Skop Kerja (Maks 220 Aksara)"
                : "Experience & Scope Summary (Max 220 Chars)"}
            </label>
            <span className="text-xs font-semibold text-slate-400">
              {editBio.length}/{MAX_BIO_LEN}
            </span>
          </div>
          <textarea
            rows={3}
            maxLength={MAX_BIO_LEN}
            value={editBio}
            onChange={(e) => setEditBio(e.target.value)}
            className={`${inputClass} resize-none`}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Tahun Pengalaman" : "Years Experience"}
            </label>
            <input
              type="number"
              min={1}
              max={45}
              value={editExpYears}
              onChange={(e) => setEditExpYears(Number(e.target.value))}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Negeri" : "State"}
            </label>
            <CustomSelect
              value={editState}
              onChange={(st) => {
                setEditState(st);
                const dists = MALAYSIA_DISTRICTS_BY_STATE[st] || [];
                if (dists.length > 0) setEditDistrict(dists[0]);
              }}
              options={MALAYSIA_STATES.map((st) => ({
                value: st,
                label: st,
              }))}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              {language === "ms" ? "Daerah" : "District"}
            </label>
            <CustomSelect
              value={editDistrict}
              onChange={(val) => setEditDistrict(val)}
              options={(
                MALAYSIA_DISTRICTS_BY_STATE[editState] || [editDistrict]
              ).map((d) => ({ value: d, label: d }))}
            />
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
          <label className="mb-2.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
            {language === "ms"
              ? "Kategori Kemahiran Anda"
              : "Your Skill Categories"}
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {skillsList.map((sk) => {
              const checked = activeTrainee.skills.includes(sk.slug);
              return (
                <button
                  type="button"
                  key={sk.id}
                  onClick={() => handleToggleSkill(sk.slug)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition ${
                    checked
                      ? "border-[#0170B9] bg-blue-50 text-[#0170B9] dark:border-sky-500 dark:bg-sky-950/70 dark:text-sky-300"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  <span className="truncate">
                    {language === "ms" ? sk.shortMalay : sk.shortEn}
                  </span>
                  {checked && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0170B9] dark:text-sky-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0170B9] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#005a96] sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            <Save className="h-4 w-4" />
            {language === "ms"
              ? "Simpan Perubahan Profil"
              : "Save Profile"}
          </button>
        </div>
      </form>

      {/* Qualifications & Completed Work */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              {language === "ms" ? "Sijil / Kelayakan" : "Qualifications"}
            </h3>
            <span className="text-xs font-semibold text-slate-400">
              {activeTrainee.certifications.length}/{MAX_CERTS_COUNT}
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {activeTrainee.certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Award className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span className="break-words">{cert}</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveCert(cert)}
                  className="text-slate-400 hover:text-rose-600 font-bold px-1 shrink-0"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {activeTrainee.certifications.length < MAX_CERTS_COUNT && (
            <form onSubmit={handleAddCert} className="mt-3 flex gap-2">
              <input
                type="text"
                maxLength={MAX_CERT_LEN}
                value={newCertInput}
                onChange={(e) => setNewCertInput(e.target.value)}
                placeholder={
                  language === "ms"
                    ? "Tambah sijil..."
                    : "Add qualification..."
                }
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#0170B9] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#0170B9] px-3.5 py-2 text-sm font-bold text-white hover:bg-[#005a96] dark:bg-sky-600"
              >
                +
              </button>
            </form>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              {language === "ms" ? "Contoh Kerja Selesai" : "Completed Work"}
            </h3>
            <span className="text-xs font-semibold text-slate-400">
              {(activeTrainee.portfolio || []).length}/{MAX_PROJECTS_COUNT}
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {(activeTrainee.portfolio || [])
              .slice(0, MAX_PROJECTS_COUNT)
              .map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs sm:text-sm dark:bg-slate-800"
                >
                  <div className="min-w-0">
                    <p className="break-words font-semibold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <Briefcase className="mr-1 inline h-3.5 w-3.5 text-[#0170B9] dark:text-sky-400" />
                      {item.clientLocation || item.location}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeletePortfolioProject(item.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
          </div>

          {(activeTrainee.portfolio || []).length < MAX_PROJECTS_COUNT && (
            <form
              onSubmit={handleAddPortfolioProject}
              className="mt-3 flex gap-2"
            >
              <input
                type="text"
                required
                maxLength={MAX_PROJ_TITLE_LEN}
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder={language === "ms" ? "Nama kerja" : "Job title"}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <input
                type="text"
                required
                maxLength={MAX_PROJ_LOC_LEN}
                value={projLocation}
                onChange={(e) => setProjLocation(e.target.value)}
                placeholder={language === "ms" ? "Lokasi" : "Location"}
                className="w-28 shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#0170B9] px-3.5 py-2 text-sm font-bold text-white hover:bg-[#005a96] dark:bg-sky-600"
              >
                +
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
