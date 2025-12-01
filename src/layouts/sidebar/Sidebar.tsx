// src/components/layout/Sidebar/Sidebar.tsx
"use client";

import { sidebarData } from "./sidebar.data";
import SidebarItem from "./SidebarItem";
import SidebarLogo from "./SidebarLogo";

const Sidebar = () => {
  return (
    <aside className="w-70 bg-neutral-bg stick text-text-primary h-screen border-r border-input-fill-disabled left-0 top-0 flex flex-col">
      <SidebarLogo />

      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {sidebarData.map((item, i) => (
            <SidebarItem key={i} item={item} />
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
