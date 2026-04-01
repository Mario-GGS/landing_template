import { createScope } from "animejs";
import { initHeroAnimations } from "./animations/hero";
import { initScrollAnimations } from "./animations/scroll";
import { initFaqAnimations } from "./animations/faq";

export const initializeLandingMotion = () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scope = createScope({ root: document });

  scope.add(() => {
    initHeroAnimations({ reducedMotion });
    initScrollAnimations({ reducedMotion });
    initFaqAnimations({ reducedMotion });
  });

  return scope;
};
