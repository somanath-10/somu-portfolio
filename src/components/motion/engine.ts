
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { SectionId } from "../../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export const scene = {
  x: 0,
  y: 0,
  scroll: 0,
  velocity: 0,
  lenis: null as Lenis | null,
};

export function scrollToY(y: number, immediate = false) {
  if (scene.lenis) scene.lenis.scrollTo(y, { immediate });
  else window.scrollTo({ top: y, behavior: "instant" });
}

export function navigateTo(id: SectionId, immediate = false) {
  const target = document.getElementById(id);
  if (!target) return;
  if (window.location.hash !== "#" + id) window.history.pushState(null, "", "#" + id);
  target.focus({ preventScroll: true });
  const padding = id === "home" ? 0 : Number.parseFloat(getComputedStyle(target).paddingTop);
  const offset = id === "home" ? 0 : id === "work" ? 88 : 98;
  const top = target.getBoundingClientRect().top;
  const y = window.scrollY + top + padding - offset;

  if (id === "work" && top > 0 && !immediate && target.closest('[data-motion="high"]')) {
    if (scene.lenis) scene.lenis.scrollTo(y, { duration: 0.85, easing: (t) => t * t * (3 - 2 * t) });
    else window.scrollTo({ top: y, behavior: "smooth" });
    return;
  }
  scrollToY(y, immediate);
}

export { gsap, Lenis, ScrollTrigger };
