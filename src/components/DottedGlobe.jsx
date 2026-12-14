import React, { useEffect, useRef } from 'react';

/**
 * Interactive 3D Dotted Globe Canvas (dh82.co.kr Section 3 aesthetic)
 * Smoothly rotates a Fibonacci-sphere point cloud with soft sapphire/mint environmental nodes
 */
export default function DottedGlobe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let angle = 0;

    // Generate Fibonacci sphere points
    const count = 420;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      const isHighlight = i % 19 === 0;
      points.push({ x, y, z, isHighlight });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h * 0.86;
      const R = Math.min(w * 0.44, h * 0.82);

      // Soft luminous globe sphere backdrop
      const grad = ctx.createRadialGradient(cx, cy - R * 0.35, R * 0.1, cx, cy, R);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.7, '#f4f8ff');
      grad.addColorStop(1, 'rgba(0, 113, 227, 0.08)');
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 113, 227, 0.12)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      angle += 0.0038;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const tilt = 0.28;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        // Rotate Y
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        // Tilt X
        const ry = p.y * cosT - rz * sinT;
        const fz = p.y * sinT + rz * cosT;

        if (fz < -0.15) continue;

        const sx = cx + rx * R * 0.96;
        const sy = cy + ry * R * 0.96;
        const depth = (fz + 1) * 0.5;
        const dotR = p.isHighlight ? 2.4 + depth * 2.2 : 1.3 + depth * 1.5;

        ctx.beginPath();
        ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
        if (p.isHighlight) {
          ctx.fillStyle = `rgba(0, 113, 227, ${0.35 + depth * 0.65})`;
        } else {
          ctx.fillStyle = `rgba(92, 118, 152, ${0.14 + depth * 0.42})`;
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
      aria-label="글로벌 환경 측정·분석 3D 비주얼"
    />
  );
}
