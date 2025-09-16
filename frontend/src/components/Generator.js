import React, { useState } from "react";
import "./Generator.css";

function Generator() {
  const [docType, setDocType] = useState("email");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) {
      alert("Please enter content");
      return;
    }
    setLoading(true);
    setOutput("");

    try {
      const response = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ docType, content: input }),
      });
      const data = await response.json();
      setOutput(data.output);
    } catch (error) {
      console.error(error);
      setOutput("❌ Error generating document. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="generator-page">
      <div className="generator-card">
        <div className="field-group">
          <label>Document Type</label>
          <select
            value={docType}
            onChange={e => setDocType(e.target.value)}
            className="doc-type-select"
          >
            <option value="email">📧 Email</option>
            <option value="notice">📜 Notice</option>
            <option value="letter">✉️ Formal Letter</option>
            <option value="report">📑 Report</option>
            <option value="memo">📝 Memo</option>
            <option value="proposal">📂 Proposal</option>
          </select>
        </div>

        <div className="field-group">
          <label>Enter Details</label>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            rows="6"
            className="input-textarea"
            placeholder="Type the content of your document here..."
          />
        </div>

        <button
          className="generate-btn"
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Document"}
        </button>

        {output && (
          <div className="output-section">
            <h3>Generated Document</h3>
            <pre>{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default Generator;
