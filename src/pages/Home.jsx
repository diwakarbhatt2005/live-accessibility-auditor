import React, { useState, useEffect } from "react";
import LivePreview from "../components/LivePreview";
import AccessibilityReport from "../components/AccessibilityReport";

import { runAccessibilityCheck } from "../utils/accessibilityCheck";

export default function Home({ user }) {
  const [htmlCode, setHtmlCode] = useState("");
  const [report, setReport] = useState([]);
  const [theme, setTheme] = useState("dark");
  const [fontSize, setFontSize] = useState(16);
  const [zoom, setZoom] = useState(1);
  const [hasChecked, setHasChecked] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedCode = localStorage.getItem("htmlCode");
    const savedHistory = JSON.parse(localStorage.getItem("htmlHistory") || "[]");

    if (savedCode) setHtmlCode(savedCode);
    if (savedHistory.length) setHistory(savedHistory);
  }, []);

  useEffect(() => {
    localStorage.setItem("htmlCode", htmlCode);
  }, [htmlCode]);

  useEffect(() => {
    document.body.style.transform = `scale(${zoom})`;
    document.body.style.transformOrigin = "top center";
    document.body.style.transition = "transform 0.3s ease-in-out";
  }, [zoom]);

//   const handleToggleTheme = () => {
//     const newTheme = theme === "dark" ? "light" : "dark";
//     setTheme(newTheme);
//     document.body.setAttribute("data-theme", newTheme);
//   };

  const checkAccessibility = () => {
    const result = runAccessibilityCheck(htmlCode);
    setReport(result);
    setHasChecked(true);
  };

  const saveToHistory = () => {
    const updated = [...history, htmlCode];
    setHistory(updated);
    localStorage.setItem("htmlHistory", JSON.stringify(updated));
  };

  const loadFromHistory = (index) => {
    setHtmlCode(history[index]);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("htmlHistory");
  };

  return (
    <div className="container fade-in py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-glow">👨‍💻 Welcome, {user.username}</h2>
        {/* <Toggle theme={theme} toggleTheme={handleToggleTheme} /> */}
      </div>

      <div className="d-flex gap-2 mb-3 flex-wrap justify-content-center">
        <button onClick={() => setZoom((z) => Math.min(z + 0.1, 2))} className="btn btn-outline-info">
          🔍 Zoom In
        </button>
        <button onClick={() => setZoom((z) => Math.max(z - 0.1, 0.5))} className="btn btn-outline-warning">
          🔎 Zoom Out
        </button>
        <button onClick={saveToHistory} className="btn btn-success">
          💾 Save Code
        </button>
        <button onClick={clearHistory} className="btn btn-danger">
          🗑️ Clear History
        </button>
      </div>

      <textarea
        className="form-control custom-textarea mb-3"
        style={{ fontSize: `${fontSize}px` }}
        value={htmlCode}
        onChange={(e) => setHtmlCode(e.target.value)}
        placeholder="Paste your HTML here..."
        rows={12}
      />

      <div className="d-flex flex-wrap gap-2 mb-3">
        {history.map((_, i) => (
          <button
            key={i}
            className="btn btn-outline-secondary btn-sm"
            onClick={() => loadFromHistory(i)}
          >
            Load #{i + 1}
          </button>
        ))}
      </div>

      <div className="text-center mb-4">
        <button
          className="btn btn-outline-success btn-lg pulse"
          onClick={checkAccessibility}
        >
          ✅ Run Accessibility Check
        </button>
      </div>

      {hasChecked && <AccessibilityReport report={report} htmlCode={htmlCode} />}
      <LivePreview htmlCode={htmlCode} />
    </div>
    
  );
}