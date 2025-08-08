import React from "react";
import jsPDF from "jspdf";

export default function AccessibilityReport({ report }) {
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Accessibility Report", 20, 20);

    if (report.length === 0) {
      doc.setFontSize(14);
      doc.text("✅ No major issues found!", 20, 40);
    } else {
      doc.setFontSize(14);
      report.forEach((item, index) => {
        doc.text(`${index + 1}. ${item}`, 20, 40 + index * 10);
      });
    }

    doc.save("accessibility-report.pdf");
  };

  return (
    <div className="accessibility-report mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="text-glow mb-0">♿ Accessibility Report</h4>
        <button className="btn btn-outline-info btn-sm" onClick={downloadPDF}>
          📥 Download PDF
        </button>
      </div>

      {report.length === 0 ? (
        <div className="alert alert-success">✅ No major issues found!</div>
      ) : (
        <ul className="list-group">
          {report.map((issue, index) => (
            <li key={index} className="list-group-item list-group-item-warning">
              {issue}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


// import React from "react";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

// export default function AccessibilityReport({ report, htmlCode }) {
//   const getScoreData = () => {
//     const parser = new DOMParser();
//     const doc = parser.parseFromString(htmlCode, "text/html");

//     const totalElements =
//       doc.querySelectorAll("img").length +
//       doc.querySelectorAll("input").length +
//       doc.querySelectorAll("h1,h2,h3,h4,h5,h6").length;

//     const failed = report.length;
//     const passed = Math.max(totalElements - failed, 0);
//     const score = totalElements === 0 ? 100 : Math.round((passed / totalElements) * 100);

//     let badgeColor = "gray";
//     if (score >= 90) badgeColor = "green";
//     else if (score >= 60) badgeColor = "orange";
//     else badgeColor = "red";

//     return { score, badgeColor, totalElements, failed };
//   };

//   const { score, badgeColor, totalElements, failed } = getScoreData();

//   const downloadPDF = async () => {
//     const reportElement = document.getElementById("accessibility-report");

//     const canvas = await html2canvas(reportElement, { scale: 2 });
//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jsPDF("p", "mm", "a4");
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

//     pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
//     pdf.save("Accessibility_Report.pdf");
//   };

//   if (!htmlCode.trim()) return null; // ⛔ Hide report if no input yet

//   return (
//     <div id="accessibility-report" className="report-box mt-4 animate__animated animate__fadeIn">
//       <h5>Accessibility Report</h5>

//       {/* Score Badge */}
//       <div className="mb-3">
//         <span
//           style={{
//             padding: "0.5rem 1rem",
//             borderRadius: "999px",
//             backgroundColor: badgeColor,
//             color: "#fff",
//             fontWeight: "bold",
//             boxShadow: "0 0 8px rgba(0,0,0,0.2)",
//           }}
//         >
//           🧠 Score: {score}% —{" "}
//           {badgeColor === "green"
//             ? "Excellent"
//             : badgeColor === "orange"
//             ? "Needs Improvement"
//             : "Poor"}
//         </span>
//         <p className="mt-2 small text-muted">
//           Total elements scanned: {totalElements} | Issues found: {failed}
//         </p>
//       </div>

//       {/* List Issues */}
//       {report.length === 0 ? (
//         <p>No issues found! ✅</p>
//       ) : (
//         <ul>
//           {report.map((item, index) => (
//             <li key={index}>{item}</li>
//           ))}
//         </ul>
//       )}

//       {/* Export Button */}
//       <div className="mt-3 text-end">
//         <button onClick={downloadPDF} className="btn btn-outline-danger">
//           📥 Export Report as PDF
//         </button>
//       </div>
//     </div>
//   );
// }
