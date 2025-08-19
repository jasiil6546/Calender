// Updated FooterContext.jsx
import React, { createContext, useState } from "react";

export const FooterContext = createContext();

export const FooterProvider = ({ children }) => {
  const [footerColor, setFooterColor] = useState("#141e30");
  const [footerText, setFooterText] = useState("Dark Mode");

  const toggleFooterColor = () => {
  setFooterColor((prev) => (prev === "#141e30" ? "#35577d" : "#141e30"));
};

  return (
    <FooterContext.Provider value={{ footerColor, toggleFooterColor, footerText }}>
      {children}
    </FooterContext.Provider>
  );
};
