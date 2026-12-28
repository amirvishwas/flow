"use client";

import { useRef, useState } from "react";

interface JellyWordProps {
  children: React.ReactNode;
  className?: string;
  ariaHidden?: boolean;
}

const REST = { x: 0, y: 0, r: 0 };

/**
 * Individual headline token with subtle cursor-reactive jelly drift that springs back on leave.
 */
function JellyWord({ children, className = "", ariaHidden }: JellyWordProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [offset, setOffset] = useState(REST);
  const [jiggling, setJiggling] = useState(false);

  const triggerJiggle = () => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    setJiggling(false);
    requestAnimationFrame(() => setJiggling(true));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType === "touch") return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));

    setOffset({
      x: Number((nx * 5).toFixed(2)),
      y: Number((ny * 4).toFixed(2)),
      r: Number((nx * 1.6).toFixed(2)),
    });
  };

  const reset = () => setOffset(REST);

  return (
    <span
      ref={ref}
      aria-hidden={ariaHidden}
      onPointerEnter={triggerJiggle}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${offset.r}deg)`,
        transition: "transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
      className="jelly-word inline-block cursor-default will-change-transform"
    >
      <span
        onAnimationEnd={() => setJiggling(false)}
        className={`inline-block ${jiggling ? "jelly-active" : ""} ${className}`}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Interactive hero headline where each word responds individually like soft jelly on hover.
 */
export default function HeroHeadline() {
  return (
    <h1 className="mx-auto max-w-3xl text-[2.05rem] font-semibold leading-[1.08] tracking-tight min-[400px]:text-[2.4rem] sm:text-6xl lg:text-7xl">
      <span className="flex flex-wrap items-baseline justify-center gap-x-[0.24em] text-zinc-100">
        <JellyWord>Fast.</JellyWord>
        <JellyWord>Safe.</JellyWord>
        <JellyWord>Simple.</JellyWord>
      </span>
      <span className="mt-1.5 flex flex-wrap items-baseline justify-center gap-x-2.5 sm:mt-1 sm:gap-x-3">
        <JellyWord className="ghost-text select-none" ariaHidden>diagrams,</JellyWord>
        <JellyWord className="lavender-text-gradient">without</JellyWord>
        <JellyWord className="ghost-text select-none" ariaHidden>dots.</JellyWord>
      </span>
      <span className="mt-2 flex flex-wrap items-baseline justify-center gap-x-[0.24em] text-zinc-100">
        <JellyWord>the</JellyWord>
        <JellyWord className="lavender-gradient mx-0.5 rounded-xl px-3 py-0.5 text-zinc-950 shadow-[0_18px_60px_rgba(139,124,240,.55)] sm:mx-1 sm:rounded-2xl sm:px-4 sm:py-1">
          flowmint
        </JellyWord>
        <JellyWord>way</JellyWord>
      </span>
    </h1>
  );
}
