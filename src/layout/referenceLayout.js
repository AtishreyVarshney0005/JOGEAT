import logoUrl from "../../assets/logo.webp";
import biteImageUrl from "../../assets/7-bite-banner.jpg";
import { heroMeals } from "../data/heroMeals.js";

export function withReferenceLayout(markup) {
  const heroStart = markup.indexOf('<div class="wrap hero">');
  const heroEnd = markup.indexOf('<section id="why"', heroStart);
  if (heroStart !== -1 && heroEnd !== -1) {
    const hero = `<section id="home" class="hero-reference">
      <div class="wrap hero-reference-shell">
        <div class="hero-copy">
          <div class="hero-eyebrow"><span aria-hidden="true">♡</span> Healthy Choices. Happier You!</div>
          <h1>Fuel Your Morning.<br><em>Eat Healthy.</em><br>Live Better.</h1>
          <p>Fresh bowls, nutritious meals and a healthier lifestyle — all in one place.</p>
          <div class="hero-actions"><a class="hero-primary" href="#menu">Explore Menu <b aria-hidden="true">→</b></a><a class="hero-secondary" href="#join"><b aria-hidden="true">✉</b> Enquire Now</a></div>
          <div class="hero-features"><span><b>◉</b>100% Natural</span><span><b>✚</b>Fitness Focused</span><span><b>♟</b>Community Driven</span><span><b>☺</b>Better You</span></div>
        </div>
        <div class="hero-showcase">
          <div class="hero-image-ring"><img id="hero-meal-image" src="${heroMeals[0].image}" alt="${heroMeals[0].name}"></div>
          <button id="hero-prev" class="hero-arrow hero-arrow-left" type="button" aria-label="Previous meal">‹</button>
          <button id="hero-next" class="hero-arrow hero-arrow-right" type="button" aria-label="Next meal">›</button>
          <div class="hero-meal-card"><strong id="hero-meal-name">${heroMeals[0].name}</strong><span id="hero-meal-detail">${heroMeals[0].detail}</span></div>
          <div class="hero-dots" aria-label="Choose a meal">${heroMeals.map((meal, index) => `<button type="button" data-index="${index}" class="${index === 0 ? "active" : ""}" aria-label="Show ${meal.name}"></button>`).join("")}</div>
        </div>
      </div>
      <div class="hero-compat" hidden><video id="hv" muted playsinline></video><div id="stage"></div><div id="cap"><small id="kind"></small><div id="dish"></div><p id="about"></p></div><button id="play" type="button"></button><div id="bars"></div></div>
    </section>`;
    markup = markup.slice(0, heroStart) + hero + markup.slice(heroEnd);
  }
  const biteSection = `<section id="seven" class="bite-section">
    <div class="wrap bite-shell">
      <div class="bite-visual">
        <span class="bite-badge">Coming Soon</span>
        <img src="${biteImageUrl}" alt="Fresh healthy breakfast bowl">
      </div>
      <div class="bite-copy">
        <span class="bite-kicker">Coming Soon</span>
        <h2><strong>7 Bite</strong> <em>– A Healthier Way to Start Your Day!</em></h2>
        <p class="bite-lead">Discover a delicious new way to nourish your body. We're bringing you seven exciting healthy breakfast options, thoughtfully prepared to make every bite nutritious, delicious, and satisfying.</p>
        <p class="bite-tagline">Eat Better. Feel Better. Live Better.</p>
        <a class="bite-button" href="#join">Notify Me <span aria-hidden="true">→</span></a>
      </div>
      <div class="bite-benefits">
        <h3>Why You'll Love 7 Bite</h3>
        <div class="bite-benefit"><span>🌿</span><div><strong>Natural Goodness</strong><p>Wholesome ingredients in every bite.</p></div></div>
        <div class="bite-benefit"><span>💚</span><div><strong>Nutrition Meets Taste</strong><p>Healthy food that never compromises on flavour.</p></div></div>
        <div class="bite-benefit"><span>⚡</span><div><strong>Energy for Your Day</strong><p>Start your mornings with goodness.</p></div></div>
        <div class="bite-benefit"><span>🥗</span><div><strong>Fresh &amp; Delicious</strong><p>Made for your everyday healthy lifestyle.</p></div></div>
        <div class="bite-stay"><strong>Stay Connected!</strong><p>Something healthy and exciting is on its way. Be among the first to discover our new menu!</p><em>Your journey towards healthier mornings starts here!</em></div>
      </div>
    </div>
  </section>`;
  markup = markup.replace(
    /<section id="seven" class="poster">[\s\S]*?<\/section>/,
    biteSection
  );
  markup = markup.replace(
    /<section id="(home|why|menu|track|seven|join)"([^>]*)>/g,
    (match, routeName, attributes) => {
      const classAttribute = attributes.match(/class="([^"]*)"/);
      if (classAttribute) {
        attributes = attributes.replace(
          classAttribute[0],
          `class="spa-section ${classAttribute[1]}"`
        );
      } else {
        attributes += ' class="spa-section"';
      }
      return `<section data-spa-section="${routeName}" id="${routeName}"${attributes}>`;
    }
  );

  const header = `<header class="site-header"><nav class="wrap nav-shell">
    <a class="brand" href="#home" aria-label="Jog & Eat home"><img src="${logoUrl}" alt="Jog & Eat"></a>
    <div class="nav-links" id="site-navigation">
      <a class="nav-link active" href="#home" aria-current="page">Home</a>
      <a class="nav-link" href="#why">Why Us</a>
      <a class="nav-link" href="#menu">Menu</a>
      <a class="nav-link" href="#track">Tracker</a>
      <a class="nav-link seven-link" href="#seven">7 Bite <span>Coming Soon</span></a>
      <a class="enquire-button mobile-enquire" href="#join"><span aria-hidden="true">➤</span> Enquire</a>
    </div>
    <a class="enquire-button desktop-enquire" href="#join"><span aria-hidden="true">➤</span> Enquire</a>
    <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="site-navigation">
      <span></span><span></span><span></span>
    </button>
  </nav></header>`;
  const footer = `<footer class="reference-footer">
    <div class="footer-cta"><div class="wrap footer-cta-inner">
      <div><span>Healthy meals, delivered simply</span><h3>Ready to start your healthy journey?</h3></div>
      <a href="#join">Start an enquiry <b aria-hidden="true">→</b></a>
    </div></div>
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a href="#home" aria-label="Jog & Eat home"><img src="${logoUrl}" alt="Jog & Eat"></a>
        <h3>Eat healthy, stay fit.</h3>
        <p>Healthy breakfast subscription for busy professionals, athletes and fitness lovers in Bangalore.</p>
      </div>
      <div class="footer-column"><h4>Quick Links</h4><a href="#home">Home</a><a href="#why">Why Us</a><a href="#menu">Menu</a><a href="#track">Tracker</a><a href="#seven">7 Bite <em>(Coming Soon)</em></a><a href="#join">Enquire</a></div>
      <div class="footer-column menu-column"><h4>Our Menu</h4><a href="#menu">Oats &amp; Toasts</a><a href="#menu">Smoothies</a><a href="#menu">Juices</a><a href="#menu">Salads</a></div>
      <div class="footer-column contact-column"><h4>Get in Touch</h4><p><span>●</span> Bangalore, Karnataka</p><h4 class="follow-title">Follow Us</h4><div class="social-links">
        <a class="instagram-link" href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><defs><linearGradient id="instagram-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse"><stop stop-color="#ffd600"/><stop offset=".36" stop-color="#ff7a00"/><stop offset=".65" stop-color="#ff0169"/><stop offset="1" stop-color="#d300c5"/></linearGradient></defs><path fill="url(#instagram-gradient)" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg></a>
        <a class="linkedin-link" href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><path fill="#0a66c2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.92v5.69H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0Z"/></svg></a>
      </div></div>
    </div>
    <div class="wrap footer-bottom"><p>© 2026 Jog &amp; Eat. All rights reserved.</p><div><a href="#privacy-policy">Privacy Policy</a><span>|</span><a href="#terms-and-conditions">Terms &amp; Conditions</a></div></div>
  </footer>`;

  return markup
    .replace(/<header>[\s\S]*?<\/header>/, header)
    .replace(/<footer class="fl">[\s\S]*?<\/footer>/, footer);
}
