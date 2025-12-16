import { BackButtonProvider } from "@/components/contexts/back-button-context";
import MainLayout from "@/components/layouts/mainLayout/MainLayout";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <BackButtonProvider>
      <MainLayout>{children}</MainLayout>;
    </BackButtonProvider>
  );
};

export default layout;
