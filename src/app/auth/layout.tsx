"use client";

import React from "react";
import Image from "next/image";
import { LoginIcon } from "@/assets/icons/authIcons";
import { useTheme } from "next-themes";

export default function Layout({ children }: { children: React.ReactNode }) {

    const { theme } = useTheme()

    const LoginText = () => {
        return (
            <div className="text-white flex flex-col items-center gap-14">
                <div className="flex flex-col items-center gap-[18px]">
                    <h1 className="font-averta font-semibold text-[clamp(20px,4vw,30px)] leading-[100%] text-center">Manage bank tenants</h1>
                    <p className=" text-center w-[226px]">Welcome to PayLens! Manage banks and merchants</p>
                </div>
                <LoginIcon />
            </div>
        )
    }
  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen">
      
      {/* LEFT SIDE IMAGE (30% width on large screens, 100% on mobile) */}
      <div className="relative w-full md:w-[45%] lg:w-[40%] h-full flex items-center">
        <div className="relative w-full h-[94vh] ml-[2rem] mt-[1rem] lg:mt-[1.5rem]">
            <Image
            src="/images/auth-bg.svg"
            alt="login display"
            fill
            className="object-cover rounded-2xl"
            />
        </div>
        <div className="absolute bottom-[8rem] md:bottom-[8rem] lg:bottom-[4rem] left-1/2 -translate-x-1/2">
            <LoginText />
        </div>
        </div>

      {/* RIGHT SIDE CONTENT */}
      {/* <div className="w-full md:w-[55%] lg:w-[60%] h-full flex justify-center absolute md:relative">
        <div className="w-[50%] h-[470px] flex flex-col mt-[128px] bg-white px-4 py-2">
            <div className="mb-[40px]">
                <Image
                  src={theme == "dark" ? "/brand/interswitch-logo-dark.svg" : "/brand/interswitch-logo.svg"}
                  alt="Interswitch logo"
                  width={200}
                  height={40}
                   />
            </div>
            {children}
        </div>
      </div> */}
      <div className="w-full md:w-[55%] lg:w-[60%] min-h-screen flex justify-center items-center">
  <div className="w-full max-w-[50%] bg-white/10 backdrop-blur-sm rounded-lg">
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

