(() => {
  const root = document.documentElement;
  root.classList.add("js");

  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  const closeMenu = (returnFocus = false) => {
    if (!menuToggle || !siteNav) return;
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    if (returnFocus) menuToggle.focus();
  };

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      siteNav.classList.toggle("is-open", !isOpen);
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu(true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = themeToggle?.querySelector("[data-theme-label]");

  const syncThemeControl = () => {
    if (!themeToggle || !themeLabel) return;
    const isLight = root.dataset.theme === "light";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} mode`);
    themeLabel.textContent = `${isLight ? "Dark" : "Light"} mode`;
  };

  syncThemeControl();
  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    if (nextTheme === "light") root.dataset.theme = "light";
    else root.removeAttribute("data-theme");
    try {
      localStorage.setItem("kabir-theme", nextTheme);
    } catch (_) {}
    syncThemeControl();
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  if (!reducedMotion && "IntersectionObserver" in window) {
    const revealItems = document.querySelectorAll(".reveal");
    if (revealItems.length) {
      root.classList.add("motion-ready");
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });
      revealItems.forEach((item) => observer.observe(item));
    }
  }

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim() || `Portfolio enquiry from ${name}`;
    const message = String(formData.get("message") || "").trim();
    const body = `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`;
    const mailto = `mailto:hire.borhankabir@hotmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (formStatus) {
      formStatus.textContent = "Your email app should open with a prefilled draft. The site does not send or store your message.";
    }
    window.location.href = mailto;
  });
})();
