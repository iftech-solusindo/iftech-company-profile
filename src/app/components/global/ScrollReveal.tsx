"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const effects = {
  "": { from: { opacity: 0, translate: "0 20px" }, duration: 650, delay: 0 },
  pop: { from: { opacity: 0, scale: "0.92" }, duration: 450, delay: 250 },
  grow: { from: { clipPath: "inset(100% 0 0 0)" }, duration: 700, delay: 250 },
};

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = new Map<Element, Animation>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const animation = waiting.get(entry.target);
            animation?.effect?.updateTiming({
              delay:
                Number(animation.effect.getTiming().delay) +
                Math.min(index, 5) * 80,
            });
            animation?.play();
            waiting.delete(entry.target);
            observer.unobserve(entry.target);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const frame = requestAnimationFrame(() => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((element) => {
          if (element.getBoundingClientRect().top < innerHeight) return;

          const name = element.dataset.reveal as keyof typeof effects;
          const { from, duration, delay } = effects[name] ?? effects[""];
          const animation = element.animate([from, {}], {
            duration,
            delay,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          });
          animation.pause();
          waiting.set(element, animation);
          observer.observe(element);
        });
    });

    const showAll = () => {
      waiting.forEach((animation) => animation.cancel());
      waiting.clear();
      observer.disconnect();
    };
    addEventListener("beforeprint", showAll);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("beforeprint", showAll);
      showAll();
    };
  }, [pathname]);

  return null;
}
