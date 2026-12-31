"use client";

import { useEffect, useRef } from "react";

/**
 * A quiet signal field behind the hero. Rows of thin wave lines drift over a
 * fine dot grid and ripple around the pointer. The canvas reads the current
 * theme from <html data-theme> and respects reduced motion.
 */
export default function FieldCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let visible = true;
    let running = false;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const palette = { rgb: "255,255,255" };

    const readTheme = () => {
      const light = document.documentElement.dataset.theme === "light";
      palette.rgb = light ? "0,0,0" : "255,255,255";
    };
    readTheme();

    const themeObserver = new MutationObserver(readTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.tx = x;
        pointer.ty = y;
      } else {
        pointer.tx = -9999;
        pointer.ty = -9999;
      }
    };
    const onLeave = () => {
      pointer.tx = -9999;
      pointer.ty = -9999;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    const draw = (timestamp: number) => {
      const t = reduce ? 0 : timestamp * 0.001;
      if (pointer.x < -999) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.x += (pointer.tx - pointer.x) * 0.075;
      pointer.y += (pointer.ty - pointer.y) * 0.075;

      ctx.clearRect(0, 0, w, h);

      const spacing = w < 640 ? 30 : 38;
      const cols = Math.ceil(w / spacing) + 2;
      const rows = Math.ceil(h / spacing) + 2;
      const rgb = palette.rgb;

      ctx.lineWidth = 0.7;
      ctx.strokeStyle = `rgba(${rgb},0.11)`;
      for (let r = 0; r < rows; r += 1) {
        ctx.beginPath();
        for (let c = 0; c < cols; c += 1) {
          const x = c * spacing - spacing;
          const yBase = r * spacing - spacing;
          const dx = x - pointer.x;
          const dy = yBase - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ripple = reduce
            ? 0
            : Math.exp(-dist / 260) *
              Math.sin(dist * 0.045 - t * 2.2) *
              15;
          const wave = reduce
            ? 0
            : Math.sin(x * 0.006 + r * 0.35 + t * 0.9) * 5 +
              Math.cos(x * 0.003 - r * 0.5 - t * 0.5) * 4;
          const y = yBase + wave + ripple;
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      ctx.fillStyle = `rgba(${rgb},0.24)`;
      for (let r = 1; r < rows; r += 2) {
        for (let c = 1; c < cols; c += 2) {
          const x = c * spacing - spacing;
          const yBase = r * spacing - spacing;
          const dx = x - pointer.x;
          const dy = yBase - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ripple = reduce
            ? 0
            : Math.exp(-dist / 260) *
              Math.sin(dist * 0.045 - t * 2.2) *
              15;
          const wave = reduce
            ? 0
            : Math.sin(x * 0.006 + r * 0.35 + t * 0.9) * 5 +
              Math.cos(x * 0.003 - r * 0.5 - t * 0.5) * 4;
          ctx.beginPath();
          ctx.arc(x, yBase + wave + ripple, 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (pointer.x > -999 && !reduce) {
        const pulse = 24 + Math.sin(t * 2.4) * 4;
        ctx.strokeStyle = `rgba(${palette.rgb},0.28)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(pointer.x - 36, pointer.y);
        ctx.lineTo(pointer.x - 16, pointer.y);
        ctx.moveTo(pointer.x + 16, pointer.y);
        ctx.lineTo(pointer.x + 36, pointer.y);
        ctx.moveTo(pointer.x, pointer.y - 36);
        ctx.lineTo(pointer.x, pointer.y - 16);
        ctx.moveTo(pointer.x, pointer.y + 16);
        ctx.lineTo(pointer.x, pointer.y + 36);
        ctx.stroke();
      }

      if (!reduce && visible) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (running || reduce || !visible) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else {
        cancelAnimationFrame(raf);
        running = false;
      }
    });
    intersectionObserver.observe(canvas);

    raf = requestAnimationFrame(draw);
    running = true;

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
