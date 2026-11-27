import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isGold: boolean;
}

export function StarlightSnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const createParticles = () => {
      const count = Math.min(90, Math.max(40, Math.floor((width * height) / 18000)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.9 + 0.6,
        speedY: Math.random() * 0.32 + 0.08,
        speedX: (Math.random() - 0.5) * 0.18,
        opacity: Math.random() * 0.55 + 0.25,
        twinkleSpeed: Math.random() * 0.02 + 0.008,
        twinklePhase: Math.random() * Math.PI * 2,
        isGold: i % 4 === 0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.twinklePhase * 0.5) * 0.08;
          p.twinklePhase += p.twinkleSpeed;

          if (p.y > height + 8) {
            p.y = -8;
            p.x = Math.random() * width;
          }
          if (p.x > width + 8) p.x = -8;
          if (p.x < -8) p.x = width + 8;
        }

        const alpha =
          p.opacity * (0.65 + 0.35 * Math.sin(p.twinklePhase));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
          ? `rgba(232, 194, 122, ${alpha.toFixed(3)})`
          : `rgba(251, 247, 240, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    renderFrame();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Deep starry midnight backdrop radial wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(28, 43, 89, 0.55) 0%, rgba(11, 18, 40, 0.85) 55%, #070B1A 100%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
