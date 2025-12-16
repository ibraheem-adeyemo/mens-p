// // redux/slices/auth.slice.ts
// import { createSlice } from "@reduxjs/toolkit";

// interface AuthState {
//   isAuthenticated: boolean;
//   role: "SUPER_ADMIN" | "BANK_ADMIN" | "MERCHANT_ADMIN" | null;
//   token: string | null;
// }

// const initialState: AuthState = {
//   isAuthenticated: false,
//   role: null,
//   token: null,
// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     loginSuccess(state, action) {
//       state.isAuthenticated = true;
//       state.role = action.payload.role;
//       state.token = action.payload.token;
//     },
//     logout(state) {
//       return initialState;
//     },
//   },
// });

// export const { loginSuccess, logout } = authSlice.actions;
// export default authSlice.reducer;

// src/lib/redux/slices/authSlice.ts
import { getMockUserByRole, mockAuthTokens } from "@/constants/mocks/mocks";
import { UserRole } from "@/types/roles";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  bankId?: string; // For bank admins
  merchantId?: string; // For merchant admins
  permissions: string[];
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: getMockUserByRole(UserRole.MERCHANT_ADMIN),
  token: mockAuthTokens.bankAdmin,
  isAuthenticated: true,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (
      state,
      action: PayloadAction<{ user: User; token: string }>,
    ) => {
      state.isLoading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;

      // Store in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      }
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;

      // Clear localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    rehydrateAuth: (state) => {
      // Rehydrate from localStorage
      if (typeof window !== "undefined") {
        const token = localStorage.getItem("token");
        const userStr = localStorage.getItem("user");

        if (token && userStr) {
          state.token = token;
          state.user = JSON.parse(userStr);
          state.isAuthenticated = true;
        }
      }
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  setUser,
  rehydrateAuth,
} = authSlice.actions;

export default authSlice.reducer;
