"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Routes } from "@/constants/routes";

const Home = () => {
  const router = useRouter();

  useEffect(() => {
    // Default to ISW (Super Admin) login
    router.push(Routes.iswLogin);
  });

  return <div className="block"></div>;
};

export default Home;
