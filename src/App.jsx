// 📁 App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home"
import Toggle from "./components/Toggle";
import "./index.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.setAttribute("data-theme", savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <Router>
      <div className="app-header" style={{ padding: "1rem", display: "flex", justifyContent: "flex-end" }}>
        <Toggle theme={theme} toggleTheme={toggleTheme} />
      </div>
      <Routes>
        <Route path="/" element={user ? <Home user={user} theme={theme} toggleTheme={toggleTheme} /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

// 📁 App.jsx
// import React, { useEffect, useState } from "react";
// import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Home from "./pages/Home";
// import Toggle from "./components/Toggle";
// import "./index.css";

// export default function App() {
//   const [user, setUser] = useState(null);
//   const [theme, setTheme] = useState("dark");

//   useEffect(() => {
//     const storedUser = JSON.parse(localStorage.getItem("user"));
//     if (storedUser) setUser(storedUser);

//     const savedTheme = localStorage.getItem("theme");
//     if (savedTheme) {
//       setTheme(savedTheme);
//       document.body.setAttribute("data-theme", savedTheme);
//     }
//   }, []);

//   const toggleTheme = () => {
//     const newTheme = theme === "dark" ? "light" : "dark";
//     setTheme(newTheme);
//     document.body.setAttribute("data-theme", newTheme);
//     localStorage.setItem("theme", newTheme);
//   };

//   return (
//     <Router>
//       <div className="app-header" style={{ padding: "1rem", display: "flex", justifyContent: "flex-end" }}>
//         <Toggle theme={theme} toggleTheme={toggleTheme} />
//       </div>
//       <Routes>
//         <Route path="/" element={user ? <Home user={user} /> : <Navigate to="/login" />} />
//         <Route path="/login" element={<Login setUser={setUser} />} />
//         <Route path="/register" element={<Register />} />
//       </Routes>
//     </Router>
 // );
//}

// 📁 App.jsx
// import React, { useEffect, useState } from "react";
// import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Home from "./pages/Home";
// import "./index.css"; // ✅ Import modern global styles

// export default function App() {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const storedUser = JSON.parse(localStorage.getItem("user"));
//     if (storedUser) setUser(storedUser);
//   }, []);

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={user ? <Home user={user} /> : <Navigate to="/login" />} />
//         <Route path="/login" element={<Login setUser={setUser} />} />
//         <Route path="/register" element={<Register />} />
//       </Routes>
//     </Router>
//   );
// }

// import React, { useState, useEffect } from "react";
// import AccessibilityReport from "./components/AccessibilityReport";
// import Toggle from "./components/Toggle";
// import LivePreview from "./components/LivePreview";
// import { runAccessibilityCheck } from "./utils/accessibilityCheck";

// export default function App() {
//   const [htmlCode, setHtmlCode] = useState("");
//   const [report, setReport] = useState([]);
//   const [fontSize, setFontSize] = useState(16);
//   const [bodyZoom, setBodyZoom] = useState(1);
//   const [theme, setTheme] = useState("dark");
//   const [hasChecked, setHasChecked] = useState(false);
//   const [history, setHistory] = useState([]);

//   // Load last HTML & history on mount
//   useEffect(() => {
//     const saved = localStorage.getItem("htmlCode");
//     if (saved) setHtmlCode(saved);

//     const savedHistory = JSON.parse(localStorage.getItem("htmlHistory") || "[]");
//     setHistory(savedHistory);
//   }, []);

//   // Auto-save on HTML change
//   useEffect(() => {
//     localStorage.setItem("htmlCode", htmlCode);
//   }, [htmlCode]);

//   // Full screen zoom
//   useEffect(() => {
//     document.body.style.transform = `scale(${bodyZoom})`;
//     document.body.style.transformOrigin = "top center";
//     document.body.style.transition = "transform 0.3s ease-in-out";
//   }, [bodyZoom]);

//   const handleToggleTheme = () => {
//     const newTheme = theme === "dark" ? "light" : "dark";
//     setTheme(newTheme);
//     document.body.setAttribute("data-theme", newTheme);
//   };

//   const checkAccessibility = () => {
//     const results = runAccessibilityCheck(htmlCode);
//     setReport(results);
//     setHasChecked(true);
//   };

//   const saveToHistory = () => {
//     const updated = [...history, htmlCode];
//     setHistory(updated);
//     localStorage.setItem("htmlHistory", JSON.stringify(updated));
//   };

//   const loadFromHistory = (e) => {
//     const selected = e.target.value;
//     if (selected !== "") setHtmlCode(history[selected]);
//   };

//   const clearHistory = () => {
//     setHistory([]);
//     localStorage.removeItem("htmlHistory");
//   };

//   return (
//     <div className="container py-5 bg-dark-subtle rounded shadow-lg mt-4 animate__animated animate__fadeInUp">
//       {/* Theme Toggle */}
//       <div className="d-flex justify-content-end mb-3">
//         <Toggle theme={theme} toggleTheme={handleToggleTheme} />
//       </div>

//       {/* Title */}
//       <h1 className="mb-4 text-center text-glow animate__animated animate__fadeInDown">
//         ♿ Accessibility Checker
//       </h1>

//       {/* Full Screen Zoom */}
//       <div className="mb-4">
//         <h5 className="zoom-heading text-center">Whole Screen Zoom In and Out</h5>
//         <div className="d-flex justify-content-center gap-3 flex-wrap">
//           <button
//             className="btn btn-outline-info"
//             onClick={() => setBodyZoom((z) => Math.min(z + 0.1, 2))}
//           >
//             🔍 Zoom In (Full)
//           </button>
//           <button
//             className="btn btn-outline-warning"
//             onClick={() => setBodyZoom((z) => Math.max(z - 0.1, 0.5))}
//           >
//             🔎 Zoom Out (Full)
//           </button>
//         </div>
//       </div>

//       {/* Textarea Zoom + Input */}
//       <div className="mb-3">
//         <div className="d-flex justify-content-end gap-2 mb-2">
//           <button
//             className="btn btn-outline-light btn-sm"
//             onClick={() => setFontSize((prev) => prev + 2)}
//           >
//             🔍 Zoom In (Textarea)
//           </button>
//           <button
//             className="btn btn-outline-light btn-sm"
//             onClick={() => setFontSize((prev) => Math.max(prev - 2, 10))}
//           >
//             🔎 Zoom Out (Textarea)
//           </button>
//         </div>
//         <textarea
//           className="form-control custom-textarea"
//           rows="12"
//           style={{ fontSize: `${fontSize}px`, resize: "both" }}
//           placeholder="Paste your HTML code here..."
//           value={htmlCode}
//           onChange={(e) => setHtmlCode(e.target.value)}
//         ></textarea>
//       </div>

//       {/* Save / Load History */}
//       <div className="d-flex justify-content-between mt-3 flex-wrap gap-2">
//         <button onClick={saveToHistory} className="btn btn-info">
//           💾 Save to History
//         </button>
//         <select onChange={loadFromHistory} className="form-select w-auto">
//           <option value="">Select Saved HTML</option>
//           {history.map((item, index) => (
//             <option key={index} value={index}>
//               Saved #{index + 1}
//             </option>
//           ))}
//         </select>
//         <button onClick={clearHistory} className="btn btn-danger">
//           🗑️ Clear History
//         </button>
//       </div>

//       {/* Check Accessibility */}
//       <div className="text-center mt-4">
//         <button
//           onClick={checkAccessibility}
//           className="btn btn-outline-success btn-lg animate__animated animate__pulse animate__infinite"
//         >
//           ✅ Check Accessibility
//         </button>
//       </div>

//       {/* Report */}
//       {hasChecked && <AccessibilityReport report={report} htmlCode={htmlCode} />}

//       {/* Preview */}
//       <LivePreview htmlCode={htmlCode} />
//     </div>
//   );
// }


  