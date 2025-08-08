export function runAccessibilityCheck(htmlCode) {
  const issues = [];

  if (!htmlCode.includes("<img") || !htmlCode.includes("alt=")) {
    issues.push("❌ Some <img> tags may be missing alt text.");
  }

  if (!htmlCode.includes("<label") || !htmlCode.includes("for=")) {
    issues.push("❌ Some form controls may lack associated <label> tags.");
  }

  if (!htmlCode.includes("lang=")) {
    issues.push("⚠️ <html> tag might be missing the lang attribute.");
  }

  if (htmlCode.includes("style=\"") && htmlCode.includes("color:") && !htmlCode.includes("contrast")) {
    issues.push("⚠️ Inline styles may affect contrast/accessibility.");
  }

  return issues;
}

// export function runAccessibilityCheck(htmlCode) {
//   const parser = new DOMParser();
//   const doc = parser.parseFromString(htmlCode, "text/html");
//   const results = [];

//   // 1. Check <img> for alt text
//   doc.querySelectorAll("img").forEach((img, index) => {
//     const alt = img.getAttribute("alt");
//     if (!alt || alt.trim() === "") {
//       results.push(`❌ Image #${index + 1} is missing alt text.`);
//     }
//   });

//   // 2. Check <input> for label or aria-label
//   doc.querySelectorAll("input").forEach((input, index) => {
//     const id = input.id;
//     const label = id && doc.querySelector(`label[for="${id}"]`);
//     if (!label && !input.getAttribute("aria-label")) {
//       results.push(`❌ Input #${index + 1} has no associated label.`);
//     }
//   });

//   // 3. Check for empty headings
//   doc.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((heading, index) => {
//     if (heading.textContent.trim() === "") {
//       results.push(`⚠️ Heading #${index + 1} is empty.`);
//     }
//   });

//   // 4. Check for missing lang attribute
//   if (!doc.documentElement.lang) {
//     results.push("⚠️ <html> tag is missing a 'lang' attribute.");
//   }

//   // 5. Check for title tag
//   const title = doc.querySelector("title");
//   if (!title || title.textContent.trim() === "") {
//     results.push("⚠️ Document is missing a <title> tag.");
//   }

//   return results;
// }

