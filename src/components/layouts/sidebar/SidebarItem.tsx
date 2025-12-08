// src/components/layout/Sidebar/SidebarItem.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { SidebarItem as SidebarItemType } from "./sidebar.data";
import SidebarSubmenu from "./SidebarSubMenu";
import { FaAngleDown, FaAngleUp } from "react-icons/fa6";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const SidebarItem = ({ item }: { item: SidebarItemType }) => {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;

  const pathname = usePathname();

  const isActive = item.href && pathname === item.href;
  return (
    <li className="relative">
      <button
        onClick={() => item.submenu && setOpen(!open)}
        className={clsx(
          "flex items-center w-full text-left px-2 py-3 my-2 rounded-lg transition cursor-pointer border-2",
          isActive
            ? "bg-[var(--active-blue-100)] text-[var(--active-blue-400)] border-[var(--active-blue-400)]"
            : "text-text-secondary border-transparent hover:text-[var(--active-blue-400)] hover:bg-[var(--active-blue-100)]",
        )}
      >
        <Icon className="mr-3 text-lg" />
        {item.href ? (
          <Link href={item.href} className="flex-1 font-medium">
            {item.label}
          </Link>
        ) : (
          <span className="flex-1 text-text-primary font-medium">
            {item.label}
          </span>
        )}
        {item.submenu && (
          <span className="ml-auto text-sm hover:text-white">
            {open ? <FaAngleDown /> : <FaAngleUp />}
          </span>
        )}
      </button>

      {item.submenu && open && <SidebarSubmenu submenu={item.submenu} />}
    </li>
  );
};

export default SidebarItem;
