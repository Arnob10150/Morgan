"use client";

import { useEffect, useRef, useState } from "react";
import AOS from "aos";

type LightboxContent = {
  src: string;
  title: string;
  subtitle: string;
};

export default function ClientEffects() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxContent | null>(null);
  const [introStage, setIntroStage] = useState<"loading" | "leaving" | "done">("loading");
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setIntroStage("done");
      return;
    }
    document.body.classList.add("intro-locked");
    const leaveTimer = setTimeout(() => setIntroStage("leaving"), 700);
    const doneTimer = setTimeout(() => {
      setIntroStage("done");
      document.body.classList.remove("intro-locked");
    }, 1500);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
      document.body.classList.remove("intro-locked");
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    AOS.init({
      disable: reducedMotion,
      duration: 780,
      easing: "ease-in-out-cubic",
      once: true,
      offset: 48,
    });

    const mainNav = document.getElementById("mainNav");
    const hero = document.querySelector<HTMLElement>(".hero-section");
    const navbarToggler = document.querySelector<HTMLButtonElement>(".navbar-toggler");
    const navbarCollapse = document.querySelector<HTMLElement>(".navbar-collapse");

    const closeNavigation = () => {
      navbarCollapse?.classList.remove("show");
      navbarToggler?.setAttribute("aria-expanded", "false");
    };
    const toggleNavigation = () => {
      if (!navbarToggler || !navbarCollapse) return;
      const expanded = navbarCollapse.classList.toggle("show");
      navbarToggler.setAttribute("aria-expanded", String(expanded));
    };
    const handleDocumentClick = (event: MouseEvent) => {
      if (navbarCollapse?.classList.contains("show") && !mainNav?.contains(event.target as Node)) {
        closeNavigation();
      }
    };
    const handleGlobalKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNavigation();
    };
    navbarToggler?.addEventListener("click", toggleNavigation);
    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", handleGlobalKeydown);

    const productItems = Array.from(document.querySelectorAll<HTMLElement>(".product-gallery-item"));
    if (reducedMotion) {
      productItems.forEach((item) => item.style.setProperty("--reveal", "1"));
    }

    let scrollFrame = 0;
    const updateScrollEffects = () => {
      const scrollTop = window.scrollY;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? scrollTop / scrollableHeight : 0;
      document.documentElement.style.setProperty("--page-progress", String(progress));
      mainNav?.classList.toggle("navbar-scrolled", scrollTop > 50);
      hero?.style.setProperty("--hero-scroll", `${Math.min(scrollTop * 0.075, 34)}px`);
      setShowScrollTop((current) => {
        const shouldShow = scrollTop > 650;
        return current === shouldShow ? current : shouldShow;
      });
      if (!reducedMotion) {
        const viewportHeight = window.innerHeight;
        const revealStart = viewportHeight * 0.92;
        const revealEnd = viewportHeight * 0.4;
        productItems.forEach((item) => {
          const rect = item.getBoundingClientRect();
          const itemProgress = Math.min(Math.max((revealStart - rect.top) / (revealStart - revealEnd), 0), 1);
          item.style.setProperty("--reveal", String(itemProgress));
        });
      }
      scrollFrame = 0;
    };
    const handleScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollEffects);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScrollEffects();

    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("#mainNav .nav-link"));
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.hash))
      .filter((section): section is HTMLElement => section !== null);
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
        });
      },
      { rootMargin: "-30% 0px -62%", threshold: 0 },
    );
    sections.forEach((section) => sectionObserver.observe(section));

    const anchors = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        'a.nav-link[href^="#"], a.btn[href^="#"], a.link-arrow[href^="#"], a.hero-scroll-cue[href^="#"]',
      ),
    );
    const handleAnchorClick = (event: Event) => {
      const anchor = event.currentTarget as HTMLAnchorElement;
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector<HTMLElement>(targetId);
      if (!target) return;
      event.preventDefault();
      closeNavigation();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 78,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    };
    anchors.forEach((anchor) => anchor.addEventListener("click", handleAnchorClick));

    const handleHeroPointer = (event: PointerEvent) => {
      if (!hero || reducedMotion) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 8;
      hero.style.setProperty("--hero-x", `${x}px`);
      hero.style.setProperty("--hero-y", `${y}px`);
    };
    const resetHeroPointer = () => {
      hero?.style.setProperty("--hero-x", "0px");
      hero?.style.setProperty("--hero-y", "0px");
    };
    hero?.addEventListener("pointermove", handleHeroPointer);
    hero?.addEventListener("pointerleave", resetHeroPointer);

    const serviceCards = Array.from(document.querySelectorAll<HTMLElement>(".service-card-modern"));
    const handleCardPointer = (event: PointerEvent) => {
      if (reducedMotion) return;
      const card = event.currentTarget as HTMLElement;
      const bounds = card.getBoundingClientRect();
      const localX = event.clientX - bounds.left;
      const localY = event.clientY - bounds.top;
      card.style.setProperty("--spot-x", `${localX}px`);
      card.style.setProperty("--spot-y", `${localY}px`);
      card.style.setProperty("--tilt-x", `${((localY / bounds.height) - 0.5) * -2.2}deg`);
      card.style.setProperty("--tilt-y", `${((localX / bounds.width) - 0.5) * 2.2}deg`);
    };
    const resetCardPointer = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    };
    serviceCards.forEach((card) => {
      card.addEventListener("pointermove", handleCardPointer);
      card.addEventListener("pointerleave", resetCardPointer);
    });

    const counterFrames: number[] = [];
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-counter]"));
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const counter = entry.target as HTMLElement;
          const target = Number(counter.dataset.counter ?? 0);
          observer.unobserve(counter);
          if (reducedMotion) {
            counter.textContent = String(target);
            return;
          }
          const startedAt = performance.now();
          const animate = (now: number) => {
            const elapsed = Math.min((now - startedAt) / 1100, 1);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            counter.textContent = String(Math.round(target * eased));
            if (elapsed < 1) counterFrames.push(window.requestAnimationFrame(animate));
          };
          counterFrames.push(window.requestAnimationFrame(animate));
        });
      },
      { threshold: 0.55 },
    );
    counters.forEach((counter) => counterObserver.observe(counter));

    const lightboxTriggers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-lightbox-src]"),
    );
    const openLightbox = (event: Event) => {
      const trigger = event.currentTarget as HTMLElement;
      setLightbox({
        src: trigger.dataset.lightboxSrc ?? "",
        title: trigger.dataset.lightboxTitle ?? "Morgan Design BD",
        subtitle: trigger.dataset.lightboxSubtitle ?? "",
      });
    };
    const handleLightboxKeydown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openLightbox(event);
    };
    lightboxTriggers.forEach((trigger) => {
      trigger.addEventListener("click", openLightbox);
      trigger.addEventListener("keydown", handleLightboxKeydown);
    });

    const form = document.querySelector<HTMLFormElement>(".contact-form-wrapper form");
    const formStatus = document.getElementById("formStatus");
    let successTimer: ReturnType<typeof setTimeout> | undefined;
    let resetTimer: ReturnType<typeof setTimeout> | undefined;
    const handleSubmit = (event: SubmitEvent) => {
      event.preventDefault();
      if (!form) return;
      const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (!submitButton) return;
      const originalMarkup = submitButton.innerHTML;
      submitButton.innerHTML =
        '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span><span>Sending...</span>';
      submitButton.disabled = true;
      if (formStatus) formStatus.textContent = "Preparing your inquiry…";

      successTimer = setTimeout(() => {
        submitButton.innerHTML = '<i class="bi bi-check-circle-fill me-2" aria-hidden="true"></i><span>Inquiry Sent Successfully</span>';
        submitButton.classList.remove("btn-premium-dark");
        submitButton.classList.add("btn-success");
        if (formStatus) formStatus.textContent = "Thank you. Our team will be in touch shortly.";
        form.reset();
        resetTimer = setTimeout(() => {
          submitButton.innerHTML = originalMarkup;
          submitButton.disabled = false;
          submitButton.classList.add("btn-premium-dark");
          submitButton.classList.remove("btn-success");
          if (formStatus) formStatus.textContent = "";
        }, 3600);
      }, 1350);
    };
    form?.addEventListener("submit", handleSubmit);

    const refreshTimer = setTimeout(() => AOS.refreshHard(), 500);

    let typingCancelled = false;
    const typingTimeouts: number[] = [];
    const typeText = (el: HTMLElement | null, text: string, speed: number) =>
      new Promise<void>((resolve) => {
        if (!el) return resolve();
        if (reducedMotion) {
          el.textContent = text;
          return resolve();
        }
        el.textContent = "";
        el.classList.add("is-typing");
        let index = 0;
        const step = () => {
          if (typingCancelled) return resolve();
          index += 1;
          el.textContent = text.slice(0, index);
          if (index < text.length) {
            typingTimeouts.push(window.setTimeout(step, speed));
          } else {
            el.classList.remove("is-typing");
            resolve();
          }
        };
        typingTimeouts.push(window.setTimeout(step, speed));
      });
    const typedLine1 = document.querySelector<HTMLElement>(".hero-typed-line-1");
    const typedLine2 = document.querySelector<HTMLElement>(".hero-typed-line-2");
    const runTypewriter = async () => {
      await typeText(typedLine1, "Elevating Global", 48);
      if (typingCancelled) return;
      await typeText(typedLine2, "Apparel Standards.", 48);
    };
    const typewriterStart = window.setTimeout(runTypewriter, reducedMotion ? 0 : 1450);

    return () => {
      clearTimeout(refreshTimer);
      typingCancelled = true;
      clearTimeout(typewriterStart);
      typingTimeouts.forEach((id) => clearTimeout(id));
      window.removeEventListener("scroll", handleScroll);
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      navbarToggler?.removeEventListener("click", toggleNavigation);
      document.removeEventListener("click", handleDocumentClick);
      document.removeEventListener("keydown", handleGlobalKeydown);
      anchors.forEach((anchor) => anchor.removeEventListener("click", handleAnchorClick));
      hero?.removeEventListener("pointermove", handleHeroPointer);
      hero?.removeEventListener("pointerleave", resetHeroPointer);
      serviceCards.forEach((card) => {
        card.removeEventListener("pointermove", handleCardPointer);
        card.removeEventListener("pointerleave", resetCardPointer);
      });
      sectionObserver.disconnect();
      counterObserver.disconnect();
      counterFrames.forEach(cancelAnimationFrame);
      lightboxTriggers.forEach((trigger) => {
        trigger.removeEventListener("click", openLightbox);
        trigger.removeEventListener("keydown", handleLightboxKeydown);
      });
      form?.removeEventListener("submit", handleSubmit);
      if (successTimer) clearTimeout(successTimer);
      if (resetTimer) clearTimeout(resetTimer);
    };
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "Tab") {
        event.preventDefault();
        lightboxCloseRef.current?.focus();
      }
    };
    document.body.classList.add("lightbox-open");
    document.addEventListener("keydown", handleKeydown);
    lightboxCloseRef.current?.focus();
    return () => {
      document.body.classList.remove("lightbox-open");
      document.removeEventListener("keydown", handleKeydown);
      previousFocus?.focus();
    };
  }, [lightbox]);

  return (
    <>
      {introStage !== "done" && (
        <div className={`page-intro${introStage === "leaving" ? " page-intro-leaving" : ""}`} aria-hidden="true">
          <div className="page-intro-mark">
            MORGAN <span>DESIGN BD</span>
          </div>
          <div className="page-intro-rule" />
          <div className="page-intro-panel page-intro-panel-a" />
          <div className="page-intro-panel page-intro-panel-b" />
        </div>
      )}

      <div className="page-progress" aria-hidden="true"><span /></div>

      <div className="experience-controls" aria-label="Website controls">
        <button
          type="button"
          className={`experience-control scroll-top-control${showScrollTop ? " is-visible" : ""}`}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          tabIndex={showScrollTop ? 0 : -1}
        >
          <i className="bi bi-arrow-up" aria-hidden="true" />
          <span className="control-tooltip">Back to top</span>
        </button>
      </div>

      {lightbox && (
        <div
          className="media-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightboxTitle"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setLightbox(null);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close image viewer"
            ref={lightboxCloseRef}
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
          <div className="lightbox-stage">
            <img src={lightbox.src} alt={lightbox.title} />
            <div className="lightbox-caption">
              <span>{lightbox.subtitle}</span>
              <h2 id="lightboxTitle">{lightbox.title}</h2>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
