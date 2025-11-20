import React, { createContext, useContext, useState, useEffect } from "react";

// 1. Context create
const ThemeContext = createContext();

// 2. Provider component
export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    // Page load par localStorage se value read karo
    const saved = localStorage.getItem("darkMode");
    return saved === "true"; // string "true" ya "false"
  });

  const toggleTheme = () => {
    setDarkMode((prev) => {
      const newValue = !prev;
      localStorage.setItem("darkMode", newValue); // 🔥 persist
      return newValue;
    });
  };

  // Optional: body class toggle for tailwind dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Hook for easy access
export const useTheme = () => useContext(ThemeContext);
