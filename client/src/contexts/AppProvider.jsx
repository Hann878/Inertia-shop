import React from "react";
import UIProvider from "./UIProvider";
import { Toaster } from "sonner";
import { Provider } from "react-redux";
import { store } from "../store";

export default function AppProvider({ children }) {
  return (
    <Provider store={store}>
      <UIProvider>
        {children}
        <Toaster richColors />
      </UIProvider>
    </Provider>
  );
}
