export function getRoute() {
  if (window.location.hash === "#privacy-policy") return "privacy";
  if (window.location.hash === "#terms-and-conditions") return "terms";
  const sectionRoutes = ["home", "why", "menu", "track", "seven", "faq", "join"];
  const hash = window.location.hash.slice(1);
  return sectionRoutes.includes(hash) ? hash : "home";
}

export function getLegalPageMarkup(route) {
  const privacy = route === "privacy";
  const title = privacy ? "Privacy Policy" : "Terms & Conditions";
  const intro = privacy
    ? "This policy explains how Jog & Eat handles information shared through this website."
    : "These terms explain the rules that apply when you use the Jog & Eat website and services.";
  const content = privacy ? `
    <section><h2>Information We Collect</h2><p>We may collect the information you provide when you submit an enquiry, including your name, contact details and your meal or subscription preferences. We may also collect basic technical information such as browser type, device information and pages visited.</p></section>
    <section><h2>How We Use Information</h2><p>We use submitted information to respond to enquiries, provide requested information, improve our website and communicate about Jog & Eat services. We do not sell personal information.</p></section>
    <section><h2>Sharing Information</h2><p>Information may be shared only with service providers that help operate our website or respond to enquiries, or when required by law. These providers must handle information responsibly.</p></section>
    <section><h2>Data Security and Retention</h2><p>We take reasonable steps to protect personal information. Information is retained only for as long as needed for the purpose it was collected or as required by law.</p></section>
    <section><h2>Your Choices</h2><p>You may request access, correction or deletion of personal information that you have shared with us, subject to applicable legal requirements.</p></section>
    <section><h2>Policy Updates</h2><p>We may update this policy as our services change. The latest version will always be available on this page.</p></section>`
    : `
    <section><h2>Using Our Website</h2><p>You may use this website for lawful personal purposes. You must not misuse the website, attempt to interrupt its operation or use it in a way that violates applicable law.</p></section>
    <section><h2>Subscriptions and Orders</h2><p>Subscription availability, menus, prices, delivery areas and schedules may change. A subscription or order is confirmed only after the applicable order details and payment terms have been accepted.</p></section>
    <section><h2>Payments and Cancellation</h2><p>Applicable charges, payment deadlines and cancellation conditions will be shared before an order is confirmed. Cancellation or refund eligibility may depend on the selected plan and delivery status.</p></section>
    <section><h2>Food and Allergy Information</h2><p>Menus may contain allergens or ingredients that require special attention. Please share relevant allergy or dietary requirements before placing an order. We cannot guarantee that any product is free from cross-contact.</p></section>
    <section><h2>Service Changes</h2><p>We may update menus, availability, website features or these terms. Continued use of the website after an update means you accept the revised terms.</p></section>
    <section><h2>Limitation of Liability</h2><p>To the extent permitted by law, Jog & Eat is not responsible for losses arising from misuse of the website, reliance on outdated information or circumstances outside reasonable control.</p></section>`;

  return `<header></header><main class="legal-page"><div class="wrap legal-shell">
    <a class="legal-back" href="#home">← Back to Home</a>
    <div class="legal-hero"><span>Jog & Eat</span><h1>${title}</h1><p>${intro}</p><small>Last updated: 17 December 2026</small></div>
    <article class="legal-content">${content}</article>
  </div></main><footer class="fl"></footer>`;
}
