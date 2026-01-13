"use client";

import React, { useEffect } from "react";
import RequestManagement from "@/components/dashboard/merchant/request-management";
import { useBackButton } from "@/components/contexts/back-button-context";

const RequestManagementPage = () => {
  const { hideBackButton } = useBackButton();

  useEffect(() => {
    hideBackButton();
  }, [hideBackButton]);

  return (
    <div>
      <RequestManagement />
    </div>
  );
};

export default RequestManagementPage;
