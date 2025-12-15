"use client";

import { ReactNode } from "react";
import { Provider } from "react-redux";
import { persistor, store } from "./store";
import { PersistGate } from "redux-persist/integration/react";
import { AlertProvider } from "@/components/contexts/alert-context";

interface ReduxProviderProps {
  children: ReactNode;
}

export default function ReduxProvider({ children }: ReduxProviderProps) {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        {" "}
        <AlertProvider>
          {children}
          {/* <AlertList /> */}
        </AlertProvider>
      </PersistGate>
    </Provider>
  );
}
