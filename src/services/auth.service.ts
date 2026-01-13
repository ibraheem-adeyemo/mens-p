import { User } from "@/redux/slices/auth.slice";
import api from "@/lib/axios";

/**
 * Authentication service for API integration
 * This will be used when connecting to the backend API
 */

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export interface RefreshTokenResponse {
  token: string;
  refreshToken?: string;
}

/**
 * Login user with email and password
 * @param credentials - User login credentials
 * @returns Promise with user data and authentication token
 */
export const login = async (
  credentials: LoginCredentials
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/auth/login", credentials);
  return response.data;
};

/**
 * Logout current user
 */
export const logout = async (): Promise<void> => {
  await api.post("/auth/logout");
};

/**
 * Get current authenticated user profile
 * @returns Promise with user data
 */
export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get<User>("/auth/me");
  return response.data;
};

/**
 * Refresh authentication token
 * @param refreshToken - Refresh token
 * @returns Promise with new access token
 */
export const refreshToken = async (
  refreshToken: string
): Promise<RefreshTokenResponse> => {
  const response = await api.post<RefreshTokenResponse>("/auth/refresh", {
    refreshToken,
  });
  return response.data;
};

/**
 * Verify OTP for two-factor authentication
 * @param otp - One-time password
 * @returns Promise with authentication response
 */
export const verifyOtp = async (otp: string): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/auth/verify-otp", { otp });
  return response.data;
};

/**
 * Resend OTP
 */
export const resendOtp = async (): Promise<void> => {
  await api.post("/auth/resend-otp");
};

/**
 * Request password reset
 * @param email - User email
 */
export const forgotPassword = async (email: string): Promise<void> => {
  await api.post("/auth/forgot-password", { email });
};

/**
 * Reset password with token
 * @param token - Reset token from email
 * @param newPassword - New password
 */
export const resetPassword = async (
  token: string,
  newPassword: string
): Promise<void> => {
  await api.post("/auth/reset-password", { token, newPassword });
};

/**
 * Update user profile
 * @param updates - Partial user data to update
 */
export const updateProfile = async (updates: Partial<User>): Promise<User> => {
  const response = await api.patch<User>("/auth/profile", updates);
  return response.data;
};

/**
 * Upload user avatar
 * @param file - Avatar image file
 */
export const uploadAvatar = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("avatar", file);

  const response = await api.post<{ url: string }>("/auth/avatar", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data.url;
};
