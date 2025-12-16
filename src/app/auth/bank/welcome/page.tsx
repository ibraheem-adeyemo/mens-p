"use client";

import { AuthAvarterIcon } from "@/assets/icons/authIcons";
import { WelcomeBackForm } from "@/components/forms/forms/welcome-back-form";

export default function LoginPage() {
  return (
    <div>
      <div className="flex items-center mb-[24px]">
        <div className="mr-3">
          <AuthAvarterIcon />
        </div>
        <div className="text-text-primary">
          <h4 className="font-averta font-semibold text-[clamp(20px,4vw,30px)] leading-[100%] mb-[8px]">
            Welcome Back, Seun!
          </h4>
          <p className="text-sm">
            Not Seun?{" "}
            <span className="text-button-fill-active font-600">
              Change your details
            </span>
          </p>
        </div>
      </div>
      <WelcomeBackForm />
    </div>
  );
}
