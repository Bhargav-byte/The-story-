import React, { useEffect, useRef } from 'react';

interface AtmosphericBackdropProps {
  mood?: 'pin' | 'intro' | 'story' | 'confession' | 'invitation';
}

interface DustParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  baseAlpha: number;
}

export const AtmosphericBackdrop: React.FC<AtmosphericBackdropProps> = ({ mood = 'pin' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    const particleCount = width < 640 ? 22 : 34;
    const particles: DustParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(Math.random() * 0.18 + 0.04),
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.008 + 0.004,
      baseAlpha: Math.random() * 0.34 + 0.12,
    }));

    const drawFrame = (tick: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.speed;

          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        const pulse = prefersReducedMotion ? 0.7 : 0.55 + 0.45 * Math.sin(p.phase + tick * 0.0004);
        const alpha = p.baseAlpha * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(213, 183, 124, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0);
      window.addEventListener('resize', setCanvasSize);
      return () => window.removeEventListener('resize', setCanvasSize);
    }

    let lastTime = 0;
    const render = (time: number) => {
      // Throttle to ~30fps for buttery smooth battery-friendly mobile background performance
      if (time - lastTime >= 32) {
        drawFrame(time);
        lastTime = time;
      }
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);
    window.addEventListener('resize', setCanvasSize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  const spotlightStyle = (() => {
    switch (mood) {
      case 'confession':
        return 'radial-gradient(ellipse 65% 50% at 50% 45%, rgba(213, 183, 124, 0.045) 0%, rgba(5, 5, 6, 0.92) 70%, #050506 100%)';
      case 'invitation':
        return 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(213, 155, 88, 0.12) 0%, rgba(17, 15, 13, 0.85) 65%, #090909 100%)';
      case 'pin':
        return 'radial-gradient(circle at 50% 46%, rgba(213, 183, 124, 0.095) 0%, rgba(17, 17, 19, 0.45) 38%, #090909 78%)';
      default:
        return 'radial-gradient(ellipse 70% 55% at 50% 35%, rgba(213, 183, 124, 0.065) 0%, rgba(9, 9, 9, 0.65) 62%, #090909 100%)';
    }
  })();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient moody spotlight */}
      <div
        className="absolute inset-0 transition-all duration-1000 ease-out"
        style={{ background: spotlightStyle }}
      />

      {/* Floating golden dust motes */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" />

      {/* Subtle cinema film grain */}
      <div className="film-grain absolute inset-0 h-full w-full" />
    </div>
  );
};
