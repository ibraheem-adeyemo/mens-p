import { UserRole } from "@/types/roles";

/**
 * Formats the user role enum to a human-readable display name
 */
export const formatRoleDisplay = (role: UserRole): string => {
  const roleMap: Record<UserRole, string> = {
    [UserRole.SUPER_ADMIN]: "Super Admin",
    [UserRole.BANK_ADMIN]: "Bank Admin",
    [UserRole.MERCHANT_ADMIN]: "Merchant Admin",
  };

  return roleMap[role] || "User";
};

/**
 * Gets the first name from a full name
 */
export const getFirstName = (fullName: string): string => {
  return fullName.split(" ")[0] || fullName;
};

/**
 * Gets user initials for avatar fallback
 */
export const getUserInitials = (fullName: string): string => {
  const names = fullName.trim().split(" ");
  if (names.length === 1) {
    return names[0].substring(0, 2).toUpperCase();
  }
  return (names[0][0] + names[names.length - 1][0]).toUpperCase();
};

/**
 * Checks if user has a specific permission
 */
export const hasPermission = (
  userPermissions: string[],
  permission: string
): boolean => {
  return userPermissions.includes(permission);
};

/**
 * Checks if user has any of the specified permissions
 */
export const hasAnyPermission = (
  userPermissions: string[],
  permissions: string[]
): boolean => {
  return permissions.some((permission) =>
    userPermissions.includes(permission)
  );
};

/**
 * Checks if user has all of the specified permissions
 */
export const hasAllPermissions = (
  userPermissions: string[],
  permissions: string[]
): boolean => {
  return permissions.every((permission) =>
    userPermissions.includes(permission)
  );
};
