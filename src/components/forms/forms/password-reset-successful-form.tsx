import React from "react";
import Button from "../custom-button";
import Image from "next/image";

export const PasswordResetSuccessful = () => {
  return (
    <div>
      <div className="w-[404px]">
        <div className="flex flex-col items-center mb-[2.5rem]">
          <div className="relative h-30 w-30">
            <Image
              src="/images/password-reset-successful.svg"
              alt="password reset successful image"
              fill
            />
          </div>
          <h5 className="font-[700] text-[28px] text-text-primary mb-[0.8rem] ">
            Password Reset Successful
          </h5>
          <p className="font-[400] text-[14px] text-center text-text-secondary">
            Now let’s get back to your account
          </p>
        </div>
        <div className="flex flex-col items-center">
          <Button text="Continue to log in" />
        </div>
      </div>
    </div>
  );
};
