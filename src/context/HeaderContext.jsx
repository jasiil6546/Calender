// src/context/HeaderContext.jsx
import React, { createContext, useState } from "react";

// Create Context
export const HeaderContext = createContext();

// Context Provider Component
export const HeaderProvider = ({ children }) => {
  const [headerColor, setHeaderColor] = useState("black");

  // Toggle between black and white
  const toggleHeaderColor = () => {
    setHeaderColor((prev) => (prev === "black" ? "white" : "black"));
  };

  return (
    <HeaderContext.Provider value={{ headerColor, toggleHeaderColor }}>
      {children}
    </HeaderContext.Provider>
  );
};

