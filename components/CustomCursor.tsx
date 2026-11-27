import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile =
        window.innerWidth <= 768 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(mobile);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const canvas = canvasRef.current;
    const cursorEl = cursorRef.current;
    if (!canvas || !cursorEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      life: number;
      maxLife: number;
      opacity: number;
    }

    const particles: Particle[] = [];
    const mouse = { x: -100, y: -100, prevX: -100, prevY: -100 };
    let animationId = 0;
    let isLoopRunning = false;

    const spawnParticles = (x: number, y: number) => {
      if (particles.length > 26) return;
      const dx = x - mouse.prevX;
      const dy = y - mouse.prevY;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const count = Math.min(Math.max(1, Math.floor(speed * 0.14)), 3);

      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const spd = Math.random() * 0.6 + 0.2;
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * spd + dx * 0.04,
          vy: Math.sin(angle) * spd - 0.3 + dy * 0.02,
          size: Math.random() * 5 + 4,
          maxLife: 22 + Math.random() * 10,
          life: 0,
          opacity: 0.12 + Math.random() * 0.06,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.95;
        p.vy *= 0.95;
        p.life += 1;

        const progress = p.life / p.maxLife;
        const alpha = p.opacity * (1 - progress);
        if (alpha > 0.005) {
          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.arc(p.x, p.y, p.size * (1 + progress), 0, Math.PI * 2);
          ctx.fill();
        }

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      if (particles.length > 0) {
        animationId = requestAnimationFrame(animate);
      } else {
        isLoopRunning = false;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Pure GPU-composited transform (avoids left/top layout invalidation)
      cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      spawnParticles(e.clientX, e.clientY);
      if (!isLoopRunning) {
        isLoopRunning = true;
        animationId = requestAnimationFrame(animate);
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 9998,
        }}
        aria-hidden="true"
      />

      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '20px',
          height: '20px',
          marginLeft: '-10px',
          marginTop: '-10px',
          pointerEvents: 'none',
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        <div
          style={{
            position: 'absolute',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            border: '1.5px solid rgba(255, 255, 255, 0.75)',
          }}
        />
        <div
          style={{
            width: '3px',
            height: '3px',
            borderRadius: '50%',
            backgroundColor: 'white',
          }}
        />
      </div>
    </>
  );
};

export default CustomCursor;
