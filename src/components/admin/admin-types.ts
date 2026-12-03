export type PackageFilterTab =
  | "ALL"
  | "TRIAL"
  | "BASIC"
  | "PRO"
  | "ATTENTION";

export type StatusFilterOption =
  | "ALL"
  | "ACTIVE"
  | "HIDDEN_EXPIRED"
  | "PENDING_QR"
  | "UNVERIFIED";

export interface AdminCounts {
  trial: number;
  basic: number;
  pro: number;
  attention: number;
  paidActive: number;
}
