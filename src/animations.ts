import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initSectionAnimations(scopeElement: HTMLElement | null) {
  if (!scopeElement) return () => {};

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((section) => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top 86%",
          once: true,
        },
        opacity: 0,
        y: 22,
        duration: 0.65,
        ease: "power3.out",
      });
    });

    const currentlyGrid = scopeElement.querySelector(".currently-grid");
    if (currentlyGrid) {
      gsap.from(".currently-item", {
        scrollTrigger: {
          trigger: currentlyGrid,
          start: "top 86%",
          once: true,
        },
        opacity: 0,
        y: 14,
        stagger: 0.06,
        duration: 0.5,
        ease: "power2.out",
      });
    }

    const projectList = scopeElement.querySelector(".project-list");
    if (projectList) {
      gsap.from(".list-card", {
        scrollTrigger: {
          trigger: projectList,
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        y: 16,
        stagger: 0.07,
        duration: 0.55,
        ease: "power3.out",
      });
    }

    const aboutGrid = scopeElement.querySelector(".about-grid");
    if (aboutGrid) {
      gsap.from(".edu-item, .skill-group", {
        scrollTrigger: {
          trigger: aboutGrid,
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        y: 14,
        stagger: 0.06,
        duration: 0.5,
        ease: "power2.out",
      });
    }

    ScrollTrigger.refresh();
  }, scopeElement);

  return () => {
    ctx.revert();
  };
}
