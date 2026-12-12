
import { useEffect, useRef, useState } from "react";
import { gsap, scene } from "../motion/engine";

const vertex = `
  attribute vec2 aPosition;
  void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`;

const fragment = `
  precision mediump float;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uTime;
  uniform float uDepth;
  uniform vec3 uAccent;
  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    vec2 p = (uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
    vec2 drift = vec2(0.30 + 0.06 * sin(uTime * 0.18), 0.05 + 0.04 * cos(uTime * 0.13));
    drift += uPointer * vec2(0.075, -0.05);
    float halo = exp(-4.8 * dot(p - drift, p - drift));
    float spill = exp(-3.3 * dot(p + vec2(0.46, 0.25), p + vec2(0.46, 0.25)));
    vec2 cell = abs(fract(p * 15.0 + vec2(0.0, uDepth * 0.08)) - 0.5);
    float grid = smoothstep(0.475, 0.5, max(cell.x, cell.y)) * (0.18 + 0.82 * halo);
    vec3 base = vec3(0.019, 0.020, 0.028);
    base += uAccent * halo * 0.023 + vec3(0.019, 0.014, 0.042) * spill;
    base += grid * vec3(0.021, 0.022, 0.027);
    gl_FragColor = vec4(base, 1.0);
  }
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

const renderQuery = "(pointer: fine) and (min-width: 760px)";

function canRenderScene() {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  return window.matchMedia(renderQuery).matches
    && navigator.hardwareConcurrency >= 4 && memory >= 4;
}

export function useSceneQuality(high: boolean) {
  const [capable, setCapable] = useState(canRenderScene);
  useEffect(() => {
    const media = window.matchMedia(renderQuery);
    const update = () => setCapable(canRenderScene());
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return high && capable;
}

export default function DeepField({ high, cobalt }: { high: boolean; cobalt: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const enabled = useSceneQuality(high);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, failIfMajorPerformanceCaveat: true, powerPreference: "low-power" });
    if (!gl) return;
    const vs = compile(gl, gl.VERTEX_SHADER, vertex);
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
    const program = gl.createProgram();
    const triangles = gl.createBuffer();
    const dispose = () => {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (program) gl.deleteProgram(program);
      if (triangles) gl.deleteBuffer(triangles);
    };
    if (!vs || !fs || !program || !triangles) { dispose(); return; }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { dispose(); return; }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, triangles);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, "uResolution");
    const pointer = gl.getUniformLocation(program, "uPointer");
    const time = gl.getUniformLocation(program, "uTime");
    const depth = gl.getUniformLocation(program, "uDepth");
    const accent = gl.getUniformLocation(program, "uAccent");
    if (cobalt) gl.uniform3f(accent, 0.41, 0.62, 1);
    else gl.uniform3f(accent, 0.78, 1, 0.12);

    const resize = () => {
      const scale = Math.min(0.7, 980 / window.innerWidth);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
    };
    let px = 0, py = 0, lastFrame = -1;
    const draw = (seconds: number) => {
      if (document.hidden || gl.isContextLost() || seconds - lastFrame < 1 / 32) return;
      lastFrame = seconds;
      px += (scene.x - px) * 0.10;
      py += (scene.y - py) * 0.10;
      gl.uniform2f(pointer, px, py);
      gl.uniform1f(time, seconds % 3600);
      gl.uniform1f(depth, Math.min(60, scene.scroll / 110));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (canvas.dataset.ready !== "true") canvas.dataset.ready = "true";
    };
    const lost = () => { canvas.dataset.ready = "false"; };
    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("webglcontextlost", lost);
    gsap.ticker.add(draw);
    return () => {
      gsap.ticker.remove(draw);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.dataset.ready = "false";
      dispose();
    };
  }, [enabled, cobalt]);

  return <div className="deep-field z-0" aria-hidden="true"><canvas ref={canvasRef} /></div>;
}
