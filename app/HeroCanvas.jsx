"use client";
import { useEffect, useRef } from "react";

// A slowly moving 3D wave surface drawn as a wireframe, behind the hero.
export default function HeroCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let W = 0, H = 0, dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const COLS = 44, ROWS = 26;
    const draw = (t) => {
      ctx.clearRect(0, 0, W, H);
      const horizon = H * 0.18;
      const fov = 1.25;
      const project = (gx, gy, z) => {
        // gx in [-1,1], gy in [0,1] depth (0 near, 1 far)
        const depth = 0.35 + gy * 2.4;
        const sx = W / 2 + (gx * W * fov) / depth;
        const sy = horizon + (H * 0.95 - horizon) / depth - z * (H * 0.09) / depth;
        return [sx, sy];
      };
      const height = (gx, gy) =>
        Math.sin(gx * 4.2 + t * 0.6) * 0.55 +
        Math.cos(gy * 7 - t * 0.45) * 0.45 +
        Math.sin((gx + gy) * 3.1 + t * 0.3) * 0.35;

      const pts = [];
      for (let r = 0; r < ROWS; r++) {
        const gy = r / (ROWS - 1);
        const row = [];
        for (let c = 0; c < COLS; c++) {
          const gx = (c / (COLS - 1)) * 2 - 1;
          row.push(project(gx * 1.6, gy, height(gx, gy)));
        }
        pts.push(row);
      }
      ctx.lineWidth = 1;
      for (let r = 0; r < ROWS; r++) {
        const fade = 1 - r / ROWS;
        ctx.strokeStyle = `rgba(125, 211, 252, ${0.08 + fade * 0.38})`;
        ctx.beginPath();
        pts[r].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
      }
      for (let c = 0; c < COLS; c += 2) {
        ctx.strokeStyle = "rgba(96, 165, 250, 0.16)";
        ctx.beginPath();
        for (let r = 0; r < ROWS; r++) {
          const [x, y] = pts[r][c];
          r ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      // a small satellite-like dot orbiting above the surface
      const ox = W * 0.5 + Math.cos(t * 0.35) * W * 0.32;
      const oy = H * 0.2 + Math.sin(t * 0.35) * H * 0.06;
      const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, 18);
      g.addColorStop(0, "rgba(253, 224, 71, 0.95)");
      g.addColorStop(1, "rgba(253, 224, 71, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ox, oy, 18, 0, Math.PI * 2);
      ctx.fill();
    };

    const loop = (ms) => {
      if (visible) draw(ms / 1000);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(2); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    if (reduce) draw(2);
    else raf = requestAnimationFrame(loop);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas ref={ref} className="heroCanvas" aria-hidden="true" />;
}
