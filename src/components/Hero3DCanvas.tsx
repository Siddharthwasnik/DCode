'use client';

import { useEffect, useRef, useState } from 'react';

export function Hero3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const isReduced = Boolean(mq?.matches);
    setReducedMotion(isReduced);

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    mq?.addEventListener?.('change', handleChange);
    return () => mq?.removeEventListener?.('change', handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts: [number, number, number][] = (
      [
        [-1, phi, 0],
        [1, phi, 0],
        [-1, -phi, 0],
        [1, -phi, 0],
        [0, -1, phi],
        [0, 1, phi],
        [0, -1, -phi],
        [0, 1, -phi],
        [phi, 0, -1],
        [phi, 0, 1],
        [-phi, 0, -1],
        [-phi, 0, 1],
      ] as [number, number, number][]
    ).map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges: [number, number][] = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const d = Math.hypot(
          rawVerts[i][0] - rawVerts[j][0],
          rawVerts[i][1] - rawVerts[j][1],
          rawVerts[i][2] - rawVerts[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    const innerVerts: [number, number, number][] = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
    ];
    const innerEdges: [number, number][] = [
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 2],
      [1, 3],
      [1, 4],
      [1, 5],
      [2, 4],
      [4, 3],
      [3, 5],
      [5, 2],
    ];

    let rx = 0.4;
    let ry = 0.2;
    let targetRx = 0;
    let targetRy = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetRy = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9;
      targetRx = ((e.clientY - rect.top) / rect.height - 0.5) * 0.9;
    };

    const handlePointerLeave = () => {
      targetRx = 0;
      targetRy = 0;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    const renderFrame = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 480;
      const h = canvas.clientHeight || 360;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#072122';
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(184, 199, 199, 0.1)';
      ctx.lineWidth = 1;
      for (let gx = w * 0.25; gx < w; gx += w * 0.25) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = h * 0.25; gy < h; gy += h * 0.25) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Subtle ambient radial sheen behind wireframe
      const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.min(w, h) * 0.45);
      grad.addColorStop(0, 'rgba(0, 201, 125, 0.08)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ry += 0.005 + (targetRy - ry) * 0.025;
      rx += 0.002 + (targetRx - rx) * 0.025;

      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const project = ([x, y, z]: [number, number, number], scale: number) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const fov = 3.2 / (3.2 - z2);
        return [w / 2 + x1 * scale * fov, h / 2 + y2 * scale * fov, z2] as const;
      };

      const scale = Math.min(w, h) * 0.34;
      const projOuter = rawVerts.map((v) => project(v, scale));

      // Outer icosahedron wireframe
      ctx.strokeStyle = '#00c97d';
      ctx.lineWidth = 1.6;
      edges.forEach(([a, b]) => {
        const depthAlpha = 0.55 + 0.45 * ((projOuter[a][2] + projOuter[b][2]) / 2 + 1) * 0.5;
        ctx.strokeStyle = `rgba(0, 201, 125, ${Math.min(1, Math.max(0.32, depthAlpha))})`;
        ctx.beginPath();
        ctx.moveTo(projOuter[a][0], projOuter[a][1]);
        ctx.lineTo(projOuter[b][0], projOuter[b][1]);
        ctx.stroke();
      });

      // Inner octahedron wireframe
      const projInner = innerVerts.map((v) => project(v, scale * 0.56));
      ctx.strokeStyle = '#cc3366';
      ctx.lineWidth = 1.4;
      innerEdges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(projInner[a][0], projInner[a][1]);
        ctx.lineTo(projInner[b][0], projInner[b][1]);
        ctx.stroke();
      });

      // Outer vertices
      projOuter.forEach(([px, py]) => {
        ctx.fillStyle = '#00c97d';
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Inner vertices
      projInner.forEach(([px, py]) => {
        ctx.fillStyle = '#cc3366';
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  return (
    <figure
      className="relative aspect-[4/3] w-full overflow-hidden border border-[#b8c7c7]/22 bg-[#072122] transition-colors duration-300 hover:border-[#00c97d]"
      aria-label="DCode Gurukul architectural 3D model"
    >
      {reducedMotion ? (
        <svg
          viewBox="0 0 800 600"
          width="800"
          height="600"
          fill="none"
          className="block h-full w-full"
          aria-hidden="true"
        >
          <rect width="800" height="600" fill="#072122" />
          <g stroke="#b8c7c7" strokeOpacity="0.14" strokeWidth="1">
            <path d="M0 150H800M0 300H800M0 450H800" />
            <path d="M200 0V600M400 0V600M600 0V600" />
          </g>
          <polygon
            points="400,90 590,200 590,400 400,510 210,400 210,200"
            stroke="#00c97d"
            strokeWidth="2"
            fill="#000000"
            fillOpacity="0.45"
          />
          <polygon points="400,150 530,225 530,375 400,450 270,375 270,225" stroke="#008673" strokeWidth="2" />
          <polygon points="400,90 530,375 270,375" stroke="#cc3366" strokeWidth="1.5" />
          <circle cx="400" cy="300" r="6" fill="#00c97d" />
        </svg>
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full cursor-crosshair" aria-hidden="true" />
      )}

      <div
        className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-2 border border-[#b8c7c7]/22 bg-black/88 px-2 py-1 text-[12px] font-medium tracking-wider text-[#00c97d]"
        aria-hidden="true"
      >
        <span className="dcg-status-dot h-2 w-2 shrink-0 rounded-full bg-[#00c97d]" />
        <span>{reducedMotion ? '3D MODEL' : 'LIVE 3D'}</span>
      </div>

      <figcaption className="pointer-events-none absolute bottom-3 left-3 border border-[#b8c7c7]/22 bg-black/88 px-2.5 py-1 text-[12px] text-[#b8c7c7]">
        {reducedMotion
          ? 'Static structural model (reduced motion active)'
          : 'Interactive 3D structural model (move cursor to tilt)'}
      </figcaption>
    </figure>
  );
}
