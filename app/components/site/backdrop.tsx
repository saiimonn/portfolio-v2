"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const RAMP = " .,:;!+x*%#@";
const NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

const smooth = (v: number) => v * v * (3 - 2 * v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Cache the lattice values of the original smoke shader.
const lattice = Float32Array.from({ length: 256 * 256 }, (_, i) => {
  const x = (i & 255) - 128;
  const y = (i >> 8) - 128;
  const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return v - Math.floor(v);
});

function fbm(x: number, y: number) {
  let sum = 0;
  let amp = 0.5;
  for (let k = 0; k < 4; k++) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = smooth(x - ix), fy = smooth(y - iy);
    const a = (ix + 128) & 255, b = (a + 1) & 255;
    const c = ((iy + 128) & 255) * 256, d = (c + 256) & 65535;
    sum += amp * mix(mix(lattice[c + a], lattice[c + b], fx), mix(lattice[d + a], lattice[d + b], fx), fy);
    x = x * 2 + 3.1;
    y = y * 2 + 1.7;
    amp *= 0.5;
  }
  return sum;
}

function phase(x: number, y: number, time: number) {
  const wx = fbm(x * 1.1 + time * 0.035, y * 1.1 + time * 0.035);
  const wy = fbm(x * 1.1 + 4.7 - time * 0.03, y * 1.1 + 4.7 - time * 0.03);
  const cloud = fbm(x * 0.85 + wx * 1.6 + time * 0.02, y * 0.85 + wy * 1.6 + time * 0.02);
  return ((x * 0.45 + y * 0.3 + 1.5 * cloud) * 1.4 - time * 0.04) * 6.2832;
}

export default function Backdrop() {
  const path = usePathname();
  const intensity = path === "/" ? 1 : path === "/projects" ? 0.7 : path === "/about" ? 0.25 : 0.15;
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d", { alpha: false });
    const fog = document.createElement("canvas").getContext("2d");
    if (!ctx || !fog) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    // Rebuild the grid only when its dimensions or motion settings change.
    const resize = () => {
      cancelAnimationFrame(frame);
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      const dpr = Math.min(2, devicePixelRatio);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.scale(dpr, dpr);

      const font = w < 640 ? 10 : Math.max(13, Math.ceil(w / 125));
      ctx.font = `bold ${font}px "Courier New", monospace`;
      ctx.fillStyle = "#090302";
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      const cols = Math.ceil(w / (font * 0.6)), rows = Math.ceil(h / font);
      const dx = w / cols, dy = h / rows;
      fog.canvas.width = cols;
      fog.canvas.height = rows;
      const cells = fog.createImageData(cols, rows);
      const { data } = cells;
      const ink = new Float32Array(cols * rows);
      let last = -Infinity;

      const draw = (now: number) => {
        if (!reduced.matches) frame = requestAnimationFrame(draw);
        if (now - last < 40) return;
        last = now;
        const t = reduced.matches ? 12 : now / 1000;

        // Sample the red field and ribbon density once per character.
        for (let j = 0; j < rows; j++) {
          const v = (j + 0.5) / rows;
          for (let i = 0; i < cols; i++) {
            const u = (i + 0.5) / cols, n = j * cols + i;
            const a = phase(u * w / h, 1 - v, t);
            const band = 0.5 + 0.5 * Math.sin(a);
            const glow = 0.5 + 0.5 * Math.sin(a - 2.2);
            const shade = 255 * (1 - 0.35 * Math.sqrt((u - 0.5) ** 2 + (v - 0.5) ** 2));
            ink[n] = Math.max(0, (band - 0.7) / 0.3);
            data[n * 4] = shade * (0.55 + 0.31 * glow);
            data[n * 4 + 1] = shade * (0.05 + 0.08 * glow);
            data[n * 4 + 2] = shade * (0.02 + 0.03 * glow);
            data[n * 4 + 3] = 255;
          }
        }

        // Scale up only the red field so the overlaid characters stay sharp.
        fog.putImageData(cells, 0, 0);
        ctx.globalAlpha = 1;
        ctx.drawImage(fog.canvas, 0, 0, w, h);
        for (let j = 0; j < rows; j++) {
          const y = (j + 0.5) * dy;
          const headerFade = 0.24 + 0.76 * smooth(Math.min(1, Math.max(0, (y - 40) / 65)));
          for (let i = 0; i < cols; i++) {
            const density = ink[j * cols + i];
            const index = Math.round(density * (RAMP.length - 1));
            if (!index) continue;
            ctx.globalAlpha = intensity * (0.42 + 0.58 * density) * headerFade;
            ctx.fillText(RAMP[index], (i + 0.5) * dx, y);
          }
        }
      };
      draw(performance.now());
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    reduced.addEventListener("change", resize);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", resize);
      cancelAnimationFrame(frame);
    };
  }, [intensity]);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none bg-[#a3140a]" aria-hidden="true">
      <canvas ref={ref} className="intro-lights h-full w-full" />
      <div className="absolute inset-0 opacity-[0.14]" style={{ backgroundImage: NOISE }} />
    </div>
  );
}
