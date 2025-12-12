"use client";

import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { ThemeProvider } from "next-themes";
import { AlertProvider } from "@/components/contexts/alert-context";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AlertProvider>
        <Provider store={store}>{children}</Provider>
      </AlertProvider>
    </ThemeProvider>
  );
}
