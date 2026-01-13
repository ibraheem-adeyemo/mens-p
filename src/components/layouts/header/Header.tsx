"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import NotificationDropdown from "@/components/ui/dropdown/NotificationDropdown";
import UserAvatar from "@/components/ui/user-avarter/user-avatar";
import ThemeToggle from "@/components/ui/theme-toggle";
import PageTitle from "@/components/ui/page-title";

const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <header className="flex bg-neutral-bg border-b-1 border-input-fill-disabled h-[5rem] py-auto">
      <div className="flex items-center w-full justify-between px-4 py-2 md:px-6">
        {/* Left section */}
        <div>
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            onClick={toggleSidebar}
          >
            <Menu className="h-6 w-6 text-gray-700" />
          </button>
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="hidden">
              <Link href="/" className="flex items-center gap-2">
                <Image
                  src="/images/demo-logo.svg"
                  alt="Logo"
                  width={32}
                  height={32}
                  priority
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Middle section - Dynamic Page Title */}
        <div className="hidden w-[max(40rem,60%)] md:flex">
          <PageTitle />
        </div>

        {/* Right section */}
        <div className="flex items-center justify-end flex-1 gap-4 pr-8">
          {/* Theme toggle */}
          {/* <ThemeToggle /> */}

          {/* Placeholder for dropdowns */}
          {/* <BrowseDropdown />
          <MessageDropdown /> */}
          <ThemeToggle />
          <NotificationDropdown />
          <UserAvatar />
          {/* <UserMenuDropdown /> */}
        </div>
      </div>
    </header>
  );
};

export default Header;
