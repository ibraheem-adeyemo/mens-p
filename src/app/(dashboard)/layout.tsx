import MainLayout from "@/layouts/mainLayout/MainLayout";
import React, { ReactElement } from "react";

const layout = ({ children }: { children: ReactElement }) => {
  return (
    <MainLayout>
      layout
      {children}
    </MainLayout>
  );
};

export default layout;
