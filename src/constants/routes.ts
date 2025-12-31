export enum Routes {
  // Legacy generic routes (deprecated)
  login = "/auth/login",
  forgetPasswordPage = "/auth/forgot-password",

  // ISW (Super Admin) routes
  iswLogin = "/auth/isw/login",
  iswForgotPassword = "/auth/isw/forgot-password",
  iswResetPassword = "/auth/isw/reset-password",
  iswResetPasswordSuccessful = "/auth/isw/reset-password-successful",
  iswWelcome = "/auth/isw/welcome",
  iswDashboard = "/isw/dashboard",
  iswBanks = "/isw/banks",
  iswMerchants = "/isw/merchants",
  iswDispute = "/isw/dispute",
  iswUsers = "/isw/users",
  iswSettings = "/isw/settings",

  // Bank Admin routes
  bankLogin = "/auth/bank/login",
  bankForgotPassword = "/auth/bank/forgot-password",
  bankResetPassword = "/auth/bank/reset-password",
  bankResetPasswordSuccessful = "/auth/bank/reset-password-successful",
  bankWelcome = "/auth/bank/welcome",
  bankDashboard = "/bank/dashboard",
  bankDisputesManagement = "/bank/disputes-management",
  bankMerchantDirectory = "/bank/merchant-directory",
  bankRequestManagement = "/bank/request-management",
  bankSettings = "/bank/settings",

  // Merchant Admin routes
  merchantLogin = "/auth/merchant/login",
  merchantVerifyOtp = "/auth/merchant/verify-otp",
  merchantForgotPassword = "/auth/merchant/forgot-password",
  merchantResetPassword = "/auth/merchant/reset-password",
  merchantResetPasswordSuccessful = "/auth/merchant/reset-password-successful",
  merchantWelcome = "/auth/merchant/welcome",
  merchantDashboard = "/merchant/dashboard",
  merchantReportAndReconciliation = "/merchant/report-and-reconciliation",
  merchantDisputeManagement = "/merchant/dispute-management",
  merchantRequestManagement = "/merchant/request-management",
  merchantSettings = "/merchant/settings",

  // Deprecated - kept for backwards compatibility
  banks = "/banks",
}
