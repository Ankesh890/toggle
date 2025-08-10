import React from "react";

function ThemedBox({ theme, children }) {
  const boxStyle = {
    backgroundColor: theme === "light" ? "#f9f9f9" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    padding: "20px",
    borderRadius: "8px",
    textAlign: "center",
    margin: "10px",
    boxShadow: theme === "light"
      ? "0 2px 5px rgba(0,0,0,0.1)"
      : "0 2px 5px rgba(255,255,255,0.1)"
  };

  return <div style={boxStyle}>{children}</div>;
}

export default ThemedBox;
