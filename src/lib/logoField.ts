// Right half of the official 192px M3MM mark. Corresponding cubic segments
// on both edges let the wire contours follow the rounded tips and notches.
const outer = [
  [96,40], [101,30,103,23,110,23], [119,23,121,31,119.5,42],
  [118,55,119,65,125,75], [131,86,139,92,154,98.5],
  [164,102,169,108,166,117], [163,125,155,123,145,123],
  [151,131,158,139,150,146], [143,152,136,147,125,141.5],
  [115,136,106,132.5,96,132.5],
];
const inner = [
  [96,68], [100,68,102,63,104,56], [104,60,104,64,104.5,68],
  [105.5,77,109,85,114,92], [120,100,128,105,136,109],
  [129,108,124,108,122,111], [119,114,121,119,126,126],
  [123,124,121,122,117,119.5], [114,117.6,111,116.4,108,115.5],
  [104,114,100,113.5,96,113.5],
];

export function logoContour(t: number) {
  const curves = outer.map((row, i) => row.map((v, j) =>
    Math.round((v + (inner[i][j] - v) * t) * 100) / 100));
  let d = 'M' + curves[0].join(' ');
  for (const row of curves.slice(1)) d += 'C' + row.join(' ');
  for (let i = curves.length - 1; i > 0; i--) {
    const [x, y, u, v] = curves[i];
    const [endX, endY] = curves[i - 1].slice(-2);
    d += 'C' + [192-u,v,192-x,y,192-endX,endY].join(' ');
  }
  return d + 'Z';
}

// Cache the paths on first paint, keeping browser APIs out of Astro's build.
let contours: Path2D[] | undefined;
export function drawLogo(ctx: CanvasRenderingContext2D, width: number, height: number,
  time: number, pointerX: number, pointerY: number, colors: string[]) {
  contours ??= Array.from({length: 49}, (_, i) => new Path2D(logoContour(i / 48)));
  const scale = Math.min(width / 172, height / 156);
  const dx = 1.5 * Math.sin(time * .4) + pointerX * 8;
  const dy = 3.5 + Math.cos(time * .47) + pointerY * 5;
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, scale);
  ctx.transform(1, dx * .006, (dy - 4) * .009, 1, 0, 0);
  ctx.translate(-96, -86);
  ctx.lineJoin = 'round';
  const ink = ctx.createLinearGradient(68, 37, 117, 146);
  ink.addColorStop(0, colors[0]);
  ink.addColorStop(.47, colors[0]);
  ink.addColorStop(.89, colors[1]);
  ink.addColorStop(1, colors[1]);
  // Fill only the band. The original central opening stays transparent.
  const face = new Path2D(contours[0]);
  face.addPath(contours[48]);
  ctx.fillStyle = colors[3];
  ctx.globalAlpha = .9;
  ctx.fill(face, 'evenodd');
  ctx.strokeStyle = ink;
  for (let i = 0; i <= 48; i += width < 440 ? 2 : 1) {
    const t = i / 48;
    const depth = Math.sin(t * Math.PI);
    const edge = !i || i === 48;
    ctx.save();
    ctx.translate(dx * depth, -dy * depth);
    ctx.globalAlpha = edge ? 1 : .23 + .52 * Math.pow(Math.cos(5 * t + time * .45), 4);
    ctx.lineWidth = (edge ? 2.3 : i % 8 ? 1 : 1.6) / scale;
    ctx.stroke(contours[i]);
    ctx.restore();
  }
  // A moving specular edge runs across the enamel-like wire frame.
  const x = 96 + 83 * Math.sin(time * .48) + dx;
  const shine = ctx.createLinearGradient(x-23, 75, x+23, 95);
  shine.addColorStop(0, 'transparent');
  shine.addColorStop(.5, colors[2]);
  shine.addColorStop(1, 'transparent');
  ctx.strokeStyle = shine;
  ctx.lineWidth = 1.8 / scale;
  ctx.globalAlpha = .75;
  ctx.stroke(face);
  ctx.restore();
}
