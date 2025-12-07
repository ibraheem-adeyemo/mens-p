"use client";

import AvatarImage from "./avatar-image";
import UserDropdown from "./user-dropdown";
import UserInfo from "./user-info";

export default function UserAvatar() {
  return (
    <div className="flex items-center gap-5 cursor-pointer select-none">
      <AvatarImage src={"/images/avatar.png"} size={45} />

      <div className="flex items-center gap-5">
        <UserInfo name={"Oluwaseun"} role={"Super admin"} />
        <UserDropdown />
      </div>
    </div>
  );
}
