import { animate, createScope, stagger } from "animejs";
import type { MotionContext } from "./hero";

const reveal = (targets: Element[] | NodeListOf<Element>, delay = 0) =>
  animate(targets, {
    opacity: [0, 1],
    translateY: [28, 0],
    filter: ["blur(8px)", "blur(0px)"],
    duration: 760,
    delay,
    ease: "outCubic"
  });

const observeSection = (
  section: HTMLElement,
  callback: () => void
) => {
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];

      if (!entry?.isIntersecting) {
        return;
      }

      callback();
      observer.disconnect();
    },
    { threshold: 0.22 }
  );

  observer.observe(section);
};

export const initScrollAnimations = ({ reducedMotion }: MotionContext) => {
  const scope = createScope({ root: document });

  scope.add(() => {
    document.querySelectorAll<HTMLElement>("[data-animate-section]").forEach((section) => {
      observeSection(section, () => {
        if (reducedMotion) {
          return;
        }

        const heading = section.querySelector("h2");
        const textBlocks = section.querySelectorAll("p, li, article, details, [data-service-card], [data-process-step], [data-result-card]");

        if (heading) {
          reveal([heading], 0);
        }

        if (section.dataset.animateSection === "services") {
          animate(section.querySelectorAll("[data-service-card]"), {
            opacity: [0, 1],
            translateY: [34, 0],
            scale: [0.96, 1],
            duration: 720,
            delay: stagger(90, { start: 120 }),
            ease: "outCubic"
          });
          return;
        }

        if (section.dataset.animateSection === "process") {
          animate(section.querySelectorAll("[data-process-step]"), {
            opacity: [0, 1],
            translateX: [-16, 0],
            translateY: [24, 0],
            duration: 720,
            delay: stagger(120, { start: 150 }),
            ease: "outCubic"
          });
          return;
        }

        if (section.dataset.animateSection === "testimonials") {
          animate(section.querySelectorAll("[data-result-card]"), {
            opacity: [0, 1],
            translateY: [28, 0],
            duration: 720,
            delay: stagger(120, { start: 120 }),
            ease: "outCubic"
          });
          return;
        }

        if (section.dataset.animateSection === "cta") {
          reveal(Array.from(section.children), 0);
          return;
        }

        if (section.dataset.animateSection === "faq") {
          animate(section.querySelectorAll("[data-faq-item]"), {
            opacity: [0, 1],
            translateY: [22, 0],
            duration: 620,
            delay: stagger(80, { start: 120 }),
            ease: "outCubic"
          });
          return;
        }

        reveal(Array.from(textBlocks), 120);
      });
    });
  });

  return scope;
};
