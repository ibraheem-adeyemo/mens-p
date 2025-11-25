"use client";

import React from "react";
import SidebarMenu, { BadgeData } from "./sidebar-menu";

import {
  InterswitchDark,
  InterswitchIcon,
  InterswitchLight,
} from "../../../public/brand";
import { useCompanyLogo } from "@/hooks/settings/useCompanyLogo";
import { Routes } from "@/constants/routes";
import { useDashboardData } from "@/contexts/dashboard-context";
import { SidebarToggleIcon } from "@/assets/icons/sidebar-icons";
const Sidebar = ({
  collapsed,
  toggleSidebar,
}: {
  collapsed?: boolean;
  toggleSidebar?: () => void;
}) => {
  const { isLoading, data } = useCompanyLogo();
  const { data: dashboardData } = useDashboardData();
  const pendingRequests = dashboardData?.requestSummary?.totalPendingRequests;
  const badgeData = {
    [Routes.requests]: pendingRequests || 0,
  };

  return (
    <div
      data-testid="sidebar-container"
      className={`border-button-outline-stroke-active bg-surface-primary fixed top-0 left-0 z-40 h-screen overflow-hidden border-r pb-6 transition-all duration-300 lg:block ${
        collapsed ? "w-[6rem]" : "w-[23%] max-w-[350px]"
      }`}
    >
      <div
        className={`border-button-outline-stroke-active flex items-center justify-between border-b px-8 py-4.5`}
      >
        {collapsed ? (
          <InterswitchIcon data-testid="interswitch-icon" />
        ) : (
          <div className="logo-container">
            {isLoading ? (
              <div className="h-8 w-24 animate-pulse bg-gray-200" />
            ) : data?.data ? (
              <img
                src={`data:image/png;base64,${data?.data}`}
                alt="Company Logo"
                data-testid="company-logo"
                className="h-8 w-auto object-contain"
              />
            ) : (
              <>
                <InterswitchDark
                  alt="Interswitch Dark Logo"
                  data-testid="interswitch-dark-logo"
                  className="dark-logo"
                />
                <InterswitchLight
                  alt="Interswitch Logo"
                  data-testid="interswitch-logo"
                  className="light-logo"
                />
              </>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        className={`flex w-full cursor-pointer rounded p-1 text-neutral-700 ${collapsed ? "items-center justify-center p-2" : "items-center justify-end"}`}
        onClick={toggleSidebar}
      >
        <span className="sr-only">toggle sidebar</span>
        <SidebarToggleIcon data-testid="sidebar-toggle-icon" />
      </button>

      <div
        className={`mt-8 h-[calc(100%-6rem)] ${collapsed ? "" : "px-3 xl:px-6"}`}
      >
        <SidebarMenu
          data-testid="sidebar-menu"
          data-collapsed={collapsed ? "true" : "false"}
          collapsed={collapsed}
          badgeData={badgeData}
        />
      </div>
    </div>
  );
};

export default Sidebar;
