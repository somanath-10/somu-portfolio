import { useEffect, useRef, useState } from "react";
import { profile } from "../../data/portfolio";

// Sample a small luminance map only when the visitor switches to ASCII.
function drawType(source: HTMLImageElement, canvas: HTMLCanvasElement) {
  const cols = 184, rows = 128;
  const sample = document.createElement("canvas");
  sample.width = cols;
  sample.height = rows;
  const input = sample.getContext("2d");
  const output = canvas.getContext("2d");
  if (!input || !output) return;
  input.imageSmoothingQuality = "high";
  input.drawImage(source, 0, 0, cols, rows);
  const pixels = input.getImageData(0, 0, cols, rows).data;
  const glyphs = " .:cx/~!+*oxO08%#@";
  const w = canvas.width / cols, h = canvas.height / rows;
  output.clearRect(0, 0, canvas.width, canvas.height);
  output.textBaseline = "middle";
  output.textAlign = "center";
  output.font = '600 16px "Geist Mono Variable", monospace';
  output.fillStyle = getComputedStyle(canvas).color;
  for (let i = 0; i < cols * rows; i++) {
    const p = i * 4;
    if (pixels[p + 3] < 100) continue;
    const brightness = (pixels[p] * .2126 + pixels[p + 1] * .7152 + pixels[p + 2] * .0722) / 255;
    const light = Math.pow(brightness, .72);
    const char = glyphs[Math.min(glyphs.length - 1, Math.floor(light * glyphs.length))];
    output.globalAlpha = .32 + .68 * light;
    output.fillText(char, (i % cols + .5) * w, (Math.floor(i / cols) + .5) * h);
  }
}

export default function Portrait({ ascii }: { ascii: boolean }) {
  const photo = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const image = photo.current, drawing = canvas.current;
    if (!ascii || !loaded || !image || !drawing) return;
    const paint = () => drawType(image, drawing);
    paint();
    const theme = new MutationObserver(paint);
    const app = drawing.closest(".app");
    if (app) theme.observe(app, { attributes: true, attributeFilter: ["data-theme"] });
    return () => theme.disconnect();
  }, [ascii, loaded]);

  return (
    <div className="hero-portrait">
      <img src={profile.portrait} alt={"Portrait of " + profile.name} ref={photo}
        width={1056} height={1056} onLoad={() => setLoaded(true)} />
      <canvas width={1720} height={1720} ref={canvas} aria-hidden="true" />
    </div>
  );
}
