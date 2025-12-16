// lib/auth/roleRoutes.ts

import { UserRole } from "@/types/roles";

// Maps user roles to their portal root paths
// These MUST match the actual app router folder structure and middleware.ts
export const ROLE_PORTAL_ROOT: Record<UserRole, string> = {
  [UserRole.SUPER_ADMIN]: "/isw",
  [UserRole.BANK_ADMIN]: "/bank",
  [UserRole.MERCHANT_ADMIN]: "/merchant",
};

// Maps user roles to their login pages
export const ROLE_LOGIN_PATH: Record<UserRole, string> = {
  [UserRole.SUPER_ADMIN]: "/auth/isw/login",
  [UserRole.BANK_ADMIN]: "/auth/bank/login",
  [UserRole.MERCHANT_ADMIN]: "/auth/merchant/login",
};

/**
 * Get the dashboard path for a given role
 * @param role - The user role
 * @returns The full dashboard path (e.g., "/isw/dashboard")
 */
export const getDashboardPath = (role: UserRole): string =>
  `${ROLE_PORTAL_ROOT[role]}/dashboard`;

/**
 * Get the login path for a given role
 * @param role - The user role
 * @returns The full login path (e.g., "/auth/isw/login")
 */
export const getLoginPath = (role: UserRole): string => ROLE_LOGIN_PATH[role];
