"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, FolderKanban, Sun, Moon, LogOut } from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { AdminConsole } from "@/components/admin/AdminConsole";

export default function AdminDirectoryPage() {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    setAuthRole,
    logout,
    trainees,
    skillsList,
    updateTrainee,
    deleteTrainee,
    addSkill,
    deleteSkill,
    resetDemoData,
  } = usePlatform();

  // Default signed-in on /admin so POV Admin opens immediately without clashing with /pakar,
  // while still letting the user click "Log Keluar" to test the Admin login screen anytime.
  const [signedOutLocally, setSignedOutLocally] = useState(false);
  const [email, setEmail] = useState("admin@skillhub.my");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const normalized = email.trim().toLowerCase();

    if (
      normalized === "admin@skillhub.my" ||
      normalized === "admin@direktori.my" ||
      normalized === "admin@giatmara.edu.my"
    ) {
      setAuthRole("ADMIN");
      setSignedOutLocally(false);
      return;
    }

    setError(
      language === "ms"
        ? "Akses ditolak. Sila guna emel admin@skillhub.my (kata laluan: admin123)."
        : "Access denied. Use admin@skillhub.my (password: admin123)."
    );
  };

  const handleLogout = () => {
    logout();
    setSignedOutLocally(true);
  };

  const isLoggedIn = !signedOutLocally;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900 transition-colors dark:bg-[#0B1120] dark:text-slate-100">
      {toastMessage && (
        <div className="fixed right-4 bottom-6 z-50 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-xl">
          {toastMessage}
        </div>
      )}

      {/* Dedicated Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:border-[#0170B9] hover:text-[#0170B9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">
                {language === "ms" ? "Halaman Pengguna" : "User Page"}
              </span>
            </Link>
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0170B9] text-white dark:bg-sky-600">
                <FolderKanban className="h-4 w-4" />
              </div>
              <span className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                Skill<span className="text-[#0170B9] dark:text-sky-400">Hub</span>{" "}
                • {language === "ms" ? "Panel Admin" : "Admin Panel"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              title="Toggle Theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setLanguage("ms")}
                className={`rounded-lg px-2 py-1 ${
                  language === "ms"
                    ? "bg-[#0170B9] text-white dark:bg-sky-600"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                BM
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`rounded-lg px-2 py-1 ${
                  language === "en"
                    ? "bg-[#0170B9] text-white dark:bg-sky-600"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                EN
              </button>
            </div>

            {isLoggedIn && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/70 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {language === "ms" ? "Log Keluar" : "Log Out"}
                </span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {!isLoggedIn ? (
          <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0170B9] dark:bg-sky-950/70 dark:text-sky-300">
                  <FolderKanban className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100">
                    {language === "ms"
                      ? "Log Masuk Panel Admin"
                      : "Admin Panel Sign In"}
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {language === "ms"
                      ? "Pengurusan direktori mengikut pakej, kemahiran, lokasi & resit QR"
                      : "Directory management by package, skill, location & QR receipts"}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/60 p-3 text-xs dark:border-sky-900/70 dark:bg-sky-950/40">
                <p className="font-bold text-[#0170B9] dark:text-sky-300">
                  {language === "ms"
                    ? "Akaun Ujian Admin:"
                    : "Admin Test Account:"}
                </p>
                <p className="mt-1 font-mono-code text-slate-700 dark:text-slate-200">
                  Emel: <strong>admin@skillhub.my</strong>
                </p>
                <p className="font-mono-code text-slate-700 dark:text-slate-200">
                  Kata Laluan: <strong>admin123</strong>
                </p>
              </div>

              {error && (
                <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300">
                  {error}
                </div>
              )}

              <form
                onSubmit={handleAdminLogin}
                className="mt-4 space-y-3.5 text-sm"
              >
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                    {language === "ms" ? "Alamat Emel Admin" : "Admin Email"}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0170B9] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
                    {language === "ms" ? "Kata Laluan" : "Password"}
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0170B9] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0170B9] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#005a96] dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  {language === "ms"
                    ? "Masuk ke Panel Admin"
                    : "Sign In to Admin Panel"}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <AdminConsole
            trainees={trainees}
            skillsCatalog={skillsList}
            onVerifyToggle={(id) => {
              const target = trainees.find((t) => t.id === id);
              if (target) {
                updateTrainee(id, { isVerified: !target.isVerified });
                triggerToast(
                  language === "ms"
                    ? "Status pengesahan pakar dikemas kini."
                    : "Specialist verification status updated."
                );
              }
            }}
            onListingToggle={(id) => {
              const target = trainees.find((t) => t.id === id);
              if (target) {
                const currentlyActive =
                  target.isPubliclyListed &&
                  target.isAccountActive !== false &&
                  target.trialStatus !== "EXPIRED";
                const nextActive = !currentlyActive;
                updateTrainee(id, {
                  isPubliclyListed: nextActive,
                  isAccountActive: nextActive,
                  trialStatus: nextActive ? "ACTIVE" : target.trialStatus,
                });
                triggerToast(
                  language === "ms"
                    ? "Status aktif akaun dikemas kini."
                    : "Account active status updated."
                );
              }
            }}
            onDeleteTrainee={(id) => {
              deleteTrainee(id);
              triggerToast(
                language === "ms"
                  ? "Rekod pakar telah dipadamkan."
                  : "Specialist record deleted."
              );
            }}
            onUpdateTrainee={(id, updates) => {
              updateTrainee(id, updates);
              triggerToast(
                language === "ms"
                  ? "Maklumat pakar telah disimpan."
                  : "Specialist details saved."
                );
            }}
            onAddSkill={(name, cluster) => {
              addSkill(name, cluster);
              triggerToast(
                language === "ms"
                  ? `Kategori "${name}" ditambah.`
                  : `Skill "${name}" added.`
              );
            }}
            onDeleteSkill={(id) => {
              deleteSkill(id);
              triggerToast(
                language === "ms"
                  ? "Kategori kemahiran dikeluarkan."
                  : "Skill category removed."
              );
            }}
            onResetDemoData={() => {
              resetDemoData();
              triggerToast(
                language === "ms"
                  ? "Data asal direktori dipulihkan."
                  : "Default directory dataset restored."
              );
            }}
          />
        )}
      </main>
    </div>
  );
}
