"use client";
import BankDetails from "@/components/dashboard/isw/banks/bank-details";
import { useBackButton } from "@/components/contexts/back-button-context";
import React, { useEffect } from "react";

const page = () => {
  const { showBackButton } = useBackButton();
  useEffect(() => {
    showBackButton();
  }, []);
  return (
    <div>
      <BankDetails />
    </div>
  );
};

export default page;
