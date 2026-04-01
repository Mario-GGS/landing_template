import { animate, createScope, splitText, stagger } from "animejs";

export type MotionContext = {
  reducedMotion: boolean;
};

export const initHeroAnimations = ({ reducedMotion }: MotionContext) => {
  const hero = document.querySelector<HTMLElement>('[data-animate-section="hero"]');

  if (!hero) {
    return;
  }

  const scope = createScope({ root: hero });

  scope.add(() => {
    const headline = hero.querySelector<HTMLElement>("[data-hero-headline]");

    if (!headline) {
      return;
    }

    const splitter = splitText(headline, {
      words: { wrap: "clip" }
    });

    const introTargets = [
      hero.querySelector("[data-hero-eyebrow]"),
      hero.querySelector("[data-hero-copy]"),
      hero.querySelector("[data-hero-ctas]"),
      hero.querySelector("[data-hero-panel]")
    ].filter(Boolean);

    animate(splitter.words, {
      translateY: ["112%", "0%"],
      opacity: [0, 1],
      duration: reducedMotion ? 1 : 950,
      delay: reducedMotion ? 0 : stagger(42),
      ease: "outExpo"
    });

    animate(introTargets, {
      opacity: [0, 1],
      translateY: reducedMotion ? [0, 0] : [26, 0],
      duration: reducedMotion ? 1 : 700,
      delay: reducedMotion ? 0 : stagger(110, { start: 180 }),
      ease: "outCubic"
    });

    animate(hero.querySelectorAll("[data-hero-badge]"), {
      opacity: [0, 1],
      translateY: reducedMotion ? [0, 0] : [20, 0],
      duration: reducedMotion ? 1 : 560,
      delay: reducedMotion ? 0 : stagger(85, { start: 420 }),
      ease: "outCubic"
    });

    animate(hero.querySelectorAll("[data-hero-metric]"), {
      opacity: [0, 1],
      translateY: reducedMotion ? [0, 0] : [18, 0],
      duration: reducedMotion ? 1 : 560,
      delay: reducedMotion ? 0 : stagger(90, { start: 520 }),
      ease: "outCubic"
    });

    if (reducedMotion) {
      return;
    }

    animate(hero.querySelectorAll("[data-hero-decor]"), {
      translateY: [0, -14],
      scale: [1, 1.04],
      duration: 3400,
      delay: stagger(280),
      loop: true,
      alternate: true,
      ease: "inOutSine"
    });
  });

  return scope;
};
