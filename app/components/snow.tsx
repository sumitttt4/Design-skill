"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Snowflake } from "lucide-react";
// The script in layout.tsx sets <html data-snow="on|off"> from 1 December to 6 January.
// Outside those weeks the attribute is missing, so the button is hidden and nothing runs.
type Flake = { x: number; y: number; size: number; fall: number; sway: number; turn: number; crystal: boolean };
const random = (i: number, k: number) => {
  const n = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
// Three depths: many small slow flakes, some middle ones, a few near ones.
const flakes: Flake[] = Array.from({ length: 130 }, (_, i) => {
  const depth = i % 10 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
  return {
    x: random(i, 1),
    y: random(i, 2),
    size: [4, 6, 14][depth] * (0.8 + random(i, 3) * 0.5),
    fall: [22, 36, 54][depth] * (0.8 + random(i, 4) * 0.4),
    sway: 8 + random(i, 5) * 22,
    turn: (random(i, 6) - 0.5) * 0.9,
    crystal: depth === 2,
  };
});
// Flakes are drawn once and copied, which keeps each frame cheap.
function sprite(crystal: boolean, dark: boolean) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  g.translate(32, 32);
  // White disappears on light paper, so flakes are icy blue there.
  const core = dark ? "#ffffff" : "#7fa3ec";
  const edge = dark ? "rgba(190,212,255,0.4)" : "rgba(127,163,236,0.45)";
  if (crystal) {
    g.lineCap = "round";
    const arms = () => {
      g.beginPath();
      for (let a = 0; a < 6; a++) {
        const cos = Math.cos((a * Math.PI) / 3);
        const sin = Math.sin((a * Math.PI) / 3);
        const at = (r: number, s: number) => [cos * r - sin * s, sin * r + cos * s] as const;
        g.moveTo(0, 0);
        g.lineTo(...at(26, 0));
        g.moveTo(...at(22, 8));
        g.lineTo(...at(14, 0));
        g.lineTo(...at(22, -8));
      }
      g.stroke();
    };
    g.strokeStyle = core;
    g.lineWidth = 5;
    arms();
  } else {
    const soft = g.createRadialGradient(0, 0, 0, 0, 0, 30);
    soft.addColorStop(0, core);
    soft.addColorStop(0.45, core);
    soft.addColorStop(0.7, edge);
    soft.addColorStop(1, "rgba(127,163,236,0)");
    g.fillStyle = soft;
    g.fillRect(-32, -32, 64, 64);
  }
  return c;
}
function SnowCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const g = canvas.getContext("2d")!;
    const root = document.documentElement;
    let width = 0;
    let height = 0;
    let frame = 0;
    let wind = 0;
    let gust = 0;
    let shift = 0;
    let lastX: number | null = null;
    let last = performance.now();
    const began = last;
    const draw = () => [sprite(false, root.dataset.theme === "dark"), sprite(true, root.dataset.theme === "dark")];
    let art = draw();
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      gust *= Math.exp(-dt * 1.6);
      wind += (gust - wind) * Math.min(1, dt * 3);
      shift += wind * dt;
      g.clearRect(0, 0, width, height);
      const arrive = Math.min(1, (now - began) / 900);
      // Positions come from the clock, so the snow carries on between pages.
      const t = Date.now() / 1000;
      const count = Math.min(flakes.length, Math.round((width * height) / 11000));
      for (let i = 0; i < count; i++) {
        const f = flakes[i];
        const near = f.size / 14;
        const w = width + 60;
        const h = height + 40;
        const x = f.x * width + Math.sin(t * 0.5 + i) * f.sway + shift * (0.4 + near) + t * 5 * near;
        const px = (((x % w) + w) % w) - 30;
        const py = ((f.y * h + t * f.fall) % h) - 20;
        g.globalAlpha = arrive * (f.crystal ? 0.9 : 0.6 + near * 0.6);
        if (f.crystal) {
          g.save();
          g.translate(px, py);
          g.rotate(t * f.turn);
          g.drawImage(art[1], -f.size / 2, -f.size / 2, f.size, f.size);
          g.restore();
        } else g.drawImage(art[0], px - f.size / 2, py - f.size / 2, f.size, f.size);
      }
      frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (lastX !== null) gust = Math.max(-160, Math.min(160, gust + (e.clientX - lastX) * 0.5));
      lastX = e.clientX;
    };
    const visible = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };
    const theme = new MutationObserver(() => {
      art = draw();
    });
    theme.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    resize();
    visible();
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", visible);
    return () => {
      cancelAnimationFrame(frame);
      theme.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", visible);
    };
  }, []);
  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
export function SnowControl() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(document.documentElement.dataset.snow === "on");
  }, []);
  function toggle() {
    const next = !on;
    setOn(next);
    document.documentElement.dataset.snow = next ? "on" : "off";
    try {
      localStorage.setItem("ds-snow", next ? "on" : "off");
    } catch {}
  }
  const label = on ? "Turn snow off" : "Turn snow on";
  return (
    <>
      <button type="button" className="theme-toggle snow-toggle" aria-label={label} title={label} onClick={toggle}>
        <Snowflake size={16} aria-hidden="true" />
      </button>
      {on && createPortal(<SnowCanvas />, document.body)}
    </>
  );
}
