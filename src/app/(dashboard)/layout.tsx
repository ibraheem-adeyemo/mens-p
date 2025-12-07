import MainLayout from "@/layouts/mainLayout/MainLayout";
import React, { ReactElement } from "react";

const layout = ({ children }: { children: ReactElement }) => {
  return <MainLayout>{children}</MainLayout>;
};

export default layout;
