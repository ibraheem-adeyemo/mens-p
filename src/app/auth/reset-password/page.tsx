import { ResetPasswordForm } from "@/components/forms/forms/ResetPasswordForm";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="mb-[24px]">
        <h4 className="font-averta font-semibold text-[clamp(20px,4vw,30px)] leading-[100%] mb-[8px]">
          Reset Password
        </h4>
        <p>Create a new password to secure your account. </p>
      </div>
      <ResetPasswordForm />
    </div>
  );
};

export default page;
