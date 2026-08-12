"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const bookingUrl = (theme: Theme) =>
  `https://cal.com/thatvincent/30min?embed=true&theme=${theme}`;

export function BookingEmbed() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const syncTheme = () => {
      setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    };
    const observer = new MutationObserver(syncTheme);

    syncTheme();
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <iframe
      src={bookingUrl(theme)}
      title="Book a 30-minute call with Upclicker"
      loading="lazy"
    />
  );
}
