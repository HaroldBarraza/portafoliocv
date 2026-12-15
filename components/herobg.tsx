"use client";
import { useEffect, useRef } from "react";
import { FluidShader } from "fluid-shader";

export default function HeroBg() {
  const canvasref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasref.current;
    if (!canvas) return;

    const gradient = new FluidShader(canvas, {
      preset: "aurora",
      speed: 0.14,
      grain: 0.08,
    });
    return () => {
      gradient.destroy();
    };
  }, []);
  return (
    <canvas
      ref={canvasref}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}
