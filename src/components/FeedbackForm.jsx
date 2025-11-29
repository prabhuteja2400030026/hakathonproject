import React from "react";

function FeedbackForm({ faculty, onSubmitFeedback }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const feedback = {};
    
    // Collect all form data
    for (let [key, value] of formData.entries()) {
      feedback[key] = value;
    }
    
    onSubmitFeedback(feedback);
  };

  const questions = [
    "Was the faculty clear in explaining the concepts?",
    "Was the faculty punctual and regular to class?",
    "Was the course material well organized and helpful?",
    "Did the faculty encourage participation and interaction?",
    "Overall, how would you rate the faculty’s performance?",
  ];

  const options = ["Excellent", "Good", "Average", "Poor"];

  return (
    <div
      style={{
        background: "#fff",
        padding: "40px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        maxWidth: "700px",
        margin: "50px auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        Feedback for <span style={{ color: "#4CAF50" }}>{faculty}</span>
      </h2>

      <form onSubmit={handleSubmit}>
        {questions.map((question, index) => (
          <fieldset
            key={index}
            style={{
              marginBottom: "25px",
              border: "none",
              padding: "0",
              textAlign: "left",
            }}
          >
            <legend style={{ fontWeight: "bold", marginBottom: "10px" }}>
              {index + 1}. {question}
            </legend>
            {options.map((option) => (
              <label key={option} style={{ marginRight: "20px" }}>
                <input
                  type="radio"
                  name={`q${index}`}
                  value={option}
                  required
                  style={{ marginRight: "5px" }}
                />
                {option}
              </label>
            ))}
          </fieldset>
        ))}

        <div style={{ marginBottom: "30px", textAlign: "left" }}>
          <label htmlFor="comments" style={{ fontWeight: "bold" }}>
            Additional Comments (optional):
          </label>
          <textarea
            id="comments"
            name="comments"
            rows="4"
            style={{
              width: "100%",
              marginTop: "10px",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "14px",
              resize: "vertical",
            }}
          />
        </div>

        <div style={{ textAlign: "center" }}>
          <button
            type="submit"
            style={{
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              padding: "12px 30px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#45a049")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#4CAF50")}
          >
            Submit Feedback
          </button>
        </div>
      </form>
    </div>
  );
}

export default FeedbackForm;