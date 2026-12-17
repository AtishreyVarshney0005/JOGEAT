import { useEffect, useState } from "react";
import logoUrl from "../assets/logo.webp";
import { pageMarkup } from "./content/pageMarkup.js";
import { pageScript } from "./content/pageScript.js";
import { heroMeals } from "./data/heroMeals.js";
import { withReferenceLayout } from "./layout/referenceLayout.js";
import { getRoute, getLegalPageMarkup } from "./pages/legalPage.js";
import "./styles.css";

let pageScriptCleanup = null;

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const updateRoute = () => setRoute(getRoute());
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    document.title = route === "privacy"
      ? "Privacy Policy | Jog & Eat"
      : route === "terms"
        ? "Terms & Conditions | Jog & Eat"
        : "Jog & Eat";
    const sectionRoutes = ["home", "why", "menu", "track", "seven", "join"];
    if (sectionRoutes.includes(route)) {
      document.querySelectorAll("[data-spa-section]").forEach((section) => {
        section.classList.toggle(
          "spa-active",
          route === "home" || section.dataset.spaSection === route
        );
      });
      document.querySelectorAll(".nav-link").forEach((link) => {
        const active = link.getAttribute("href") === `#${route}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      window.scrollTo(0, 0);

      const headings = [...document.querySelectorAll(
        "#why h2, #menu h2, #track h2, #seven h2"
      )];
      if (!("IntersectionObserver" in window)) {
        headings.forEach((heading) => heading.classList.add("heading-in-view"));
        return;
      }

      const headingObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("heading-in-view");
          headingObserver.unobserve(entry.target);
        });
      }, {
        rootMargin: "0px 0px -25% 0px",
        threshold: 0.35,
      });
      headings.forEach((heading) => headingObserver.observe(heading));

      return () => headingObserver.disconnect();
    }
  }, [route]);

  useEffect(() => {
    const favicon = document.querySelector('link[rel~="icon"]') ?? document.createElement("link");
    const hadFavicon = favicon.isConnected;
    const previousHref = favicon.getAttribute("href");
    const previousType = favicon.getAttribute("type");
    favicon.rel = "icon";
    favicon.type = "image/webp";
    favicon.href = logoUrl;
    if (!hadFavicon) document.head.appendChild(favicon);

    return () => {
      if (hadFavicon) {
        if (previousHref) favicon.setAttribute("href", previousHref);
        else favicon.removeAttribute("href");
        if (previousType) favicon.setAttribute("type", previousType);
        else favicon.removeAttribute("type");
      } else {
        favicon.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (route === "privacy" || route === "terms") {
      pageScriptCleanup?.();
      pageScriptCleanup = null;
      return;
    }
    if (pageScriptCleanup) return;

    const initializePage = () => {
      // The original page uses DOM selectors and event listeners.
      // Initialize that behavior only after React has mounted the page markup.
      window.__jogEatFrameCancel?.();
      const script = document.createElement("script");
      const scriptText = pageScript
        .replace("requestAnimationFrame(function tick(now){", "let jogFrameId;function tick(now){")
        .replace(
          "requestAnimationFrame(tick)});",
          "jogFrameId=requestAnimationFrame(tick)};window.__jogEatFrameCancel=()=>cancelAnimationFrame(jogFrameId);jogFrameId=requestAnimationFrame(tick);"
        );
      script.text = `(function(){${scriptText}})();`;
      document.body.appendChild(script);

    const heroImage = document.querySelector("#hero-meal-image");
    const heroName = document.querySelector("#hero-meal-name");
    const heroDetail = document.querySelector("#hero-meal-detail");
    const heroPrev = document.querySelector("#hero-prev");
    const heroNext = document.querySelector("#hero-next");
    const heroDots = [...document.querySelectorAll(".hero-dots button")];
    let heroIndex = 0;
    let heroImageTimer;

    const showHeroMeal = (index) => {
      heroIndex = (index + heroMeals.length) % heroMeals.length;
      const meal = heroMeals[heroIndex];
      if (heroImage) {
        window.clearTimeout(heroImageTimer);
        heroImage.style.opacity = "0";
        heroImage.style.transform = "scale(.98)";
        heroImageTimer = window.setTimeout(() => {
          heroImage.src = meal.image;
          heroImage.alt = meal.name;
          heroImage.style.opacity = "1";
          heroImage.style.transform = "scale(1)";
        }, 140);
      }
      if (heroName) heroName.textContent = meal.name;
      if (heroDetail) heroDetail.textContent = meal.detail;
      heroDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === heroIndex);
        dot.setAttribute("aria-current", dotIndex === heroIndex ? "true" : "false");
      });
    };
    const showPrevious = () => showHeroMeal(heroIndex - 1);
    const showNext = () => showHeroMeal(heroIndex + 1);
    heroPrev?.addEventListener("click", showPrevious);
    heroNext?.addEventListener("click", showNext);
    const heroDotHandlers = heroDots.map((dot) => {
      const handler = () => showHeroMeal(Number(dot.dataset.index));
      dot.addEventListener("click", handler);
      return { dot, handler };
    });
    const heroTimer = window.setInterval(showNext, 4500);

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");
    const navLinks = [...document.querySelectorAll(".nav-link")];
    const setActiveNav = (hash) => {
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === hash;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    };
    const selectNavLink = (event) => {
      setActiveNav(event.currentTarget.getAttribute("href"));
      closeMenu();
    };
    const closeMenu = () => {
      navigation?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    };
    const toggleMenu = () => {
      const isOpen = navigation?.classList.toggle("open") ?? false;
      menuToggle?.setAttribute("aria-expanded", String(isOpen));
    };
    menuToggle?.addEventListener("click", toggleMenu);
    navLinks.forEach((link) => link.addEventListener("click", selectNavLink));
    navigation?.querySelectorAll(".mobile-enquire").forEach((link) => link.addEventListener("click", closeMenu));

      pageScriptCleanup = () => {
      window.clearInterval(heroTimer);
      window.clearTimeout(heroImageTimer);
      heroPrev?.removeEventListener("click", showPrevious);
      heroNext?.removeEventListener("click", showNext);
      heroDotHandlers.forEach(({ dot, handler }) => dot.removeEventListener("click", handler));
      menuToggle?.removeEventListener("click", toggleMenu);
      navLinks.forEach((link) => link.removeEventListener("click", selectNavLink));
      navigation?.querySelectorAll(".mobile-enquire").forEach((link) => link.removeEventListener("click", closeMenu));
      window.__jogEatFrameCancel?.();
        script.remove();
      };
    };

    const idleHandle = window.requestIdleCallback
      ? window.requestIdleCallback(initializePage, { timeout: 1200 })
      : window.setTimeout(initializePage, 0);

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idleHandle);
      else window.clearTimeout(idleHandle);
      pageScriptCleanup?.();
      pageScriptCleanup = null;
    };
  }, [route]);

  useEffect(() => () => {
    pageScriptCleanup?.();
    pageScriptCleanup = null;
  }, []);

  const isLegalRoute = route === "privacy" || route === "terms";
  const markup = isLegalRoute ? getLegalPageMarkup(route) : pageMarkup;
  return <div dangerouslySetInnerHTML={{ __html: withReferenceLayout(markup) }} />;
}
