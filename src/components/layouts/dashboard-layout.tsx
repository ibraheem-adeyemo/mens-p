"use client";

import { usePathname } from "next/navigation";
import React, { ReactNode, useEffect, useState } from "react";
import DesktopHeader from "../header/desktop-header";
import MobileHeader from "../header/mobile-header";
import MobileSidebar from "../sidebar/mobile-sidebar";
import Sidebar from "../sidebar/desktop-sidebar";
import { DashboardProvider } from "@/contexts/dashboard-context";
import { useInactivity } from "@/hooks/useInactivity";
import ConfirmationModal from "../general/modals/confirmation-modal";
import useLogout from "@/hooks/useLogout";
import useDashboard from "@/hooks/useDashboard";

const isHome = /^\/dashboard\/?$/;

const returnHeading = (path: string) => {
  if (isHome.test(path)) {
    return { heading: "Dashboard", backLink: null };
  } else {
    const segments = path.split("/").filter(Boolean);
    const dashboardIndex = segments.indexOf("dashboard");
    const nextSegment = segments[dashboardIndex + 1] || "";

    const heading = nextSegment.replace(/-/g, " ");
    const displayHeading = heading === "bvn" ? heading.toUpperCase() : heading;

    const backLink =
      segments.length > dashboardIndex + 2
        ? `/dashboard/${segments.slice(dashboardIndex + 1, segments.length - 1).join("/")}`
        : null;

    return { heading: displayHeading, backLink };
  }
};

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const { heading } = returnHeading(pathname);
  const { refetchDashboardData, dashboardData } = useDashboard();
  const [isSidebarOpen, setisSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const toggleSidebar = () => setCollapsed((prev) => !prev);

  const { showWarning, setShowWarning } = useInactivity({});
  const { logout } = useLogout();

  const handleInactivityClose = () => {
    setShowWarning(false);
    logout();
  };

  const toggleMobileSidebar = () => {
    setisSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    refetchDashboardData();
  }, []);

  if (dashboardData.isFetching)
    return (
      <div className="bg-opacity-80 fixed inset-0 z-50 flex items-center justify-center bg-white">
        <div className="border-primary-500 h-12 w-12 animate-spin rounded-full border-4 border-t-transparent"></div>
      </div>
    );

  return (
    <DashboardProvider>
      <div className="flex min-h-screen w-full overflow-hidden">
        <Sidebar collapsed={collapsed} toggleSidebar={toggleSidebar} />
        {isSidebarOpen && (
          <MobileSidebar
            isSidebarOpen={isSidebarOpen}
            toggleSidebar={toggleMobileSidebar}
          />
        )}
        <div
          className={`relative w-full flex-1 transition-all duration-300 ${
            collapsed
              ? "lg:ml-[6rem] lg:max-w-[calc(100%-6rem)]"
              : "lg:ml-[min(23%,350px)]"
          }`}
        >
          <DesktopHeader heading={heading} collapsed={collapsed} />
          <MobileHeader toggleSidebar={toggleMobileSidebar} />
          <div className="bg-surface-secondary font-averta text-text-primary h-full w-full overflow-auto px-6 pt-20 pb-8 lg:mt-16 lg:py-8">
            {children}

            <ConfirmationModal
              open={showWarning}
              handleClose={() => setShowWarning(false)}
              onCancel={() => handleInactivityClose()} // let user dismiss
              title="Inactivity Warning"
              message="You’ve been inactive for 1 minute. If you remain inactive, you will be logged out in 2 minutes."
              confirmText="Stay Logged In"
              cancelText="Logout Now"
              onConfirm={() => setShowWarning(false)} // activity resumes
            />
          </div>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default DashboardLayout;
