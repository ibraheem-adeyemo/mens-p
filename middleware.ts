// middleware.ts (root)
import { UserRole } from "@/types/roles";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ROLE_ROOT: Record<UserRole, string> = {
  SUPER_ADMIN: "/isw",
  BANK_ADMIN: "/bank",
  MERCHANT_ADMIN: "/merchant",
};

const ROLE_LOGIN: Record<UserRole, string> = {
  SUPER_ADMIN: "/auth/isw/login",
  BANK_ADMIN: "/auth/bank/login",
  MERCHANT_ADMIN: "/auth/merchant/login",
};

// Map portal paths to their respective login pages
const PORTAL_TO_LOGIN: Record<string, string> = {
  "/isw": "/auth/isw/login",
  "/bank": "/auth/bank/login",
  "/merchant": "/auth/merchant/login",
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  console.log(pathname, "====midle");

  // 1. Allow public and internal routes
  if (
    pathname === "/" ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api")
  ) {
    return NextResponse.next();
  }

  // 2. Determine which portal is being accessed
  const portalRoot = getPortalRoot(pathname);

  // 3. Read cookies (Edge-safe)
  const token = request.cookies.get("pl_token")?.value;
  const userCookie = request.cookies.get("pl_user")?.value;

  // 4. If not authenticated, redirect to role-specific login based on portal
  if (!token || !userCookie) {
    const loginPath = portalRoot
      ? PORTAL_TO_LOGIN[portalRoot]
      : "/auth/isw/login"; // Default to ISW login
    return redirect(loginPath, request);
  }

  // 5. Parse user role
  let role: UserRole;
  try {
    const user = JSON.parse(userCookie);
    role = user.role;
  } catch {
    // If cookie is corrupted, redirect to appropriate login
    const loginPath = portalRoot
      ? PORTAL_TO_LOGIN[portalRoot]
      : "/auth/isw/login";
    return redirect(loginPath, request);
  }

  // 6. Enforce portal isolation - users can only access their assigned portal
  const allowedRoot = ROLE_ROOT[role];

  if (portalRoot && portalRoot !== allowedRoot) {
    // User is trying to access a portal they don't have access to
    // Redirect them to their correct portal
    return redirect(allowedRoot + "/dashboard", request);
  }

  return NextResponse.next();
}

// Helper function to determine which portal is being accessed
function getPortalRoot(pathname: string): string | null {
  if (pathname.startsWith("/isw")) return "/isw";
  if (pathname.startsWith("/bank")) return "/bank";
  if (pathname.startsWith("/merchant")) return "/merchant";
  return null;
}

function redirect(path: string, request: NextRequest) {
  return NextResponse.redirect(new URL(path, request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
