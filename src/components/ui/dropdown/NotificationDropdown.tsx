"use client";

import Dropdown from "./Dropdown";
import DropdownItem from "./DropdownItem";
import { BellIcon } from "@/assets/icons/dashboardIcons";

const NotificationDropdown = () => {
  return (
    <Dropdown
      trigger={
        <span
          className="relative text-gray-600 dark:text-gray-300 hover:text-primary"
          aria-label="Notifications"
        >
          <BellIcon className="w-8 h-7 pt-1" />
          {/* <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            2
          </span> */}
        </span>
      }
    >
      <DropdownItem href="/notifications/1">Payment successful</DropdownItem>
      <DropdownItem href="/notifications/2">Server rebooted</DropdownItem>
      <DropdownItem href="/notifications">View all</DropdownItem>
    </Dropdown>
  );
};

export default NotificationDropdown;
