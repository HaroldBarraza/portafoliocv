"use client";
import { useEffect, useRef } from "react";

export default function HeroBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let gradient: any;
    let cancelled = false;

    (async () => {
      const { FluidShader } = await import("fluid-shader");

      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      gradient = new FluidShader(canvas, {
        preset: "aurora",
        speed: 0.14,
        grain: 0.08,
      });
    })();

    return () => {
      cancelled = true;
      gradient?.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}