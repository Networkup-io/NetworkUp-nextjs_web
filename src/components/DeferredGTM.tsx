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
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
    ];

    const cleanup = () => {
      events.forEach((event) => window.removeEventListener(event, loadGTM));
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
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

    events.forEach((event) =>
      window.addEventListener(event, loadGTM, { passive: true, once: true })
    );

    const scheduleFallback = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => {
          timerId = setTimeout(loadGTM, 1500);
        }, { timeout: 4000 });
      } else {
        timerId = setTimeout(loadGTM, 4000);
      }
    };

    if (document.readyState === "complete") {
      scheduleFallback();
    } else {
      window.addEventListener("load", scheduleFallback, { once: true });
    }

    return () => {
      cleanup();
      window.removeEventListener("load", scheduleFallback);
    };
  }, [id]);

  return null;
}
