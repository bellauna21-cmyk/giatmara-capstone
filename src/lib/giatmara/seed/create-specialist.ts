import type {
  AvailabilityStatus,
  PlanTier,
  TraineeListing,
} from "../types";

interface CompactSpecialistInput {
  id: string;
  name: string;
  email: string;
  headline: string;
  bio: string;
  phone: string;
  state: string;
  district: string;
  city: string;
  exp: number;
  cert: string;
  projTitle: string;
  projLoc: string;
  tier: PlanTier;
  avail?: AvailabilityStatus;
  days?: string[];
  start?: string;
  end?: string;
  emergency?: boolean;
  skills: string[];
  rating?: number;
  jobs?: number;
}

export const DEFAULT_DAYS = ["Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
export const EAST_COAST_DAYS = ["Sabtu", "Ahad", "Isnin", "Selasa", "Rabu", "Khamis"];

export function createSpecialist(
  item: CompactSpecialistInput
): TraineeListing {
  const days = item.days || DEFAULT_DAYS;
  const start = item.start || "09:00 PG";
  const end = item.end || "06:00 PTG";
  const workingHours =
    days.length === 7
      ? `Setiap Hari • ${start} - ${end}`
      : `${days[0]} - ${days[days.length - 1]} • ${start} - ${end}`;

  return {
    id: item.id,
    name: item.name,
    email: item.email,
    headline: item.headline,
    bio: item.bio,
    phone: item.phone,
    whatsapp: item.phone.replace(/[^0-9]/g, ""),
    state: item.state,
    district: item.district,
    city: item.city,
    giatmaraCenter: item.city,
    graduationYear: 2026 - item.exp,
    experienceYears: item.exp,
    studentId: `SH-${item.id.toUpperCase()}`,
    certifications: [item.cert],
    portfolio: [
      {
        id: `pf-${item.id}`,
        title: item.projTitle,
        location: item.projLoc,
        costRM: 250,
      },
    ],
    isVerified: true,
    isPubliclyListed: true,
    isAccountActive: true,
    planTier: item.tier,
    trialEndsAt: "2027-03-01",
    paymentProofStatus: item.tier === "TRIAL" ? "NONE" : "VERIFIED",
    availability: item.avail || "AVAILABLE",
    availableDays: days,
    startTime: start,
    endTime: end,
    workingHours,
    emergencyAvailable: Boolean(item.emergency),
    startingRateRM: 50,
    skills: item.skills,
    rating: item.rating || 4.8,
    completedJobs: item.jobs || 45,
  };
}
