// 'use client'

import { Routes } from "@/constants/routes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import sidebarItems from "./sidebar-items";

export type BadgeData = {
  [key: string]: number;
};

const SidebarMenu = ({
  collapsed,
  badgeData = {},
}: {
  collapsed?: boolean;
  badgeData?: BadgeData;
}) => {
  const pathname = usePathname();

  const isActiveMenu = (url: string): boolean => {
    if (pathname === url) return true;
    if (url !== Routes.dashboard && pathname.startsWith(url + "/")) return true;
    return false;
  };

  return (
    <nav
      role="navigation"
      className={`flex h-full flex-col justify-between ${collapsed ? "flex w-[6rem] items-center" : "max-w-[320px]"}`}
    >
      <ul className="space-y-2">
        {sidebarItems.map((item) => {
          const isActive = isActiveMenu(item.url);
          const count = badgeData[item.url] ?? item.badgeCount ?? 0;

          return (
            <li
              key={`${item.url}`}
              className={`font-averta rounded-lg px-3 py-2 ${isActive ? "bg-active-blue-100 text-active-blue-400 border-active-blue-400 border font-semibold" : "text-text-secondary bg-transparent"}`}
            >
              <Link
                href={item.url}
                className="flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 flex-shrink-0 text-center ${isActive ? "text-active-blue-400" : "text-neutral-700"}`}
                  >
                    {item.icon}
                  </span>
                  {!collapsed && (
                    <p
                      className={`whitespace-nowrap ${isActive ? "text-active-blue-400" : ""}`}
                    >
                      {item.title}
                    </p>
                  )}
                </div>

                {count > 0 && (
                  <span
                    className={`${isActive ? "border-active-blue-400 text-active-blue-400" : "border-text-secondary text-text-secondary"} ml-2 flex h-4 w-5 items-center justify-center self-auto rounded-[3px] border text-xs font-bold ${collapsed && "hidden"}`}
                  >
                    {count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default SidebarMenu;
