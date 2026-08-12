"use client";

import { useEffect, useRef } from "react";

const interactiveSelector =
  "a, button, [role='button'], input, textarea, select, summary";

export function CursorSpotlight() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!pointerQuery.matches || motionQuery.matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    document.body.classList.add("has-custom-cursor");

    const moveCursor = (event: PointerEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.dataset.visible = "true";
      cursor.dataset.interactive = String(
        event.target instanceof Element &&
          Boolean(event.target.closest(interactiveSelector)),
      );
    };

    const hideCursor = () => {
      cursor.dataset.visible = "false";
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) hideCursor();
    };

    window.addEventListener("pointermove", moveCursor, { passive: true });
    window.addEventListener("pointerout", handlePointerOut);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("pointerout", handlePointerOut);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return <span ref={cursorRef} className="cursor-spotlight" aria-hidden="true" />;
}
