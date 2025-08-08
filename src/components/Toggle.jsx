// 📁 components/Toggle.jsx
import React from "react";

export default function Toggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      className="btn-toggle"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? "🌞" : "🌙 "}
    </button>
  );
}

// ✅ Toggle.jsx
// import React from "react";

// export default function Toggle({ theme, toggleTheme }) {
//   return (
//     <button onClick={toggleTheme} className="btn btn-sm btn-outline-light">
//       {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
//     </button>
//   );
// }
