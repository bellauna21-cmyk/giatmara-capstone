// src/components/modals/LoginModal.tsx
"use client";

import React, { useState } from "react";
import { UserCircle2, X, FolderKanban, Wrench } from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (role: "TRAINEE" | "ADMIN", traineeName?: string) => void;
  onSwitchToRegister: () => void;
}

export function LoginModal({
  isOpen,
  onClose,
  onLoginSuccess,
  onSwitchToRegister,
}: LoginModalProps) {
  const { trainees, setCurrentTraineeId, setAuthRole, language } =
    usePlatform();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const performLogin = (inputEmail: string) => {
    setError(null);
    const normalized = inputEmail.trim().toLowerCase();

    if (
      normalized === "admin@skillhub.my" ||
      normalized === "admin@direktori.my" ||
      normalized === "admin@giatmara.edu.my"
    ) {
      setAuthRole("ADMIN");
      onLoginSuccess("ADMIN");
      onClose();
      return;
    }

    if (
      normalized === "pakar@skillhub.my" ||
      normalized === "haziq.pw2@gmail.com"
    ) {
      setCurrentTraineeId("tr-101");
      setAuthRole("TRAINEE");
      const target = trainees.find((t) => t.id === "tr-101") || trainees[0];
      onLoginSuccess("TRAINEE", target?.name);
      onClose();
      return;
    }

    const matchedTrainee = trainees.find(
      (t) => t.email.toLowerCase() === normalized
    );

    if (matchedTrainee) {
      setCurrentTraineeId(matchedTrainee.id);
      setAuthRole("TRAINEE");
      onLoginSuccess("TRAINEE", matchedTrainee.name);
      onClose();
      return;
    }

    setError(
      language === "ms"
        ? "Akaun tidak ditemui. Sila guna pakar@skillhub.my atau admin@skillhub.my."
        : "Account not found. Use pakar@skillhub.my or admin@skillhub.my."
    );
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    performLogin(email);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0170B9] dark:bg-sky-950/70 dark:text-sky-300">
              <UserCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                {language === "ms" ? "Log Masuk SkillHub" : "SkillHub Sign In"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {language === "ms"
                  ? "Akses halaman berasingan Panel Pakar atau Panel Admin"
                  : "Access separate Specialist Panel or Admin Panel"}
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

        <div className="space-y-4 p-5 sm:p-6">
          {/* 1-Click Test Accounts */}
          <div className="rounded-xl border border-blue-200/80 bg-blue-50/50 p-3.5 dark:border-sky-900/60 dark:bg-sky-950/30">
            <span className="mb-2.5 block text-xs font-bold text-[#0170B9] dark:text-sky-300">
              {language === "ms"
                ? "Akaun Ujian Terus (Klik untuk Masuk ke Halaman):"
                : "Dedicated Test Accounts (1-Click Access):"}
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => performLogin("pakar@skillhub.my")}
                className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:border-[#0170B9] dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-500"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0170B9] dark:text-sky-300">
                  <Wrench className="h-3.5 w-3.5" />
                  {language === "ms" ? "1. Akaun Pakar" : "1. Specialist"}
                </span>
                <span className="mt-1 font-mono-code text-[11px] text-slate-500 dark:text-slate-400">
                  pakar@skillhub.my
                </span>
              </button>

              <button
                type="button"
                onClick={() => performLogin("admin@skillhub.my")}
                className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-emerald-500"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <FolderKanban className="h-3.5 w-3.5" />
                  {language === "ms" ? "2. Akaun Admin" : "2. Admin"}
                </span>
                <span className="mt-1 font-mono-code text-[11px] text-slate-500 dark:text-slate-400">
                  admin@skillhub.my
                </span>
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs sm:text-sm font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3.5 text-sm">
            <div>
              <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                {language === "ms" ? "Alamat Emel" : "Email Address"}
              </label>
              <input
                required
                type="email"
                placeholder="pakar@skillhub.my"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0170B9] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                {language === "ms" ? "Kata Laluan" : "Password"}
              </label>
              <input
                required
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0170B9] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0170B9] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#005a96] dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              {language === "ms" ? "Log Masuk" : "Sign In"}
            </button>
          </form>

          <div className="border-t border-slate-100 pt-3 text-center text-xs sm:text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {language === "ms" ? "Pakar baharu?" : "New specialist?"}{" "}
            <button
              type="button"
              onClick={() => {
                onClose();
                onSwitchToRegister();
              }}
              className="font-bold text-[#0170B9] underline dark:text-sky-400"
            >
              {language === "ms"
                ? "Daftar Percubaan Percuma 3 Bulan"
                : "Register 3-Month Free Trial"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
