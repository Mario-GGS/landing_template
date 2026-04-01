import { animate, createScope } from "animejs";
import type { MotionContext } from "./hero";

const openFaq = (panel: HTMLElement, icon: HTMLElement, reducedMotion: boolean) => {
  panel.hidden = false;
  const contentHeight = panel.scrollHeight;
  panel.style.overflow = "hidden";

  animate(panel, {
    height: [0, contentHeight],
    opacity: [0, 1],
    duration: reducedMotion ? 1 : 280,
    ease: "outCubic",
    onComplete: () => {
      panel.style.height = "";
      panel.style.overflow = "";
    }
  });

  animate(icon, {
    rotate: 45,
    duration: reducedMotion ? 1 : 240,
    ease: "outCubic"
  });
};

const closeFaq = (panel: HTMLElement, icon: HTMLElement, reducedMotion: boolean) => {
  panel.style.overflow = "hidden";
  panel.style.height = `${panel.scrollHeight}px`;

  animate(panel, {
    height: [panel.scrollHeight, 0],
    opacity: [1, 0],
    duration: reducedMotion ? 1 : 220,
    ease: "outCubic",
    onComplete: () => {
      panel.hidden = true;
      panel.style.height = "";
      panel.style.overflow = "";
      panel.style.opacity = "";
    }
  });

  animate(icon, {
    rotate: 0,
    duration: reducedMotion ? 1 : 220,
    ease: "outCubic"
  });
};

export const initFaqAnimations = ({ reducedMotion }: MotionContext) => {
  const root = document.querySelector<HTMLElement>("[data-faq-root]");

  if (!root) {
    return;
  }

  const scope = createScope({ root });

  scope.add(() => {
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-faq-item]"));

    items.forEach((item) => {
      const trigger = item.querySelector<HTMLButtonElement>("[data-faq-trigger]");
      const panel = item.querySelector<HTMLElement>("[data-faq-panel]");
      const icon = item.querySelector<HTMLElement>(".faq-icon");

      if (!trigger || !panel || !icon) {
        return;
      }

      if (trigger.getAttribute("aria-expanded") === "true") {
        icon.style.transform = "rotate(45deg)";
      }

      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";

        items.forEach((otherItem) => {
          if (otherItem === item) {
            return;
          }

          const otherTrigger = otherItem.querySelector<HTMLButtonElement>("[data-faq-trigger]");
          const otherPanel = otherItem.querySelector<HTMLElement>("[data-faq-panel]");
          const otherIcon = otherItem.querySelector<HTMLElement>(".faq-icon");

          if (!otherTrigger || !otherPanel || !otherIcon) {
            return;
          }

          if (otherTrigger.getAttribute("aria-expanded") === "true") {
            otherTrigger.setAttribute("aria-expanded", "false");
            closeFaq(otherPanel, otherIcon, reducedMotion);
          }
        });

        if (isOpen) {
          trigger.setAttribute("aria-expanded", "false");
          closeFaq(panel, icon, reducedMotion);
        } else {
          trigger.setAttribute("aria-expanded", "true");
          openFaq(panel, icon, reducedMotion);
        }
      });
    });
  });

  return scope;
};
