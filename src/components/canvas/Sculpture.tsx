
import { useEffect, useRef } from "react";
import { gsap, scene } from "../motion/engine";

const rings = 84;
const segments = 7;
const tau = Math.PI * 2;
const samples = Array.from({ length: rings + 1 }, (_, i) => {
  const t = i / rings * tau;
  return { t, x: Math.cos(2 * t), y: Math.sin(2 * t), ridge: Math.cos(3 * t), depth: Math.sin(3 * t) };
});
const cross = Array.from({ length: segments }, (_, i) => [Math.cos(i / segments * tau), Math.sin(i / segments * tau)]);

export default function Sculpture({ enabled }: { enabled: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    if (!frame || !canvas || !enabled) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    let px = 0, py = 0;
    let accent = getComputedStyle(canvas).color;
    const points = new Float32Array((rings + 1) * segments * 2);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(1.4, window.devicePixelRatio);
      canvas.width = Math.floor(frame.clientWidth * ratio);
      canvas.height = Math.floor(frame.clientHeight * ratio);
    });
    visibility.observe(frame);
    resize.observe(frame);
    const palette = new MutationObserver(() => { accent = getComputedStyle(canvas).color; });
    const app = frame.closest(".app");
    if (app) palette.observe(app, { attributes: true, attributeFilter: ["data-theme"] });

    const render = (time: number) => {
      if (!visible || document.hidden) return;
      const { width, height } = canvas;
      if (!width || !height) return;
      px += (scene.x - px) * 0.055;
      py += (scene.y - py) * 0.055;
      const scroll = Math.min(1, scene.scroll / window.innerHeight);
      const angle = 0.12 * Math.sin(time * 0.52) + px * 0.28;
      const pitch = 0.22 + py * 0.24;
      const ca = Math.cos(angle), sa = Math.sin(angle), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const size = Math.min(width, height) * (0.19 + scroll * 0.017);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i <= rings; i++) {
        const { t, x, y, ridge, depth } = samples[i];
        const breath = 0.045 * Math.sin(t * 7 + time * 1.55);
        for (let j = 0; j < segments; j++) {
          const [out, upward] = cross[j];
          const r = 1.78 + 0.51 * ridge + (0.125 + breath) * out;
          const worldX = r * x;
          const worldY = r * y;
          const worldZ = 0.55 * depth + (0.19 + breath) * upward;
          const rx = worldX * ca - worldY * sa;
          const ry = worldX * sa + worldY * ca;
          const rz = ry * sp + worldZ * cp;
          const scale = 5 / (5 + rz);
          const k = (i * segments + j) * 2;
          points[k] = width * 0.51 + px * 9 + rx * scale * size;
          points[k + 1] = height * 0.49 + py * 8 + (ry * cp - worldZ * sp) * scale * size;
        }
      }

      const trace = (i: number, j: number, first: boolean) => {
        const k = (i * segments + j) * 2;
        if (first) ctx.moveTo(points[k], points[k + 1]);
        else ctx.lineTo(points[k], points[k + 1]);
      };
      ctx.strokeStyle = accent;
      ctx.lineWidth = 0.63;
      ctx.globalAlpha = 0.15;
      ctx.beginPath();
      for (let j = 0; j < segments; j++) {
        for (let i = 0; i <= rings; i++) trace(i, j, i === 0);
      }
      for (let i = 0; i < rings; i += 4) {
        for (let j = 0; j <= segments; j++) trace(i, j % segments, j === 0);
      }
      ctx.stroke();

      ctx.globalAlpha = 0.65;
      ctx.fillStyle = accent;
      for (let i = 0; i < rings; i += 12) {
        const k = (i * segments + 1) * 2;
        ctx.fillRect(points[k] - 1.3, points[k + 1] - 1.3, 2.6, 2.6);
      }

      frame.style.setProperty("--scene-x", px * 13 + "px");
      frame.style.setProperty("--scene-y", py * 12 + "px");
    };
    gsap.ticker.add(render);
    return () => {
      gsap.ticker.remove(render);
      resize.disconnect();
      visibility.disconnect();
      palette.disconnect();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame.style.removeProperty("--scene-x");
      frame.style.removeProperty("--scene-y");
    };
  }, [enabled]);

  return (
    <div className="sculpture" ref={frameRef} aria-hidden="true">
      <div className="sculpture-orbit" />
      <div className="sculpture-knot">
        <img
          className="sculpture-poster"
          src={import.meta.env.BASE_URL + "assets/obsidian-knot.webp"}
          srcSet={import.meta.env.BASE_URL + "assets/obsidian-knot-mobile.webp 640w, " + import.meta.env.BASE_URL + "assets/obsidian-knot.webp 1120w"}
          sizes="(max-width: 736px) 88vw, 50vw"
          alt=""
          width="1120"
          height="1120"
          fetchPriority="high"
        />
        <canvas ref={canvasRef} className="sculpture-mesh" />
      </div>
      <span className="reticle reticle-nw" /><span className="reticle reticle-ne" />
      <span className="reticle reticle-sw" /><span className="reticle reticle-se" />
    </div>
  );
}
