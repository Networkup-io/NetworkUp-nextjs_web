"use client";

import { useEffect } from "react";

interface DeferredGTMProps {
  id: string;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export default function DeferredGTM({ id }: DeferredGTMProps) {
  useEffect(() => {
    let loaded = false;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
      "wheel",
    ];

    const cleanup = () => {
      events.forEach((event) => window.removeEventListener(event, loadGTM));
      window.removeEventListener("load", scheduleFallback);
      if (timerId !== undefined) {
        clearTimeout(timerId);
      }
    };

    const loadGTM = () => {
      if (loaded) return;
      loaded = true;
      cleanup();

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        "gtm.start": Date.now(),
        event: "gtm.js",
      });

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(script);
    };

    const scheduleFallback = () => {
      timerId = setTimeout(loadGTM, 7500);
    };

    events.forEach((event) =>
      window.addEventListener(event, loadGTM, { passive: true, once: true })
    );

    if (document.readyState === "complete") {
      scheduleFallback();
    } else {
      window.addEventListener("load", scheduleFallback, { once: true });
    }

    return cleanup;
  }, [id]);

  return null;
}
