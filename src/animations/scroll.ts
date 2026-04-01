import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type MotionEnv = {
  reducedMotion: MediaQueryList;
  desktop: MediaQueryList;
};

const initStage = (reducedMotion: boolean) => {
  if (reducedMotion) {
    return;
  }

  gsap.to(".system-stage-grid", {
    backgroundPositionX: 90,
    backgroundPositionY: -54,
    duration: 18,
    repeat: -1,
    ease: "none"
  });

  gsap.to(".system-stage-glow-a", {
    x: 60,
    y: 40,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".system-stage-glow-b", {
    x: -55,
    y: -32,
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".system-stage-node", {
    y: (index) => (index % 2 === 0 ? -8 : 8),
    opacity: 0.45,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    stagger: 0.2,
    ease: "sine.inOut"
  });

  gsap.to(".system-stage-path", {
    opacity: 0.92,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    stagger: 0.24,
    ease: "sine.inOut"
  });
};

const initHeader = () => {
  const header = document.querySelector("[data-site-header]");
  if (!header) return;

  const toggle = () => header.toggleAttribute("data-scrolled", window.scrollY > 30);
  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
};

const initRevealSections = (reducedMotion: boolean) => {
  if (reducedMotion) {
    return;
  }

  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
    const splitItems = element.querySelectorAll(".split-unit-inner");

    if (splitItems.length) {
      gsap.from(splitItems, {
        yPercent: 122,
        rotateX: -60,
        stagger: 0.035,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 82%"
        }
      });
    }

    gsap.from(element, {
      opacity: 0,
      y: 70,
      scale: 0.95,
      filter: "blur(18px)",
      duration: 0.95,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 84%"
      }
    });
  });
};

const initServices = (reducedMotion: boolean, desktop: boolean) => {
  const section = document.querySelector("[data-services-section]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-service-card]");
  if (!section || !cards.length || !desktop || reducedMotion) return;

  gsap.set(cards, {
    yPercent: (index) => index * 20,
    rotateX: (index) => 10 - index * 2,
    rotateZ: (index) => (index % 2 === 0 ? -3 : 3),
    scale: (index) => 1 - index * 0.03,
    zIndex: (index) => cards.length - index,
    transformOrigin: "center center"
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${window.innerHeight * 4.4}`,
      pin: true,
      scrub: 1.2
    }
  });

  cards.forEach((card, index) => {
    if (index === cards.length - 1) return;

    tl.to(card, {
      yPercent: -118,
      rotateX: 22,
      rotateZ: -8,
      xPercent: 18,
      scale: 0.84,
      opacity: 0.08,
      filter: "blur(18px)",
      duration: 1
    }).fromTo(
      cards[index + 1],
      { yPercent: 34, scale: 0.88, opacity: 0.48, rotateX: 16 },
      { yPercent: 0, scale: 1, opacity: 1, rotateX: 0, filter: "blur(0px)", duration: 1 },
      "<"
    );
  });
};

const initProcess = (reducedMotion: boolean, desktop: boolean) => {
  const section = document.querySelector("[data-process-section]");
  const cards = gsap.utils.toArray<HTMLElement>("[data-process-card]");
  if (!section || !cards.length || !desktop || reducedMotion) return;

  gsap.set(cards, {
    yPercent: (index) => index * 14,
    xPercent: (index) => (index % 2 === 0 ? -6 : 8),
    scale: (index) => 1 - index * 0.04,
    opacity: (index) => 1 - index * 0.1,
    rotateZ: (index) => (index % 2 === 0 ? -2 : 2),
    zIndex: (index) => cards.length - index
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${window.innerHeight * 3.8}`,
      pin: true,
      scrub: 1.1
    }
  });

  cards.forEach((card, index) => {
    if (index === cards.length - 1) return;

    tl.to(card, {
      yPercent: -98,
      xPercent: 14,
      rotateZ: 7,
      opacity: 0,
      scale: 0.8,
      filter: "blur(20px)",
      duration: 0.92
    }).to(cards[index + 1], {
      yPercent: 0,
      xPercent: 0,
      scale: 1,
      opacity: 1,
      rotateZ: 0,
      filter: "blur(0px)",
      duration: 0.92
    }, "<");
  });
};

const initProblems = (reducedMotion: boolean) => {
  const items = gsap.utils.toArray<HTMLElement>("[data-problem-item]");
  if (!items.length || reducedMotion) return;

  items.forEach((item, index) => {
    gsap.fromTo(
      item,
      { clipPath: "inset(0 0 100% 0 round 24px)", y: 90, scale: 0.94, filter: "blur(14px)" },
      {
        clipPath: "inset(0 0 0% 0 round 24px)",
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.1,
        delay: index * 0.02,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 84%"
        }
      }
    );
  });
};

const initCases = (reducedMotion: boolean, desktop: boolean) => {
  const section = document.querySelector("[data-cases-section]");
  const track = document.querySelector<HTMLElement>("[data-cases-track]");
  const viewport = document.querySelector<HTMLElement>("[data-cases-viewport]");

  if (!section || !track || !viewport || !desktop || reducedMotion) return;

  const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

  const horizontalTween = gsap.to(track, {
    x: () => -getDistance(),
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${getDistance() + window.innerHeight * 1.2}`,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true
    }
  });

  gsap.utils.toArray<HTMLElement>(".case-panel").forEach((panel, index) => {
    gsap.fromTo(
      panel,
      { opacity: 0.28, y: 70, scale: 0.88, rotateY: -18, filter: "blur(12px)" },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateY: 0,
        filter: "blur(0px)",
        duration: 0.9,
        delay: index * 0.02,
        scrollTrigger: {
          trigger: panel,
          containerAnimation: horizontalTween,
          start: "left 85%"
        }
      }
    );
  });
};

const initFaq = (reducedMotion: boolean) => {
  if (reducedMotion) return;

  gsap.from("[data-faq-item]", {
    opacity: 0,
    y: 48,
    scale: 0.96,
    filter: "blur(12px)",
    stagger: 0.08,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#faq",
      start: "top 72%"
    }
  });
};

export const initScrollAnimations = ({ reducedMotion, desktop }: MotionEnv) => {
  initStage(reducedMotion.matches);
  initHeader();
  initRevealSections(reducedMotion.matches);
  initServices(reducedMotion.matches, desktop.matches);
  initProcess(reducedMotion.matches, desktop.matches);
  initProblems(reducedMotion.matches);
  initCases(reducedMotion.matches, desktop.matches);
  initFaq(reducedMotion.matches);
  ScrollTrigger.refresh();
};
