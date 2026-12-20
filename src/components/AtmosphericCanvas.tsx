import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  baseAlpha: number;
  depth: number;
  hue: 'parchment' | 'crimson' | 'ember';
  phase: number;
  twinkleSpeed: number;
}

const COLOR_MAP: Record<Particle['hue'], string> = {
  parchment: '232, 225, 220',
  crimson: '197, 30, 39',
  ember: '214, 91, 53',
};

/**
 * Lightweight, DPR-aware atmospheric dust and faint ember particles.
 * Automatically respects prefers-reduced-motion and pauses when tab is hidden.
 */
export function AtmosphericCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = 0;
    let isVisible = !document.hidden;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const particles: Particle[] = [];

    const createParticle = (randomizeY = true): Particle => {
      const roll = Math.random();
      const hue: Particle['hue'] =
        roll < 0.56 ? 'parchment' : roll < 0.82 ? 'crimson' : 'ember';
      const depth = 0.25 + Math.random() * 0.75;
      const baseAlpha =
        hue === 'parchment'
          ? 0.08 + Math.random() * 0.28
          : 0.14 + Math.random() * 0.34;

      return {
        x: Math.random() * width,
        y: randomizeY ? Math.random() * height : height + 16,
        radius: 0.55 + depth * 1.45,
        vx: (Math.random() - 0.5) * 0.018 * depth,
        vy: -(0.008 + Math.random() * 0.022) * depth,
        alpha: baseAlpha,
        baseAlpha,
        depth,
        hue,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.0007 + Math.random() * 0.0014,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 28 : width < 1024 ? 40 : 54;
      particles.length = 0;
      for (let i = 0; i < targetCount; i++) {
        particles.push(createParticle(true));
      }
    };

    const drawFrame = (time: number) => {
      if (!lastTime) lastTime = time;
      const dt = Math.min(time - lastTime, 48);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Subtle horizontal wave drift
          p.x += Math.sin(time * 0.00045 + p.phase) * 0.006 * p.depth * dt;

          if (p.y < -20) {
            particles[i] = createParticle(false);
            continue;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
        }

        const twinkle = prefersReducedMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(time * p.twinkleSpeed + p.phase);
        const currentAlpha = p.baseAlpha * twinkle;

        const offsetX = pointer.x * p.depth * 18;
        const offsetY = pointer.y * p.depth * 12;
        const drawX = p.x + offsetX;
        const drawY = p.y + offsetY;

        const rgb = COLOR_MAP[p.hue];

        if (p.depth > 0.72) {
          // Delicate soft bloom for closer motes
          const glow = ctx.createRadialGradient(
            drawX,
            drawY,
            0,
            drawX,
            drawY,
            p.radius * 4.2
          );
          glow.addColorStop(0, `rgba(${rgb}, ${currentAlpha})`);
          glow.addColorStop(0.4, `rgba(${rgb}, ${currentAlpha * 0.25})`);
          glow.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.radius * 4.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${rgb}, ${currentAlpha})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointer.tx = -nx;
      pointer.ty = -ny;
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible && !prefersReducedMotion) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(drawFrame);
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };

    resize();
    drawFrame(performance.now());

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
