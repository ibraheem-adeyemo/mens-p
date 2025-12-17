"use client";

import Banks from "@/components/dashboard/isw/banks";
import { useBackButton } from "@/components/contexts/back-button-context";
import React, { useEffect } from "react";

const page = () => {
  const { hideBackButton } = useBackButton();
  useEffect(() => {
    hideBackButton();
  }, []);

  return (
    <div>
      <Banks />
    </div>
  );
};

export default page;
