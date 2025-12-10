// components/context/BackButtonContext.tsx
"use client";

import { createContext, useContext, useState } from "react";

interface BackButtonContextType {
  hasBackButton: boolean;
  hideBackButton: () => void;
  showBackButton: () => void;
}

const BackButtonContext = createContext<BackButtonContextType | undefined>(
  undefined,
);

export const BackButtonProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [hasBackButton, setHasBackButton] = useState(false);

  const hideBackButton = () => setHasBackButton(false);
  const showBackButton = () => setHasBackButton(true);

  return (
    <BackButtonContext.Provider
      value={{ hasBackButton, hideBackButton, showBackButton }}
    >
      {children}
    </BackButtonContext.Provider>
  );
};

export const useBackButton = () => {
  const context = useContext(BackButtonContext);
  if (!context) {
    throw new Error("useBackButton must be used inside BackButtonProvider");
  }
  return context;
};
