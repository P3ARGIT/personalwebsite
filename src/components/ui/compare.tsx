"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type SlideMode = "drag" | "hover";

export function Compare({
  firstImage,
  secondImage,
  className,
  firstImageClassName,
  secondImageClassName,
  slideMode = "drag",
}: {
  firstImage: string;
  secondImage: string;
  className?: string;
  firstImageClassName?: string;
  secondImageClassName?: string;
  slideMode?: SlideMode;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState(50);
  const [dragging, setDragging] = React.useState(false);

  const clamp = (v: number) => Math.max(0, Math.min(100, v));

  const setFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(clamp(pct));
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (slideMode === "hover") setFromClientX(e.clientX);
    if (slideMode === "drag" && dragging) setFromClientX(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    // Always allow touch move to update position
    setFromClientX(t.clientX);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-2xl select-none",
        "border border-white/10 bg-black",
        className,
      )}
      onMouseMove={onMouseMove}
      onMouseLeave={() => slideMode === "drag" && setDragging(false)}
      onTouchMove={onTouchMove}
      onTouchStart={(e) => setFromClientX(e.touches[0]?.clientX ?? 0)}
      onTouchEnd={() => setDragging(false)}
    >
      {/* Base image (second) */}
      <div className="absolute inset-0">
        <Image
          src={secondImage}
          alt="After"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 900px"
          className={cn("object-cover object-center", secondImageClassName)}
        />
      </div>

      {/* Revealed image (first) */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: `inset(0 ${100 - pos}% 0 0)`,
        }}
      >
        <Image
          src={firstImage}
          alt="Before"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 900px"
          className={cn("object-cover object-center", firstImageClassName)}
        />
      </div>

      {/* Handle */}
      <div
        className="absolute inset-y-0"
        style={{ left: `${pos}%` }}
      >
        {/* center line */}
        <div className="absolute inset-y-0 -translate-x-1/2 w-[2px] bg-white/40" />

        {/* knob */}
        <div
          role="slider"
          aria-label="Compare images"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          tabIndex={0}
          className={cn(
            "absolute top-1/2 -translate-y-1/2 -translate-x-1/2",
            "h-10 w-10 rounded-full",
            "bg-black/60 border border-white/25 backdrop-blur",
            "grid place-items-center",
            "shadow-[0_10px_30px_rgba(0,0,0,0.35)]",
            slideMode === "drag" && "cursor-ew-resize",
          )}
          onMouseDown={() => slideMode === "drag" && setDragging(true)}
          onMouseUp={() => setDragging(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => clamp(p - 2));
            if (e.key === "ArrowRight") setPos((p) => clamp(p + 2));
          }}
        >
          <div className="flex items-center gap-1 opacity-80">
            <span className="h-3 w-[2px] rounded bg-white/80" />
            <span className="h-3 w-[2px] rounded bg-white/80" />
          </div>
        </div>
      </div>

      {/* Optional subtle vignette */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
    </div>
  );
}
