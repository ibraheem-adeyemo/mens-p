import { ForgotPasswordForm } from "@/components/forms/forms/ForgotPasswordForm";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="mb-[24px]">
        <h4 className="font-averta font-semibold text-[clamp(20px,4vw,30px)] leading-[100%] mb-[8px]">
          Forgot Password?
        </h4>
        <p>A reset link will be sent to your registered email address.</p>
      </div>
      <ForgotPasswordForm />
    </div>
  );
};

export default page;
