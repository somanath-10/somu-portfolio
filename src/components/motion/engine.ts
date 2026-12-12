
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { SectionId } from "../../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export const scene = {
  x: 0,
  y: 0,
  lenis: null as Lenis | null,
};

function scrollToY(y: number, immediate = false) {
  if (scene.lenis) scene.lenis.scrollTo(y, { immediate });
  else window.scrollTo({ top: y, behavior: "instant" });
}

export function navigateTo(id: SectionId, immediate = false) {
  const target = document.getElementById(id);
  if (!target) return;
  if (window.location.hash !== "#" + id) window.history.pushState(null, "", "#" + id);
  target.focus({ preventScroll: true });
  const padding = id === "home" ? 0 : Number.parseFloat(getComputedStyle(target).paddingTop);
  const offset = id === "home" ? 0 : Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  // A section may still be moving through its 32px entrance when a link is clicked.
  const transform = new DOMMatrixReadOnly(getComputedStyle(target).transform);
  const top = target.getBoundingClientRect().top - transform.m42;
  const y = window.scrollY + top + padding - offset;

  if (immediate || !target.closest('[data-motion="high"]')) {
    scrollToY(y, true);
  } else if (scene.lenis) {
    scene.lenis.scrollTo(y, { duration: 0.75, easing: (t) => 1 - Math.pow(1 - t, 3) });
  } else {
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

export { gsap, Lenis, ScrollTrigger };
