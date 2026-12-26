"use client";
import { useEffect, useRef } from "react";
import WebGLFluid from "webgl-fluid"; // MIT, port of Pavel Dobryakov's WebGL-Fluid-Simulation

export function FluidCursor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The simulation renders every frame once started, so it waits for the first
    // pointer move or touch. Nothing is drawn before that, and page load stays fast.
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      WebGLFluid(canvas, {
        IMMEDIATE: false, TRIGGER: "hover", AUTO: false,
        SIM_RESOLUTION: 128, DYE_RESOLUTION: 1024,
        DENSITY_DISSIPATION: 0.5, VELOCITY_DISSIPATION: 3,
        PRESSURE: 0.1, PRESSURE_ITERATIONS: 20, CURL: 3,
        SPLAT_RADIUS: 0.2, SPLAT_FORCE: 6000, SHADING: true,
        COLOR_UPDATE_SPEED: 10, TRANSPARENT: true,
        BLOOM: false, SUNRAYS: false,
      });
    };

    // The canvas sits behind the page, so pointer events are passed on to it.
    const mouse = (e: MouseEvent) => {
      start();
      if (e.target !== canvas) canvas.dispatchEvent(new MouseEvent(e.type, e));
    };
    const touch = (e: TouchEvent) => {
      start();
      if (e.target !== canvas)
        canvas.dispatchEvent(new TouchEvent(e.type, { touches: [...e.touches], targetTouches: [...e.touches], changedTouches: [...e.changedTouches] }));
    };
    const mouseTypes = ["mousemove", "mousedown"] as const;
    const touchTypes = ["touchstart", "touchmove", "touchend"] as const;
    mouseTypes.forEach((t) => window.addEventListener(t, mouse));
    touchTypes.forEach((t) => window.addEventListener(t, touch, { passive: true }));
    return () => {
      mouseTypes.forEach((t) => window.removeEventListener(t, mouse));
      touchTypes.forEach((t) => window.removeEventListener(t, touch));
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
