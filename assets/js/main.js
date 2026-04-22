(() => {
  "use strict";

  const THEME_KEY = "kamiyama-theme";
  const root = document.documentElement;
  const themeButton = document.querySelector("[data-theme-toggle]");
  const opening = document.getElementById("opening");
  const revealTargets = document.querySelectorAll(".reveal-target");
  const parallaxLayers = document.querySelectorAll(".parallax-layer");
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const readStoredTheme = () => {
    try {
      const value = localStorage.getItem(THEME_KEY);
      if (value === "dark" || value === "light") {
        return value;
      }
    } catch (error) {
      return null;
    }
    return null;
  };

  const writeStoredTheme = (theme) => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      return;
    }
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);

    if (!themeButton) {
      return;
    }

    const nextThemeLabel = theme === "dark" ? "Light" : "Dark";
    const nextThemeA11y = theme === "dark" ? "ライト" : "ダーク";
    const text = themeButton.querySelector("span");

    themeButton.setAttribute("aria-label", nextThemeA11y + "テーマへ切り替え");
    themeButton.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");

    if (text) {
      text.textContent = nextThemeLabel;
    }
  };

  const initialTheme = readStoredTheme() || (systemThemeQuery.matches ? "dark" : "light");
  applyTheme(initialTheme);

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      writeStoredTheme(next);
    });
  }

  const handleSystemThemeChange = (event) => {
    if (readStoredTheme()) {
      return;
    }
    applyTheme(event.matches ? "dark" : "light");
  };

  if (typeof systemThemeQuery.addEventListener === "function") {
    systemThemeQuery.addEventListener("change", handleSystemThemeChange);
  } else if (typeof systemThemeQuery.addListener === "function") {
    systemThemeQuery.addListener(handleSystemThemeChange);
  }

  const activateRevealEffects = () => {
    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    revealTargets.forEach((element) => observer.observe(element));
  };

  const activateParallax = () => {
    if (!parallaxLayers.length || reduceMotionQuery.matches) {
      return;
    }

    let isTicking = false;

    const updateParallax = () => {
      const scrollY = window.scrollY;

      parallaxLayers.forEach((layer) => {
        const speed = Number.parseFloat(layer.dataset.speed || "0");
        const shift = scrollY * speed;
        layer.style.setProperty("--parallax-shift", shift.toFixed(1) + "px");
      });

      isTicking = false;
    };

    const requestTick = () => {
      if (isTicking) {
        return;
      }
      isTicking = true;
      window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick);
    updateParallax();
  };

  const playOpening = () => {
    if (!opening || reduceMotionQuery.matches) {
      if (opening && reduceMotionQuery.matches) {
        opening.remove();
      }
      return;
    }

    document.body.classList.add("is-lock");
    opening.classList.add("is-ready");

    window.setTimeout(() => {
      opening.classList.add("is-exit");
      document.body.classList.remove("is-lock");
    }, 2200);

    window.setTimeout(() => {
      opening.remove();
    }, 3600);
  };

  activateRevealEffects();
  activateParallax();

  if (document.readyState === "complete") {
    playOpening();
  } else {
    window.addEventListener("load", playOpening, { once: true });
  }
})();
