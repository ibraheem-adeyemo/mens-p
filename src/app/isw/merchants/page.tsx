"use client";

import Merchant from "@/components/dashboard/isw/merchants";
import { useBackButton } from "@/components/contexts/back-button-context";
import React, { useEffect } from "react";

const page = () => {
  const { hideBackButton } = useBackButton();
  useEffect(() => {
    hideBackButton();
  }, []);

  return (
    <div>
      <Merchant />
    </div>
  );
};

export default page;
