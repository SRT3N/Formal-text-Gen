import React from "react";
import { useNavigate } from "react-router-dom";
import "./IntroPage.css";

function IntroPage() {
  const navigate = useNavigate();

  return (
    <div className="intro-page">
      <div className="intro-overlay"></div>
      <div className="intro-content">
        <h1 className="intro-title">⚡ Formal Text Generator</h1>
        <p className="intro-subtitle">
          Create polished, professional documents in seconds — emails, letters, proposals, and more.
        </p>
        <button
          className="intro-button"
          onClick={() => navigate("/generate")}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default IntroPage;
