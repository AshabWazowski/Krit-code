"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

interface SteppedGlassMetrics {
  width: number;
  height: number;
  topHeight: number;
  bottomWidth: number;
  path: string;
}

function buildSteppedRectPath(
  width: number,
  topHeight: number,
  bottomWidth: number,
  height: number,
  radius = 22
): string {
  if (width <= 0 || height <= 0 || topHeight <= 0 || height <= topHeight) {
    return "";
  }
  const bottomHeight = height - topHeight;
  const rTop = Math.min(radius, width / 2, topHeight / 2);
  const rBottom = Math.min(radius, bottomWidth / 2, bottomHeight / 2);
  const rStep = Math.min(
    radius,
    Math.max(0, (width - bottomWidth) / 2),
    topHeight / 2,
    bottomHeight / 2
  );

  return [
    `M ${rTop},0`,
    `L ${width - rTop},0`,
    `A ${rTop},${rTop} 0 0 1 ${width},${rTop}`,
    `L ${width},${topHeight - rStep}`,
    `A ${rStep},${rStep} 0 0 1 ${width - rStep},${topHeight}`,
    `L ${bottomWidth + rStep},${topHeight}`,
    `A ${rStep},${rStep} 0 0 0 ${bottomWidth},${topHeight + rStep}`,
    `L ${bottomWidth},${height - rBottom}`,
    `A ${rBottom},${rBottom} 0 0 1 ${bottomWidth - rBottom},${height}`,
    `L ${rBottom},${height}`,
    `A ${rBottom},${rBottom} 0 0 1 0,${height - rBottom}`,
    `L 0,${rTop}`,
    `A ${rTop},${rTop} 0 0 1 ${rTop},0`,
    "Z",
  ].join(" ");
}

export interface SteppedGlassHeadlineProps {
  headlineTop: string;
  headlineBottom: string;
  as?: "h1" | "h2";
  backdropGradient?: string;
  strokeColor?: string;
  textColorClass?: string;
  sizeClassName?: string;
  rowPaddingTopClass?: string;
  rowPaddingBottomClass?: string;
}

export default function SteppedGlassHeadline({
  headlineTop,
  headlineBottom,
  as = "h1",
  backdropGradient = "linear-gradient(125deg, rgba(44, 50, 21, 0.72) 0%, rgba(28, 33, 13, 0.88) 55%, rgba(62, 68, 28, 0.76) 100%)",
  strokeColor = "rgba(255, 255, 255, 0.14)",
  textColorClass = "text-[#F1F5D6]",
  sizeClassName = "text-[clamp(3.6rem,10vw,9.4rem)]",
  rowPaddingTopClass = "px-7 sm:px-9 lg:px-12 pt-4 sm:pt-5 pb-1 sm:pb-1.5",
  rowPaddingBottomClass = "px-7 sm:px-9 lg:px-12 pt-0.5 pb-4 sm:pb-5",
}: SteppedGlassHeadlineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const topRowRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<SteppedGlassMetrics | null>(null);

  const measure = useCallback(() => {
    const container = containerRef.current;
    const topRow = topRowRef.current;
    const bottomRow = bottomRowRef.current;
    if (!container || !topRow || !bottomRow) return;

    const width = Math.round(container.offsetWidth);
    const height = Math.round(container.offsetHeight);
    const topHeight = Math.round(topRow.offsetHeight);
    const bottomWidth = Math.round(bottomRow.offsetWidth);
    const radius = width < 380 ? 16 : 24;
    const path = buildSteppedRectPath(
      width,
      topHeight,
      bottomWidth,
      height,
      radius
    );

    setMetrics((prev) => {
      if (
        prev &&
        prev.width === width &&
        prev.height === height &&
        prev.topHeight === topHeight &&
        prev.bottomWidth === bottomWidth &&
        prev.path === path
      ) {
        return prev;
      }
      return { width, height, topHeight, bottomWidth, path };
    });
  }, []);

  useLayoutEffect(() => {
    measure();
    const observer = new ResizeObserver(() => measure());
    if (containerRef.current) observer.observe(containerRef.current);
    if (topRowRef.current) observer.observe(topRowRef.current);
    if (bottomRowRef.current) observer.observe(bottomRowRef.current);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => observer.disconnect();
  }, [measure]);

  const HeadingTag = as;

  return (
    <div
      ref={containerRef}
      className="relative inline-flex flex-col items-start select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 backdrop-blur-[12px] transition-[clip-path] duration-150"
        style={{
          background: backdropGradient,
          clipPath: metrics?.path
            ? `path('${metrics.path}')`
            : "polygon(0% 0%, 100% 0%, 100% 51%, 63% 51%, 63% 100%, 0% 100%)",
        }}
      />

      {metrics?.path && (
        <svg
          aria-hidden="true"
          width={metrics.width}
          height={metrics.height}
          viewBox={`0 0 ${metrics.width} ${metrics.height}`}
          className="pointer-events-none absolute inset-0 overflow-visible"
        >
          <path
            d={metrics.path}
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
          />
        </svg>
      )}

      <HeadingTag
        className={`relative z-10 flex flex-col items-start font-medium tracking-[-0.03em] leading-[0.94] ${textColorClass}`}
      >
        <div
          ref={topRowRef}
          className={`${rowPaddingTopClass} ${sizeClassName} whitespace-nowrap`}
        >
          {headlineTop}
        </div>
        <div
          ref={bottomRowRef}
          className={`${rowPaddingBottomClass} ${sizeClassName} whitespace-nowrap`}
        >
          {headlineBottom}
        </div>
      </HeadingTag>
    </div>
  );
}
