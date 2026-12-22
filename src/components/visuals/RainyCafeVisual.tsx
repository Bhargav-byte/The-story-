import React, { useEffect, useRef } from 'react';

export const RainyCafeVisual: React.FC = () => {
  const rainCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = rainCanvasRef.current;
    if (!canvas) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const drops = Array.from({ length: 42 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      len: Math.random() * 14 + 8,
      speed: Math.random() * 0.45 + 0.25,
      alpha: Math.random() * 0.22 + 0.08,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      for (const d of drops) {
        if (!prefersReducedMotion) {
          d.y += d.speed;
          d.x -= d.speed * 0.14;
          if (d.y > 105) {
            d.y = -5;
            d.x = Math.random() * 110;
          }
          if (d.x < -5) d.x = 105;
        }
        const px = (d.x / 100) * w;
        const py = (d.y / 100) * h;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - d.len * 0.14, py + d.len);
        ctx.strokeStyle = `rgba(235, 224, 204, ${d.alpha.toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    if (prefersReducedMotion) {
      draw();
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    let last = 0;
    const loop = (t: number) => {
      if (t - last >= 33) {
        draw();
        last = t;
      }
      animId = window.requestAnimationFrame(loop);
    };
    animId = window.requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="relative mx-auto mb-12 overflow-hidden rounded-2xl border border-[#D5B77C]/20 bg-[#120F0C] shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
      aria-label="Warm rainy cafe evening with two coffee cups by the window"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
        {/* Rainy window bokeh backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 28%, rgba(226, 168, 86, 0.25) 0%, transparent 24%), radial-gradient(circle at 74% 22%, rgba(213, 183, 124, 0.2) 0%, transparent 26%), radial-gradient(circle at 52% 48%, rgba(168, 114, 58, 0.14) 0%, #0D0B09 75%)',
          }}
        />

        {/* Soft outdoor streetlamp bokeh circles */}
        <div className="absolute left-[14%] top-[24%] h-14 w-14 rounded-full bg-[#E5A952]/20 blur-xl" />
        <div className="absolute left-[28%] top-[36%] h-9 w-9 rounded-full bg-[#D5B77C]/15 blur-lg" />
        <div className="absolute right-[18%] top-[20%] h-16 w-16 rounded-full bg-[#E09B4B]/20 blur-xl" />
        <div className="absolute right-[34%] top-[34%] h-8 w-8 rounded-full bg-[#F5D6A0]/12 blur-md" />

        {/* Animated rain on window pane */}
        <canvas ref={rainCanvasRef} className="absolute inset-0 h-full w-full" />

        {/* Subtle window frame mullion */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 bg-[#0A0908]/85 shadow-lg" />
        <div className="pointer-events-none absolute inset-x-0 bottom-[38%] h-2 bg-[#0A0908]/85" />

        {/* Warm wooden cafe table foreground */}
        <div
          className="absolute inset-x-0 bottom-0 h-[38%] border-t border-[#D5B77C]/20"
          style={{
            background:
              'linear-gradient(180deg, #241911 0%, #17100B 45%, #0D0907 100%)',
          }}
        />

        {/* Amber overhead pendant glow onto table */}
        <div
          className="pointer-events-none absolute bottom-[12%] left-1/2 h-32 w-80 -translate-x-1/2 rounded-full opacity-55 blur-2xl"
          style={{
            background: 'radial-gradient(circle, rgba(226,169,92,0.34) 0%, transparent 72%)',
          }}
        />

        {/* Two warm ceramic coffee cups */}
        <div className="absolute inset-x-0 bottom-[14%] flex items-end justify-center gap-12 sm:gap-20">
          {[0, 1].map((cupIdx) => (
            <div key={cupIdx} className="relative flex flex-col items-center">
              {/* Gentle rising steam */}
              <svg viewBox="0 0 40 36" className="mb-1 h-7 w-8 opacity-45" fill="none">
                <path
                  d="M14 34 C10 26, 20 20, 14 10 C11 5, 16 2, 16 2"
                  stroke="#F5F0E8"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeOpacity="0.45"
                />
                <path
                  d="M25 34 C22 25, 30 19, 25 11"
                  stroke="#D5B77C"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeOpacity="0.35"
                />
              </svg>

              {/* Cup + saucer SVG */}
              <svg
                viewBox="0 0 96 68"
                className="h-14 w-20 drop-shadow-[0_12px_16px_rgba(0,0,0,0.85)] sm:h-16 sm:w-24"
                fill="none"
              >
                <ellipse cx="48" cy="56" rx="38" ry="8" fill="#1C1815" stroke="#D5B77C" strokeOpacity="0.28" />
                <path
                  d="M24 20 H66 C66 42 58 53 45 53 C32 53 24 42 24 20 Z"
                  fill="#EDE6DA"
                />
                <path
                  d="M66 25 C75 25 77 38 64 41"
                  stroke="#DFD6C7"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Coffee crema rim */}
                <ellipse cx="45" cy="20" rx="20.5" ry="4.5" fill="#4E2D16" />
                <ellipse cx="45" cy="20" rx="16" ry="3" fill="#704222" fillOpacity="0.7" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
