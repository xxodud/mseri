import React, { useEffect, useRef } from 'react';

/**
 * Interactive 3D Dotted Globe Canvas with Centered "MS" Emblem
 * Smoothly orbits Fibonacci-sphere environmental nodes behind and in front of the glowing MS monogram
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
    const count = 440;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      const isHighlight = i % 17 === 0;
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
      const grad = ctx.createRadialGradient(cx, cy - R * 0.35, R * 0.08, cx, cy, R);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.68, '#f2f7ff');
      grad.addColorStop(1, 'rgba(0, 113, 227, 0.11)');
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 113, 227, 0.14)';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      angle += 0.0038;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const tilt = 0.28;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      const backDots = [];
      const frontDots = [];

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        const ry = p.y * cosT - rz * sinT;
        const fz = p.y * sinT + rz * cosT;

        const sx = cx + rx * R * 0.96;
        const sy = cy + ry * R * 0.96;
        if (fz < 0) {
          if (fz > -0.55) backDots.push({ sx, sy, fz, isHighlight: p.isHighlight });
        } else {
          frontDots.push({ sx, sy, fz, isHighlight: p.isHighlight });
        }
      }

      // 1. Back hemisphere dots (behind MS logo)
      for (let i = 0; i < backDots.length; i++) {
        const d = backDots[i];
        const depth = Math.max(0, (d.fz + 0.55) / 0.55);
        ctx.beginPath();
        ctx.arc(d.sx, d.sy, 1.1 + depth * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(92, 118, 152, ${0.06 + depth * 0.14})`;
        ctx.fill();
      }

      // 2. Centered "MS" Emblem suspended naturally inside the rotating globe dome
      const logoCenterY = cy - R * 0.44;
      const pulse = 0.5 + 0.5 * Math.sin(angle * 2.2);
      const haloR = R * 0.28;

      // Soft glowing aura behind MS
      const haloGrad = ctx.createRadialGradient(cx, logoCenterY, 4, cx, logoCenterY, haloR);
      haloGrad.addColorStop(0, `rgba(255, 255, 255, ${0.92 + pulse * 0.06})`);
      haloGrad.addColorStop(0.55, `rgba(232, 244, 255, ${0.65 + pulse * 0.1})`);
      haloGrad.addColorStop(1, 'rgba(0, 113, 227, 0)');
      ctx.beginPath();
      ctx.arc(cx, logoCenterY, haloR, 0, Math.PI * 2);
      ctx.fillStyle = haloGrad;
      ctx.fill();

      // Subtle dashed orbital ring around MS
      ctx.save();
      ctx.translate(cx, logoCenterY);
      ctx.rotate(angle * 0.5);
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.185, 0, Math.PI * 2);
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = `rgba(0, 113, 227, ${0.22 + pulse * 0.12})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();

      // Crisp geometric "MS" monogram text with blue-to-cyan gradient
      const fontSize = Math.max(30, Math.round(R * 0.19));
      const txtGrad = ctx.createLinearGradient(cx - fontSize, logoCenterY - fontSize * 0.5, cx + fontSize, logoCenterY + fontSize * 0.5);
      txtGrad.addColorStop(0, '#0b3b75');
      txtGrad.addColorStop(0.55, '#0071e3');
      txtGrad.addColorStop(1, '#12b5a6');

      ctx.save();
      ctx.font = `800 ${fontSize}px "Albert Sans", "Pretendard Variable", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(0, 113, 227, 0.18)';
      ctx.shadowBlur = 16;
      ctx.fillStyle = txtGrad;
      ctx.fillText('MS', cx, logoCenterY - 2);

      // Subtle sub-caption beneath MS
      const subSize = Math.max(9, Math.round(R * 0.036));
      ctx.shadowBlur = 0;
      ctx.font = `700 ${subSize}px "Albert Sans", sans-serif`;
      ctx.fillStyle = 'rgba(11, 59, 117, 0.55)';
      ctx.fillText('MSERI', cx, logoCenterY + fontSize * 0.52);
      ctx.restore();

      // 3. Front hemisphere dots (orbiting naturally in front of MS logo)
      for (let i = 0; i < frontDots.length; i++) {
        const d = frontDots[i];
        const depth = d.fz;
        const dotR = d.isHighlight ? 2.3 + depth * 2.1 : 1.3 + depth * 1.4;
        // Slightly soften dots directly crossing the MS center for crisp legibility
        const distToLogo = Math.hypot(d.sx - cx, d.sy - logoCenterY);
        const centerFade = distToLogo < haloR * 0.65 ? 0.35 : 1.0;

        ctx.beginPath();
        ctx.arc(d.sx, d.sy, dotR, 0, Math.PI * 2);
        if (d.isHighlight) {
          ctx.fillStyle = `rgba(0, 113, 227, ${(0.38 + depth * 0.58) * centerFade})`;
        } else {
          ctx.fillStyle = `rgba(92, 118, 152, ${(0.18 + depth * 0.42) * centerFade})`;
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
      aria-label="MS 로고가 중심에 배치된 3D 환경 지구본 비주얼"
    />
  );
}
