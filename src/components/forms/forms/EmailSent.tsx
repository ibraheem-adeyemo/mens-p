import React from "react";
import Button from "../custom-button";
import Image from "next/image";

const EmailSent = () => {
  return (
    <div>
      <div className="w-[404px]">
        <div className="flex flex-col items-center mb-[2.5rem]">
          <div className="relative h-30 w-30">
            <Image
              src="/images/email-sent-img.svg"
              alt="email sent image"
              fill
            />
          </div>
          <h5 className="font-[700] text-[28px] text-text-primary mb-[0.8rem] ">
            Email Sent
          </h5>
          <p className="font-[400] text-[14px] text-center text-text-secondary">
            We sent an email to{" "}
            <span className="font-bold">jimoha@gmail.com</span>. If you don’t
            get the email soon, check your spam folder.{" "}
          </p>
        </div>
        <div className="flex flex-col items-center">
          <Button text="Open email" />
          <p className="text-text-secondary mt-[0.8rem]">
            Didn’t get the mail?{" "}
            <span className="text-primary-blue-200">Resend</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmailSent;
