"use client";

import Header from "../header/Header";
import {
  SuperAdminSidebar,
  BankAdminSidebar,
  MerchantAdminSidebar,
} from "../sidebar/index";
import { useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useBackButton } from "@/components/contexts/back-button-context";
import { useRouter } from "next/navigation";
import { BackIcon } from "@/assets/icons/dashboardIcons";
import { useAuth } from "@/components/hooks/useAuth";
import { UserRole } from "@/types/roles";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { role, user, isAuthenticated } = useAuth();
  const { theme } = useTheme();

  const { hasBackButton } = useBackButton();
  const router = useRouter();

  const Sidebar = () => {
    switch (role) {
      case UserRole.SUPER_ADMIN:
        return <SuperAdminSidebar />;
      case UserRole.BANK_ADMIN:
        return <BankAdminSidebar />;
      case UserRole.MERCHANT_ADMIN:
        return <MerchantAdminSidebar />;
      default:
        return <SuperAdminSidebar />;
    }
  };

  return (
    <div className="min-h-screen flex text-gray-900">
      <div className="flex fixed z-10">
        {/* Desktop sidebar: always visible on md+ */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* Mobile sidebar: shown when sidebarOpen is true */}
        {sidebarOpen && (
          <>
            {/* backdrop */}
            <div
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
            />
            <div className="stick inset-y-0 left-0 w-64 z-50 md:hidden ">
              <Sidebar />
            </div>
          </>
        )}
      </div>
      <div className="flex flex-col w-full md:pl-70 ">
        <Header toggleSidebar={() => setSidebarOpen((s) => !s)} />
        {/* <Navbar toggleSidebar={() => setSidebarOpen((s) => !s)} /> */}
        {/* Main content area */}
        {hasBackButton && (
          <div className="px-6 py-2 border-b-1 border-input-fill-disabled">
            <button
              className="text-primary-blue-200 cursor-pointer"
              onClick={() => router.back()}
            >
              <BackIcon />
            </button>
          </div>
        )}
        <main className="flex-1 px-6 py-6 text-text-primary bg-surface-secondary">
          {children}
        </main>

        <footer className="border-t border-input-fill-disabled text-center flex w-full justify-center py-4 text-sm text-gray-500">
          <div className="flex items-center gap-3">
            <span>Powered by</span>
            <Image
              src={
                theme === "dark"
                  ? "/brand/interswitch-logo-dark.svg"
                  : "/brand/interswitch-logo.svg"
              }
              alt="Interswitch logo"
              width={100}
              height={40}
            />
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
