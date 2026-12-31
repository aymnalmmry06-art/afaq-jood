(() => {
  const root = document.documentElement;
  const languageButtons = [...document.querySelectorAll("[data-lang]")];
  const menuButton = document.querySelector(".menuToggle");
  const mobileNav = document.querySelector(".mobileNav");
  const themeButton = document.querySelector(".themeToggle");
  const backToTop = document.querySelector(".backToTop");
  const siteDescription = document.querySelector('meta[name="description"]');
  const openGraphTitle = document.querySelector('meta[property="og:title"]');
  const openGraphDescription = document.querySelector('meta[property="og:description"]');
  const descriptions = {
    ar: root.dataset.seoDescriptionAr || "آفاق جود تنسق إجراءات الموافقة النوعية لأجهزة الاتصالات وتقنية المعلومات في اليمن، مع مساري صنعاء وعدن ومراجعة الملف الفني والنماذج.",
    en: root.dataset.seoDescriptionEn || "AFAQ JOOD coordinates Type Approval for telecom and IT equipment in Yemen, including the Sana’a and Aden routes, technical-file review and application forms."
  };
  const titles = {
    ar: root.dataset.seoTitleAr || "آفاق جود | الموافقة النوعية في اليمن",
    en: root.dataset.seoTitleEn || "AFAQ JOOD | Type Approval in Yemen"
  };
  const openGraphDescriptions = {
    ar: root.dataset.ogDescriptionAr || "تنسيق الموافقات النوعية لأجهزة الاتصالات وتقنية المعلومات في اليمن — صنعاء وعدن.",
    en: root.dataset.ogDescriptionEn || "Type Approval coordination for telecom and information technology equipment in Yemen — Sana’a and Aden."
  };

  function setLanguage(language) {
    const next = language === "en" ? "en" : "ar";
    root.lang = next;
    root.dir = next === "ar" ? "rtl" : "ltr";
    document.title = titles[next];
    if (siteDescription) siteDescription.content = descriptions[next];
    if (openGraphTitle) openGraphTitle.content = titles[next];
    if (openGraphDescription) openGraphDescription.content = openGraphDescriptions[next];
    document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
      element.textContent = element.dataset[next];
    });
    document.querySelectorAll("[data-ar-alt][data-en-alt]").forEach((element) => {
      element.alt = element.dataset[`${next}Alt`];
    });
    document.querySelectorAll("[data-ar-label][data-en-label]").forEach((element) => {
      element.setAttribute("aria-label", element.dataset[`${next}Label`]);
    });
    languageButtons.forEach((button) => {
      const active = button.dataset.lang === next;
      button.setAttribute("aria-pressed", String(active));
    });
    if (menuButton) {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-label", open
        ? (next === "ar" ? "إغلاق القائمة" : "Close menu")
        : (next === "ar" ? "فتح القائمة" : "Open menu"));
    }
    try { localStorage.setItem("afaq-yemen-language", next); } catch {}
  }

  function setTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    root.dataset.theme = next;
    if (themeButton) {
      const language = root.lang || "ar";
      const label = next === "dark"
        ? (language === "ar" ? "التبديل إلى الوضع الفاتح" : "Switch to light mode")
        : (language === "ar" ? "التبديل إلى الوضع الداكن" : "Switch to dark mode");
      themeButton.setAttribute("aria-label", label);
      themeButton.setAttribute("aria-pressed", String(next === "dark"));
    }
    try { localStorage.setItem("afaq-yemen-theme", next); } catch {}
  }

  languageButtons.forEach((button) => button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    setTheme(root.dataset.theme);
  }));

  if (themeButton) themeButton.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  if (menuButton && mobileNav) {
    menuButton.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open
        ? (root.lang === "ar" ? "إغلاق القائمة" : "Close menu")
        : (root.lang === "ar" ? "فتح القائمة" : "Open menu"));
    });
    mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  if (backToTop) {
    const updateBackToTop = () => {
      backToTop.classList.toggle("isVisible", window.scrollY > 360);
    };
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    backToTop.addEventListener("click", () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
    updateBackToTop();
  }

  let savedLanguage = "ar";
  let savedTheme = "light";
  try {
    savedLanguage = localStorage.getItem("afaq-yemen-language") || savedLanguage;
    savedTheme = localStorage.getItem("afaq-yemen-theme") || savedTheme;
  } catch {}
  setLanguage(savedLanguage);
  setTheme(savedTheme);
})();
