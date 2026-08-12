"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const storageKey = "upclicker-theme";

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "light" ? "#f7fbff" : "#02050d");
  window.localStorage.setItem(storageKey, theme);
}

export function ThemeToggle() {
  const [theme, updateTheme] = useState<Theme>("dark");
  const isLight = theme === "light";

  useEffect(() => {
    const syncTheme = () => updateTheme(getTheme());
    const observer = new MutationObserver(syncTheme);

    syncTheme();
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={isLight ? "Use dark mode" : "Use light mode"}
      aria-pressed={isLight}
      data-active={isLight}
      onClick={() => setTheme(isLight ? "dark" : "light")}
    >
      {isLight ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.3 15.3A8.1 8.1 0 0 1 8.7 3.7 8.1 8.1 0 1 0 20.3 15.3Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3.25" />
          <path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4M18.7 18.7l-1.4-1.4M6.7 6.7 5.3 5.3" />
        </svg>
      )}
    </button>
  );
}
