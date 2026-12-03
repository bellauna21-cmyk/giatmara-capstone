import {
  GiatmaraSkill,
  PlanTier,
  SUBSCRIPTION_TIERS,
  TraineeListing,
} from "@/lib/giatmara-data";
import { Language } from "@/lib/i18n";

export function getPlanBadgeStyle(tier: PlanTier) {
  if (tier === "PRO") {
    return "border border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300";
  }
  if (tier === "BASIC") {
    return "border border-blue-200 bg-blue-50 text-[#0170B9] dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300";
  }
  return "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300";
}

export function getPlanDisplayLabel(tier: PlanTier) {
  if (tier === "PRO") return "PRO • RM30";
  if (tier === "BASIC") return "ASAS • RM15";
  return "PERCUBAAN • RM0";
}

export function getTierPrice(tier: PlanTier) {
  return SUBSCRIPTION_TIERS.find((s) => s.tier === tier)?.priceRM ?? 0;
}

export function getSkillLabels(
  slugs: string[],
  catalog: GiatmaraSkill[],
  language: Language
) {
  return slugs
    .map((sl) => {
      const sk = catalog.find((s) => s.slug === sl);
      return sk ? (language === "ms" ? sk.shortMalay : sk.shortEn) : sl;
    })
    .join(", ");
}

export function buildTrialReminderWhatsappUrl(tr: TraineeListing) {
  const msg =
    tr.trialStatus === "EXPIRED"
      ? `Salam ${tr.name}, tempoh Percubaan Percuma 3 Bulan anda di SkillHub telah tamat dan profil anda disembunyikan sementara (akaun tidak dipadam). Anda boleh log masuk ke Panel Pakar bila-bila masa dan pilih Pakej Asas (RM15/bln) atau Pakej Pro (RM30/bln) untuk mengaktifkan semula penyenaraian anda.`
      : `Salam ${tr.name}, peringatan mesra daripada SkillHub: tempoh Percubaan Percuma 3 Bulan anda akan tamat tidak lama lagi (${tr.trialEndsAt || ""}). Sila perbaharui dengan Pakej Asas (RM15/bln) atau Pakej Pro (RM30/bln) di Panel Pakar supaya profil anda kekal aktif dalam carian pelanggan.`;
  return `https://wa.me/${tr.whatsapp}?text=${encodeURIComponent(msg)}`;
}
