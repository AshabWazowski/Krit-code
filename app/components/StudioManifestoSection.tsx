"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ArrowIcon from "./ArrowIcon";
import Reveal from "./Reveal";

export interface SectionThreeContent {
  headlineLines: string[];
  subtitle: string;
  cta: {
    label: string;
    href: string;
  };
}

export default function StudioManifestoSection({
  content,
}: {
  content: SectionThreeContent;
}) {
  const dividerRef = useRef<HTMLDivElement>(null);
  const [dividerVisible, setDividerVisible] = useState(false);

  useEffect(() => {
    const el = dividerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDividerVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      className="relative w-full bg-[#000000] pt-24 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      {/* Subtle warm olive-dark radial atmosphere behind the statement */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 44%, rgba(30, 36, 6, 0.48) 0%, rgba(12, 15, 3, 0.25) 48%, rgba(0, 0, 0, 1) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1180px] flex flex-col items-center text-center">
        <Reveal direction="scale" duration={860} delay={60}>
          <h2 className="text-[clamp(2.7rem,7vw,5.8rem)] font-normal tracking-[-0.025em] leading-[1.12] bg-gradient-to-r from-[#f3f4ef] via-[#e4e6df] to-[#878a82] bg-clip-text text-transparent">
            {content.headlineLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        <Reveal direction="up" distance={18} duration={720} delay={200}>
          <p className="mt-6 sm:mt-8 text-[12px] sm:text-[13px] font-normal text-white/75 tracking-normal max-w-[520px]">
            {content.subtitle}
          </p>
        </Reveal>

        <Reveal direction="up" distance={16} duration={720} delay={300}>
          <Link
            href={content.cta.href}
            className="mt-7 sm:mt-8 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.04] hover:bg-white/[0.1] px-6 py-3 text-[11.5px] font-medium text-white transition-all duration-200 whitespace-nowrap"
          >
            <span>{content.cta.label}</span>
            <ArrowIcon size={14} />
          </Link>
        </Reveal>

        {/* Center-out expanding horizontal hairline divider */}
        <div
          ref={dividerRef}
          aria-hidden="true"
          style={{
            opacity: dividerVisible ? 1 : 0,
            transform: dividerVisible ? "scaleX(1)" : "scaleX(0.12)",
            transition:
              "opacity 900ms cubic-bezier(0.22, 1, 0.36, 1) 240ms, transform 950ms cubic-bezier(0.22, 1, 0.36, 1) 240ms",
          }}
          className="mt-20 sm:mt-24 lg:mt-28 w-full h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent origin-center"
        />
      </div>
    </section>
  );
}
