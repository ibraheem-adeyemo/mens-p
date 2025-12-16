// src/components/layout/Sidebar/Sidebar.tsx
"use client";

import {
  superAdminSidebarData,
  bankAdminSidebarData,
  merchantAdminSidebarData,
} from "./sidebar.data";
import SidebarItem from "./SidebarItem";
import SidebarLogo from "./SidebarLogo";

export const SuperAdminSidebar = () => {
  return (
    <aside className="w-70 bg-neutral-bg stick text-text-primary h-screen border-r border-input-fill-disabled left-0 top-0 flex flex-col">
      <SidebarLogo
        logoUrl="/images/logos/demo-logo.svg"
        logoAlt="Super admin logo"
      />

      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {superAdminSidebarData.map((item, i) => (
            <SidebarItem key={i} item={item} />
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export const BankAdminSidebar = () => {
  return (
    <aside className="w-70 bg-neutral-bg stick text-text-primary h-screen border-r border-input-fill-disabled left-0 top-0 flex flex-col">
      <SidebarLogo
        logoUrl="/images/logos/demo-logo.svg"
        logoAlt="bank admin logo"
      />

      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {bankAdminSidebarData.map((item, i) => (
            <SidebarItem key={i} item={item} />
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export const MerchantAdminSidebar = () => {
  return (
    <aside className="w-70 bg-neutral-bg stick text-text-primary h-screen border-r border-input-fill-disabled left-0 top-0 flex flex-col">
      <SidebarLogo
        logoUrl="/images/logos/demo-logo.svg"
        logoAlt="merchant admin logo"
      />

      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {merchantAdminSidebarData.map((item, i) => (
            <SidebarItem key={i} item={item} />
          ))}
        </ul>
      </nav>
    </aside>
  );
};
