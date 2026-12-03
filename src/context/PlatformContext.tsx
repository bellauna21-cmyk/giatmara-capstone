// src/context/PlatformContext.tsx
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  GIATMARA_SKILLS,
  INITIAL_TRAINEES,
  TraineeListing,
  GiatmaraSkill,
} from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";

export type AuthRole = "GUEST" | "TRAINEE" | "ADMIN";
export type ThemeMode = "light" | "dark";

interface PlatformContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  authRole: AuthRole;
  setAuthRole: (role: AuthRole) => void;
  logout: () => void;
  trainees: TraineeListing[];
  skillsList: GiatmaraSkill[];
  currentTrainee: TraineeListing;
  currentTraineeId: string;
  setCurrentTraineeId: (id: string) => void;
  updateTrainee: (id: string, updates: Partial<TraineeListing>) => void;
  registerTrainee: (newTrainee: Omit<TraineeListing, "id">) => TraineeListing;
  deleteTrainee: (id: string) => void;
  addSkill: (name: string, cluster: string) => void;
  deleteSkill: (id: string) => void;
  resetDemoData: () => void;
}

const PlatformContext = createContext<PlatformContextType | undefined>(
  undefined
);

const STORAGE_KEYS = {
  TRAINEES: "skillhub_trainees_v8",
  DELETED_IDS: "skillhub_deleted_ids_v8",
  SKILLS: "skillhub_skills_v8",
  CURRENT_TRAINEE_ID: "skillhub_current_id_v8",
  LANGUAGE: "skillhub_lang_v8",
  AUTH_ROLE: "skillhub_auth_role_v8",
  THEME: "skillhub_theme_v1",
};

function mergeWithSeedTrainees(
  saved: TraineeListing[],
  deletedIds: string[]
): TraineeListing[] {
  const deletedSet = new Set(deletedIds);
  const seedMap = new Map(INITIAL_TRAINEES.map((s) => [s.id, s]));
  const cleanedSaved = saved
    .filter((t) => !deletedSet.has(t.id))
    .map((t) => {
      const normalizedTier =
        (t.planTier as string) === "PREMIUM" ? "PRO" : t.planTier;
      const seed = seedMap.get(t.id);
      if (seed) {
        const needsClean =
          /(GIATMARA|IKM|KKTM|ILP|TVET|Wireman|Chargeman)/i.test(
            `${t.headline} ${t.bio} ${t.certifications.join(" ")}`
          ) ||
          (t.id === "tr-101" && t.email !== "pakar@skillhub.my");
        if (needsClean) {
          return {
            ...t,
            planTier: normalizedTier,
            email: seed.email,
            headline: seed.headline,
            bio: seed.bio,
            certifications: seed.certifications,
            giatmaraCenter: seed.giatmaraCenter,
            trialStatus: t.trialStatus ?? seed.trialStatus,
            trialEndsAt: seed.trialEndsAt || t.trialEndsAt,
          };
        }
      }
      return {
        ...t,
        planTier: normalizedTier,
      };
    });
  const savedIds = new Set(cleanedSaved.map((t) => t.id));
  const missingSeeds = INITIAL_TRAINEES.filter(
    (seed) => !savedIds.has(seed.id) && !deletedSet.has(seed.id)
  );
  return [...cleanedSaved, ...missingSeeds];
}

function mergeWithSeedSkills(saved: GiatmaraSkill[]): GiatmaraSkill[] {
  const seedMap = new Map(GIATMARA_SKILLS.map((s) => [s.slug, s]));
  const updatedSaved = saved.map((s) => {
    const matchingSeed = seedMap.get(s.slug);
    return matchingSeed ? { ...s, ...matchingSeed } : s;
  });
  const savedSlugs = new Set(updatedSaved.map((s) => s.slug));
  const missingSeeds = GIATMARA_SKILLS.filter((s) => !savedSlugs.has(s.slug));
  return [...updatedSaved, ...missingSeeds];
}

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("ms");
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [authRole, setAuthRole] = useState<AuthRole>("GUEST");
  const [trainees, setTrainees] = useState<TraineeListing[]>(INITIAL_TRAINEES);
  const [deletedIds, setDeletedIds] = useState<string[]>([]);
  const [skillsList, setSkillsList] =
    useState<GiatmaraSkill[]>(GIATMARA_SKILLS);
  const [currentTraineeId, setCurrentTraineeId] = useState<string>("tr-101");
  const [hydrated, setHydrated] = useState(false);

  // Load saved state from localStorage on client mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) as
        | ThemeMode
        | null;
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      }

      const savedDeletedRaw = localStorage.getItem(STORAGE_KEYS.DELETED_IDS);
      const parsedDeleted: string[] = savedDeletedRaw
        ? JSON.parse(savedDeletedRaw)
        : [];
      setDeletedIds(parsedDeleted);

      const savedTraineesRaw = localStorage.getItem(STORAGE_KEYS.TRAINEES);
      if (savedTraineesRaw) {
        const parsedTrainees: TraineeListing[] = JSON.parse(savedTraineesRaw);
        setTrainees(mergeWithSeedTrainees(parsedTrainees, parsedDeleted));
      } else {
        setTrainees(INITIAL_TRAINEES);
      }

      const savedSkillsRaw = localStorage.getItem(STORAGE_KEYS.SKILLS);
      if (savedSkillsRaw) {
        const parsedSkills: GiatmaraSkill[] = JSON.parse(savedSkillsRaw);
        setSkillsList(mergeWithSeedSkills(parsedSkills));
      } else {
        setSkillsList(GIATMARA_SKILLS);
      }

      const savedCurrentId = localStorage.getItem(
        STORAGE_KEYS.CURRENT_TRAINEE_ID
      );
      const savedLang = localStorage.getItem(STORAGE_KEYS.LANGUAGE) as
        | Language
        | null;
      const savedRole = localStorage.getItem(STORAGE_KEYS.AUTH_ROLE) as
        | AuthRole
        | null;

      if (savedCurrentId) setCurrentTraineeId(savedCurrentId);
      if (savedLang === "ms" || savedLang === "en") setLanguage(savedLang);
      if (
        savedRole === "GUEST" ||
        savedRole === "TRAINEE" ||
        savedRole === "ADMIN"
      ) {
        setAuthRole(savedRole);
      }
    } catch (e) {
      console.error("Failed to load state from localStorage", e);
    } finally {
      setHydrated(true);
    }
  }, []);

  // Sync theme class on html root
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme, hydrated]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Ensure live HMR / code updates to INITIAL_TRAINEES or GIATMARA_SKILLS sync immediately
  const seedSignature = INITIAL_TRAINEES.map((t) => t.id).join(",");
  useEffect(() => {
    if (!hydrated) return;
    setTrainees((prev) => mergeWithSeedTrainees(prev, deletedIds));
    setSkillsList((prev) => mergeWithSeedSkills(prev));
  }, [seedSignature, hydrated, deletedIds]);

  // Persist changes to localStorage
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.TRAINEES, JSON.stringify(trainees));
  }, [trainees, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.DELETED_IDS, JSON.stringify(deletedIds));
  }, [deletedIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(skillsList));
  }, [skillsList, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.CURRENT_TRAINEE_ID, currentTraineeId);
  }, [currentTraineeId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
  }, [language, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.AUTH_ROLE, authRole);
  }, [authRole, hydrated]);

  const currentTrainee =
    trainees.find((t) => t.id === currentTraineeId) || trainees[0];

  const logout = () => {
    setAuthRole("GUEST");
  };

  const updateTrainee = (id: string, updates: Partial<TraineeListing>) => {
    setTrainees((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
    fetch(`/api/trainees/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    }).catch(() => {});
  };

  const registerTrainee = (newTraineeData: Omit<TraineeListing, "id">) => {
    const created: TraineeListing = {
      ...newTraineeData,
      id: `tr-${Date.now()}`,
    };
    setTrainees((prev) => [created, ...prev]);
    setCurrentTraineeId(created.id);
    setAuthRole("TRAINEE");

    fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: created.name,
        email: created.email,
        phone: created.phone,
        state: created.state,
        city: created.district || created.city,
        giatmaraCenter: created.district || created.state,
        studentId: created.studentId,
        headline: created.headline,
        skillSlug: created.skills[0] || "electrical-wiring",
      }),
    }).catch(() => {});

    return created;
  };

  const deleteTrainee = (id: string) => {
    setDeletedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setTrainees((prev) => {
      const remaining = prev.filter((t) => t.id !== id);
      if (currentTraineeId === id && remaining.length > 0) {
        setCurrentTraineeId(remaining[0].id);
      }
      return remaining;
    });
    fetch(`/api/trainees/${id}`, { method: "DELETE" }).catch(() => {});
  };

  const addSkill = (name: string, cluster: string) => {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const createdSkill: GiatmaraSkill = {
      id: `sk-${Date.now()}`,
      name: name.trim(),
      malayName: name.trim(),
      shortMalay: name.trim(),
      shortEn: name.trim(),
      cluster: cluster.trim(),
      slug,
      iconName: "Wrench",
    };
    setSkillsList((prev) => [...prev, createdSkill]);

    fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, cluster }),
    }).catch(() => {});
  };

  const deleteSkill = (id: string) => {
    setSkillsList((prev) => prev.filter((s) => s.id !== id));
    fetch(`/api/skills?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    }).catch(() => {});
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.TRAINEES);
    localStorage.removeItem(STORAGE_KEYS.DELETED_IDS);
    localStorage.removeItem(STORAGE_KEYS.SKILLS);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_TRAINEE_ID);
    setDeletedIds([]);
    setTrainees(INITIAL_TRAINEES);
    setSkillsList(GIATMARA_SKILLS);
    setCurrentTraineeId("tr-101");
  };

  return (
    <PlatformContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        toggleTheme,
        authRole,
        setAuthRole,
        logout,
        trainees,
        skillsList,
        currentTrainee,
        currentTraineeId,
        setCurrentTraineeId,
        updateTrainee,
        registerTrainee,
        deleteTrainee,
        addSkill,
        deleteSkill,
        resetDemoData,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error("usePlatform must be used within a PlatformProvider");
  }
  return ctx;
}
