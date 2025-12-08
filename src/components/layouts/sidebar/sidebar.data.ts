// src/components/layout/Sidebar/sidebar.data.ts

import {
  BuildingIcon,
  GearIcon,
  GridIcon,
  IdCardIcon,
  WarningIcon,
  UserIcon,
} from "@/assets/icons/dashboardIcons";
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

export const sidebarData: SidebarItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: GridIcon,
  },
  {
    label: "Banks",
    href: "/banks",
    icon: BuildingIcon,
  },
  {
    label: "Merchants",
    href: "/merchants",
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
    href: "/dispute",
    icon: WarningIcon,
  },
  {
    label: "Users",
    href: "/users",
    icon: UserIcon,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: GearIcon,
  },
];
