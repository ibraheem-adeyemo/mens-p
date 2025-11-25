import React from "react";
import UserAvatar from "../general/avatar/user-avatar";
import { HamburgerIcon } from "@/assets/icons/header-icons";

const MobileHeader = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <header className="bg-surface-primary font-averta fixed top-0 right-0 left-0 z-10 flex justify-between px-4 py-3 lg:hidden">
      <div className="m-0 flex items-center gap-2 p-0">
        <UserAvatar />
        <span className="text-text-primary">Hello, Omotayo</span>
      </div>
      <button
        type="button"
        className="text-text-primary m-0 p-0"
        onClick={toggleSidebar}
      >
        <span className="sr-only">toggle sidebar</span>
        <HamburgerIcon />
      </button>
    </header>
  );
};

export default MobileHeader;
