"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, Sparkles, Zap } from "lucide-react";

export function Hero3DVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6;
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    canvas.addEventListener("pointermove", handlePointer);

    // 3D icosahedron-like orbital lattice vertices
    const points: { x: number; y: number; z: number; color: string }[] = [];
    const rings = 48;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const colors = ["#6366f1", "#06b6d4", "#10b981", "#f43f5e", "#f59e0b"];

    for (let i = 0; i < rings; i++) {
      const y = 1 - (i / (rings - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        color: colors[i % colors.length],
      });
    }

    let angle = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      angle += 0.0045;

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.34;
      const rotY = angle + pointerX;
      const rotX = 0.35 + pointerY;

      const projected = points.map((p) => {
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;

        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const perspective = 2.4 / (2.4 - z2 * 0.75);
        return {
          sx: cx + x1 * scale * perspective,
          sy: cy + y2 * scale * perspective,
          z: z2,
          scale: perspective,
          color: p.color,
        };
      });

      // Connections
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const dist = Math.hypot(dx, dy);
          if (dist < scale * 0.62) {
            const alpha = (1 - dist / (scale * 0.62)) * 0.24;
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.stroke();
          }
        }
      }

      // Nodes
      projected
        .slice()
        .sort((a, b) => a.z - b.z)
        .forEach((pt) => {
          const radius = Math.max(1.8, 3.6 * pt.scale);
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = Math.min(1, Math.max(0.28, (pt.z + 1.2) / 2));
          ctx.fill();
          ctx.globalAlpha = 1;
        });

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("pointermove", handlePointer);
    };
  }, []);

  return (
    <div className="relative h-[420px] sm:h-[480px] w-full flex items-center justify-center select-none">
      {/* Ambient radial core */}
      <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-indigo-600/25 via-cyan-500/15 to-rose-500/20 blur-3xl pointer-events-none" />

      {/* Outer orbital ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="absolute h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] rounded-full border border-indigo-500/20 dark:border-white/10 border-dashed pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute h-[240px] w-[240px] sm:h-[290px] sm:w-[290px] rounded-full border border-cyan-500/25 pointer-events-none"
      />

      {/* Interactive 3D lattice canvas */}
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D digital lattice visualization"
        className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Floating glassmorphic discipline nodes */}
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-surface absolute top-6 left-2 sm:left-4 z-20 rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center gap-2.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
          <Layers className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold">Brand Systems</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Identity & 3D CGI
          </p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-surface absolute top-12 right-0 sm:right-2 z-20 rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center gap-2.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-500">
          <Cpu className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold">Product Engineering</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Web, SaaS & CRM
          </p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [-5, 7, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass-surface absolute bottom-8 left-4 sm:left-8 z-20 rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center gap-2.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold">AI & Automation</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Chatbots & Workflows
          </p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="glass-surface absolute bottom-12 right-2 sm:right-6 z-20 rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center gap-2.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
          <Zap className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold">Growth Engine</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            SEO, Ads & Content
          </p>
        </div>
      </motion.div>
    </div>
  );
}
