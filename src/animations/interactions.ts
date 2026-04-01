import gsap from "gsap";

type InteractionEnv = {
  reducedMotion: MediaQueryList;
  desktop: MediaQueryList;
  successMessage: string;
  errorMessage: string;
};

const initTiltCards = (reducedMotion: boolean, desktop: boolean) => {
  if (reducedMotion || !desktop) {
    return;
  }

  document.querySelectorAll<HTMLElement>("[data-hover-card]").forEach((card) => {
    const onMove = (event: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      gsap.to(card, {
        rotateY: px * 12,
        rotateX: py * -12,
        x: px * 10,
        y: py * 10,
        duration: 0.45,
        ease: "power2.out",
        transformPerspective: 1000,
        transformOrigin: "center center"
      });
    };

    const onLeave = () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
      });
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
  });
};

const initGlowButtons = (reducedMotion: boolean, desktop: boolean) => {
  document.querySelectorAll<HTMLElement>("[data-hover-glow]").forEach((button) => {
    const updateGlow = (event: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      button.style.setProperty("--glow-x", `${x}px`);
      button.style.setProperty("--glow-y", `${y}px`);

      if (!reducedMotion && desktop) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;

        gsap.to(button, {
          x: px * 4,
          y: py * 4,
          scale: 1.03,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    };

    const resetGlow = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.35,
        ease: "power2.out"
      });
    };

    button.addEventListener("mousemove", updateGlow);
    button.addEventListener("mouseleave", resetGlow);
  });
};

const initForm = (successMessage: string, errorMessage: string) => {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  const feedback = document.querySelector<HTMLElement>("[data-form-feedback]");

  if (!form || !feedback) {
    return;
  }

  const endpoint = form.dataset.endpoint?.trim() ?? "";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!endpoint) {
      feedback.textContent = successMessage;
      feedback.dataset.state = "idle";
      return;
    }

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    feedback.textContent = "Enviando...";
    feedback.dataset.state = "loading";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("request_failed");
      }

      form.reset();
      feedback.textContent = successMessage;
      feedback.dataset.state = "success";
    } catch {
      feedback.textContent = errorMessage;
      feedback.dataset.state = "error";
    }
  });
};

export const initInteractionAnimations = ({
  reducedMotion,
  desktop,
  successMessage,
  errorMessage
}: InteractionEnv) => {
  initTiltCards(reducedMotion.matches, desktop.matches);
  initGlowButtons(reducedMotion.matches, desktop.matches);
  initForm(successMessage, errorMessage);
};
