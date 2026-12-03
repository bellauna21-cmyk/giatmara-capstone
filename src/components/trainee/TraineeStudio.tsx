// src/components/trainee/TraineeStudio.tsx
"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { DAYS_OF_WEEK, PlanTier, TraineeListing } from "@/lib/giatmara-data";
import { usePlatform } from "@/context/PlatformContext";
import { TrialBanners } from "./TrialBanners";
import { StudioSidebar } from "./StudioSidebar";
import { ProfileSection } from "./ProfileSection";
import { ScheduleSection } from "./ScheduleSection";
import { PaymentSection } from "./PaymentSection";
import { AccountSection } from "./AccountSection";
import {
  DEFAULT_DAYS,
  StudioSection,
  formatWorkingHoursSummary,
} from "./studio-constants";

interface TraineeStudioProps {
  trainees: TraineeListing[];
  activeTraineeId: string;
  onUpdateTrainee: (id: string, updates: Partial<TraineeListing>) => void;
  onDeleteAccount: (id: string) => void;
  onOpenPaymentModal: (tier: PlanTier) => void;
  onPreviewProfile: (trainee: TraineeListing) => void;
  onLogout: () => void;
}

export function TraineeStudio({
  trainees,
  activeTraineeId,
  onUpdateTrainee,
  onDeleteAccount,
  onOpenPaymentModal,
  onPreviewProfile,
  onLogout,
}: TraineeStudioProps) {
  const { language, skillsList } = usePlatform();
  const activeTrainee =
    trainees.find((t) => t.id === activeTraineeId) || trainees[0];

  const [section, setSection] = useState<StudioSection>("PROFILE");
  const [selectedDays, setSelectedDays] = useState<string[]>(DEFAULT_DAYS);
  const [startTime, setStartTime] = useState("09:00 PG");
  const [endTime, setEndTime] = useState("06:00 PTG");
  const [saveToast, setSaveToast] = useState(false);

  useEffect(() => {
    if (activeTrainee) {
      setSelectedDays(
        activeTrainee.availableDays && activeTrainee.availableDays.length > 0
          ? activeTrainee.availableDays
          : DEFAULT_DAYS
      );
      setStartTime(activeTrainee.startTime || "09:00 PG");
      setEndTime(activeTrainee.endTime || "06:00 PTG");
    }
  }, [activeTrainee]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [section]);

  if (!activeTrainee) return null;

  const isTrialExpired = activeTrainee.trialStatus === "EXPIRED";
  const isTrialExpiringSoon = activeTrainee.trialStatus === "EXPIRING_SOON";
  const isListed =
    activeTrainee.isPubliclyListed &&
    activeTrainee.isAccountActive !== false &&
    !isTrialExpired;

  const handleToggleDay = (dayId: string) => {
    const exists = selectedDays.includes(dayId);
    const ordered = DAYS_OF_WEEK.map((d) => d.id).filter((d) =>
      exists
        ? d !== dayId && selectedDays.includes(d)
        : d === dayId || selectedDays.includes(d)
    );
    if (ordered.length === 0) return;
    setSelectedDays(ordered);
    onUpdateTrainee(activeTrainee.id, {
      availableDays: ordered,
      workingHours: formatWorkingHoursSummary(ordered, startTime, endTime),
    });
  };

  const handleStartTimeChange = (value: string) => {
    setStartTime(value);
    onUpdateTrainee(activeTrainee.id, {
      startTime: value,
      workingHours: formatWorkingHoursSummary(selectedDays, value, endTime),
    });
  };

  const handleEndTimeChange = (value: string) => {
    setEndTime(value);
    onUpdateTrainee(activeTrainee.id, {
      endTime: value,
      workingHours: formatWorkingHoursSummary(selectedDays, startTime, value),
    });
  };

  const handleSaved = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 pb-20 space-y-5">
      <TrialBanners
        language={language}
        isTrialExpired={isTrialExpired}
        isTrialExpiringSoon={isTrialExpiringSoon}
        trialEndsAt={activeTrainee.trialEndsAt}
        onGoToPayment={() => setSection("PAYMENT")}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <StudioSidebar
          language={language}
          activeTrainee={activeTrainee}
          section={section}
          isListed={isListed}
          isTrialExpired={isTrialExpired}
          isTrialExpiringSoon={isTrialExpiringSoon}
          onSectionChange={setSection}
          onPreview={() => onPreviewProfile(activeTrainee)}
        />

        {/* Right Main Content Panel */}
        <div className="lg:col-span-8 xl:col-span-9">
          {saveToast && (
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm">
              <CheckCircle2 className="h-4 w-4" />
              {language === "ms"
                ? "Perubahan berjaya disimpan!"
                : "Changes saved successfully!"}
            </div>
          )}

          {section === "PROFILE" && (
            <ProfileSection
              language={language}
              activeTrainee={activeTrainee}
              skillsList={skillsList}
              selectedDays={selectedDays}
              startTime={startTime}
              endTime={endTime}
              onUpdateTrainee={onUpdateTrainee}
              onSaved={handleSaved}
            />
          )}

          {section === "SCHEDULE" && (
            <ScheduleSection
              language={language}
              activeTrainee={activeTrainee}
              selectedDays={selectedDays}
              startTime={startTime}
              endTime={endTime}
              onToggleDay={handleToggleDay}
              onStartTimeChange={handleStartTimeChange}
              onEndTimeChange={handleEndTimeChange}
              onUpdateTrainee={onUpdateTrainee}
            />
          )}

          {section === "PAYMENT" && (
            <PaymentSection
              language={language}
              activeTrainee={activeTrainee}
              isTrialExpired={isTrialExpired}
              onOpenPaymentModal={onOpenPaymentModal}
            />
          )}

          {section === "ACCOUNT" && (
            <AccountSection
              language={language}
              activeTrainee={activeTrainee}
              onUpdateTrainee={onUpdateTrainee}
              onDeleteAccount={onDeleteAccount}
              onLogout={onLogout}
            />
          )}
        </div>
      </div>
    </div>
  );
}
