"use client";
import { useBackButton } from "@/components/contexts/back-button-context";
import React, { useEffect } from "react";
import MerchantRequest from "@/components/dashboard/isw/merchants/merchant-request";

const page = () => {
  const { showBackButton } = useBackButton();
  useEffect(() => {
    showBackButton();
  }, []);
  return (
    <div>
      <MerchantRequest />
    </div>
  );
};

export default page;
