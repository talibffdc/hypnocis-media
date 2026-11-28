"use client";

import React, { useEffect, useState } from "react";

export function FallbackOrb({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-[64px] sm:w-[76px] md:w-[84px] h-[64px] sm:h-[76px] md:h-[84px] rounded-full shadow-[0_18px_36px_rgba(20,184,166,0.45)] transition-all ${className}`}
      style={{
        background:
          "radial-gradient(circle at 30% 28%, #7fe8da, #14B8A6 55%, #0F766E)",
      }}
      aria-hidden="true"
    />
  );
}

export function Hero3D() {
  const [Component3D, setComponent3D] =
    useState<React.ComponentType<any> | null>(null);

  useEffect(() => {
    // Strictly skip loading Three.js / R3F bundle on mobile (< 768px) or reduced motion
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Defer loading Three.js chunk until after browser idle to protect LCP & TBT
    let timer: any;
    let idleHandle: any;

    const loadScene = () => {
      import("./Hero3DCanvas").then((mod) => {
        setComponent3D(() => mod.default);
      });
    };

    if ("requestIdleCallback" in window) {
      idleHandle = (window as any).requestIdleCallback(loadScene, {
        timeout: 2500,
      });
    } else {
      timer = setTimeout(loadScene, 600);
    }

    return () => {
      if (idleHandle && "cancelIdleCallback" in window) {
        (window as any).cancelIdleCallback(idleHandle);
      }
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!Component3D) {
    return (
      <div className="absolute top-0 right-0">
        <FallbackOrb />
      </div>
    );
  }

  return (
    <div className="absolute -top-7 -right-7 z-20 pointer-events-auto">
      <Component3D />
    </div>
  );
}
