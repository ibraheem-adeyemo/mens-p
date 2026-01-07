import * as Yup from "yup";

export const WELCOME_SCHEMA = Yup.object().shape({
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

export const LOGIN_SCHEMA = Yup.object().shape({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Please enter your email"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

// FORGOT PASSWORD SCHEMAS
export const FORGOT_PASSWORD_SCHEMA = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
});

export const RESET_PASSWORD_SCHEMA = Yup.object().shape({
  newPassword: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/^(?=.*[a-z])/, "Must contain at least one lowercase character")
    .matches(/^(?=.*[A-Z])/, "Must contain at least one uppercase character")
    .matches(/^(?=.*[0-9])/, "Must contain at least one number")
    .matches(/^(?=.*[!@#$%^&*])/, "Must contain at least one special character")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword")], "Passwords must match")
    .required("Please confirm your new password"),
});

export const OTP_SCHEMA = Yup.object().shape({
  otp: Yup.string()
    .max(6, "OTP must not more than 6 digits")
    .matches(/^\d{6}$/, "Please enter a valid 6-digit code")
    .required("Incorrect PIN. Please try again."),
});
