const { JSDOM } = require("jsdom");

exports.simulateAssistiveExperience = (htmlContent) => {
  const { document } = new JSDOM(htmlContent).window;

  const focusableSelectors = [
    'a[href]', 'button', 'input', 'select', 'textarea', '[tabindex]'
  ];

  const focusableElements = Array.from(
    document.querySelectorAll(focusableSelectors.join(", "))
  );

  const keyboardFlow = [];
  const warnings = [];

  focusableElements.forEach((el, i) => {
    const tag = el.tagName.toLowerCase();
    const label =
      el.getAttribute("aria-label") ||
      el.getAttribute("name") ||
      el.getAttribute("placeholder") ||
      el.textContent.trim() ||
      "[Unlabeled]";

    const role =
      tag === "a" ? "Link" :
      tag === "button" ? "Button" :
      tag === "input" ? "Input Field" :
      tag === "select" ? "Dropdown" :
      tag === "textarea" ? "Text Area" : tag;

    keyboardFlow.push(`Tab ${i + 1}: ${role} → "${label}"`);
  });

  if (focusableElements.length === 0) {
    warnings.push("No focusable elements detected.");
  }

  const skipLinks = Array.from(document.querySelectorAll('a[href^="#"]'))
    .filter(a => a.textContent.toLowerCase().includes("skip"));

  const summary = {
    focusableElements: focusableElements.length,
    warnings: warnings.length,
    skipLinksFound: skipLinks.length > 0
  };

  return {
    keyboardFlow,
    warnings,
    summary
  };
};
