import { BackButtonProvider } from "@/components/contexts/back-button-context";
import MainLayout from "@/components/layouts/mainLayout/MainLayout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { UserRole } from "@/types/roles";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <ProtectedRoute requiredRole={UserRole.MERCHANT_ADMIN}>
      <BackButtonProvider>
        <MainLayout>{children}</MainLayout>
      </BackButtonProvider>
    </ProtectedRoute>
  );
};

export default layout;
