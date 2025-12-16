"use client";

import { ReactNode, useEffect } from "react";
import { Provider } from "react-redux";
import { persistor, store } from "./store";
import { PersistGate } from "redux-persist/integration/react";
import { AlertProvider } from "@/components/contexts/alert-context";
import { rehydrateAuth } from "./slices/auth.slice";

interface ReduxProviderProps {
  children: ReactNode;
}

export default function ReduxProvider({ children }: ReduxProviderProps) {
  useEffect(() => {
    // Rehydrate auth state from localStorage on app mount
    store.dispatch(rehydrateAuth());
  }, []);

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
