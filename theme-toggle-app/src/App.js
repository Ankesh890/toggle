import React, { useState, useEffect } from "react";
import ThemedBox from "./components/ThemedBox";
import "./App.css";

function App() {
  
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("app-theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("app-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  const appStyle = {
    backgroundColor: theme === "light" ? "#fff" : "#121212",
    color: theme === "light" ? "#000" : "#fff",
    minHeight: "100vh",
    padding: "20px",
    transition: "all 0.3s ease"
  };

  return (
    <div style={appStyle}>
      <h1>Theme Toggle App</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Theme
      </button>

      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <ThemedBox theme={theme}>Box 1</ThemedBox>
        <ThemedBox theme={theme}>Box 2</ThemedBox>
        <ThemedBox theme={theme}>Box 3</ThemedBox>
      </div>
    </div>
  );
}

export default App;
