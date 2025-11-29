import React from "react";

function Navbar({ onHomeClick }) {
  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        backdropFilter: "blur(10px)"
      }}
    >
      <h2 style={{ 
        margin: 0, 
        fontSize: "24px",
        fontWeight: "700",
        textShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}>Faculty Feedback System</h2>
      <button
        onClick={onHomeClick}
        style={{
          background: "rgba(255,255,255,0.2)",
          color: "white",
          border: "2px solid rgba(255,255,255,0.3)",
          padding: "10px 20px",
          borderRadius: "25px",
          cursor: "pointer",
          fontWeight: "600",
          transition: "all 0.3s ease"
        }}
      >
        Home
      </button>
    </nav>
  );
}

export default Navbar;