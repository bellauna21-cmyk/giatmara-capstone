// src/components/directory/SkillIcons.tsx
"use client";

export interface SkillVisualConfig {
  imageSrc: string;
  labelMs: string;
  labelEn: string;
  descMs: string;
}

// Real-life, copyright-free photographs stored locally in public/images/skills/
export const TRADE_ICON_CONFIG: Record<string, SkillVisualConfig> = {
  ALL: {
    imageSrc: "/images/skills/all.jpg",
    labelMs: "Semua Kemahiran",
    labelEn: "All Skills",
    descMs: "Katalog semua bidang kemahiran",
  },
  "electrical-wiring": {
    imageSrc: "/images/skills/electrical-wiring.jpg",
    labelMs: "Pendawai & Penjaga Jentera",
    labelEn: "Wireman & Chargeman",
    descMs: "Pendawai PW2/PW4 & Penjaga Jentera AO-BO",
  },
  "aircond-hvac": {
    imageSrc: "/images/skills/aircond-hvac.jpg",
    labelMs: "Servis Aircond",
    labelEn: "Aircond & HVAC",
    descMs: "Pemasangan, cuci & gas",
  },
  plumbing: {
    imageSrc: "/images/skills/plumbing.jpg",
    labelMs: "Baiki Paip & Sanitari",
    labelEn: "Plumbing & Sanitary",
    descMs: "Paip bocor, tangki & tandas",
  },
  automotive: {
    imageSrc: "/images/skills/automotive.jpg",
    labelMs: "Mekanik Kereta",
    labelEn: "Car Mechanic",
    descMs: "Enjin, servis & brek",
  },
  "motorcycle-repair": {
    imageSrc: "/images/skills/motorcycle-repair.jpg",
    labelMs: "Mekanik Motosikal",
    labelEn: "Motorcycle Mechanic",
    descMs: "Servis enjin, tayar & rantai",
  },
  "welding-fabrication": {
    imageSrc: "/images/skills/welding-fabrication.jpg",
    labelMs: "Kimpalan & Besi",
    labelEn: "Welding & Metal",
    descMs: "Pintu pagar, grill & awning",
  },
  "tailoring-fashion": {
    imageSrc: "/images/skills/tailoring-fashion.jpg",
    labelMs: "Jahitan & Pakaian",
    labelEn: "Tailoring & Fashion",
    descMs: "Baju melayu, kurung & alter",
  },
  "culinary-pastry": {
    imageSrc: "/images/skills/culinary-pastry.jpg",
    labelMs: "Masakan & Katering",
    labelEn: "Culinary & Catering",
    descMs: "Katering, kuih & pastri",
  },
  "beauty-hair": {
    imageSrc: "/images/skills/beauty-hair.jpg",
    labelMs: "Gunting & Dandanan",
    labelEn: "Hair Salon & Barber",
    descMs: "Gunting rambut & salun",
  },
  "computer-networking": {
    imageSrc: "/images/skills/computer-networking.jpg",
    labelMs: "Komputer & IT",
    labelEn: "Computer & IT",
    descMs: "Format, wifi & rangkaian",
  },
};
