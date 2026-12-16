// A closed three-lobed orbit. Sweep a circular cross section along its
// tangent and paint the far sections first so the strands interlock.
const tau = 2 * Math.PI;
const count = 240;
const path = Array.from({ length: count }, (_, i) => {
  const a = tau * i / count;
  return {
    x: Math.sin(a) + 2 * Math.sin(2 * a),
    y: Math.cos(a) - 2 * Math.cos(2 * a),
    z: -1.25 * Math.sin(3 * a),
    a,
  };
});

export function drawKnot(ctx: CanvasRenderingContext2D, width: number, height: number,
  time: number, pointerX: number, pointerY: number, colors: string[]) {
  const radius = Math.min(width, height) * .126;
  const turn = .32 + Math.sin(time * .22) * .24 + pointerX * .38;
  const tilt = -.28 + Math.sin(time * .25) * .18 + pointerY * .4;
  const ct = Math.cos(turn), st = Math.sin(turn), cp = Math.cos(tilt), sp = Math.sin(tilt);
  const points = path.map(({ x, y, z, a }) => {
    const v = y * ct + x * st;
    const depth = v * sp + z * cp;
    const k = 1 + depth * .035;
    return { x: (x * ct - y * st) * k, y: (v * cp - z * sp) * k, z: depth, a };
  });
  ctx.save();
  ctx.translate(width / 2, height * .51);
  ctx.scale(radius, radius);
  const tube = .50;
  const segments = count / 6;
  const sections = points.map((p, i) => {
    const q = points[(i + 1) % count], prev = points[(i + count - 1) % count];
    const dx = q.x - prev.x, dy = q.y - prev.y;
    const size = tube * (1 + p.z * .085) / Math.hypot(dx, dy);
    return { ...p, nx: -dy * size, ny: dx * size };
  });
  // Six arcs alternate under and over. Use the same edge samples at
  // each seam to keep the highlights continuous as the view tilts.
  ctx.lineJoin = 'round';
  for (const arc of [0, 2, 4, 1, 3, 5]) {
    const start = arc * segments;
    const band = sections.slice(start, start + segments);
    band.push(sections[(start + segments) % count]);
    const first = band[0], end = band[segments];
    ctx.beginPath();
    for (const p of band) ctx.lineTo(p.x + p.nx, p.y + p.ny);
    for (let i = segments; i >= 0; i--) {
      const p = band[i];
      ctx.lineTo(p.x - p.nx, p.y - p.ny);
    }
    ctx.closePath();
    ctx.globalAlpha = .97;
    ctx.fillStyle = colors[3];
    ctx.fill();
    const paint = ctx.createLinearGradient(first.x, first.y, end.x, end.y);
    const tones = [0, 1, 1, 0, 0, 0];
    paint.addColorStop(0, colors[tones[arc]]);
    paint.addColorStop(1, colors[tones[(arc + 1) % 6]]);
    ctx.strokeStyle = paint;
    const strands = width < 430 ? 24 : 40;
    for (let j = 0; j <= strands; j++) {
      const t = j / strands;
      const edge = Math.cos(t * Math.PI);
      ctx.beginPath();
      for (const p of band) {
        const offset = edge + .12 * Math.sin(3 * p.a + time * .35 + t * 5) * (1 - edge * edge);
        ctx.lineTo(p.x + p.nx * offset, p.y + p.ny * offset);
      }
      ctx.lineWidth = (j % 8 ? 1 : 1.5) / radius;
      ctx.globalAlpha = (.38 + .58 * Math.pow(Math.cos(t * Math.PI * 1.4 + .4), 2)) * (arc % 2 ? 1 : .57);
      ctx.stroke();
    }
    // Narrow moving glints travel along the contour of the orbit.
    for (let j = 0; j <= segments; j++) {
      const p = band[j];
      const glint = Math.pow(.5 + .5 * Math.cos(p.a * 3 - time * .68), 16);
      if (glint < .02) continue;
      ctx.globalAlpha = glint * .42;
      ctx.strokeStyle = colors[2];
      ctx.lineWidth = 1 / radius;
      ctx.beginPath();
      ctx.moveTo(p.x + p.nx, p.y + p.ny);
      ctx.lineTo(p.x - p.nx, p.y - p.ny);
      ctx.stroke();
    }
  }
  ctx.restore();
}
