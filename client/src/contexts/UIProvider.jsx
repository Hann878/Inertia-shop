import React, { createContext, useContext, useState } from "react";

export const UIContext = createContext(null);

export default function UIProvider({ children }) {
  const [toggleCart, setToggleCart] = useState(false);

  return (
    <UIContext.Provider
      value={{
        toggleCart,
        setToggleCart,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => {
  return useContext(UIContext);
};
