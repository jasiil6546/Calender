import React, { createContext, useState } from "react";

// Create Context
export const FooterContext = createContext();

// Context Provider Component
export const FooterProvider = ({ children }) => {
  const [footerColor, setFooterColor] = useState("#ff6200");

  // Toggle between black and white
  const toggleFooterColor = () => {
    setFooterColor((prev) => (prev === "#ff6200" ? "#00ff1a" : "#ff6200"));
  };

  return (
    <FooterContext.Provider value={{ footerColor, toggleFooterColor }}>
      {children}
    </FooterContext.Provider>
  );
};
