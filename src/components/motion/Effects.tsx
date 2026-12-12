
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { gsap, scene } from "./engine";

export function useSystemMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function readPreference(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

export function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ }
}

export function Monogram({ draw = false }: { draw?: boolean }) {
  return (
    <svg className={draw ? "monogram monogram-draw" : "monogram"} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M44 15H24l-9 9v8h20v8l-9 9H14M39 15l10 10v8l-8 7 9 9" stroke="currentColor" strokeWidth="3.8" strokeLinecap="square" strokeLinejoin="bevel" />
    </svg>
  );
}

export function Intro({ show, onDone }: { show: boolean; onDone: () => void }) {
  const counter = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!show) return;
    const start = performance.now();
    let frame = 0;
    const update = (time: number) => {
      const elapsed = time - start;
      const value = Math.min(100, Math.floor(elapsed / 10.4));
      if (counter.current) counter.current.textContent = String(value).padStart(3, "0");
      if (elapsed < 1040) frame = requestAnimationFrame(update);
      else onDone();
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [show, onDone]);

  return (
    <div className="intro-shutter" data-revealed={!show} aria-hidden="true">
      <Monogram draw />
      <span ref={counter}>000</span>
    </div>
  );
}

export function Atmosphere({ high }: { high: boolean }) {
  const depth = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = depth.current;
    if (!high || !element) return;
    const render = () => {
      const scroll = Math.min(scene.scroll, window.innerHeight * 1.4);
      element.style.transform = "translate3d(" + scene.x * 12 + "px," + (-scroll * 0.32 + scene.y * 9) + "px,0)";
    };
    gsap.ticker.add(render);
    return () => { gsap.ticker.remove(render); element.style.removeProperty("transform"); };
  }, [high]);
  return (
    <>
      <div className="back-depth z-10" aria-hidden="true">
        <div ref={depth} className="back-depth-inner"><span>ENGINEERING</span><i /></div>
      </div>
      <svg className="grain z-50" aria-hidden="true" width="100%" height="100%">
        <filter id="portfolio-grain"><feTurbulence type="fractalNoise" baseFrequency=".82" numOctaves="3" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#portfolio-grain)" />
      </svg>
    </>
  );
}

export function Cursor({ high }: { high: boolean }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const halo = outer.current;
    const dot = inner.current;
    if (!high || !halo || !dot || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let x = 0, y = 0, lagX = 0, lagY = 0, vx = 0, vy = 0;
    let shown = false;
    const hide = () => {
      shown = false;
      halo.dataset.visible = "false";
      dot.dataset.visible = "false";
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !(event.target instanceof Element)) return;
      if (event.target.closest("dialog, input:not([type=range]), textarea")) { hide(); return; }
      x = event.clientX;
      y = event.clientY;
      if (!shown) { lagX = x; lagY = y; vx = 0; vy = 0; }
      const label = event.target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      halo.dataset.visible = dot.dataset.visible = "true";
      halo.dataset.label = label;
      halo.textContent = label;
      shown = true;
    };
    const draw = () => {
      if (!shown) return;
      vx = (vx + (x - lagX) * 0.15) * 0.69;
      vy = (vy + (y - lagY) * 0.15) * 0.69;
      lagX += vx;
      lagY += vy;
      dot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      halo.style.transform = "translate3d(" + lagX + "px," + lagY + "px,0)";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    gsap.ticker.add(draw);
    return () => {
      hide();
      gsap.ticker.remove(draw);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [high]);

  return <div className="cursor-layer z-50" aria-hidden="true"><div ref={outer} className="cursor-halo" /><div ref={inner} className="cursor-dot" /></div>;
}

export function Magnet({ high, children }: { high: boolean; children: ReactNode }) {
  const move = (event: MouseEvent<HTMLSpanElement>) => {
    if (!high || !window.matchMedia("(pointer: fine)").matches) return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--mx", (event.clientX - rect.left - rect.width / 2) * 0.19 + "px");
    element.style.setProperty("--my", (event.clientY - rect.top - rect.height / 2) * 0.27 + "px");
  };
  return (
    <span className="magnet" onMouseMove={move} onMouseLeave={(event) => {
      event.currentTarget.style.removeProperty("--mx");
      event.currentTarget.style.removeProperty("--my");
    }}>
      <span className="magnet-target">{children}</span>
    </span>
  );
}
