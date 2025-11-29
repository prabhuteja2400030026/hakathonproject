import React, { useState } from "react";

function LoginForm({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Valid username/password combinations
  const validUsers = {
    "student1": "pass123",
    "student2": "pass456",
    "john": "john123",
    "mary": "mary456",
    "admin": "admin123"
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    
    if (!username || !password) {
      setError("Please enter both username and password");
      return;
    }
    
    if (validUsers[username] === password) {
      onLogin(username); // Pass username to parent
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div style={{ 
      background: "rgba(255,255,255,0.95)", 
      padding: "40px", 
      borderRadius: "20px", 
      boxShadow: "0 15px 35px rgba(0,0,0,0.1)", 
      width: "350px", 
      margin: "100px auto",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(255,255,255,0.2)"
    }}>
      <h2 style={{ 
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        textAlign: "center",
        marginBottom: "30px",
        fontSize: "28px"
      }}>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ 
            width: "100%", 
            padding: "12px", 
            marginBottom: "15px",
            border: "2px solid #e1e5e9",
            borderRadius: "10px",
            fontSize: "16px",
            transition: "all 0.3s ease"
          }}
          onFocus={(e) => e.target.style.borderColor = "#667eea"}
          onBlur={(e) => e.target.style.borderColor = "#e1e5e9"}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ 
            width: "100%", 
            padding: "12px", 
            marginBottom: "15px",
            border: "2px solid #e1e5e9",
            borderRadius: "10px",
            fontSize: "16px",
            transition: "all 0.3s ease"
          }}
          onFocus={(e) => e.target.style.borderColor = "#667eea"}
          onBlur={(e) => e.target.style.borderColor = "#e1e5e9"}
        />
        <button type="submit" style={{ 
          width: "100%",
          padding: "12px 20px",
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          color: "white",
          border: "none",
          borderRadius: "10px",
          fontSize: "16px",
          fontWeight: "600",
          cursor: "pointer",
          transition: "all 0.3s ease"
        }}>Login</button>
        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
      </form>
    </div>
  );
}

export default LoginForm;