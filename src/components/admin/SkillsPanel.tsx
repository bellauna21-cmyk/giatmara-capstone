"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { GiatmaraSkill } from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";

interface SkillsPanelProps {
  skillsCatalog: GiatmaraSkill[];
  language: Language;
  onAddSkill: (name: string, cluster: string) => void;
  onDeleteSkill: (id: string) => void;
}

export function SkillsPanel({
  skillsCatalog,
  language,
  onAddSkill,
  onDeleteSkill,
}: SkillsPanelProps) {
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCluster, setNewSkillCluster] = useState("Perkhidmatan Umum");

  const handleAddSkillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    onAddSkill(newSkillName.trim(), newSkillCluster.trim());
    setNewSkillName("");
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleAddSkillSubmit}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900"
      >
        <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100">
          {language === "ms"
            ? "Tambah Kategori Kemahiran"
            : "Add Skill Category"}
        </h3>
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
            {language === "ms" ? "Nama Kemahiran" : "Skill Name"}
          </label>
          <input
            type="text"
            required
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            placeholder="cth: Pemasangan Solar PV"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0170B9] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
            {language === "ms" ? "Kluster Bidang" : "Cluster Category"}
          </label>
          <input
            type="text"
            value={newSkillCluster}
            onChange={(e) => setNewSkillCluster(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0170B9] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0170B9] py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#005a96] dark:bg-sky-600"
        >
          <Plus className="h-4 w-4" />
          {language === "ms" ? "Tambah ke Direktori" : "Add to Directory"}
        </button>
      </form>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
        {skillsCatalog.map((sk) => (
          <div
            key={sk.id}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-[#0170B9] dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                {sk.cluster}
              </span>
              <p className="mt-1.5 font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                {sk.shortMalay || sk.malayName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {sk.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDeleteSkill(sk.id)}
              className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
