"use client";

import { useEffect, useRef } from "react";
import { Mark } from "./mark";

// The pressed name at the end of the page fills like an hourglass: a thin stream into each
// letter, a cone that grows under it, and grains that slide down the slope to rest.
const sandTones = ["#a8691c", "#bd7d28", "#cd9036", "#d99f45", "#e3ad56", "#ecbd6c", "#f4d08c"];
const fillSeconds = 20;
const slope = 0.6; // about 31 degrees, the angle at which dry sand comes to rest

type Cell = { at: number; order: number; peak: number; tone: string };
type Letter = { cells: Cell[]; spout: number; next: number; wait: number };
type Grain = { x: number; y: number; v: number; dx: number; to: Cell; mode: "fall" | "slide" | "kicked" };

export function FooterWord() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = box.current!;
    const view = canvas.current!;
    const ctx = view.getContext("2d");
    if (!ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stop = () => {};
    let width = 0;

    function build() {
      stop();
      const frame = root.getBoundingClientRect();
      width = frame.width;
      if (!width || !frame.height) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const W = (view.width = Math.round(frame.width * dpr));
      const H = (view.height = Math.round(frame.height * dpr));
      const layer = () => {
        const c = document.createElement("canvas");
        c.width = W;
        c.height = H;
        return c.getContext("2d", { willReadFrequently: true })!;
      };

      // The letters and the mark, drawn exactly over the pressed ones.
      const shape = layer();
      const word = root.querySelector<HTMLElement>("p")!;
      const css = getComputedStyle(word);
      shape.scale(dpr, dpr);
      shape.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
      const text = [...word.childNodes].find((n) => n.nodeType === 3)!;
      const range = document.createRange();
      const ascent = shape.measureText("D").fontBoundingBoxAscent;
      const edges: number[] = [];
      [...text.textContent!].forEach((letter, i) => {
        range.setStart(text, i);
        range.setEnd(text, i + 1);
        const r = range.getBoundingClientRect();
        if (letter.trim()) edges.push((r.left - frame.left) * dpr);
        shape.fillText(letter, r.left - frame.left, r.top - frame.top + ascent);
      });
      const svg = word.querySelector("svg")!;
      const m = svg.getBoundingClientRect();
      shape.translate(m.left - frame.left, m.top - frame.top);
      shape.scale(m.width / 64, m.height / 64);
      shape.fill(new Path2D(svg.querySelector("path")!.getAttribute("d")!));

      // The upper lip of each letter shades the sand below it.
      const lip = layer();
      lip.drawImage(shape.canvas, 0, 0);
      lip.globalCompositeOperation = "destination-out";
      lip.drawImage(shape.canvas, 0, 2.5 * dpr);
      lip.globalCompositeOperation = "source-in";
      lip.fillStyle = "rgba(5, 8, 15, 0.42)";
      lip.fillRect(0, 0, W, H);

      // One grain per cell inside the letters, grouped by letter.
      const cell = Math.max(1, Math.round((frame.width < 640 ? 1.1 : 1.4) * dpr));
      const cols = Math.ceil(W / cell);
      const alpha = shape.getImageData(0, 0, W, H).data;
      const inside = (x: number, y: number) =>
        x >= 0 && y >= 0 && x < W && y < H && alpha[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 40;
      const found: number[][] = Array.from({ length: edges.length + 1 }, () => []);
      for (let y = 0; y * cell < H; y++)
        for (let x = 0; x < cols; x++)
          if (inside(x * cell + cell / 2, y * cell + cell / 2))
            found[edges.filter((edge) => edge <= x * cell).length].push(y * cols + x);

      const home = new Map<number, Cell>();
      const letters: Letter[] = found
        .filter((list) => list.length)
        .map((list, n) => {
          // Pour where the letter is deepest, so the stream lands in it and not beside it.
          const depth = new Map<number, number>();
          for (const at of list) depth.set(at % cols, (depth.get(at % cols) ?? 0) + 1);
          const around = (x: number) => [-3, -2, -1, 0, 1, 2, 3].reduce((sum, d) => sum + (depth.get(x + d) ?? 0), 0);
          const spout = [...depth.keys()].reduce((best, x) => (around(x) > around(best) ? x : best));
          const cells = list.map((at) => {
            const x = at % cols;
            const y = Math.floor(at / cols);
            // Height of the cone's peak at the moment this grain comes to rest.
            const peak = y - Math.abs(x - spout) * slope;
            const seam = Math.sin((peak * cell) / dpr / 5) * 0.9 + (Math.random() - 0.5) * 4.6;
            const tone = sandTones[Math.max(0, Math.min(6, Math.round(3.2 + seam)))];
            const entry = { at, peak, tone, order: -peak + Math.random() * 2 };
            home.set(at, entry);
            return entry;
          });
          cells.sort((a, b) => a.order - b.order);
          return { cells, spout: spout * cell, next: 0, wait: ((n * 5) % 7) * 0.22 };
        });

      const sand = layer();
      const rested = new Set<number>();
      const rest = (to: Cell) => {
        rested.add(to.at);
        sand.fillStyle = to.tone;
        sand.fillRect((to.at % cols) * cell, Math.floor(to.at / cols) * cell, cell, cell);
      };
      const falling: Grain[] = [];
      let last = 0;
      let raf = 0;
      let seen = false;
      const pouring = () => letters.some((l) => l.next < l.cells.length);
      const paint = () => {
        ctx!.globalCompositeOperation = "source-over";
        ctx!.clearRect(0, 0, W, H);
        ctx!.drawImage(sand.canvas, 0, 0);
        ctx!.globalCompositeOperation = "destination-in";
        ctx!.drawImage(shape.canvas, 0, 0);
        ctx!.globalCompositeOperation = "source-over";
        // The lip only darkens where sand already lies.
        ctx!.globalCompositeOperation = "source-atop";
        ctx!.drawImage(lip.canvas, 0, 0);
        ctx!.globalCompositeOperation = "source-over";
        for (const g of falling) {
          if (g.mode === "slide" && !inside(g.x, g.y)) continue;
          ctx!.fillStyle = g.to.tone;
          ctx!.fillRect(Math.round(g.x), Math.round(g.y), cell, cell);
        }
      };
      const tick = (now: number) => {
        const dt = Math.min(0.034, last ? (now - last) / 1000 : 0.016);
        last = now;
        for (const l of letters) {
          l.wait -= dt;
          if (l.wait > 0) continue;
          const due = (l.cells.length / fillSeconds) * dt + Math.random();
          for (let i = 1; i <= due && l.next < l.cells.length; i++)
            falling.push({
              x: l.spout + (Math.random() - 0.5) * 2.6 * dpr,
              y: -Math.random() * 9 * dpr,
              v: 190 * dpr,
              dx: 0,
              to: l.cells[l.next++],
              mode: "fall",
            });
        }
        for (let i = falling.length - 1; i >= 0; i--) {
          const g = falling[i];
          const tx = (g.to.at % cols) * cell;
          const ty = Math.floor(g.to.at / cols) * cell;
          let landed = false;
          if (g.mode === "fall") {
            g.v += 420 * dpr * dt;
            g.y += g.v * dt;
            // The stream meets the cone at its peak, then the grain runs down the side.
            if (g.y >= g.to.peak * cell) {
              g.y = Math.max(0, g.to.peak * cell);
              g.mode = "slide";
              g.v = (90 + Math.random() * 90) * dpr;
            }
          } else if (g.mode === "slide") {
            const step = Math.sign(tx - g.x) * Math.min(Math.abs(tx - g.x), g.v * dt);
            g.x += step;
            g.y = ty - Math.abs(tx - g.x) * slope;
            landed = Math.abs(tx - g.x) < 0.5;
          } else {
            g.v += 620 * dpr * dt;
            g.y += g.v * dt;
            g.x += g.dx * dt + (tx - g.x) * Math.min(1, dt * 5);
            g.dx *= 0.96;
            landed = g.v > 0 && g.y >= ty;
          }
          if (landed) {
            rest(g.to);
            falling[i] = falling[falling.length - 1];
            falling.pop();
          }
        }
        paint();
        raf = falling.length || pouring() ? requestAnimationFrame(tick) : 0;
      };
      const start = () => {
        if (raf || !seen || (!falling.length && !pouring())) return;
        last = 0;
        raf = requestAnimationFrame(tick);
      };

      if (still) {
        for (const l of letters) l.cells.forEach(rest);
        paint();
        return;
      }
      const watch = new IntersectionObserver(
        ([entry]) => {
          seen = entry.isIntersecting;
          if (seen) start();
          else {
            cancelAnimationFrame(raf);
            raf = 0;
          }
        },
        { threshold: 0.35 },
      );
      watch.observe(root);

      // A pointer passing over kicks the sand up; each grain falls back to its place.
      const kick = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || falling.length > 9000) return;
        const cx = (e.clientX - root.getBoundingClientRect().left) * dpr;
        const cy = (e.clientY - root.getBoundingClientRect().top) * dpr;
        const reach = Math.round((15 * dpr) / cell);
        const gx = Math.round(cx / cell);
        const gy = Math.round(cy / cell);
        for (let y = gy - reach; y <= gy + reach; y++)
          for (let x = gx - reach; x <= gx + reach; x++) {
            const at = y * cols + x;
            if ((x - gx) ** 2 + (y - gy) ** 2 > reach * reach || !rested.has(at) || Math.random() < 0.35) continue;
            rested.delete(at);
            sand.clearRect(x * cell, y * cell, cell, cell);
            falling.push({
              x: x * cell,
              y: y * cell,
              to: home.get(at)!,
              mode: "kicked",
              v: -(80 + Math.random() * 190) * dpr,
              dx: (x - gx + (Math.random() - 0.5) * 6) * 9 * dpr,
            });
          }
        start();
      };
      root.addEventListener("pointermove", kick);
      stop = () => {
        cancelAnimationFrame(raf);
        watch.disconnect();
        root.removeEventListener("pointermove", kick);
      };
    }

    let ready = false;
    let gone = false;
    document.fonts.ready.then(() => {
      // The visitor may have left this page while the fonts loaded.
      if (gone) return;
      ready = true;
      build();
    });
    const resize = new ResizeObserver(() => {
      if (ready && Math.abs(root.clientWidth - width) > 1) build();
    });
    resize.observe(root);
    return () => {
      gone = true;
      resize.disconnect();
      stop();
    };
  }, []);

  return (
    <div className="footer-sand" ref={box} aria-hidden="true">
      <p className="footer-word">
        <Mark />
        Design Skill
      </p>
      <canvas ref={canvas} />
    </div>
  );
}
