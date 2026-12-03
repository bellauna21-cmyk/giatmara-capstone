// src/components/layout/Navbar.tsx
"use client";

import React from "react";
import Link from "next/link";
import {
  UserCircle2,
  Plus,
  Wrench,
  LogOut,
  Sun,
  Moon,
  ArrowRight,
} from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { TRANSLATIONS } from "@/lib/i18n";

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export function Navbar({
  onOpenRegister,
  onOpenLogin,
  onLogout,
}: NavbarProps) {
  const { language, setLanguage, theme, toggleTheme, authRole } = usePlatform();
  const t = TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Identity — SkillHub */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 text-left transition hover:opacity-90 shrink-0 min-w-0"
        >
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-[#0170B9] font-heading text-sm font-extrabold text-white shadow-sm dark:bg-sky-600">
            <Wrench className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <span className="block font-heading text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 truncate">
              Skill<span className="text-[#0170B9] dark:text-sky-400">Hub</span>
            </span>
            <p className="hidden md:block text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
              {t.brandSubtitle}
            </p>
          </div>
        </Link>

        {/* Right: Theme Toggle + Language Switcher + Auth / Portal Links */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-600" />
            )}
          </button>

          {/* Language Switcher */}
          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setLanguage("ms")}
              className={`rounded-lg px-2 sm:px-2.5 py-1 transition ${
                language === "ms"
                  ? "bg-[#0170B9] text-white shadow-sm dark:bg-sky-600"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              BM
            </button>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`rounded-lg px-2 sm:px-2.5 py-1 transition ${
                language === "en"
                  ? "bg-[#0170B9] text-white shadow-sm dark:bg-sky-600"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          {/* Auth / Active Session Controls */}
          {authRole === "TRAINEE" ? (
            <div className="flex items-center gap-1.5">
              <Link
                href="/pakar"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0170B9] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#005a96] dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                <span>{language === "ms" ? "Panel Pakar" : "Expert Panel"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex h-9 w-9 sm:h-10 sm:w-auto sm:px-3 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                title={t.signOut}
              >
                <LogOut className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                <span className="hidden sm:inline">{t.signOut}</span>
              </button>
            </div>
          ) : authRole === "ADMIN" ? (
            <div className="flex items-center gap-1.5">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0170B9] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#005a96] dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                <span>{language === "ms" ? "Panel Admin" : "Admin Panel"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex h-9 w-9 sm:h-10 sm:w-auto sm:px-3 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                title={t.signOut}
              >
                <LogOut className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                <span className="hidden sm:inline">{t.signOut}</span>
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 transition hover:border-[#0170B9] hover:text-[#0170B9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:text-sky-300"
                title={t.signIn}
              >
                <UserCircle2 className="h-4 w-4" />
                <span className="hidden sm:inline">{t.signIn}</span>
              </button>

              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0170B9] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#005a96] dark:bg-sky-600 dark:hover:bg-sky-500"
                title={t.registerExpert}
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">{t.registerExpert}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
