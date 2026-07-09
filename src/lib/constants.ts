export const ROLE = {
  ADMIN: "ADMIN",
  AFFILIATE: "AFFILIATE",
} as const;

export type Role = (typeof ROLE)[keyof typeof ROLE];

export const AFFILIATE_STATUS = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
} as const;

export type AffiliateStatus = (typeof AFFILIATE_STATUS)[keyof typeof AFFILIATE_STATUS];
