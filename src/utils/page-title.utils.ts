import { Routes } from "@/constants/routes";

/**
 * Maps route paths to human-readable page titles
 */
export const PAGE_TITLES: Record<string, string> = {
  // ISW (Super Admin) routes
  [Routes.iswDashboard]: "Dashboard",
  [Routes.iswBanks]: "Banks",
  [Routes.iswMerchants]: "Merchants",
  [Routes.iswDispute]: "Dispute Management",
  [Routes.iswUsers]: "User Management",
  [Routes.iswSettings]: "Settings",

  // Bank Admin routes
  [Routes.bankDashboard]: "Dashboard",
  [Routes.bankDisputesManagement]: "Disputes Management",
  [Routes.bankMerchantDirectory]: "Merchant Directory",
  [Routes.bankRequestManagement]: "Request Management",
  [Routes.bankSettings]: "Settings",

  // Merchant Admin routes
  [Routes.merchantDashboard]: "Dashboard",
  [Routes.merchantReportAndReconciliation]: "Reports & Reconciliation",
  [Routes.merchantDisputeManagement]: "Dispute Management",
  [Routes.merchantRequestManagement]: "Request Management",
  [Routes.merchantSettings]: "Settings",
};

/**
 * Gets the page title for a given pathname
 * @param pathname - Current route pathname
 * @returns Human-readable page title
 */
export const getPageTitle = (pathname: string): string => {
  // Check for exact match first
  if (PAGE_TITLES[pathname]) {
    return PAGE_TITLES[pathname];
  }

  // Handle dynamic routes (e.g., /isw/banks/[bankId])
  if (pathname.startsWith("/isw/banks/") && pathname !== "/isw/banks") {
    return "Bank Details";
  }

  if (pathname.startsWith("/isw/merchants/") && pathname !== "/isw/merchants") {
    return "Merchant Details";
  }

  // Extract page name from pathname as fallback
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0) {
    const lastSegment = segments[segments.length - 1];

    // Convert kebab-case to Title Case
    return lastSegment
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  return "Dashboard";
};

/**
 * Gets breadcrumb items for a given pathname
 * Useful for navigation breadcrumbs
 */
export const getBreadcrumbs = (
  pathname: string
): Array<{ label: string; href: string }> => {
  const segments = pathname.split("/").filter(Boolean);
  const breadcrumbs: Array<{ label: string; href: string }> = [];

  let currentPath = "";

  segments.forEach((segment, index) => {
    currentPath += `/${segment}`;

    // Skip auth segments
    if (segment === "auth") return;

    const label = PAGE_TITLES[currentPath] || getPageTitle(currentPath);

    breadcrumbs.push({
      label,
      href: currentPath,
    });
  });

  return breadcrumbs;
};
