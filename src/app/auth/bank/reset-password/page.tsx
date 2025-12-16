import { ResetPasswordForm } from "@/components/forms/forms/reset-password-form";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="mb-[24px] text-text-primary">
        <h4 className="font-averta font-semibold text-700 text-[clamp(20px,4vw,30px)] leading-[100%] mb-[8px]">
          Reset Password
        </h4>
        <p>Create a new password to secure your account. </p>
      </div>
      <ResetPasswordForm />
    </div>
  );
};

export default page;
