import { useLayoutEffect, useRef } from "react";
import { gsap, scene } from "../motion/engine";
import { edgePoint, paintRibbon } from "./mobius";

const lights = 6;

export default function Sculpture({ enabled }: { enabled: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const painted = useRef(false);

  // The camera is fixed. Cache its projection and move only the six lights and
  // the rotation layer while scrolling, even on high density phone screens.
  useLayoutEffect(() => {
    if (painted.current) return;
    const ctx = canvas.current?.getContext("2d");
    if (ctx) {
      paintRibbon(ctx);
      painted.current = true;
    }
  }, []);

  useLayoutEffect(() => {
    const strip = frame.current;
    if (!strip) return;
    const markers = strip.querySelectorAll("i");
    let position = -1;
    let pointer = 0;
    const update = () => {
      const offset = enabled ? (scene.x + scene.y) * .006 : 0;
      pointer += (offset - pointer) * .09;
      const next = enabled ? pointer + .0028 * Number(gsap.getProperty(strip, "rotation")) : 0;
      if (Math.abs(position - next) < .00002) return;
      position = next;
      markers.forEach((marker, i) => {
        const { x, y } = edgePoint(i / lights + .042 + position);
        // Each marker is 5% of the 840 unit projection.
        marker.style.transform = `translate3d(${x / 42 * 100}%, ${y / 42 * 100}%, 0)`;
      });
    };
    update();
    if (!enabled) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) gsap.ticker.add(update);
      else gsap.ticker.remove(update);
    });
    observer.observe(strip);
    return () => {
      observer.disconnect();
      gsap.ticker.remove(update);
    };
  }, [enabled]);

  return (
    <div className="mobius" ref={frame} aria-hidden="true">
      <canvas ref={canvas} width="1344" height="1344" />
      {Array.from({ length: lights }, (_, i) => <i key={i} />)}
    </div>
  );
}
