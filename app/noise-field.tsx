"use client";

import { NeuroNoise } from "@paper-design/shaders-react";
import { useEffect, useState } from "react";

function supportsWebgl() {
  if (typeof document === "undefined") return false;

  try {
    return Boolean(document.createElement("canvas").getContext("webgl"));
  } catch {
    return false;
  }
}

export function NoiseField() {
  const [webglReady, setWebglReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animationFrame = window.requestAnimationFrame(() => {
      setReducedMotion(motionQuery.matches);
      setWebglReady(supportsWebgl());
    });

    const motionListener = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    motionQuery.addEventListener("change", motionListener);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      motionQuery.removeEventListener("change", motionListener);
    };
  }, []);

  if (!webglReady) {
    return <div className="noise-canvas noise-fallback" aria-hidden="true" />;
  }

  return (
    <NeuroNoise
      className="noise-canvas"
      width="100%"
      height="100%"
      colorFront="#ffffff"
      colorMid="#47a6ff"
      colorBack="#000000"
      brightness={0.05}
      contrast={0.3}
      speed={reducedMotion ? 0 : 1}
      scale={1}
      rotation={0}
      minPixelRatio={1}
      maxPixelCount={1800000}
      aria-hidden="true"
    />
  );
}
