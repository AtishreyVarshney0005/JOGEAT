import logoUrl from "../../assets/logo.webp";
import biteImageUrl from "../../assets/optimized/7-bite-banner.webp";
import contactImageUrl from "../../assets/optimized/img-2.webp";
import { heroMeals } from "../data/heroMeals.js";

export function withReferenceLayout(markup, route = "home") {
  const createRouteHero = ({
    eyebrow,
    title,
    description,
    actionLabel,
    actionHref,
    asideLabel,
    asideText,
  }) => `<div class="contact-hero route-hero">
    <div class="contact-hero-grid" aria-hidden="true"></div>
    <div class="contact-hero-glow" aria-hidden="true"></div>
    <svg class="contact-hero-cables" aria-hidden="true" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice">
      <g><path d="M-40 120 C300 200 520 40 780 90 S1200 230 1480 60" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1"></path><path d="M-40 120 C300 200 520 40 780 90 S1200 230 1480 60" fill="none" pathLength="1000" class="contact-hero-signal" stroke="#a8db48" stroke-width="1.5" stroke-linecap="round"></path></g>
      <g><path d="M-40 460 C320 400 560 540 820 480 S1240 380 1480 450" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1"></path><path d="M-40 460 C320 400 560 540 820 480 S1240 380 1480 450" fill="none" pathLength="1000" class="contact-hero-signal contact-hero-signal-reverse" stroke="#a8db48" stroke-width="1.5" stroke-linecap="round"></path></g>
    </svg>
    <div class="wrap contact-hero-inner">
      <div class="contact-hero-copy">
        <span class="contact-hero-eyebrow"><i aria-hidden="true"></i> ${eyebrow}</span>
        <h1>${title}</h1>
        <p>${description}</p>
        <a class="contact-hero-button" href="${actionHref}">${actionLabel} <b aria-hidden="true">↗</b></a>
      </div>
      <div class="contact-hero-aside route-hero-aside">
        <span>${asideLabel}</span>
        <p>${asideText}</p>
        <a class="route-hero-link" href="${actionHref}">${actionLabel} <b aria-hidden="true">→</b></a>
      </div>
    </div>
  </div>`;

  const insertRouteHero = (source, routeName, hero) => {
    const sectionStart = source.indexOf(`<section id="${routeName}"`);
    if (sectionStart === -1) return source;
    const openTagEnd = source.indexOf(">", sectionStart);
    if (openTagEnd === -1) return source;
    const insertAt = openTagEnd + 1;
    return source.slice(0, insertAt) + hero + source.slice(insertAt);
  };

  const heroStart = markup.indexOf('<div class="wrap hero">');
  const heroEnd = markup.indexOf('<section id="why"', heroStart);
  if (heroStart !== -1 && heroEnd !== -1) {
    const hero = `<section id="home" class="hero-reference">
      <div class="wrap hero-reference-shell">
        <div class="hero-copy">
          <div class="hero-eyebrow"><span aria-hidden="true">♡</span> Healthy Choices. Happier You!</div>
          <h1 id="home-hero-title" aria-label="Fuel Your Morning. Eat Healthy. Live Better."><strong id="home-hero-lead" class="hero-typing-current" aria-hidden="true">Fuel Your Morning.</strong><br><em id="home-hero-line-two" aria-hidden="true">Eat Healthy.</em><br><span id="home-hero-line-three" aria-hidden="true">Live Better.</span></h1>
          <p>Fresh bowls, nutritious meals and a healthier lifestyle — all in one place.</p>
          <div class="hero-actions"><a class="hero-primary" href="#menu">Explore Menu <b aria-hidden="true">→</b></a><a class="hero-secondary" href="#join"><b aria-hidden="true">✉</b> Enquire Now</a></div>
          <div class="hero-features"><span><b>◉</b>100% Natural</span><span><b>✚</b>Fitness Focused</span><span><b>♟</b>Community Driven</span><span><b>☺</b>Better You</span></div>
        </div>
        <div class="hero-showcase">
          <div class="hero-image-ring"><img id="hero-meal-image" src="${heroMeals[0].image}" alt="${heroMeals[0].name}" width="1536" height="1024" fetchpriority="high" decoding="async"></div>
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
  const bulkSection = `<section data-spa-section="why" class="spa-section bulk-section" aria-labelledby="bulk-heading">
    <div class="bulk-band">
      <div class="bulk-panel">
        <div class="bulk-accent" aria-hidden="true"></div>
        <div class="bulk-accent-2" aria-hidden="true"></div>
        <div class="bulk-inner">
          <div class="bulk-media">
            <img src="${contactImageUrl}" alt="Kinnow bulk breakfast boxes" width="1940" height="1293" loading="lazy" decoding="async">
          </div>
          <div class="bulk-copy">
            <h2 id="bulk-heading">Need more Quantity?</h2>
            <p>For bulk meal plans, office breakfasts, or event catering - Kinnow has got you covered.</p>
            <a href="#menu" class="order-button">Menu</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
  const whyStart = markup.indexOf('<section id="why"');
  const whyEnd = markup.indexOf("</section>", whyStart);
  if (whyStart !== -1 && whyEnd !== -1) {
    const insertAt = whyEnd + "</section>".length;
    markup = markup.slice(0, insertAt) + bulkSection + markup.slice(insertAt);
  }
  const biteSection = `<section id="seven" class="bite-section">
    <div class="wrap bite-shell">
      <div class="bite-visual">
        <span class="bite-badge">Coming Soon</span>
        <img src="${biteImageUrl}" alt="Fresh healthy breakfast bowl" width="2052" height="766" loading="lazy" decoding="async">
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
  const contactSection = `<section id="join" class="contact-section">
    <div class="contact-background" style="--contact-image: url('${contactImageUrl}')"></div>
    <div class="contact-hero route-hero">
      <div class="contact-hero-grid" aria-hidden="true"></div>
      <div class="contact-hero-glow" aria-hidden="true"></div>
      <svg class="contact-hero-cables" aria-hidden="true" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice">
        <g><path d="M-40 120 C300 200 520 40 780 90 S1200 230 1480 60" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1"></path><path d="M-40 120 C300 200 520 40 780 90 S1200 230 1480 60" fill="none" pathLength="1000" class="contact-hero-signal" stroke="#a8db48" stroke-width="1.5" stroke-linecap="round"></path></g>
        <g><path d="M-40 460 C320 400 560 540 820 480 S1240 380 1480 450" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1"></path><path d="M-40 460 C320 400 560 540 820 480 S1240 380 1480 450" fill="none" pathLength="1000" class="contact-hero-signal contact-hero-signal-reverse" stroke="#a8db48" stroke-width="1.5" stroke-linecap="round"></path></g>
      </svg>
      <div class="wrap contact-hero-inner">
        <div class="contact-hero-copy">
          <span class="contact-hero-eyebrow"><i aria-hidden="true"></i> Contact Us</span>
          <h1>Contact <em>Jog &amp; Eat</em></h1>
          <p>Planning a healthy breakfast subscription or need help choosing the right meal plan? Send us a message and we'll get back to you soon.</p>
          <button class="contact-hero-button" type="button" data-contact-scroll>Send us a message <b aria-hidden="true">↗</b></button>
        </div>
        <div class="contact-hero-aside">
          <span>Follow Us</span>
          <p>Stay connected for healthy updates, new menus and fresh ideas.</p>
          <div class="contact-hero-social">
            <a class="instagram-link" href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><defs><linearGradient id="contact-hero-instagram-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse"><stop stop-color="#ffd600"/><stop offset=".36" stop-color="#ff7a00"/><stop offset=".65" stop-color="#ff0169"/><stop offset="1" stop-color="#d300c5"/></linearGradient></defs><path fill="url(#contact-hero-instagram-gradient)" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg><span>Instagram</span><b aria-hidden="true">↗</b></a>
            <a class="linkedin-link" href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><path fill="#0a66c2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.92v5.69H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0Z"/></svg><span>LinkedIn</span><b aria-hidden="true">↗</b></a>
          </div>
        </div>
      </div>
    </div>
    <div class="wrap contact-shell">
      <div class="contact-info">
        <span class="contact-kicker"><b aria-hidden="true">◒</b> Contact Us</span>
        <h2>Get in Touch<br>with <em>7 Bite</em></h2>
        <p>Have questions, suggestions, or just want to say hello? We'd love to hear from you!</p>
        <div class="contact-social">
          <strong>Follow Us</strong>
          <span>Stay connected for updates!</span>
          <div class="social-links">
            <a class="instagram-link" href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><defs><linearGradient id="contact-instagram-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse"><stop stop-color="#ffd600"/><stop offset=".36" stop-color="#ff7a00"/><stop offset=".65" stop-color="#ff0169"/><stop offset="1" stop-color="#d300c5"/></linearGradient></defs><path fill="url(#contact-instagram-gradient)" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg></a>
            <a class="linkedin-link" href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><path fill="#0a66c2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.92v5.69H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0Z"/></svg></a>
          </div>
        </div>
      </div>
      <div class="contact-form-panel" id="contact-form">
        <div class="contact-form-title"><span aria-hidden="true">➤</span><div><h3>Send Us a Message</h3><p>We're here to help. Drop us a message and we'll get back to you soon.</p></div></div>
        <form class="enq contact-form" id="enq">
          <div class="contact-form-row">
            <label><span aria-hidden="true">♟</span><input required name="name" autocomplete="name" placeholder="Your Name *"></label>
            <label><span aria-hidden="true">☎</span><input required name="phone" type="tel" autocomplete="tel" placeholder="Your Phone *"></label>
          </div>
          <label><span aria-hidden="true">✉</span><input name="email" type="email" autocomplete="email" placeholder="Your Email *"></label>
          <label class="contact-select"><span aria-hidden="true">▦</span><select name="who" aria-label="Subject"><option value="">Select subject</option><option>Society / apartment community</option><option>Athlete</option><option>Gym member</option><option>Busy professional</option></select></label>
          <label class="contact-message"><span aria-hidden="true">▤</span><textarea name="msg" rows="4" placeholder="Your Message *"></textarea></label>
          <div class="contact-form-actions"><button class="btn" type="submit">Send Message <b aria-hidden="true">→</b></button><p id="ok" aria-live="polite"></p><em>We'll get back to you soon! ♡</em></div>
        </form>
      </div>
    </div>
  </section>`;
  markup = markup.replace(
    /<section id="join" class="wrap">[\s\S]*?<\/section>/,
    contactSection
  );
  markup = insertRouteHero(markup, "why", createRouteHero({
    eyebrow: "Why Us",
    title: "Why Choose <em>Jog &amp; Eat</em>",
    description: "Fresh, balanced breakfasts made for busy mornings, active routines and healthier everyday habits.",
    actionLabel: "Explore our menu",
    actionHref: "#menu",
    asideLabel: "Built for Your Morning",
    asideText: "From apartment communities and athletes to gym lovers and busy professionals.",
  }));
  markup = insertRouteHero(markup, "menu", createRouteHero({
    eyebrow: "Our Menu",
    title: "Fresh Food,<br><em>Made for You</em>",
    description: "Explore oats, toasts, smoothies, juices and salads prepared to make every morning delicious and balanced.",
    actionLabel: "Track your meal",
    actionHref: "#track",
    asideLabel: "Fresh Every Day",
    asideText: "Choose from nourishing breakfast options and build a routine that feels good.",
  }));
  markup = insertRouteHero(markup, "track", createRouteHero({
    eyebrow: "Calorie & Protein Tracker",
    title: "Track Your<br><em>Daily Goals</em>",
    description: "Set your targets, log your meals and see your calories and protein progress throughout the day.",
    actionLabel: "Explore the menu",
    actionHref: "#menu",
    asideLabel: "Build Better Habits",
    asideText: "Simple daily tracking helps you stay aware of the nutrition that fuels your routine.",
  }));
  markup = insertRouteHero(markup, "seven", createRouteHero({
    eyebrow: "Coming Soon",
    title: "Meet <em>7 Bite</em>",
    description: "Seven exciting healthy breakfast bites are on the way, thoughtfully prepared for taste, nutrition and everyday energy.",
    actionLabel: "Notify me",
    actionHref: "#join",
    asideLabel: "Seven Healthy Bites",
    asideText: "Stay connected and be among the first to discover our newest healthy menu.",
  }));
  markup = insertRouteHero(markup, "faq", createRouteHero({
    eyebrow: "FAQ",
    title: "Questions?<br><em>We’ve Got Answers</em>",
    description: "Learn more about our vegetarian meals, subscriptions, delivery and how to make the most of your plan.",
    actionLabel: "Browse FAQs",
    actionHref: "#faq",
    asideLabel: "Helpful, Clear Answers",
    asideText: "Find the details you need to make healthy mornings a little easier.",
  }));
  markup = markup.replace(
    /<section id="(home|why|menu|track|seven|faq|join)"([^>]*)>/g,
    (match, routeName, attributes) => {
      const classAttribute = attributes.match(/class="([^"]*)"/);
      const initialActive = route === "home"
        ? routeName === "home"
        : routeName === route;
      if (classAttribute) {
        attributes = attributes.replace(
          classAttribute[0],
          `class="spa-section ${classAttribute[1]}${initialActive ? " spa-active" : ""}"`
        );
      } else {
        attributes += ` class="spa-section${initialActive ? " spa-active" : ""}"`;
      }
      return `<section data-spa-section="${routeName}" id="${routeName}"${attributes}>`;
    }
  );

  const activeRoute = route === "home" ? "home" : route;
  const navLink = (routeName, label, extraClass = "") => {
    const isActive = activeRoute === routeName;
    return `<a class="nav-link${extraClass ? ` ${extraClass}` : ""}${isActive ? " active" : ""}" href="#${routeName}"${isActive ? ' aria-current="page"' : ""}>${label}</a>`;
  };
  const header = `<header class="site-header"><nav class="wrap nav-shell">
    <a class="brand" href="#home" aria-label="Jog & Eat home"><img src="${logoUrl}" alt="Jog & Eat"></a>
    <div class="nav-links" id="site-navigation">
      ${navLink("home", "Home")}
      ${navLink("why", "Why Us")}
      ${navLink("menu", "Menu")}
      ${navLink("track", "Tracker")}
      ${navLink("seven", '7 Bite <span>Coming Soon</span>', "seven-link")}
      ${navLink("faq", "FAQ", "faq-nav-link")}
      <a class="enquire-button mobile-enquire" href="#join"><span aria-hidden="true">➤</span> Enquire</a>
    </div>
    <a class="enquire-button desktop-enquire" href="#join"><span aria-hidden="true">➤</span> Enquire</a>
    <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="site-navigation">
      <span></span><span></span><span></span>
    </button>
  </nav></header>`;
  const footer = `<footer class="reference-footer">
    <div class="footer-food-floats" aria-hidden="true">
      ${heroMeals.map((meal, index) => `<img class="footer-food-float${index === 3 || index === 6 ? " footer-food-float-front" : ""}" src="${meal.image}" alt="" loading="lazy" decoding="async">`).join("")}
    </div>
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <a href="#home" aria-label="Jog & Eat home"><img src="${logoUrl}" alt="Jog & Eat"></a>
        <h3>Eat healthy, stay fit.</h3>
        <p>Healthy breakfast subscription for busy professionals, athletes and fitness lovers in Bangalore.</p>
      </div>
      <div class="footer-column"><h4>Quick Links</h4><a href="#home">Home</a><a href="#why">Why Us</a><a href="#menu">Menu</a><a href="#track">Tracker</a><a href="#seven">7 Bite <em>(Coming Soon)</em></a><a href="#faq">FAQ</a><a href="#join">Contact Us</a></div>
      <div class="footer-column menu-column"><h4>Our Menu</h4><a href="#menu">Oats &amp; Toasts</a><a href="#menu">Smoothies</a><a href="#menu">Juices</a><a href="#menu">Salads</a></div>
      <div class="footer-column contact-column"><h4>Get in Touch</h4><p><span>●</span> Bangalore, Karnataka</p><h4 class="follow-title">Follow Us</h4><div class="social-links">
        <a class="instagram-link" href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><defs><linearGradient id="instagram-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse"><stop stop-color="#ffd600"/><stop offset=".36" stop-color="#ff7a00"/><stop offset=".65" stop-color="#ff0169"/><stop offset="1" stop-color="#d300c5"/></linearGradient></defs><path fill="url(#instagram-gradient)" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg></a>
        <a class="linkedin-link" href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><path fill="#0a66c2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.92v5.69H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0Z"/></svg></a>
      </div></div>
    </div>
    <div class="wrap footer-bottom"><p>© 2026 Jog &amp; Eat. All rights reserved.</p><div><a href="#privacy-policy">Privacy Policy</a><span>|</span><a href="#terms-and-conditions">Terms &amp; Conditions</a></div></div>
  </footer>`;

  let result = markup
    .replace(/<header>[\s\S]*?<\/header>/, header)
    .replace(/<footer class="fl">[\s\S]*?<\/footer>/, footer);
  return result;
}
