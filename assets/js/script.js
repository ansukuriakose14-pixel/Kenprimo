document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const heroImage = document.querySelector(".hero-main-video");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const updateNav = () => {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  const updateHeroParallax = () => {
    if (!heroImage || reduceMotion) return;
    const offset = Math.min(window.scrollY * 0.08, 42);
    heroImage.style.transform = `scale(1.08) translateY(${offset}px)`;
  };

  const splitHeroHeadline = () => {
    const headline = document.querySelector(".hero-headline");
    if (!headline || reduceMotion) return;

    const lines = headline.innerHTML.split("<br>");
    headline.innerHTML = lines
      .map((line, index) => `<span class="split-line"><span style="animation-delay:${index * 140}ms">${line}</span></span>`)
      .join("<br>");
  };

  const setupReveals = () => {
    const revealSelectors = [
      ".services-header",
      ".service-card",
      ".work-header",
      ".clients-header",
      ".client-card",
      ".about-left",
      ".about-right",
      ".process-header",
      ".process-step",
      ".testimonials-header",
      ".testimonial-card",
      ".cta-label",
      ".cta-title",
      ".cta-body",
      ".cta-input-row",
      ".footer-top",
      ".footer-bottom"
    ];

    const elements = document.querySelectorAll(revealSelectors.join(","));

    elements.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
  };

  const setupMagneticButtons = () => {
    if (reduceMotion) return;

    const buttons = document.querySelectorAll(".btn-primary, .btn-ghost, .nav-cta, .cta-submit");

    buttons.forEach((button) => {
      button.classList.add("magnetic");

      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
        button.style.transform = `translate(${x}px, ${y}px)`;
      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  };

  splitHeroHeadline();
  setupReveals();
  setupMagneticButtons();
  updateNav();
  updateHeroParallax();

  window.addEventListener("scroll", () => {
    updateNav();
    updateHeroParallax();
  }, { passive: true });
});
