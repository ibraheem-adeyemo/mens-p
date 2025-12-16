// src/components/layout/Sidebar/sidebar.data.ts

import {
  BuildingIcon,
  GearIcon,
  GridIcon,
  IdCardIcon,
  WarningIcon,
  UserIcon,
  NotepadIcon,
  FileTextIcon,
} from "@/assets/icons/dashboardIcons";
import { Routes } from "@/constants/routes";
import { FunctionComponent, SVGProps } from "react";

export interface SubMenuItem {
  label: string;
  href: string;
}

export interface SidebarItem {
  label: string;
  href?: string;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  submenu?: SubMenuItem[];
}

export const superAdminSidebarData: SidebarItem[] = [
  {
    label: "Dashboard",
    href: Routes.iswDashboard,
    icon: GridIcon,
  },
  {
    label: "Banks",
    href: Routes.iswBanks,
    icon: BuildingIcon,
  },
  {
    label: "Merchants",
    href: Routes.iswMerchants,
    icon: IdCardIcon,
    // submenu: [
    //   {
    //     label: "All products",
    //     href: "/dashboard/products",
    //   },
    //   {
    //     label: "New product",
    //     href: "/dashboard/products/product-form",
    //   },
    // ],
  },
  {
    label: "Dispute",
    href: Routes.iswDispute,
    icon: WarningIcon,
  },
  {
    label: "Users",
    href: Routes.iswUsers,
    icon: UserIcon,
  },
  {
    label: "Settings",
    href: Routes.iswSettings,
    icon: GearIcon,
  },
];

export const bankAdminSidebarData: SidebarItem[] = [
  {
    label: "Dashboard",
    href: Routes.bankDashboard,
    icon: GridIcon,
  },
  {
    label: "Merchant Directory",
    href: Routes.bankMerchantDirectory,
    icon: IdCardIcon,
  },
  {
    label: "Request Management ",
    href: Routes.bankRequestManagement,
    icon: NotepadIcon,
  },
  {
    label: "Disputes Management",
    href: Routes.bankDisputesManagement,
    icon: WarningIcon,
  },
  {
    label: "Settings",
    href: Routes.bankSettings,
    icon: GearIcon,
  },
];

export const merchantAdminSidebarData: SidebarItem[] = [
  {
    label: "Dashboard",
    href: Routes.merchantDashboard,
    icon: GridIcon,
  },
  {
    label: "Request Management",
    href: Routes.merchantRequestManagement,
    icon: NotepadIcon,
  },
  {
    label: "Dispute Management",
    href: Routes.merchantDisputeManagement,
    icon: WarningIcon,
  },
  {
    label: "Report & Reconciliation",
    href: Routes.merchantReportAndReconciliation,
    icon: FileTextIcon,
  },
  {
    label: "Settings",
    href: Routes.merchantSettings,
    icon: GearIcon,
  },
];
