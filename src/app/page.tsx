"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Routes } from "@/constants/routes";

const Home = () => {
  const router = useRouter();

  useEffect(() => {
    router.push(Routes.login);
  });

  return <div className="block"></div>;
};

export default Home;
