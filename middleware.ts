// middleware.ts (root)
import { ROLE_LOGIN_PATH } from "@/lib/auth/roleRoutes";
import { UserRole } from "@/types/roles";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Temporarily disabled during UI development - will be re-enabled for API integration
const _ROLE_ROOT: Record<UserRole, string> = {
  SUPER_ADMIN: "/isw",
  BANK_ADMIN: "/bank",
  MERCHANT_ADMIN: "/merchant",
};

// Map portal paths to their respective login pages
const _PORTAL_TO_LOGIN: Record<string, string> = {
  "/isw": ROLE_LOGIN_PATH.SUPER_ADMIN,
  "/bank": ROLE_LOGIN_PATH.BANK_ADMIN,
  "/merchant": ROLE_LOGIN_PATH.MERCHANT_ADMIN,
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public and internal routes
  if (
    pathname === "/" ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api")
  ) {
    return NextResponse.next();
  }

  // TODO: Re-enable when implementing authentication/API integration
  // Authentication is currently disabled to allow UI development

  // Determine which portal is being accessed
  // const portalRoot = getPortalRoot(pathname);

  // Read cookies (Edge-safe)
  // const token = request.cookies.get("pl_token")?.value;
  // const userCookie = request.cookies.get("pl_user")?.value;

  // If not authenticated, redirect to role-specific login based on portal
  // if (!token || !userCookie) {
  //   const loginPath = portalRoot
  //     ? PORTAL_TO_LOGIN[portalRoot]
  //     : "/auth/isw/login"; // Default to ISW login
  //   return redirect(loginPath, request);
  // }

  // Parse user role
  // let role: UserRole;
  // try {
  //   const user = JSON.parse(userCookie);
  //   role = user.role;
  // } catch {
  //   // If cookie is corrupted, redirect to appropriate login
  //   const loginPath = portalRoot
  //     ? PORTAL_TO_LOGIN[portalRoot]
  //     : "/auth/isw/login";
  //   return redirect(loginPath, request);
  // }

  // Enforce portal isolation - users can only access their assigned portal
  // const allowedRoot = ROLE_ROOT[role];

  // if (portalRoot && portalRoot !== allowedRoot) {
  //   // User is trying to access a portal they don't have access to
  //   // Redirect them to their correct portal
  //   return redirect(allowedRoot + "/dashboard", request);
  // }

  return NextResponse.next();
}

// Helper function to determine which portal is being accessed
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function _getPortalRoot(pathname: string): string | null {
  if (pathname.startsWith("/isw")) return "/isw";
  if (pathname.startsWith("/bank")) return "/bank";
  if (pathname.startsWith("/merchant")) return "/merchant";
  return null;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function _redirect(path: string, request: NextRequest) {
  return NextResponse.redirect(new URL(path, request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
