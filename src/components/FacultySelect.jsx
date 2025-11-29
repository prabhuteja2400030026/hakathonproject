import React from "react";

const faculties = [
  { name: "Dr. Prasad", subject: "Data Structures", gradient: "linear-gradient(135deg, #6FD19A 0%, #9FE7C3 100%)", shadow: "rgba(111, 209, 154, 0.3)" },
  { name: "Prof. Anuradha", subject: "Operating Systems", gradient: "linear-gradient(135deg, #6FD19A 0%, #9FE7C3 100%)", shadow: "rgba(111, 209, 154, 0.3)" },
  { name: "Dr.Visha", subject: "Database Management", gradient: "linear-gradient(135deg, #6FD19A 0%, #9FE7C3 100%)", shadow: "rgba(111, 209, 154, 0.3)" },
  { name: "Prof. Srivalli", subject: "Computer Networks", gradient: "linear-gradient(135deg, #6FD19A 0%, #9FE7C3 100%)", shadow: "rgba(111, 209, 154, 0.3)" },
  { name: "Dr. Tulasi", subject: "Software Engineering", gradient: "linear-gradient(135deg, #6FD19A 0%, #9FE7C3 100%)", shadow: "rgba(111, 209, 154, 0.3)" },
  { name: "Prof. David", subject: "Artificial Intelligence", gradient: "linear-gradient(135deg, #6FD19A 0%, #9FE7C3 100%)", shadow: "rgba(111, 209, 154, 0.3)" },
];

function FacultySelection({ onSelect, feedbackData, currentUser }) {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2 style={{ 
        textAlign: "center", 
        marginBottom: "10px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #43e97b 75%, #4facfe 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        fontSize: "36px",
        fontWeight: "700",
        textShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}>Select Faculty Member</h2>
      <p style={{ textAlign: "center", color: "#666", fontSize: "18px" }}>
        Choose a faculty member to provide your feedback
      </p>

      {/* 👇 Fixed grid: exactly 3 columns per row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "25px",
          marginTop: "30px",
        }}
      >
        {faculties.map((faculty, index) => (
          <div
            key={index}
            style={{
              background: faculty.gradient,
              borderRadius: "15px",
              boxShadow: `0 8px 25px ${faculty.shadow}`,
              padding: "25px",
              textAlign: "center",
              transition: "all 0.3s ease",
              color: "white",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
              e.currentTarget.style.boxShadow = `0 15px 35px ${faculty.shadow.replace('0.3', '0.5')}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = `0 8px 25px ${faculty.shadow}`;
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.2)",
                margin: "0 auto 15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                color: "white",
                border: "2px solid rgba(255,255,255,0.3)",
              }}
            >
              {faculty.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <h3 style={{ margin: "5px 0", color: "white" }}>{faculty.name}</h3>
            <p style={{ color: "rgba(255,255,255,0.9)", fontWeight: "500" }}>{faculty.subject}</p>
            <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "15px" }}>Computer Science</p>
            <button
              onClick={() => onSelect(faculty.name)}
              style={{
                backgroundColor: "rgba(255,255,255,0.2)",
                color: "white",
                padding: "10px 20px",
                border: "2px solid rgba(255,255,255,0.3)",
                borderRadius: "25px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.3)";
                e.target.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.2)";
                e.target.style.transform = "scale(1)";
              }}
            >
              Give Feedback
            </button>
          </div>
        ))}
      </div>

      {/* Submitted Feedback Section */}
      {feedbackData.filter(f => f.user === currentUser).length > 0 && (
        <div style={{ 
          marginTop: "50px", 
          padding: "25px", 
          background: "linear-gradient(135deg, #6FD19A 0%, #9FE7C3 100%)", 
          borderRadius: "20px",
          border: "1px solid rgba(111, 209, 154, 0.3)",
          boxShadow: "0 8px 32px rgba(111, 209, 154, 0.2)"
        }}>
          <h3 style={{ 
            textAlign: "center", 
            marginBottom: "20px",
            color: "white",
            fontSize: "24px",
            fontWeight: "600"
          }}>Your Submitted Feedback</h3>
          <div style={{ display: "grid", gap: "15px" }}>
            {feedbackData
              .filter(f => f.user === currentUser)
              .map((feedback) => (
                <div key={feedback.id} style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
                  padding: "20px",
                  borderRadius: "15px",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.4)",
                  transition: "all 0.3s ease"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <strong>{feedback.faculty}</strong>
                    <small>{new Date(feedback.timestamp).toLocaleString()}</small>
                  </div>
                  <div style={{ fontSize: "14px", color: "#666" }}>
                    {Object.entries(feedback.feedback).map(([key, value]) => (
                      <div key={key} style={{ marginBottom: "5px" }}>
                        <strong>{key}:</strong> {value}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      )}
    </div>
  );
}

export default FacultySelection;