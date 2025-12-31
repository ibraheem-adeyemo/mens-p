"use client";

import React from "react";
import Image from "next/image";
import { LoginIcon } from "@/assets/icons/authIcons";
import { useTheme } from "next-themes";
import { BackIcon } from "@/assets/icons/dashboardIcons";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { Routes } from "@/constants/routes";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();

  const pathname = usePathname();
  const router = useRouter();

  const hideOn = [
    Routes.merchantLogin,
    Routes.merchantVerifyOtp,
    Routes.merchantResetPasswordSuccessful,
  ].includes(pathname as Routes);

  const LoginText = () => {
    return (
      <div className="text-white flex flex-col items-center gap-14">
        <div className="flex flex-col items-center gap-[18px]">
          <h1 className="font-averta font-semibold text-[clamp(20px,4vw,1.5rem)] leading-[100%] text-center">
            Manage bank tenants
          </h1>
          <p className=" text-center w-[226px]">
            Welcome to PayLens! Manage banks and merchants
          </p>
        </div>
        <LoginIcon />
      </div>
    );
  };
  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen">
      <div className="w-full md:w-[45%] lg:w-[40%] flex">
        <div className="relative w-full flex-1 pl-6 py-6 lg:py-6">
          <div className="relative w-full h-full rounded-2xl overflow-hidden">
            <Image
              src="/images/auth-bg2.svg"
              alt="login display"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-[6rem] left-1/2 -translate-x-1/2">
            <LoginText />
          </div>
        </div>
      </div>

      <div className="w-full md:w-[55%] lg:w-[60%] min-h-screen flex justify-center items-center">
        <div className="w-full max-w-[50%] rounded-lg">
          {!hideOn && (
            <button className="cursor-pointer" onClick={() => router.back()}>
              <BackIcon />{" "}
            </button>
          )}
          <div className="mb-8">
            <Image
              src={
                theme === "dark"
                  ? "/brand/interswitch-logo-dark.svg"
                  : "/brand/interswitch-logo.svg"
              }
              alt="Interswitch logo"
              width={200}
              height={40}
            />
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
