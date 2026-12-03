export type AvailabilityStatus = "AVAILABLE" | "BUSY" | "UNAVAILABLE";
export type PlanTier = "TRIAL" | "BASIC" | "PRO";
export type PaymentProofStatus = "NONE" | "PENDING" | "VERIFIED";
export type TrialStatus = "ACTIVE" | "EXPIRING_SOON" | "EXPIRED";

export interface GiatmaraSkill {
  id: string;
  name: string;
  malayName: string;
  shortMalay: string;
  shortEn: string;
  cluster: string;
  slug: string;
  iconName: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  clientLocation?: string;
  completedDate?: string;
  summary?: string;
  costRM: number;
}

export interface TraineeListing {
  id: string;
  name: string;
  email: string;
  headline: string;
  bio: string;
  phone: string;
  whatsapp: string;
  state: string;
  district: string;
  city: string;
  giatmaraCenter: string;
  graduationYear: number;
  experienceYears: number;
  studentId: string;
  certifications: string[];
  portfolio?: PortfolioProject[];
  isVerified: boolean;
  isPubliclyListed: boolean;
  isAccountActive: boolean;
  planTier: PlanTier;
  trialEndsAt?: string;
  trialStatus?: TrialStatus;
  paymentProofStatus?: PaymentProofStatus;
  paymentReference?: string;
  availability: AvailabilityStatus;
  availableDays: string[];
  startTime: string;
  endTime: string;
  workingHours: string;
  emergencyAvailable: boolean;
  startingRateRM: number;
  skills: string[]; // Array of skill slugs
  rating: number;
  completedJobs: number;
}
