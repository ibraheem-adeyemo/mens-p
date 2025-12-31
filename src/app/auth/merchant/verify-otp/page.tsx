"use client";

import { VerifyOtpForm } from "@/components/forms/forms/verify-otp-form";

export default function VerifyOtpPage() {
  return (
    <div>
      <div className="mb-[24px] text-text-primary">
        <h4 className="font-averta font-semibold text-[clamp(20px,4vw,30px)] leading-[100%] mb-[8px]">
          Two-Factor Authentication
        </h4>
        <p className="text-text-secondary">
          A verification code (OTP) was sent to info******.com.
        </p>
      </div>
      <VerifyOtpForm userType="merchant" />
    </div>
  );
}
