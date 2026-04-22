(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const reduceMotionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = reduceMotionMedia.matches;

  let lenis = null;
  let resizeTimer = null;

  const updateHeaderState = (positionY) => {
    if (!header) {
      return;
    }
    const hasScrolled = positionY > 24;
    header.classList.toggle("is-scrolled", hasScrolled);
  };

  const closeMenu = () => {
    if (!navToggle || !siteNav) {
      return;
    }
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
    header?.classList.remove("menu-open");
  };

  const toggleMenu = () => {
    if (!navToggle || !siteNav) {
      return;
    }
    const isOpen = navToggle.classList.toggle("is-open");
    siteNav.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    header?.classList.toggle("menu-open", isOpen);
  };

  if (navToggle) {
    navToggle.addEventListener("click", toggleMenu);
  }

  if (siteNav) {
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 768) {
          closeMenu();
        }
      });
    });
  }

  document.querySelectorAll(".media-frame img").forEach((img) => {
    img.addEventListener("error", () => {
      const frame = img.closest(".media-frame");
      if (!frame) {
        return;
      }
      frame.classList.add("is-fallback");
      if (!img.alt) {
        img.alt = frame.getAttribute("data-fallback") || "画像を読み込めませんでした";
      }
    });
  });

  if (!prefersReducedMotion && typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      smoothWheel: true,
      smoothTouch: false,
      duration: 1.12,
      easing: (value) => Math.min(1, 1.001 - Math.pow(2, -10 * value))
    });

    const animateLenis = (time) => {
      lenis.raf(time);
      window.requestAnimationFrame(animateLenis);
    };

    window.requestAnimationFrame(animateLenis);
    lenis.on("scroll", ({ animatedScroll }) => updateHeaderState(animatedScroll));
  } else {
    window.addEventListener(
      "scroll",
      () => {
        updateHeaderState(window.scrollY || window.pageYOffset || 0);
      },
      { passive: true }
    );
  }

  updateHeaderState(window.scrollY || window.pageYOffset || 0);

  document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") {
        return;
      }

      const target = document.querySelector(href);
      if (!target) {
        return;
      }

      event.preventDefault();
      const offset = header ? header.offsetHeight : 0;

      if (lenis) {
        lenis.scrollTo(target, { offset: -offset + 4, duration: 1.0 });
      } else {
        const targetTop = target.getBoundingClientRect().top + window.pageYOffset - offset + 4;
        window.scrollTo({ top: targetTop, behavior: prefersReducedMotion ? "auto" : "smooth" });
      }

      if (window.innerWidth < 768) {
        closeMenu();
      }
    });
  });

  const canAnimate =
    !prefersReducedMotion && typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  if (!canAnimate) {
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".title-line", {
    y: 28,
    opacity: 0,
    duration: 1.05,
    stagger: 0.08,
    ease: "power3.out",
    delay: 0.15
  });

  gsap.from(".hero-copy, .hero-actions", {
    y: 20,
    opacity: 0,
    duration: 0.9,
    ease: "power2.out",
    stagger: 0.1,
    delay: 0.55
  });

  gsap.utils.toArray(".hero-layer").forEach((layer) => {
    const speed = Number(layer.getAttribute("data-speed") || "0.2");
    gsap.to(layer, {
      yPercent: speed * 110,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1
      }
    });
  });

  gsap.utils.toArray(".section-title").forEach((title) => {
    gsap.set(title, { clipPath: "inset(0 100% 0 0)" });
    gsap.to(title, {
      clipPath: "inset(0 0% 0 0)",
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: title,
        start: "top 84%",
        toggleActions: "play none none reverse"
      }
    });
  });

  const groupedItems = new Set();
  document.querySelectorAll(".reveal-group .reveal-item").forEach((item) => groupedItems.add(item));

  gsap.utils.toArray(".reveal-group").forEach((group) => {
    const items = group.querySelectorAll(".reveal-item");
    if (items.length === 0) {
      return;
    }
    gsap.from(items, {
      y: 36,
      opacity: 0,
      duration: 0.85,
      ease: "power2.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: group,
        start: "top 82%",
        toggleActions: "play none none reverse"
      }
    });
  });

  gsap.utils.toArray(".reveal-item").forEach((item) => {
    if (groupedItems.has(item)) {
      return;
    }
    gsap.from(item, {
      y: 26,
      opacity: 0,
      duration: 0.72,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 86%",
        toggleActions: "play none none reverse"
      }
    });
  });

  let galleryTween = null;

  const setupHorizontalGallery = () => {
    if (galleryTween) {
      galleryTween.scrollTrigger?.kill();
      galleryTween.kill();
      galleryTween = null;
    }

    if (window.innerWidth < 768) {
      return;
    }

    const pinArea = document.querySelector(".kamiyama-pin");
    const track = document.querySelector(".kamiyama-track");

    if (!pinArea || !track) {
      return;
    }

    const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

    galleryTween = gsap.to(track, {
      x: () => -getDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: pinArea,
        start: "top top",
        end: () => `+=${getDistance() + window.innerHeight * 0.65}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
      }
    });
  };

  setupHorizontalGallery();

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      closeMenu();
    }

    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      setupHorizontalGallery();
      ScrollTrigger.refresh();
    }, 180);
  });
})();
