import { useEffect, useRef } from "react";

const DEPTH = 450;        // z range: -DEPTH ... +DEPTH
const FOV = 900;
const MARGIN = 1.3;
const SWAY = 0.25;
const SWAY_SPEED = 0.00018;
const TILT_Y = 0.2;
const TILT_X = 0.15;

const DENSITY = 6000;     // chhota number = zyada particles
const MIN_VISIBLE = 140;  // mínimo de partículas, também no telemóvel
const LINK = 120;
const DOT = 1.4;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0;
    let rafId = null, last = 0, t = 0;
    let pts = [];
    const mouse = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };

    const build = () => {
      const visible = Math.max(MIN_VISIBLE, Math.min(260, (w * h) / DENSITY));
      const count = Math.round(visible * 1.7);

      pts = Array.from({ length: count }, () => {
        const z = (Math.random() * 2 - 1) * DEPTH;
        const s = FOV / (FOV + z + DEPTH);
        return {
          x: (Math.random() * 2 - 1) * (w / 2) * MARGIN / s,
          y: (Math.random() * 2 - 1) * (h / 2) * MARGIN / s,
          z,
          r: Math.random() * 1.2 + 0.8,
        };
      });
    };

    const render = () => {
      tilt.x += (mouse.x - tilt.x) * 0.05;
      tilt.y += (mouse.y - tilt.y) * 0.05;

      const rotY = reduced ? 0 : Math.sin(t * SWAY_SPEED) * SWAY + tilt.x * TILT_Y;
      const rotX = tilt.y * TILT_X;
      const cY = Math.cos(rotY), sY = Math.sin(rotY);
      const cX = Math.cos(rotX), sX = Math.sin(rotX);

      const proj = pts.map((p) => {
        const x1 = p.x * cY - p.z * sY;
        const z1 = p.x * sY + p.z * cY;
        const y2 = p.y * cX - z1 * sX;
        const z2 = p.y * sX + z1 * cX;
        const s = FOV / (FOV + z2 + DEPTH);
        return {
          x: w / 2 + x1 * s,
          y: h / 2 + y2 * s,
          s,
          depth: clamp((z2 + DEPTH) / (DEPTH * 2), 0, 1), // 0 = paas, 1 = door
          r: p.r,
        };
      });

      // os mais distantes primeiro, os mais próximos depois
      proj.sort((a, b) => b.depth - a.depth);

      ctx.clearRect(0, 0, w, h);

      // lines
      const linkSq = LINK * LINK;
      ctx.lineWidth = 0.6;
      for (let i = 0; i < proj.length; i++) {
        const a = proj[i];
        if (a.x < -LINK || a.x > w + LINK || a.y < -LINK || a.y > h + LINK) continue;
        for (let j = i + 1; j < proj.length; j++) {
          const b = proj[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkSq) {
            const fade = 1 - (a.depth + b.depth) / 2;
            const alpha = (1 - Math.sqrt(dSq) / LINK) * 0.3 * (0.3 + fade);
            ctx.strokeStyle = `rgba(160,180,195,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // particles
      for (const p of proj) {
        if (p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > h + 10) continue;
        const alpha = 0.15 + (1 - p.depth) * 0.75;
        ctx.fillStyle = `rgba(210,220,230,${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.s * DOT, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      // no telemóvel a barra de endereço só muda a altura: não reiniciar as partículas
      const heightOnly = pts.length > 0 && nw === w && Math.abs(nh - h) < 150;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = nw;
      h = nh;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!heightOnly) build();
      if (reduced) render();
    };

    const loop = (time) => {
      const dt = Math.min(time - last, 50);
      last = time;
      t += dt;
      render();
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced || rafId) return;
      last = performance.now();
      rafId = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    };

    const onMove = (e) => {
      mouse.x = (e.clientX / w) * 2 - 1;
      mouse.y = (e.clientY / h) * 2 - 1;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    start();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
  aria-hidden="true"
  className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
>
      <canvas ref={canvasRef} className="h-full w-full" />

      {/* Top-left red glow */}
      <div
        className="absolute inset-0 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, rgba(239,68,68,0.22) 0%, rgba(220,38,38,0.08) 30%, transparent 60%)",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(13,16,20,0.65)_100%)]" />
    </div>
  );
}