'use client';

import React, { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  opacity: number;
  isCrystal: boolean;
  rotation: number;
  rotSpeed: number;
}

function CornerCrystal({
  className = '',
  size = 64,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g
        stroke="var(--winter-frost-stroke)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="32" y1="5" x2="32" y2="59" />
        <line x1="8.6" y1="18.5" x2="55.4" y2="45.5" />
        <line x1="55.4" y1="18.5" x2="8.6" y2="45.5" />
        {/* Outer chevrons */}
        <path d="M26.5 11.5L32 17L37.5 11.5" />
        <path d="M26.5 52.5L32 47L37.5 52.5" />
        <path d="M12 24L19 24.5L16 17.5" />
        <path d="M52 40L45 39.5L48 46.5" />
        <path d="M48 17.5L45 24.5L52 24" />
        <path d="M16 46.5L19 39.5L12 40" />
        {/* Inner crystal ring */}
        <polygon points="32,24 39,28 39,36 32,40 25,36 25,28" />
      </g>
      <circle cx="32" cy="32" r="2.2" fill="#FFFFFF" stroke="var(--winter-frost-stroke)" strokeWidth="1" />
    </svg>
  );
}

export default function WinterAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const flakeCount = width < 768 ? 24 : 44;
    const flakes: Flake[] = Array.from({ length: flakeCount }, (_, i) => {
      const isCrystal = i % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isCrystal ? 2.6 + Math.random() * 1.9 : 1.7 + Math.random() * 2.2,
        speedY: 0.38 + Math.random() * 0.72,
        driftAmp: 0.22 + Math.random() * 0.48,
        driftSpeed: 0.004 + Math.random() * 0.008,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.42 + Math.random() * 0.36,
        isCrystal,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.009,
      };
    });

    const drawCrystal = (
      x: number,
      y: number,
      r: number,
      rot: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = `rgba(68, 138, 206, ${Math.min(alpha + 0.12, 0.76)})`;
      ctx.lineWidth = 1.15;
      ctx.lineCap = 'round';
      const arm = r * 1.85;
      for (let k = 0; k < 3; k++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-arm, 0);
        ctx.lineTo(arm, 0);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(alpha + 0.25, 0.95)})`;
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = (tick: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        if (!reducedMotion) {
          f.y += f.speedY;
          f.x += Math.sin(tick * f.driftSpeed + f.phase) * f.driftAmp;
          f.rotation += f.rotSpeed;

          if (f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;
        }

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r, f.rotation, f.opacity);
        } else {
          // Soft icy-blue tinted snow globe with crisp edge so it pops cleanly on white & navy
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220, 239, 255, ${Math.min(f.opacity + 0.25, 0.92)})`;
          ctx.fill();
          ctx.lineWidth = 0.95;
          ctx.strokeStyle = `rgba(74, 142, 208, ${Math.min(f.opacity + 0.08, 0.72)})`;
          ctx.stroke();
        }
      }
    };

    if (reducedMotion) {
      drawFrame(0);
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    let animationId = 0;
    let tick = 0;

    const loop = () => {
      if (document.visibilityState === 'visible') {
        tick += 1;
        drawFrame(tick);
      }
      animationId = window.requestAnimationFrame(loop);
    };

    animationId = window.requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[25] overflow-hidden select-none print:hidden"
    >
      {/* Gentle full-viewport snowfall */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Cool icy-blue corner frost mist (gives white pages a subtle chilled feel) */}
      <div
        className="absolute top-12 -left-16 h-64 w-64 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(125, 190, 248, 0.22), transparent 70%)' }}
      />
      <div
        className="absolute top-12 -right-16 h-64 w-64 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(125, 190, 248, 0.22), transparent 70%)' }}
      />
      <div
        className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(125, 190, 248, 0.2), transparent 70%)' }}
      />
      <div
        className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(125, 190, 248, 0.2), transparent 70%)' }}
      />

      {/* Top-left chilling corner crystals */}
      <div className="winter-corner-flake absolute top-20 left-2 sm:left-5 flex items-start">
        <CornerCrystal size={62} />
        <CornerCrystal size={32} className="mt-9 -ml-4 opacity-80" />
        <CornerCrystal size={18} className="mt-2 -ml-2 opacity-65" />
      </div>

      {/* Top-right chilling corner crystals */}
      <div className="winter-corner-flake absolute top-20 right-2 sm:right-5 flex items-start">
        <CornerCrystal size={18} className="mt-2 -mr-2 opacity-65" />
        <CornerCrystal size={32} className="mt-9 -mr-4 opacity-80" />
        <CornerCrystal size={62} />
      </div>

      {/* Bottom-left chilling corner crystals */}
      <div className="winter-corner-flake absolute bottom-3 left-2 sm:bottom-5 sm:left-5 flex items-end">
        <CornerCrystal size={58} />
        <CornerCrystal size={28} className="mb-9 -ml-3.5 opacity-80" />
      </div>

      {/* Bottom-right chilling corner crystal (clear of FloatingContactWidget) */}
      <div className="winter-corner-flake hidden sm:flex absolute bottom-5 right-24 items-end">
        <CornerCrystal size={44} className="opacity-85" />
      </div>
    </div>
  );
}
