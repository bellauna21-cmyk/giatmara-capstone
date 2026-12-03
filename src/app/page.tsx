"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { TraineeListing } from "@/lib/giatmara-data";
import { usePlatform } from "@/context/PlatformContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClientDirectory } from "@/components/directory/ClientDirectory";
import { TraineeDetailModal } from "@/components/modals/TraineeDetailModal";
import { RegisterTraineeModal } from "@/components/modals/RegisterTraineeModal";
import { LoginModal } from "@/components/modals/LoginModal";

export default function PublicUserHomePage() {
  const router = useRouter();
  const { language, logout, trainees } = usePlatform();

  const [selectedTrainee, setSelectedTrainee] = useState<TraineeListing | null>(
    null
  );
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-slate-900 transition-colors dark:bg-[#0B1120] dark:text-slate-100">
      {toastMessage && (
        <div className="fixed right-4 bottom-6 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl dark:bg-slate-100 dark:text-slate-900">
          {toastMessage}
        </div>
      )}

      <Navbar
        onOpenRegister={() => setShowRegisterModal(true)}
        onOpenLogin={() => setShowLoginModal(true)}
        onLogout={() => {
          logout();
          triggerToast(
            language === "ms"
              ? "Anda telah berjaya log keluar."
              : "You have been logged out."
          );
        }}
      />

      <main className="flex-1">
        <ClientDirectory
          trainees={trainees}
          onSelectTrainee={setSelectedTrainee}
        />
      </main>

      <Footer />

      <TraineeDetailModal
        trainee={selectedTrainee}
        onClose={() => setSelectedTrainee(null)}
      />

      <RegisterTraineeModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onRegistered={() => {
          setShowRegisterModal(false);
          router.push("/pakar");
        }}
      />

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSwitchToRegister={() => setShowRegisterModal(true)}
        onLoginSuccess={(role) => {
          if (role === "ADMIN") {
            router.push("/admin");
          } else {
            router.push("/pakar");
          }
        }}
      />
    </div>
  );
}
