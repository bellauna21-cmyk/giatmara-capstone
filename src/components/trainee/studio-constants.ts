export type StudioSection = "PROFILE" | "SCHEDULE" | "PAYMENT" | "ACCOUNT";

export const MAX_NAME_LEN = 60;
export const MAX_HEADLINE_LEN = 80;
export const MAX_BIO_LEN = 220;
export const MAX_CERT_LEN = 70;
export const MAX_CERTS_COUNT = 4;
export const MAX_PROJ_TITLE_LEN = 65;
export const MAX_PROJ_LOC_LEN = 40;
export const MAX_PROJECTS_COUNT = 4;

export const DEFAULT_DAYS = [
  "Isnin",
  "Selasa",
  "Rabu",
  "Khamis",
  "Jumaat",
  "Sabtu",
];

export function formatWorkingHoursSummary(
  days: string[],
  start: string,
  end: string
) {
  if (days.length === 0) return "Mengikut Temujanji";
  if (days.length === 7) return `Setiap Hari • ${start} - ${end}`;
  return `${days[0]} - ${days[days.length - 1]} • ${start} - ${end}`;
}
