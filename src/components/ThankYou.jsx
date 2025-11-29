import React from "react";

function ThankYou({ onBackToLogin, onAnotherFeedback }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.95)",
        padding: "50px",
        borderRadius: "20px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
        width: "450px",
        margin: "100px auto",
        textAlign: "center",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.2)"
      }}
    >
      <h2 style={{
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        fontSize: "32px",
        marginBottom: "15px"
      }}>🎉 Thank You!</h2>
      <p style={{ color: "#666", fontSize: "18px", marginBottom: "30px" }}>Your feedback has been submitted successfully.</p>
      <div style={{ display: "flex", gap: "15px", justifyContent: "center", marginTop: "20px" }}>
        <button
          onClick={onAnotherFeedback}
          style={{
            padding: "12px 24px",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "16px",
            transition: "all 0.3s ease"
          }}
        >
          Give Another Feedback
        </button>
        <button
          onClick={onBackToLogin}
          style={{
            padding: "12px 24px",
            background: "linear-gradient(135deg, #f093fb, #f5576c)",
            color: "white",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "16px",
            transition: "all 0.3s ease"
          }}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default ThankYou;