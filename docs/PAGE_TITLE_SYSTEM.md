# Dynamic Page Title System

## Overview

The PayLens Portal includes a dynamic page title system that automatically displays the current page name in the application header. The system uses Next.js routing to detect the current page and displays a human-readable title.

## Table of Contents

- [Architecture](#architecture)
- [Files Structure](#files-structure)
- [Implementation Details](#implementation-details)
- [Usage Guide](#usage-guide)
- [Adding New Pages](#adding-new-pages)
- [Customization](#customization)
- [Troubleshooting](#troubleshooting)

---

## Architecture

### System Flow

```
User navigates to route
        ↓
usePathname() hook detects route change
        ↓
getPageTitle() function looks up route
        ↓
PAGE_TITLES mapping returns title
        ↓
PageTitle component re-renders
        ↓
Header displays updated page name
```

### Key Components

1. **PAGE_TITLES** - Central mapping object for all routes
2. **PageTitle Component** - React component that displays the current page title
3. **Utility Functions** - Helper functions for title resolution and breadcrumb generation
4. **Breadcrumb Component** - Optional navigation breadcrumb display

---

## Files Structure

### Core Files

```
src/
├── utils/
│   └── page-title.utils.ts          # Title mapping and utility functions
├── components/
│   ├── ui/
│   │   └── page-title/
│   │       ├── index.tsx             # Main PageTitle component
│   │       └── breadcrumb.tsx        # Optional Breadcrumb component
│   └── layouts/
│       └── header/
│           └── Header.tsx            # Header component (uses PageTitle)
```

---

## Implementation Details

### 1. Page Title Utilities (`src/utils/page-title.utils.ts`)

#### PAGE_TITLES Object

Maps route paths to human-readable page titles:

```typescript
export const PAGE_TITLES: Record<string, string> = {
  // ISW (Super Admin) routes
  [Routes.iswDashboard]: "Dashboard",
  [Routes.iswBanks]: "Banks",
  [Routes.iswMerchants]: "Merchants",
  [Routes.iswDispute]: "Dispute Management",
  [Routes.iswUsers]: "User Management",
  [Routes.iswSettings]: "Settings",

  // Bank Admin routes
  [Routes.bankDashboard]: "Dashboard",
  [Routes.bankDisputesManagement]: "Disputes Management",
  [Routes.bankMerchantDirectory]: "Merchant Directory",
  [Routes.bankRequestManagement]: "Request Management",
  [Routes.bankSettings]: "Settings",

  // Merchant Admin routes
  [Routes.merchantDashboard]: "Dashboard",
  [Routes.merchantReportAndReconciliation]: "Reports & Reconciliation",
  [Routes.merchantDisputeManagement]: "Dispute Management",
  [Routes.merchantRequestManagement]: "Request Management",
  [Routes.merchantSettings]: "Settings",
};
```

#### getPageTitle() Function

**Purpose**: Returns the page title for a given pathname

**Signature**:
```typescript
getPageTitle(pathname: string): string
```

**Logic**:
1. Checks for exact match in `PAGE_TITLES`
2. Handles dynamic routes (e.g., `/isw/banks/[bankId]`)
3. Falls back to converting URL segments to Title Case

**Example Usage**:
```typescript
const title = getPageTitle("/merchant/request-management");
// Returns: "Request Management"
```

#### getBreadcrumbs() Function

**Purpose**: Generates breadcrumb navigation items for a pathname

**Signature**:
```typescript
getBreadcrumbs(pathname: string): Array<{ label: string; href: string }>
```

**Returns**: Array of breadcrumb objects with label and href

**Example**:
```typescript
const breadcrumbs = getBreadcrumbs("/merchant/request-management");
// Returns: [
//   { label: "Merchant", href: "/merchant" },
//   { label: "Request Management", href: "/merchant/request-management" }
// ]
```

---

### 2. PageTitle Component (`src/components/ui/page-title/index.tsx`)

#### Component Overview

A client-side React component that automatically displays the current page title.

#### Implementation

```typescript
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
```

#### Features

- ✅ Automatic updates on route change
- ✅ Theme-aware styling (light/dark mode)
- ✅ Type-safe with TypeScript
- ✅ No props required (fully autonomous)

---

### 3. Breadcrumb Component (`src/components/ui/page-title/breadcrumb.tsx`)

#### Component Overview

Optional component for displaying navigation breadcrumbs instead of a simple page title.

#### Implementation

```typescript
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getBreadcrumbs } from "@/utils/page-title.utils";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb() {
  const pathname = usePathname();
  const breadcrumbs = getBreadcrumbs(pathname);

  if (breadcrumbs.length === 0) return null;

  return (
    <nav className="flex items-center space-x-2 text-sm">
      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1;

        return (
          <div key={item.href} className="flex items-center">
            {index > 0 && (
              <ChevronRight className="h-4 w-4 text-text-secondary mx-1" />
            )}
            {isLast ? (
              <span className="font-medium text-text-primary">
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
```

#### Features

- ✅ Clickable navigation links (except last item)
- ✅ Chevron separators between items
- ✅ Hover effects on links
- ✅ Theme-aware styling

---

### 4. Header Integration (`src/components/layouts/header/Header.tsx`)

#### Usage in Header

```typescript
import PageTitle from "@/components/ui/page-title";

const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <header className="flex bg-neutral-bg border-b-1 border-input-fill-disabled h-[5rem] py-auto">
      <div className="flex items-center w-full justify-between px-4 py-2 md:px-6">
        {/* Left section - Mobile menu toggle */}
        <div>{/* ... */}</div>

        {/* Middle section - Dynamic Page Title */}
        <div className="hidden w-[max(40rem,60%)] md:flex">
          <PageTitle />
        </div>

        {/* Right section - User menu, notifications */}
        <div>{/* ... */}</div>
      </div>
    </header>
  );
};
```

---

## Usage Guide

### Basic Usage

The PageTitle component works automatically once integrated into the Header. No additional configuration is needed.

```typescript
// In any page component - no imports needed
// The header will automatically display the correct title
export default function RequestManagementPage() {
  return <div>Content here</div>;
}
```

### Switching to Breadcrumbs

To use breadcrumbs instead of a simple title:

```typescript
// In src/components/layouts/header/Header.tsx

// Change from:
import PageTitle from "@/components/ui/page-title";
<PageTitle />

// To:
import Breadcrumb from "@/components/ui/page-title/breadcrumb";
<Breadcrumb />
```

---

## Adding New Pages

### Step 1: Add Route to Routes Enum

```typescript
// src/constants/routes.ts
export enum Routes {
  // ... existing routes
  merchantNewFeature = "/merchant/new-feature",
}
```

### Step 2: Add Page Title Mapping

```typescript
// src/utils/page-title.utils.ts
export const PAGE_TITLES: Record<string, string> = {
  // ... existing mappings
  [Routes.merchantNewFeature]: "New Feature",
};
```

### Step 3: Create the Page

```typescript
// src/app/merchant/new-feature/page.tsx
export default function NewFeaturePage() {
  return <div>Your page content</div>;
}
```

That's it! The header will automatically display "New Feature" when users navigate to `/merchant/new-feature`.

---

## Page Title Mappings Reference

### ISW (Super Admin) Pages

| Route | Display Title |
|-------|--------------|
| `/isw/dashboard` | Dashboard |
| `/isw/banks` | Banks |
| `/isw/merchants` | Merchants |
| `/isw/dispute` | Dispute Management |
| `/isw/users` | User Management |
| `/isw/settings` | Settings |

### Bank Admin Pages

| Route | Display Title |
|-------|--------------|
| `/bank/dashboard` | Dashboard |
| `/bank/disputes-management` | Disputes Management |
| `/bank/merchant-directory` | Merchant Directory |
| `/bank/request-management` | Request Management |
| `/bank/settings` | Settings |

### Merchant Admin Pages

| Route | Display Title |
|-------|--------------|
| `/merchant/dashboard` | Dashboard |
| `/merchant/report-and-reconciliation` | Reports & Reconciliation |
| `/merchant/dispute-management` | Dispute Management |
| `/merchant/request-management` | Request Management |
| `/merchant/settings` | Settings |

### Dynamic Routes

| Route Pattern | Display Title |
|---------------|--------------|
| `/isw/banks/[bankId]` | Bank Details |
| `/isw/merchants/[merchantID]` | Merchant Details |

---

## Customization

### Changing Title Styling

To customize the title appearance, edit the component:

```typescript
// src/components/ui/page-title/index.tsx
<h1 className="text-2xl font-bold text-blue-600">{pageTitle}</h1>
//           ↑ Change size, weight, color, etc.
```

### Adding Icons to Titles

```typescript
import { FileText } from "lucide-react";

export default function PageTitle() {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  return (
    <div className="flex items-center gap-2">
      <FileText className="h-5 w-5 text-text-secondary" />
      <h1 className="text-xl font-semibold text-text-primary">{pageTitle}</h1>
    </div>
  );
}
```

### Custom Fallback Titles

To customize the fallback title generation:

```typescript
// src/utils/page-title.utils.ts
export const getPageTitle = (pathname: string): string => {
  if (PAGE_TITLES[pathname]) {
    return PAGE_TITLES[pathname];
  }

  // Custom fallback logic
  if (pathname.startsWith("/admin/")) {
    return "Admin Portal";
  }

  // Default fallback
  const segments = pathname.split("/").filter(Boolean);
  // ... rest of fallback logic
};
```

---

## Troubleshooting

### Issue: Title Not Updating

**Problem**: Page title doesn't change when navigating

**Solution**:
1. Ensure you're using Next.js `<Link>` component for navigation
2. Check that the route exists in `PAGE_TITLES`
3. Verify `"use client"` directive is present in PageTitle component

### Issue: Title Shows URL Instead of Name

**Problem**: Title displays "request-management" instead of "Request Management"

**Solution**:
Add the route to `PAGE_TITLES`:

```typescript
[Routes.merchantRequestManagement]: "Request Management",
```

### Issue: Dynamic Route Shows Wrong Title

**Problem**: Bank detail page shows generic "Banks" instead of "Bank Details"

**Solution**:
Add dynamic route handling in `getPageTitle()`:

```typescript
if (pathname.startsWith("/isw/banks/") && pathname !== "/isw/banks") {
  return "Bank Details";
}
```

### Issue: Breadcrumb Not Showing

**Problem**: Breadcrumb component renders but nothing appears

**Solution**:
Check if `getBreadcrumbs()` returns an empty array. Add the parent route to `PAGE_TITLES`:

```typescript
"/merchant": "Merchant Portal",
```

---

## Best Practices

### 1. Consistent Naming

Use consistent title formats across similar pages:
- ✅ "Request Management", "Dispute Management"
- ❌ "Manage Requests", "Disputes"

### 2. Keep Titles Concise

Use short, clear titles:
- ✅ "Dashboard"
- ❌ "Main Dashboard Overview Page"

### 3. Update Routes Enum First

Always add routes to the `Routes` enum before using them:

```typescript
// ✅ Good
[Routes.newPage]: "New Page Title"

// ❌ Bad
"/merchant/new-page": "New Page Title"
```

### 4. Test Dynamic Routes

Always test dynamic routes to ensure correct title display:

```typescript
// Test these patterns:
/isw/banks/123
/isw/merchants/456
/merchant/requests/789
```

---

## Technical Details

### Dependencies

- **Next.js**: Uses `usePathname()` hook from `next/navigation`
- **React**: Client-side component with hooks
- **TypeScript**: Full type safety
- **Lucide Icons**: For breadcrumb chevron icons

### Performance

- ✅ Minimal re-renders (only on route change)
- ✅ No API calls required
- ✅ Lightweight bundle size
- ✅ SSR compatible (with `"use client"` directive)

### Browser Support

Works on all modern browsers that support:
- ES6+ JavaScript
- CSS Grid/Flexbox
- React 18+
- Next.js 13+ App Router

---

## Future Enhancements

Potential improvements for the page title system:

1. **Page Metadata Integration**: Sync with Next.js metadata API
2. **Analytics Tracking**: Track page views with titles
3. **Search Integration**: Use titles for site search
4. **Custom Title Components**: Allow per-page custom title components
5. **Animation**: Add fade/slide transitions on title change
6. **Multi-language Support**: Add i18n support for titles

---

## Related Documentation

- [Next.js Routing](https://nextjs.org/docs/app/building-your-application/routing)
- [React Hooks](https://react.dev/reference/react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Routes Configuration](../src/constants/routes.ts)

---

## Support

For questions or issues with the page title system:

1. Check this documentation
2. Review the [Troubleshooting](#troubleshooting) section
3. Examine the source code in `src/utils/page-title.utils.ts`
4. Contact the development team

---

**Last Updated**: January 2026
**Version**: 1.0.0
