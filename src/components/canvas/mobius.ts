// Each pair of rails reverses at the join. Following either edge twice
// around the strip brings you back to the same point.
const steps = 288;
const cp = Math.cos(.48), sp = Math.sin(.48);
const cr = Math.cos(-.21), sr = Math.sin(-.21);

function project(x: number, y: number, z: number) {
  const v = y * cp - z * sp, depth = y * sp + z * cp;
  const scale = 5 / (5 - depth);
  return {
    x: (x * cr - v * sr) * scale * 205,
    y: (x * sr + v * cr) * scale * 237 - 56,
    z: depth,
  };
}

const rows = Array.from({ length: steps + 1 }, (_, i) => {
  const t = i * 2 * Math.PI / steps;
  const turn = t / 2 + 2.12 + .62 * Math.sin(2 * t);
  const radius = 1 + .14 * Math.cos(2 * t);
  const width = .54 * Math.cos(turn);
  const slope = -.28 * Math.sin(2 * t);
  const tangentX = slope * Math.cos(t) - radius * Math.sin(t);
  const tangentY = slope * Math.sin(t) + radius * Math.cos(t);
  const tangentZ = .88 * Math.cos(2 * t);
  const dx = width * Math.cos(t), dy = width * Math.sin(t), dz = .54 * Math.sin(turn);
  // The cross product of the path tangent and the ruling gives the surface normal.
  const nx = tangentY * dz - tangentZ * dy;
  const ny = tangentZ * dx - tangentX * dz;
  const nz = tangentX * dy - tangentY * dx;
  const length = Math.hypot(nx, ny, nz);
  const x = radius * Math.cos(t), y = radius * Math.sin(t), z = .44 * Math.sin(2 * t);
  const a = project(x - dx, y - dy, z - dz);
  const b = project(x + dx, y + dy, z + dz);
  const u = nx / length, v = (ny * cp - nz * sp) / length, w = (ny * sp + nz * cp) / length;
  return {
    x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2,
    dx: (b.x - a.x) / 2, dy: (b.y - a.y) / 2,
    // Even exponents light both faces continuously across the half twist.
    light: (.61 * u + .5 * v + .61 * w) ** 32 + (.29 * u - .54 * v + .79 * w) ** 44,
  };
});

// Interpolate along both laps of the boundary without repainting the mesh.
export function edgePoint(progress: number) {
  const t = progress % 1 * 2;
  const n = (t % 1) * steps;
  const i = Math.floor(n), f = n - i;
  const a = rows[i], b = rows[i + 1], side = t < 1 ? -1 : 1;
  return {
    x: (a.x + a.dx * side) * (1 - f) + (b.x + b.dx * side) * f,
    y: (a.y + a.dy * side) * (1 - f) + (b.y + b.dy * side) * f,
  };
}

export function paintRibbon(ctx: CanvasRenderingContext2D) {
  function trace(i: number, offset: number, start = false) {
    const row = rows[i];
    const x = row.x + row.dx * offset, y = row.y + row.dy * offset;
    if (start) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }

  function stroke(color: string, width: number, alpha: number) {
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function rail(offset: number, from = 0, to = steps) {
    for (let i = from; i <= to; i++) trace(i, offset, i === from);
  }

  const rim = "#c8ff00", light = "#fffbd6", core = "#ffae37", shadow = "#d15b0e", cool = "#b2a6ff";
  const size = ctx.canvas.width;
  ctx.setTransform(size / 840, 0, 0, size / 840, size / 2, size / 2);
  ctx.clearRect(-420, -420, 840, 840);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineJoin = "round";

  // Translucent cross sections get brighter towards the camera. Light
  // accumulates where the surface turns edge on or folds back on itself.
  for (let i = 0; i < steps; i++) {
    const near = .54 + rows[i].z * .4;
    ctx.beginPath();
    trace(i, -1, true); trace(i, 1);
    const glint = rows[i].light;
    stroke(shadow, 8, near * .13 + glint * .25);
    stroke(core, i % 6 ? .7 : 1.4, near * .36 + glint * .52);
    if (glint > .01) {
      ctx.beginPath();
      trace(i, -1, true); trace(i, -.58); trace(i, .58, true); trace(i, 1);
      stroke(core, 9, glint * .26);
    }
    ctx.beginPath();
    for (let j = -1; j <= 1; j += 2) {
      trace(i, j * .96, true);
      trace(i, j * (i % 6 ? .87 : .73));
    }
    stroke(light, i % 6 ? .8 : 1.8, near * .72);
  }

  // Bundles of fine optical fibres, interrupted by darker channels.
  for (let j = -18; j <= 18; j++) {
    ctx.beginPath();
    rail(j / 18);
    stroke(j % 6 ? core : light, j % 6 ? .8 : 1.05, j % 6 ? .19 : .39);
  }
  for (const sign of [-1, 1]) {
    ctx.beginPath();
    rail(sign * .72);
    stroke(cool, 14, .105);
    stroke(cool, 4, .25);
    stroke(light, 1, .54);

    ctx.beginPath();
    rail(sign);
    stroke(core, 28, .055);
    stroke(core, 12, .12);
    stroke(rim, 5, .33);
    stroke(rim, 2, .86);
    stroke(light, .9, .95);
    ctx.beginPath();
    rail(sign * 1.045);
    stroke(rim, .7, .64);
    ctx.beginPath();
    rail(sign * 1.13);
    ctx.setLineDash([1, 5]);
    stroke(light, 1.6, .53);
    ctx.setLineDash([]);

    // A broken guide line with registration marks just beyond the glass.
    ctx.beginPath();
    for (let i = 0; i < steps; i += 12) {
      trace(i, sign * 1.1, true);
      trace(i, sign * (i % 48 ? 1.15 : 1.23));
      if (!(i % 48)) rail(sign * 1.19, i, i + 12);
    }
    stroke(rim, 1.3, .55);
  }

  // Short illuminated traces, anchored in the surface rather than screen space.
  ctx.beginPath();
  for (let i = 0; i < 190; i++) {
    const start = (i * 113 + Math.floor(i / 7) * 37) % steps;
    rail(Math.sin(i * 127.1) * .88, start, Math.min(steps, start + 1 + i % 7));
  }
  stroke(core, 3, .34);
  stroke(light, 1, .64);
  ctx.beginPath();
  for (let i = 0; i < 680; i++) {
    const row = rows[(i * 47) % steps];
    const v = Math.sin(i * 27.6) * 1.24;
    const r = i % 9 ? 1.35 : 2.6;
    ctx.rect(row.x + v * row.dx, row.y + v * row.dy, r, r);
  }
  ctx.fillStyle = light;
  ctx.globalAlpha = .68;
  ctx.fill();
}
