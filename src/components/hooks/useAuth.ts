// src/hooks/useAuth.ts
"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  ROLE_LOGIN_PATH,
  ROLE_PORTAL_ROOT,
  getDashboardPath,
} from "@/lib/auth/roleRoutes";
import { useAppDispatch, useAppSelector } from "./reduxHooks";
import { rehydrateAuth } from "@/redux/slices/auth.slice";
import { UserRole } from "@/types/roles";

interface UseAuthOptions {
  requiredRole?: UserRole | UserRole[];
}

export const useAuth = (options?: UseAuthOptions) => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const { user, isAuthenticated, isLoading } = useAppSelector(
    (state) => state.auth,
  );

  /* ------------------ 1. Rehydrate Redux (UX only) ------------------ */
  useEffect(() => {
    if (!isAuthenticated && !user) {
      dispatch(rehydrateAuth());
    }
  }, [dispatch, isAuthenticated, user]);

  /* ------------------ 2. UX-level redirect handling ------------------ */
  useEffect(() => {
    if (isLoading) return;

    // Middleware should already handle this — UX fallback only
    if (!isAuthenticated || !user) {
      // Determine login page based on current portal being accessed
      let loginPath = "/auth/isw/login"; // Default to ISW login

      if (pathname.startsWith("/merchant")) {
        loginPath = ROLE_LOGIN_PATH.MERCHANT_ADMIN;
      } else if (pathname.startsWith("/bank")) {
        loginPath = ROLE_LOGIN_PATH.BANK_ADMIN;
      } else if (pathname.startsWith("/isw")) {
        loginPath = ROLE_LOGIN_PATH.SUPER_ADMIN;
      }

      router.replace(loginPath);
      return;
    }

    // Optional role enforcement (UX only)
    if (options?.requiredRole) {
      const allowedRoles = Array.isArray(options.requiredRole)
        ? options.requiredRole
        : [options.requiredRole];

      if (!allowedRoles.includes(user.role)) {
        router.replace(getDashboardPath(user.role));
        return;
      }
    }

    // Prevent portal cross-navigation (UX guard)
    const expectedRoot = ROLE_PORTAL_ROOT[user.role];
    if (!pathname.startsWith(expectedRoot)) {
      router.replace(expectedRoot);
    }
  }, [isAuthenticated, isLoading, user, options, router, pathname]);

  return {
    user,
    role: user?.role,
    isAuthenticated,
    isLoading,
  };
};
