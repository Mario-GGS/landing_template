import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type MotionEnv = {
  reducedMotion: MediaQueryList;
  desktop: MediaQueryList;
};

const splitText = () => {
  document.querySelectorAll<HTMLElement>("[data-split]").forEach((element) => {
    if (element.dataset.splitReady === "true") {
      return;
    }

    const mode = element.dataset.split ?? "words";
    const text = element.textContent ?? "";
    const parts = mode === "chars" ? Array.from(text) : text.split(" ");

    element.textContent = "";

    parts.forEach((part, index) => {
      const outer = document.createElement("span");
      outer.className = "split-unit";

      const inner = document.createElement("span");
      inner.className = "split-unit-inner";
      inner.textContent = part === " " ? "\u00A0" : part;

      outer.appendChild(inner);
      element.appendChild(outer);

      if (mode === "words" && index < parts.length - 1) {
        element.appendChild(document.createTextNode(" "));
      }
    });

    element.dataset.splitReady = "true";
  });
};

const initBootAndEntry = (reducedMotion: boolean) => {
  const overlay = document.querySelector("[data-boot-overlay]");
  const hero = document.querySelector("[data-hero]");

  if (!hero) {
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (overlay && !reducedMotion) {
    tl.fromTo(".boot-bar-fill", { scaleX: 0 }, { scaleX: 1, duration: 1.2, transformOrigin: "left center" })
      .from(".boot-line, .boot-rows span", { opacity: 0, y: 20, stagger: 0.08, duration: 0.6 }, 0)
      .from(".boot-grid, .boot-scan", { opacity: 0, duration: 0.5 }, 0)
      .to(overlay, { opacity: 0, duration: 0.6 }, "+=0.2")
      .set(overlay, { display: "none", pointerEvents: "none" });
  } else if (overlay) {
    gsap.set(overlay, { display: "none" });
  }

  tl.from("[data-hero-eyebrow]", { opacity: 0, x: -40, filter: "blur(14px)", duration: 0.8 }, "-=0.2")
    .from("[data-hero-headline] .split-unit-inner", { yPercent: 135, rotateX: -80, transformOrigin: "50% 100%", stagger: 0.018, duration: 0.95 }, "-=0.45")
    .from("[data-hero-copy]", { opacity: 0, x: -50, filter: "blur(14px)", duration: 0.85 }, "-=0.7")
    .from("[data-hero-ctas]", { opacity: 0, y: 36, scale: 0.9, duration: 0.75 }, "-=0.6")
    .from("[data-hero-highlight]", { opacity: 0, y: 44, scale: 0.86, rotateX: -28, stagger: 0.06, duration: 0.8 }, "-=0.55")
    .from("[data-hero-stat]", { opacity: 0, y: 52, scale: 0.88, stagger: 0.08, duration: 0.82 }, "-=0.55")
    .from(".hero-data-rail", { opacity: 0, x: 44, filter: "blur(16px)", duration: 0.7 }, "-=0.8")
    .from(".hero-floating-card, .hero-orbital-card, .hero-depth-plane", { opacity: 0, y: 40, scale: 0.9, stagger: 0.08, duration: 0.8 }, "-=0.7")
    .from(".system-visual", { opacity: 0, scale: 0.84, rotateY: -10, filter: "blur(24px)", duration: 1.0 }, "-=0.85");
};

const initHeroScrollDepth = (reducedMotion: boolean) => {
  const hero = document.querySelector("[data-hero]");

  if (!hero || reducedMotion) {
    return;
  }

  gsap.to(".hero-grid-layer-a", {
    yPercent: -18,
    xPercent: -2,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(".hero-grid-layer-b", {
    yPercent: -28,
    xPercent: 8,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(".hero-radial-a, .hero-grid-tilt", {
    yPercent: 16,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(".hero-radial-b, .hero-grid-diagonal", {
    yPercent: -14,
    xPercent: 7,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(".hero-copy-panel", {
    yPercent: -8,
    scale: 0.98,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(".hero-visual-shell", {
    yPercent: -12,
    scale: 1.04,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
};

const initContinuousHeroMotion = (reducedMotion: boolean) => {
  if (reducedMotion) {
    return;
  }

  gsap.to(".hero-floating-card", {
    y: (index) => (index % 2 === 0 ? -16 : 16),
    rotateZ: (index) => (index % 2 === 0 ? -2 : 2),
    duration: 3.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.2
  });

  gsap.to(".hero-orbital-card", {
    x: (index) => (index % 2 === 0 ? 18 : -16),
    y: (index) => (index % 2 === 0 ? -12 : 12),
    duration: 4.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.28
  });

  gsap.to(".hero-depth-plane", {
    y: (index) => (index % 2 === 0 ? -26 : 24),
    rotate: (index) => (index % 2 === 0 ? -6 : 6),
    duration: 5.6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.22
  });

  gsap.to(".system-node", {
    y: (index) => (index % 2 === 0 ? -14 : 14),
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.08
  });

  gsap.to(".system-orbit", {
    scale: 1.04,
    opacity: 0.55,
    duration: 3.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.22
  });

  gsap.to(".system-particle", {
    y: -34,
    x: (index) => (index % 2 === 0 ? 10 : -10),
    opacity: 0.28,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    stagger: 0.18,
    ease: "sine.inOut"
  });

  gsap.to(".hero-particles", {
    backgroundPositionX: 80,
    backgroundPositionY: -40,
    duration: 12,
    repeat: -1,
    ease: "none"
  });

  gsap.to(".hero-scanline", {
    yPercent: 120,
    duration: 4.2,
    repeat: -1,
    ease: "none"
  });
};

const initHeroCursorParallax = (reducedMotion: boolean, desktop: boolean) => {
  const hero = document.querySelector<HTMLElement>("[data-hero]");

  if (!hero || reducedMotion || !desktop) {
    return;
  }

  const moveTargets = [
    { selector: ".hero-copy-panel", x: 18, y: 16 },
    { selector: ".hero-visual-shell", x: -24, y: -18 },
    { selector: ".hero-depth-plane", x: -34, y: -26 },
    { selector: ".hero-floating-card, .hero-orbital-card", x: 32, y: 24 },
    { selector: ".hero-radial", x: 40, y: 30 }
  ];

  const onMove = (event: MouseEvent) => {
    const rect = hero.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    moveTargets.forEach((target) => {
      gsap.to(target.selector, {
        x: px * target.x,
        y: py * target.y,
        duration: 0.8,
        ease: "power3.out"
      });
    });

    gsap.to(".system-visual", {
      rotateY: px * 7,
      rotateX: py * -7,
      x: px * -18,
      y: py * -14,
      transformPerspective: 1200,
      transformOrigin: "center center",
      duration: 0.8,
      ease: "power3.out"
    });
  };

  const onLeave = () => {
    gsap.to(".hero-copy-panel, .hero-visual-shell, .hero-depth-plane, .hero-floating-card, .hero-orbital-card, .hero-radial", {
      x: 0,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.02
    });

    gsap.to(".system-visual", {
      rotateY: 0,
      rotateX: 0,
      x: 0,
      y: 0,
      duration: 0.9,
      ease: "power3.out"
    });
  };

  hero.addEventListener("mousemove", onMove);
  hero.addEventListener("mouseleave", onLeave);
};

export const initHeroAnimations = ({ reducedMotion, desktop }: MotionEnv) => {
  splitText();
  initBootAndEntry(reducedMotion.matches);
  initHeroScrollDepth(reducedMotion.matches);
  initContinuousHeroMotion(reducedMotion.matches);
  initHeroCursorParallax(reducedMotion.matches, desktop.matches);
};
