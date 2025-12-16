"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Routes } from "@/constants/routes";

export default function MerchantPortalRoot() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard
    router.push(Routes.merchantRequestManagement);
  }, [router]);

  return null;
}
