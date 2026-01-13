# Authentication & User Avatar Integration Guide

This guide explains how the user avatar component dynamically displays data from the Redux store and how to integrate it with the backend API after authentication.

## Current Implementation

### 1. UserAvatar Component

**Location**: `src/components/ui/user-avarter/user-avatar.tsx`

The `UserAvatar` component has been refactored to:
- Pull user data dynamically from the Redux store
- Display user's first name, role, and avatar
- Support all three admin types: ISW (Super Admin), Bank Admin, and Merchant Admin
- Provide fallback values for unauthenticated users

```typescript
// The component automatically reads from Redux
const user = useSelector((state: RootState) => state.auth.user);

// Displays:
// - avatarUrl: user?.avatar || "/images/avatar.png"
// - userName: getFirstName(user?.name) || "Guest"
// - userRole: formatRoleDisplay(user?.role) || "User"
```

### 2. Redux Store Structure

**Location**: `src/redux/slices/auth.slice.ts`

The auth slice manages:
```typescript
interface AuthState {
  user: User | null;           // Current user data
  token: string | null;        // JWT token
  isAuthenticated: boolean;    // Auth status
  isLoading: boolean;          // Loading state
  error: string | null;        // Error messages
}
```

**User Interface**:
```typescript
interface User {
  id: string;
  email: string;
  name: string;              // Full name (e.g., "Adeyemi Oluwaseun")
  role: UserRole;            // SUPER_ADMIN | BANK_ADMIN | MERCHANT_ADMIN
  bankId?: string;           // For bank admins
  merchantId?: string;       // For merchant admins
  permissions: string[];     // User permissions array
  avatar?: string;           // Avatar URL
}
```

### 3. Redux Persistence

**Location**: `src/redux/store.ts`

The auth state is persisted to localStorage:
```typescript
const persistConfig = {
  key: "root",
  storage: storage,
  whitelist: ["auth"], // Auth state survives page refreshes
};
```

### 4. Utility Functions

**Location**: `src/utils/user.utils.ts`

Helper functions for user data formatting:
- `formatRoleDisplay()` - Converts enum to readable text (e.g., "SUPER_ADMIN" → "Super Admin")
- `getFirstName()` - Extracts first name from full name
- `getUserInitials()` - Gets initials for avatar fallback
- `hasPermission()` - Checks user permissions
- `hasAnyPermission()` - Checks if user has any of specified permissions
- `hasAllPermissions()` - Checks if user has all specified permissions

## API Integration Plan

### Step 1: Update Login Flow

When a user logs in, the backend should return user data:

**Example Login Response**:
```json
{
  "user": {
    "id": "USR-ISW-001",
    "email": "admin@interswitch.com",
    "name": "Adeyemi Oluwaseun",
    "role": "SUPER_ADMIN",
    "permissions": [
      "manage_banks",
      "manage_merchants",
      "manage_users"
    ],
    "avatar": "https://api.example.com/avatars/user123.jpg"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "refresh_token_here"
}
```

**In your login handler**:
```typescript
import { loginSuccess } from "@/redux/slices/auth.slice";
import { useDispatch } from "react-redux";

// After successful API login
const response = await fetch('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email, password })
});

const data = await response.json();

// Dispatch to Redux - UserAvatar will automatically update!
dispatch(loginSuccess({
  user: data.user,
  token: data.token
}));
```

### Step 2: Fetch User Profile on App Load

**Location**: Create in `src/app/layout.tsx` or root component

```typescript
"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser, rehydrateAuth } from "@/redux/slices/auth.slice";

export default function RootLayout({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    // First, try to rehydrate from localStorage
    dispatch(rehydrateAuth());

    // Then fetch fresh data from API
    const fetchUserProfile = async () => {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          const response = await fetch("/api/auth/me", {
            headers: {
              "Authorization": `Bearer ${token}`
            }
          });

          if (response.ok) {
            const user = await response.json();
            dispatch(setUser(user));
          }
        } catch (error) {
          console.error("Failed to fetch user profile:", error);
        }
      }
    };

    fetchUserProfile();
  }, [dispatch]);

  return <>{children}</>;
}
```

### Step 3: Update Avatar Upload

**Example Avatar Upload**:
```typescript
const handleAvatarUpload = async (file: File) => {
  const formData = new FormData();
  formData.append("avatar", file);

  const response = await fetch("/api/auth/avatar", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`
    },
    body: formData
  });

  const data = await response.json();

  // Update Redux with new avatar URL
  dispatch(setUser({
    ...user,
    avatar: data.avatarUrl
  }));
};
```

### Step 4: Backend Requirements

Your backend API should provide these endpoints:

1. **POST /api/auth/login** - Returns user + token
2. **GET /api/auth/me** - Returns current user profile
3. **POST /api/auth/avatar** - Upload avatar, returns URL
4. **PATCH /api/auth/profile** - Update user profile
5. **POST /api/auth/logout** - Invalidate token
6. **POST /api/auth/verify-otp** - 2FA verification

**Important**: The user object structure from the backend should match the `User` interface in `src/redux/slices/auth.slice.ts`.

## Current User Data (Mock)

The app currently uses mock data for development:

```typescript
// src/redux/slices/auth.slice.ts
const initialState: AuthState = {
  user: getMockUserByRole(UserRole.MERCHANT_ADMIN),
  token: mockAuthTokens.merchantAdmin,
  isAuthenticated: true,
  isLoading: false,
  error: null,
};
```

**Mock Users Available**:
- **Super Admin** (ISW): Adeyemi Oluwaseun
- **Bank Admin**: Chidinma Okafor
- **Merchant Admin**: Abubakar Ibrahim

## Testing Different User Types

To test different admin types during development:

```typescript
// In src/redux/slices/auth.slice.ts, change the mock user:
const initialState: AuthState = {
  user: getMockUserByRole(UserRole.SUPER_ADMIN),  // or BANK_ADMIN or MERCHANT_ADMIN
  token: mockAuthTokens.superAdmin,
  isAuthenticated: true,
  isLoading: false,
  error: null,
};
```

## Services Setup

**Location**: `src/services/auth.service.ts`

Pre-built service functions for API integration:
- `login(credentials)` - Login user
- `logout()` - Logout user
- `getCurrentUser()` - Fetch current user profile
- `verifyOtp(otp)` - Verify 2FA code
- `updateProfile(updates)` - Update user profile
- `uploadAvatar(file)` - Upload avatar image

## Integration Checklist

When connecting to your backend:

- [ ] Update `NEXT_PUBLIC_API_URL` in `.env` file
- [ ] Implement login flow using `loginSuccess()` action
- [ ] Add profile fetch on app initialization
- [ ] Connect logout to backend and use `logout()` action
- [ ] Implement avatar upload endpoint
- [ ] Test with all three user roles (ISW, Bank, Merchant)
- [ ] Remove mock data from `auth.slice.ts` initial state
- [ ] Add error handling for failed API calls
- [ ] Implement token refresh logic
- [ ] Add loading states during API calls

## How It Works Together

```
┌─────────────────────────────────────────────────────────────┐
│                     User Logs In                             │
│                          ↓                                    │
│             Backend Returns User Data + Token                │
│                          ↓                                    │
│          dispatch(loginSuccess({ user, token }))            │
│                          ↓                                    │
│          Redux Store Updates auth.user State                 │
│                          ↓                                    │
│        UserAvatar Component Re-renders Automatically         │
│                          ↓                                    │
│   Displays: Name, Role, Avatar from Redux Store            │
└─────────────────────────────────────────────────────────────┘
```

## Key Benefits

✅ **Single Source of Truth**: User data lives in Redux
✅ **Automatic Updates**: All components using user data update automatically
✅ **Persistence**: Auth state survives page refreshes
✅ **Type Safety**: Full TypeScript support
✅ **Reusable**: Easy to access user data anywhere with `useSelector`
✅ **Scalable**: Easy to add more user properties in the future

## Next Steps

1. Connect your login form to the backend API
2. Dispatch `loginSuccess()` with the API response
3. The UserAvatar will automatically display the authenticated user's data
4. Implement logout functionality
5. Add profile update endpoints
6. Test with real user data

---

**Questions?** Check the existing implementation in:
- `src/components/ui/user-avarter/user-avatar.tsx`
- `src/redux/slices/auth.slice.ts`
- `src/services/auth.service.ts`
