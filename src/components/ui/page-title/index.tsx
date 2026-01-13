"use client";

import { usePathname } from "next/navigation";
import { getPageTitle } from "@/utils/page-title.utils";

export default function PageTitle() {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  return (
    <div className="flex items-center">
      <h1 className="text-xl font-semibold text-text-primary">{pageTitle}</h1>
    </div>
  );
}
