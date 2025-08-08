import React from "react";

export default function LivePreview({ htmlCode }) {
  return (
    <div className="live-preview mt-5">
      <h4 className="mb-3 text-glow">📺 Live Preview</h4>
      <iframe
        title="Live Preview"
        srcDoc={htmlCode}
        sandbox="allow-scripts allow-same-origin"
        className="w-100 rounded shadow preview-frame"
        style={{ minHeight: "300px", backgroundColor: "#fff" }}
      ></iframe>
    </div>
  );
}

// import React from "react";

// export default function LivePreview({ htmlCode }) {
//   return (
//     <div className="live-preview-box mt-4">
//       <h5 className="mb-2">👁️ Live Preview</h5>
//       <iframe
//         title="Live Preview"
//         srcDoc={htmlCode}
//         style={{
//           width: "100%",
//           height: "100px", // Reduced height
//           border: "1px solid #ccc",
//           borderRadius: "6px",
//           backgroundColor: "#f8f9fa",
//           padding: "0.5rem",
//         }}
//         sandbox=""
//       ></iframe>
//     </div>
//   );
// }

