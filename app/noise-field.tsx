"use client";

import { useEffect, useRef } from "react";

export function NoiseField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const draw = () => {
      const time = frame * 0.006;
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#02050d";
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = "screen";

      const fields = [
        { x: 0.27, y: 0.3, radius: 0.52, phase: 0.2, alpha: 0.72 },
        { x: 0.72, y: 0.56, radius: 0.48, phase: 2.5, alpha: 0.55 },
        { x: 0.5, y: 0.05, radius: 0.36, phase: 4.1, alpha: 0.32 },
      ];

      for (const field of fields) {
        const driftX = Math.sin(time + field.phase) * width * 0.06;
        const driftY = Math.cos(time * 0.78 + field.phase) * height * 0.08;
        const x = width * field.x + driftX;
        const y = height * field.y + driftY;
        const radius = Math.max(width, height) * field.radius;
        const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${field.alpha * 0.24})`);
        gradient.addColorStop(0.18, `rgba(71, 166, 255, ${field.alpha * 0.54})`);
        gradient.addColorStop(0.58, `rgba(27, 89, 174, ${field.alpha * 0.16})`);
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
      }

      context.globalCompositeOperation = "source-over";
      context.fillStyle = "rgba(255, 255, 255, 0.035)";
      const step = Math.max(18, Math.round(width / 38));
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const wave = Math.sin(x * 0.018 + time * 1.4) + Math.cos(y * 0.014 - time);
          if (wave > 1.28) {
            context.fillRect(x + wave * 2, y, 1.2, 1.2);
          }
        }
      }

      frame += 1;
      if (!reducedMotion.matches) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    const motionListener = () => draw();
    reducedMotion.addEventListener("change", motionListener);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", motionListener);
    };
  }, []);

  return <canvas className="noise-canvas" ref={canvasRef} aria-hidden="true" />;
}
