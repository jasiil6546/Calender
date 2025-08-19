// Updated FooterContext.jsx
import React, { createContext, useState } from "react";

export const FooterContext = createContext();

export const FooterProvider = ({ children }) => {
  const [footerColor, setFooterColor] = useState("#ff6200"); // Orange
  const [footerText, setFooterText] = useState("Dark Mode");

  const toggleFooterColor = () => {
  setFooterColor((prev) => (prev === "#ff6200" ? "#00ff1a" : "#ff6200"));
};

  return (
    <FooterContext.Provider value={{ footerColor, toggleFooterColor, footerText }}>
      {children}
    </FooterContext.Provider>
  );
};
