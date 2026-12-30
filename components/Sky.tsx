'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { createGalaxy } from './galaxy';
import { usePathname } from 'next/navigation';

function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.fillRect(x - r / 2, y - r / 2, r, r);
  if (r > 2) {
    ctx.fillRect(x - r * 1.65, y - 0.5, r * 3.3, 1);
    ctx.fillRect(x - 0.5, y - r * 1.65, 1, r * 3.3);
  }
}

function animateSky(
  galaxyCanvas: HTMLCanvasElement,
  sky: HTMLCanvasElement,
  trail: HTMLCanvasElement,
  paused: boolean,
) {
  let galaxy = createGalaxy(galaxyCanvas);
  function restore() {
    galaxy = createGalaxy(galaxyCanvas);
    resize();
  }
  galaxyCanvas.addEventListener('webglcontextlost', preventLoss);
  function preventLoss(e: Event) {
    e.preventDefault();
  }
  galaxyCanvas.addEventListener('webglcontextrestored', restore);
  const palette = getComputedStyle(document.documentElement);
  const colors = ['--blue', '--lilac', '--white', '--soft'].map((name) =>
    palette.getPropertyValue(name).trim(),
  );
  const [cyan, , white, soft] = colors;
  const ctx = sky.getContext('2d')!;
  const pen = trail.getContext('2d')!;
  const fine = matchMedia('(hover:hover) and (pointer:fine)');

  const hero = document.querySelector<HTMLElement>('.hero');
  const astronaut = document.querySelector<HTMLElement>('.astronaut');
  const parallax = [hero, astronaut];
  const stars = Array.from({ length: 210 }, () => ({
    x: Math.random(),
    y: Math.random(),
    depth: Math.random(),
    phase: Math.random() * 6.28,
  }));
  const dust: { x: number; y: number; vx: number; vy: number; born: number }[] = [];
  let x = 0,
    y = 0,
    dx = 0,
    dy = 0,
    frame = 0,
    previous = 0,
    w = 0,
    h = 0;
  let orbitUntil = 0;
  let lastX = -500,
    lastY = -500,
    lastMove = 0;
  function resize() {
    w = innerWidth;
    h = innerHeight;
    galaxy?.resize(w, h);
    const dpr = Math.min(devicePixelRatio, 1.5);
    sky.width = w * dpr;
    sky.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const hasTrail = fine.matches && !paused;
    trail.width = hasTrail ? w * dpr : 1;
    trail.height = hasTrail ? h * dpr : 1;
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (paused) draw(0);
  }
  function point(e: PointerEvent) {
    if (!fine.matches || e.pointerType === 'touch') return;
    if (e.target instanceof Element && e.target.closest('a,button,summary')) {
      orbitUntil = performance.now() + 1100;
    }
    x = e.clientX / w - 0.5;
    y = e.clientY / h - 0.5;
    if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 5) return;
    lastX = e.clientX;
    lastY = e.clientY;
    lastMove = performance.now();
    dust.push({
      x: lastX,
      y: lastY,
      vx: Math.random() - 0.5,
      vy: Math.random() - 0.65,
      born: performance.now(),
    });
    if (dust.length > 26) dust.shift();
  }
  function reset() {
    x = y = 0;
    lastX = lastY = -500;
  }
  function draw(now: number) {
    const t = now / 1000;
    dx += (x - dx) * 0.08;
    dy += (y - dy) * 0.08;
    if (Math.abs(dx - x) > 0.0005 || Math.abs(dy - y) > 0.0005) {
      for (const layer of parallax) {
        layer?.style.setProperty('--mx', (dx * 42).toFixed(2) + 'px');
        layer?.style.setProperty('--my', (dy * 35).toFixed(2) + 'px');
      }
    }
    ctx.clearRect(0, 0, w, h);
    const count = w < 760 ? 70 : stars.length;
    const offset = paused ? 0 : scrollY;
    galaxy?.draw(t, dx, dy, scrollY);
    const attention = Math.max(0, 1 - (now - lastMove) / 900);
    for (let i = 0; i < count; i++) {
      const s = stars[i];
      const px = (s.x * w + dx * 60 * s.depth + t * 2 * s.depth + w) % w;
      const py = (((s.y * h + dy * 45 * s.depth - offset * (0.035 + 0.14 * s.depth)) % h) + h) % h;
      const distance = attention > 0 ? Math.hypot(px - lastX, py - lastY) : Infinity;
      ctx.fillStyle = colors[i % colors.length];
      ctx.globalAlpha = 0.38 + 0.27 * Math.sin(t * (0.65 + s.depth) + s.phase);
      star(ctx, px, py, i % 14 === 0 ? 3 : 0.65 + s.depth);
      if (distance < 120) {
        ctx.strokeStyle = colors[i % colors.length];
        ctx.globalAlpha = (1 - distance / 120) * 0.5 * attention;
        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(px, py);
        ctx.stroke();
      }
    }
    if (paused) return;
    const u = (t % 7) / 1.45;
    if (u < 1) {
      const px = w * (0.88 - (Math.floor(t / 7) % 3) * 0.19) - u * 310,
        py = 50 + u * 165;
      ctx.fillStyle = soft;
      for (let k = 0; k < 30; k++) {
        ctx.globalAlpha = (1 - k / 30) * Math.sin(u * Math.PI) * 0.85;
        star(ctx, px + k * 3, py - k * 1.6, k === 0 ? 3 : 1.8);
      }
    }
    if (dust.length || orbitUntil) {
      pen.clearRect(0, 0, w, h);
      if (now < orbitUntil) {
        pen.save();
        pen.translate(lastX, lastY);
        pen.rotate(-0.55);
        pen.strokeStyle = cyan;
        pen.globalAlpha = 0.45 * Math.min(1, (orbitUntil - now) / 450);
        pen.beginPath();
        pen.ellipse(0, 0, 24, 10, 0, 0, 2 * Math.PI);
        pen.stroke();
        pen.globalAlpha *= 2;
        pen.fillStyle = white;
        star(pen, Math.cos(5 * t) * 24, Math.sin(5 * t) * 10, 2.6);
        pen.restore();
      } else orbitUntil = 0;
      while (dust.length && now - dust[0].born > 450) dust.shift();
      dust.forEach((d, i) => {
        const age = Math.max(0, (now - d.born) / 450);
        pen.globalAlpha = (1 - age) * 0.85;
        pen.fillStyle = colors[i % colors.length];
        star(pen, d.x + age * 26 * d.vx, d.y + age * 26 * d.vy, 3.3 - age * 3);
      });
    }
  }
  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (now - previous < (dust.length ? 15 : 32)) return;
    previous = now;
    if (!document.querySelector('dialog[open]')) draw(now);
  }
  function restart() {
    cancelAnimationFrame(frame);
    if (!document.hidden && !paused) frame = requestAnimationFrame(tick);
  }
  resize();
  restart();
  window.addEventListener('resize', resize);
  if (!paused) {
    window.addEventListener('pointermove', point);
    document.addEventListener('pointerleave', reset);
    document.addEventListener('visibilitychange', restart);
  }
  return () => {
    cancelAnimationFrame(frame);
    galaxy?.dispose();
    galaxyCanvas.removeEventListener('webglcontextlost', preventLoss);
    galaxyCanvas.removeEventListener('webglcontextrestored', restore);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', point);
    document.removeEventListener('pointerleave', reset);
    document.removeEventListener('visibilitychange', restart);
    for (const layer of parallax) {
      layer?.style.removeProperty('--mx');
      layer?.style.removeProperty('--my');
    }
  };
}

export default function Sky() {
  const pathname = usePathname();
  const galaxy = useRef<HTMLCanvasElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const trail = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      let saved = false;
      try {
        saved = localStorage.getItem('jsdev-pause') === '1';
      } catch {
        /* Storage can be disabled. */
      }
      setPaused(media.matches || saved);
    };
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.paused = String(paused);
    return animateSky(galaxy.current!, sky.current!, trail.current!, paused);
  }, [paused, pathname]);
  const title = paused ? 'Activar animaciones' : 'Pausar animaciones';
  return (
    <>
      <canvas className="sky galaxy" aria-hidden="true" ref={galaxy} />
      <canvas className="sky" aria-hidden="true" ref={sky} />
      <canvas className="trail" aria-hidden="true" ref={trail} />
      <button
        className="motion-button"
        aria-label={title}
        title={title}
        onClick={() => {
          try {
            localStorage.setItem('jsdev-pause', paused ? '0' : '1');
          } catch {
            /* Still apply the preference for this session. */
          }
          setPaused(!paused);
        }}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </>
  );
}
