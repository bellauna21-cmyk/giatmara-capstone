import type { PlanTier } from "./types";

export const SUBSCRIPTION_TIERS = [
  {
    tier: "TRIAL" as PlanTier,
    name: "Percubaan Percuma (3 Bulan)",
    nameEn: "3-Month Free Trial",
    priceRM: 0,
    period: "/ 3 bulan pertama",
    periodEn: "/ first 3 months",
    popular: false,
    description:
      "Percuma 3 bulan pertama. Selepas tamat tanpa pembaharuan, profil hanya disembunyikan sementara (akaun tidak dipadam).",
    descriptionEn:
      "Free for the first 3 months. If not renewed after expiry, your profile is temporarily hidden (not deleted).",
    badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-300",
    maxSkills: 5,
    features: [
      "Penyenaraian awam percuma selama 3 bulan (90 hari)",
      "Peringatan automatik sebelum tempoh percubaan tamat",
      "Akaun kekal selamat jika belum sambung bayaran (hanya disembunyikan)",
      "Hubungan terus WhatsApp & Panggilan pelanggan",
    ],
    featuresEn: [
      "Free 3-month (90 days) public directory listing",
      "Advance reminder before free trial ends",
      "Account kept safe if unrenewed (temporarily hidden, never auto-deleted)",
      "Direct WhatsApp & phone call buttons",
    ],
  },
  {
    tier: "BASIC" as PlanTier,
    name: "Pakej Asas",
    nameEn: "Basic Package",
    priceRM: 15,
    period: "/ bulan",
    periodEn: "/ month",
    popular: false,
    description:
      "Pakej bulanan mampu milik untuk kekal aktif dalam carian negeri & daerah selepas tamat percubaan.",
    descriptionEn:
      "Affordable monthly package to stay active in state & district searches after trial.",
    badgeColor: "bg-blue-50 text-blue-800 border-blue-300",
    maxSkills: 5,
    features: [
      "Penyenaraian aktif 30 hari dalam direktori negeri & daerah",
      "Sehingga 5 bidang kemahiran & jadual waktu fleksibel",
      "Hubungan terus WhatsApp pelanggan tanpa komisen",
      "Paparan sijil kelayakan & tahun pengalaman",
    ],
    featuresEn: [
      "30-day active listing in state & district directory",
      "Up to 5 skill categories & flexible schedule",
      "Zero-commission direct WhatsApp client leads",
      "Display qualifications & years of experience",
    ],
  },
  {
    tier: "PRO" as PlanTier,
    name: "Pakej Pro (Utama)",
    nameEn: "Pro Package (Featured)",
    priceRM: 30,
    period: "/ bulan",
    periodEn: "/ month",
    popular: true,
    description:
      "Kedudukan teratas dalam carian daerah, lencana kecemasan 24/7 & paparan penuh rekod kerja.",
    descriptionEn:
      "Top priority placement in district searches, 24/7 emergency badge & full work showcase.",
    badgeColor: "bg-amber-50 text-amber-900 border-amber-300",
    maxSkills: 10,
    features: [
      "Semua manfaat Pakej Asas",
      "Kedudukan teratas (Featured) mengikut negeri & daerah",
      "Lencana Khas Panggilan Kecemasan 24/7 & Pakar Disahkan",
      "Paparan penuh contoh kerja selesai & pengesahan pantas QR",
    ],
    featuresEn: [
      "Everything in Basic Package",
      "Top Featured placement in state & district searches",
      "24/7 Emergency Callout & Verified Specialist badges",
      "Full completed work showcase & priority QR approval",
    ],
  },
];
