import React from "react";

function FeedbackViewer({ feedbackData, onBack }) {
  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h2>All Feedback Submissions</h2>
        <button onClick={onBack} style={{ padding: "8px 16px", borderRadius: "5px", border: "1px solid #ccc" }}>
          Back
        </button>
      </div>
      
      {feedbackData.length === 0 ? (
        <p>No feedback submitted yet.</p>
      ) : (
        <div>
          {feedbackData.map((feedback) => (
            <div key={feedback.id} style={{ 
              background: "#f9f9f9", 
              padding: "20px", 
              marginBottom: "20px", 
              borderRadius: "8px",
              border: "1px solid #ddd"
            }}>
              <div style={{ marginBottom: "10px" }}>
                <strong>User:</strong> {feedback.user} | 
                <strong> Faculty:</strong> {feedback.faculty} | 
                <strong> Date:</strong> {new Date(feedback.timestamp).toLocaleString()}
              </div>
              <div>
                <strong>Responses:</strong>
                <ul style={{ marginTop: "10px" }}>
                  {Object.entries(feedback.feedback).map(([key, value]) => (
                    <li key={key} style={{ marginBottom: "5px" }}>
                      <strong>{key}:</strong> {value}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FeedbackViewer;