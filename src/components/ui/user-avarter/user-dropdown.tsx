"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "@/assets/icons/dashboardIcons";
import { UserIcon2 } from "@/assets/icons/headingsIcons";
import { LogoutIcon } from "@/assets/icons/sidebar-icons";

export default function UserDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={() => setOpen((prev) => !prev)}>
        <ChevronDown />
      </button>

      {open && (
        <div className="absolute top-10 mt-2 right-0 w-[200px] text-text-secondary bg-white shadow-lg rounded-md p-2 z-20">
          <Link
            href="/profile"
            className="block px-4 py-2 hover:border text-sm hover:text-[var(--active-blue-400)] hover:bg-[var(--active-blue-100)] border-[var(--active-blue-400)] rounded-md"
          >
            <span className="flex gap-3">
              <UserIcon2 />
              <p className="font-bold">My Profile</p>
            </span>
          </Link>

          <button
            className="w-full text-left px-4 py-2 text-sm hover:border hover:text-[var(--active-blue-400)] hover:bg-[var(--active-blue-100)] hover:border-[var(--active-blue-400)] rounded-md"
            onClick={() => {
              console.log("logout clicked");
            }}
          >
            <span className="flex gap-3">
              <LogoutIcon />
              <p className="font-bold">Logout</p>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
