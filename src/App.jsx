import React, { useState } from "react";
import LoginForm from "./components/LoginForm";
import FacultySelection from "./components/FacultySelect";
import FeedbackForm from "./components/FeedbackForm";
import Navbar from "./components/Navbar";
import ThankYou from "./components/ThankYou";
import FeedbackViewer from "./components/FeedbackViewer";

function App() {
  const [page, setPage] = useState("login");
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [currentUser, setCurrentUser] = useState("");
  const [feedbackData, setFeedbackData] = useState([]);

  const handleLogin = (username) => {
    setCurrentUser(username);
    if (username === "admin") {
      setPage("viewFeedback");
    } else {
      setPage("selectFaculty");
    }
  };
  
  const handleFacultySelect = (faculty) => {
    setSelectedFaculty(faculty);
    setPage("feedback");
  };
  
  const handleFeedbackSubmit = (feedback) => {
    const newFeedback = {
      id: Date.now(),
      user: currentUser,
      faculty: selectedFaculty,
      feedback: feedback,
      timestamp: new Date().toISOString()
    };
    setFeedbackData(prev => [...prev, newFeedback]);
    console.log('Stored feedback:', newFeedback);
    setPage("thankyou");
  };
  
  const handleBackToLogin = () => {
    setPage("login");
    setCurrentUser("");
    setSelectedFaculty("");
  };

  const handleAnotherFeedback = () => {
    setSelectedFaculty("");
    setPage("selectFaculty");
  };

  return (
    <div style={{ 
      fontFamily: "Arial", 
      minHeight: "100vh",
      background: page === "selectFaculty" ? "white" : "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
    }}>
      <Navbar onHomeClick={() => setPage("login")} />
      <div style={{ textAlign: "center", padding: "20px" }}>
        {page === "login" && <LoginForm onLogin={handleLogin} />}
        {page === "selectFaculty" && <FacultySelection onSelect={handleFacultySelect} feedbackData={feedbackData} currentUser={currentUser} />}
        {page === "feedback" && (
          <FeedbackForm faculty={selectedFaculty} onSubmitFeedback={handleFeedbackSubmit} />
        )}
        {page === "thankyou" && <ThankYou onBackToLogin={handleBackToLogin} onAnotherFeedback={handleAnotherFeedback} />}
        {page === "viewFeedback" && <FeedbackViewer feedbackData={feedbackData} onBack={handleBackToLogin} />}
      </div>
    </div>
  );
}

export default App;