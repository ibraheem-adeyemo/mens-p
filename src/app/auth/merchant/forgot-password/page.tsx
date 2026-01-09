"use client";

import EmailSent from "@/components/forms/forms/email-sent";
import { ForgotPasswordForm } from "@/components/forms/forms/forgot-password-form";
import { constants } from "@/constants/constants";
import React, { useState } from "react";

const page = () => {
  const [renderComponent, setRenderComponent] = useState(constants.FORGOT_PASSWORD);

  const handleForgotPasswordSubmit = (values: Record<string, unknown>) => {
    // TODO: Add API call to send reset link
    console.log("Forgot password submitted:", values);
    setRenderComponent(constants.SENT_EMAIL);
  };

  const ForgotPswd = () => (
    <div>
      <div className="mb-[24px] text-text-primary">
        <h4 className="font-averta font-semibold text-[clamp(20px,4vw,30px)] leading-[100%] mb-[8px]">
          Forgot Password?
        </h4>
        <p>A reset link will be sent to your registered email address.</p>
      </div>
      <ForgotPasswordForm handleSubmit={handleForgotPasswordSubmit} />
    </div>
  );

  const EmailSentComp = () => (
    <div>
      <EmailSent />
    </div>
  );

  const componentToRender = () => {
    switch (renderComponent) {
      case constants.FORGOT_PASSWORD:
        return <ForgotPswd />;
      case constants.SENT_EMAIL:
        return <EmailSentComp />;
      default:
        return null;
    }
  };

  return <div>{componentToRender()}</div>;
};

export default page;
