import React, { useEffect, useState } from "react";
import logoUrl from "../assets/logo.webp";
import { pageMarkup } from "./content/pageMarkup.js";
import { pageScript } from "./content/pageScript.js";
import { heroMeals } from "./data/heroMeals.js";
import { withReferenceLayout } from "./layout/referenceLayout.js";
import { getRoute, getLegalPageMarkup } from "./pages/legalPage.js";
import "./styles.css";

let pageScriptCleanup = null;
const menuPhotos = Object.fromEntries(
  Object.entries(import.meta.glob("../assets/Menu/*.webp", {
    eager: true,
    import: "default",
  })).map(([path, url]) => [path.split("/").pop(), url])
);

function animateHeadingTyping(heading) {
  if (
    !heading.matches("#why h2, #menu h2, #track h2, #faq h2")
    || window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const originalMarkup = heading.dataset.typingMarkup || heading.innerHTML;
  heading.dataset.typingMarkup = originalMarkup;
  heading.innerHTML = originalMarkup;
  heading.setAttribute("aria-label", heading.textContent.replace(/\s+/g, " ").trim());

  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  const textParts = textNodes.map((textNode) => ({
    textNode,
    parts: textNode.textContent.split(/(\s+)/),
  }));
  const characterCount = textParts.reduce(
    (count, { parts }) => count + parts.reduce(
      (partCount, part) => partCount + (/^\s+$/.test(part) ? 0 : Array.from(part).length),
      0
    ),
    0
  );
  const characterDuration = 2000 / Math.max(characterCount, 1);
  let characterIndex = 0;

  textParts.forEach(({ textNode, parts }) => {
    const fragment = document.createDocumentFragment();
    parts.forEach((part) => {
      if (/^\s+$/.test(part)) {
        fragment.append(document.createTextNode(part));
        return;
      }

      Array.from(part).forEach((character) => {
        const span = document.createElement("span");
        span.className = "typing-char";
        span.setAttribute("aria-hidden", "true");
        span.textContent = character;
        span.style.animationDelay = `${characterIndex * characterDuration}ms`;
        span.style.animationDuration = `${characterDuration}ms`;
        fragment.append(span);
        characterIndex += 1;
      });
    });
    textNode.replaceWith(fragment);
  });
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const updateRoute = () => setRoute(getRoute());
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    const videos = [...document.querySelectorAll(".why-video-frame video")];
    if (!videos.length) return;

    const loadVideo = (video) => {
      const sources = [...video.querySelectorAll("source[data-src]")];
      sources.forEach((source) => {
        source.src = source.dataset.src;
        source.removeAttribute("data-src");
      });
      if (sources.length) video.load();
    };

    if (!("IntersectionObserver" in window)) {
      videos.forEach(loadVideo);
      return () => videos.forEach((video) => video.pause());
    }

    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (!entry.isIntersecting) {
          video.pause();
          return;
        }

        loadVideo(video);
        if (video.querySelector("source[src]") && video.paused) {
          video.play().catch((error) => {
            if (error.name !== "AbortError") {
              console.warn("Unable to resume the visible showcase video.", error);
            }
          });
        }
      });
    }, {
      rootMargin: "200px 0px",
    });

    videos.forEach((video) => videoObserver.observe(video));
    return () => {
      videoObserver.disconnect();
      videos.forEach((video) => video.pause());
    };
  }, [route]);

  useEffect(() => {
    document.querySelectorAll(".route-hero").forEach((hero) => {
      const ownerSection = hero.closest("[data-spa-section]");
      const isCurrentPageHero =
        route !== "home" && ownerSection?.dataset.spaSection === route;
      hero.classList.toggle("route-hero-visible", isCurrentPageHero);
    });
  }, [route]);

  useEffect(() => {
    document.title = route === "privacy"
      ? "Privacy Policy | Jog & Eat"
      : route === "terms"
        ? "Terms & Conditions | Jog & Eat"
        : route === "faq"
          ? "FAQ | Jog & Eat"
          : "Jog & Eat";
    const sectionRoutes = ["home", "why", "menu", "track", "seven", "faq", "join"];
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
        "#why h2, #menu h2, #track h2, #seven h2, #faq h2"
      )];
      if (!("IntersectionObserver" in window)) {
        headings.forEach((heading) => {
          heading.classList.add("heading-in-view");
          animateHeadingTyping(heading);
        });
        return;
      }

      const headingObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("heading-in-view");
          animateHeadingTyping(entry.target);
          headingObserver.unobserve(entry.target);
        });
      }, {
        rootMargin: "0px",
        threshold: 0.9,
      });
      headings.forEach((heading) => headingObserver.observe(heading));

      return () => headingObserver.disconnect();
    }
  }, [route]);

  useEffect(() => {
    if (route !== "home") return;

    const title = document.querySelector("#home-hero-title");
    const segments = [
      document.querySelector("#home-hero-lead"),
      document.querySelector("#home-hero-line-two"),
      document.querySelector("#home-hero-line-three"),
    ];
    if (!title || segments.some((segment) => !segment)) return;

    const headlines = [
      ["Fuel Your Morning.", "Eat Healthy.", "Live Better."],
      ["Start Fresh.", "Eat Clean.", "Feel Amazing."],
      ["Choose Healthy.", "Eat Fresh.", "Live Happy."],
      ["Power Your Day.", "Eat Smart.", "Stay Strong."],
      ["Fresh Food.", "Better Choices.", "Brighter Life."],
    ];
    const setCurrentSegment = (index) => {
      segments.forEach((segment, segmentIndex) => {
        segment.classList.toggle("hero-typing-current", segmentIndex === index);
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      segments.forEach((segment, index) => {
        segment.textContent = headlines[0][index];
      });
      title.setAttribute("aria-label", headlines[0].join(" "));
      setCurrentSegment(-1);
      return;
    }

    let headlineIndex = 0;
    let segmentIndex = 0;
    let characterIndex = 0;
    let timer;

    const typeNextCharacter = () => {
      const currentHeadline = headlines[headlineIndex];
      if (segmentIndex >= currentHeadline.length) {
        segmentIndex = currentHeadline.length - 1;
        setCurrentSegment(segmentIndex);
        timer = window.setTimeout(deletePreviousHeadline, 2000);
        return;
      }

      const characters = Array.from(currentHeadline[segmentIndex]);
      if (characterIndex >= characters.length) {
        segmentIndex += 1;
        characterIndex = 0;
        typeNextCharacter();
        return;
      }

      setCurrentSegment(segmentIndex);
      segments[segmentIndex].textContent += characters[characterIndex];
      characterIndex += 1;
      timer = window.setTimeout(typeNextCharacter, 55);
    };

    const deletePreviousHeadline = () => {
      if (segmentIndex < 0) {
        headlineIndex = (headlineIndex + 1) % headlines.length;
        title.setAttribute("aria-label", headlines[headlineIndex].join(" "));
        segmentIndex = 0;
        characterIndex = 0;
        typeNextCharacter();
        return;
      }

      setCurrentSegment(segmentIndex);
      const characters = Array.from(segments[segmentIndex].textContent);
      if (characters.length === 0) {
        segmentIndex -= 1;
        deletePreviousHeadline();
        return;
      }

      segments[segmentIndex].textContent = characters.slice(0, -1).join("");
      timer = window.setTimeout(deletePreviousHeadline, 30);
    };

    segments.forEach((segment) => {
      segment.textContent = "";
    });
    title.setAttribute("aria-label", headlines[headlineIndex].join(" "));
    setCurrentSegment(0);
    typeNextCharacter();

    return () => window.clearTimeout(timer);
  }, [route]);

  useEffect(() => {
    const bulkSection = document.querySelector(".bulk-section");
    if (!bulkSection) return;

    if (!("IntersectionObserver" in window)) {
      bulkSection.classList.add("bulk-in-view");
      return;
    }

    const bulkObserver = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      bulkSection.classList.add("bulk-in-view");
      bulkObserver.unobserve(bulkSection);
    }, {
      threshold: 0.15,
    });
    bulkObserver.observe(bulkSection);

    return () => bulkObserver.disconnect();
  }, [route]);

  useEffect(() => {
    const elements = [...document.querySelectorAll(
      "#why.spa-active h2, #why.spa-active .lead, #why.spa-active .wc,"
      + " #why.spa-active .why-video-row,"
      + " #menu.spa-active h2, #track.spa-active h2,"
      + " #seven.spa-active .bite-copy, #seven.spa-active .bite-benefits,"
      + " #join.spa-active .contact-hero-copy, #join.spa-active .contact-hero-aside,"
      + " #join.spa-active .contact-info, #join.spa-active .contact-form-panel"
    )];
    if (!elements.length) return;

    elements.forEach((element, index) => {
      element.classList.add("scroll-reveal-ready");
      element.style.setProperty("--scroll-reveal-delay", `${Math.min(index, 5) * 70}ms`);
    });
    const resetReveal = () => {
      elements.forEach((element) => {
        element.classList.remove("scroll-reveal-ready", "scroll-reveal-in-view");
        element.style.removeProperty("--scroll-reveal-delay");
      });
    };

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("scroll-reveal-in-view"));
      return resetReveal;
    }

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("scroll-reveal-in-view");
        revealObserver.unobserve(entry.target);
      });
    }, {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.12,
    });
    elements.forEach((element) => revealObserver.observe(element));

    return () => {
      revealObserver.disconnect();
      resetReveal();
    };
  }, [route]);

  useEffect(() => {
    const button = document.querySelector("[data-contact-scroll]");
    const form = document.querySelector("#contact-form");
    if (!button || !form) return;

    const scrollToForm = () => form.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    button.addEventListener("click", scrollToForm);
    return () => button.removeEventListener("click", scrollToForm);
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
        .replace("const PHOTOS={};", `const PHOTOS=${JSON.stringify(menuPhotos)};`)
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
    const heroTimer = route === "home"
      ? window.setInterval(showNext, 2000)
      : null;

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
      if (heroTimer !== null) window.clearInterval(heroTimer);
      window.clearTimeout(heroImageTimer);
      heroPrev?.removeEventListener("click", showPrevious);
      heroNext?.removeEventListener("click", showNext);
      heroDotHandlers.forEach(({ dot, handler }) => dot.removeEventListener("click", handler));
      menuToggle?.removeEventListener("click", toggleMenu);
      navLinks.forEach((link) => link.removeEventListener("click", selectNavLink));
      navigation?.querySelectorAll(".mobile-enquire").forEach((link) => link.removeEventListener("click", closeMenu));
      window.__jogEatFrameCancel?.();
      window.__jogEatCarouselCancel?.();
      window.__jogEatMenuObserverDisconnect?.();
      window.__jogEatMenuResizeCleanup?.();
      window.__jogEatFrameCancel = null;
      window.__jogEatCarouselCancel = null;
      window.__jogEatMenuObserverDisconnect = null;
      window.__jogEatMenuResizeCleanup = null;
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
  return <div dangerouslySetInnerHTML={{ __html: withReferenceLayout(markup, route) }} />;
}
