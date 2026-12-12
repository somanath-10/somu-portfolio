
import { useEffect } from "react";
import { gsap, Lenis, navigateTo, scene, ScrollTrigger } from "./engine";
import { sections } from "../../data/portfolio";

export default function ScrollEngine({ high }: { high: boolean }) {
  useEffect(() => {
    const readPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      scene.x = event.clientX / window.innerWidth * 2 - 1;
      scene.y = event.clientY / window.innerHeight * 2 - 1;
    };
    const restoreAnchor = () => {
      const section = sections.find(({ id }) => "#" + id === window.location.hash);
      if (section) navigateTo(section.id, true);
    };

    window.addEventListener("popstate", restoreAnchor);
    if (high) window.addEventListener("pointermove", readPointer, { passive: true });

    const fine = window.matchMedia("(pointer: fine)").matches;
    const lenis = high && fine ? new Lenis({ autoRaf: false, lerp: 0.16 }) : null;
    let tick: ((time: number) => void) | undefined;
    if (lenis) {
      scene.lenis = lenis;
      if (document.querySelector("dialog[open]")) lenis.stop();
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      window.removeEventListener("popstate", restoreAnchor);
      window.removeEventListener("pointermove", readPointer);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      scene.lenis = null;
    };
  }, [high]);

  return null;
}
