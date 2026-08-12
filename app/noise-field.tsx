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
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncTheme = () => {
      setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    };
    const animationFrame = window.requestAnimationFrame(() => {
      setReducedMotion(motionQuery.matches);
      setWebglReady(supportsWebgl());
      syncTheme();
    });
    const themeObserver = new MutationObserver(syncTheme);

    const motionListener = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    motionQuery.addEventListener("change", motionListener);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      motionQuery.removeEventListener("change", motionListener);
      themeObserver.disconnect();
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
      colorMid={theme === "light" ? "#74baff" : "#47a6ff"}
      colorBack={theme === "light" ? "#eaf6ff" : "#000000"}
      brightness={theme === "light" ? 0.16 : 0.05}
      contrast={theme === "light" ? 0.2 : 0.3}
      speed={reducedMotion ? 0 : 1}
      scale={1}
      rotation={0}
      minPixelRatio={1}
      maxPixelCount={1800000}
      aria-hidden="true"
    />
  );
}
