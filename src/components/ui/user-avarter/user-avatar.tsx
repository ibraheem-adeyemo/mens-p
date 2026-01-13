"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import AvatarImage from "./avatar-image";
import UserDropdown from "./user-dropdown";
import UserInfo from "./user-info";
import { formatRoleDisplay } from "@/utils/user.utils";

export default function UserAvatar() {
  // Get user data from Redux store
  const user = useSelector((state: RootState) => state.auth.user);

  // Default values if user is not authenticated
  const avatarUrl = user?.avatar || "/images/avatar.png";
  const userName = user?.name || "Guest"; //? getFirstName(user.name) : "Guest";
  const userRole = user?.role ? formatRoleDisplay(user.role) : "User";

  return (
    <div className="flex items-center gap-5 cursor-pointer select-none">
      <AvatarImage src={avatarUrl} size={45} />

      <div className="flex items-center gap-5">
        <UserInfo name={userName} role={userRole} />
        <UserDropdown />
      </div>
    </div>
  );
}
