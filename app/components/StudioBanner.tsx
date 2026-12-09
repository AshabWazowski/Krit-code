"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SteppedGlassHeadline from "./SteppedGlassHeadline";

export interface BannerContent {
  brand: {
    prefix: string;
    accent: string;
    fullName: string;
  };
  navigation: {
    links: Array<{
      id: string;
      label: string;
      href: string;
    }>;
    actions: {
      secondary: {
        id: string;
        label: string;
        href: string;
      };
      primary: {
        id: string;
        label: string;
        href: string;
      };
    };
  };
  hero: {
    headlineTop: string;
    headlineBottom: string;
    backgroundImage: string;
    backgroundAlt: string;
    scrollLabel: string;
    description: string;
    stats: Array<{
      id: string;
      value: string;
      label: string;
    }>;
    showcaseCards: Array<{
      index: string;
      titleLines: string[];
      href: string;
    }>;
    defaultCardIndex: number;
    cta: {
      label: string;
      href: string;
    };
  };
}

export default function StudioBanner({ content }: { content: BannerContent }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeNav, setActiveNav] = useState(
    content.navigation.links[0]?.id ?? "home"
  );
  const [activeCardIndex, setActiveCardIndex] = useState(
    content.hero.defaultCardIndex ?? 2
  );
  const [cardsFanned, setCardsFanned] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setCardsFanned(true), 220);

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const height = el.offsetHeight || window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, window.scrollY / height));
      el.style.setProperty("--hero-scroll", progress.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollClick = () => {
    const nextSection = document.getElementById("about");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-screen lg:h-screen lg:min-h-[700px] lg:max-h-[1080px] overflow-hidden bg-[#a7b322] flex flex-col justify-between"
    >
      {/* Full-bleed 3D character studio background with subtle scroll parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
        style={{
          transform:
            "translate3d(0, calc(var(--hero-scroll, 0) * 56px), 0) scale(calc(1 + var(--hero-scroll, 0) * 0.04))",
        }}
      >
        <Image
          src={content.hero.backgroundImage}
          alt={content.hero.backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_48%] scale-[1.13] sm:scale-[1.15] origin-[61%_48%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 58% 45%, rgba(0,0,0,0) 45%, rgba(36, 44, 12, 0.16) 100%)",
          }}
        />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-20 w-full px-6 sm:px-10 lg:px-14 pt-6 sm:pt-7">
        <Reveal
          direction="down"
          distance={16}
          duration={700}
          delay={40}
          immediate
          className="flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-8 lg:gap-14 xl:gap-20">
            <a
              href="#home"
              aria-label={content.brand.fullName}
              className="text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] leading-none shrink-0"
            >
              <span className="text-[#1b1f12]">{content.brand.prefix}</span>
              <span className="text-[#a8ec26] font-extrabold">
                {content.brand.accent}
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center rounded-full bg-[#8b9826]/40 backdrop-blur-md p-[3px] pr-6 lg:pr-10 border border-white/10"
            >
              {content.navigation.links.map((link) => {
                const isActive = activeNav === link.id;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => setActiveNav(link.id)}
                    className={`rounded-full text-[12px] font-medium transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? "bg-[#464d21] text-[#f2f5db] px-6 lg:px-7 py-2.5 shadow-sm"
                        : "text-[#232815] hover:text-[#111409] px-4 lg:px-5 py-2.5"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={content.navigation.actions.secondary.href}
              className="rounded-full border border-[#464d21]/55 bg-transparent hover:bg-[#464d21]/10 text-[#232815] px-5 sm:px-7 py-2 sm:py-2.5 text-[12px] font-medium transition-colors whitespace-nowrap"
            >
              {content.navigation.actions.secondary.label}
            </a>
            <a
              href={content.navigation.actions.primary.href}
              className="rounded-full bg-[#464d21] hover:bg-[#363c18] text-[#f2f5db] px-5 sm:px-7 py-2 sm:py-2.5 text-[12px] font-medium transition-colors shadow-sm whitespace-nowrap"
            >
              {content.navigation.actions.primary.label}
            </a>
          </div>
        </Reveal>
      </header>

      {/* Middle Hero Content Layer with scroll-out glide */}
      <div
        className="relative z-20 flex-1 w-full px-6 sm:px-10 lg:px-14 flex flex-col justify-between pt-6 sm:pt-10 lg:pt-12 pb-6 sm:pb-8 will-change-transform"
        style={{
          transform: "translate3d(0, calc(var(--hero-scroll, 0) * -42px), 0)",
          opacity: "calc(1 - var(--hero-scroll, 0) * 0.4)",
        }}
      >
        <div className="relative flex-1 flex flex-col lg:flex-row lg:items-stretch justify-between">
          {/* Left Column: Larger L-Shaped Stepped Glass Headline + Scroll Indicator */}
          <div className="flex flex-col items-start justify-center lg:justify-start lg:pt-3">
            <Reveal
              direction="left"
              distance={34}
              duration={820}
              delay={120}
              immediate
            >
              <SteppedGlassHeadline
                headlineTop={content.hero.headlineTop}
                headlineBottom={content.hero.headlineBottom}
                as="h1"
                sizeClassName="text-[clamp(3.6rem,10vw,9.4rem)]"
                rowPaddingTopClass="px-7 sm:px-10 lg:px-12 pt-4 sm:pt-5 lg:pt-6 pb-1 sm:pb-1.5"
                rowPaddingBottomClass="px-7 sm:px-10 lg:px-12 pt-0.5 pb-4 sm:pb-5 lg:pb-6"
              />
            </Reveal>

            <Reveal
              direction="scale"
              duration={700}
              delay={320}
              immediate
            >
              <button
                type="button"
                onClick={handleScrollClick}
                aria-label="Scroll down to next section"
                className="group relative mt-5 sm:mt-7 ml-1 w-[74px] h-[74px] sm:w-[80px] sm:h-[80px] rounded-full border border-white/65 hover:border-white flex flex-col items-center justify-center gap-1 transition-all duration-200 hover:scale-[1.03] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-white/70"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-[1px] bg-white/70"
                />

                <span className="text-[8.5px] tracking-[0.14em] font-medium text-white/95 uppercase mt-1">
                  {content.hero.scrollLabel}
                </span>
                <svg
                  width="14"
                  height="18"
                  viewBox="0 0 14 18"
                  fill="none"
                  aria-hidden="true"
                  className="text-white/90 transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  <path
                    d="M7 1V16M7 16L2 11M7 16L12 11"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </Reveal>
          </div>

          {/* Right Column: Metrics (Top) + Stacked Showcase Cards (Lower Right) */}
          <div className="mt-8 lg:mt-0 flex flex-row lg:flex-col items-end justify-between lg:items-end lg:justify-between lg:pr-4">
            <Reveal
              direction="right"
              distance={24}
              duration={760}
              delay={200}
              immediate
            >
              <div className="flex flex-row lg:flex-col gap-6 sm:gap-8 lg:gap-5 items-start lg:mr-6 xl:mr-10 lg:mt-1">
                {content.hero.stats.map((stat) => (
                  <div key={stat.id} className="flex flex-col items-start">
                    <span className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#1d2212] leading-[1.05] tracking-[-0.02em]">
                      {stat.value}
                    </span>
                    <span className="text-[10.5px] sm:text-[11px] font-normal text-[#2b311a] mt-0.5 whitespace-nowrap">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal
              direction="up"
              distance={26}
              duration={780}
              delay={280}
              immediate
            >
              <div
                className="relative h-[185px] sm:h-[205px] lg:h-[214px] w-[250px] sm:w-[270px] lg:w-[285px] lg:mb-3 lg:mr-2 shrink-0"
                aria-label="Featured design disciplines"
              >
                {content.hero.showcaseCards.map((card, idx) => {
                  const total = content.hero.showcaseCards.length;
                  const relativeOffset =
                    (idx - activeCardIndex + total) % total;
                  const depth =
                    relativeOffset === 0 ? 0 : total - relativeOffset;

                  const translateX = cardsFanned ? depth * -42 : 0;
                  const scale = cardsFanned ? 1 - depth * 0.032 : 0.94;
                  const zIndex = 30 - depth * 10;
                  const isFront = depth === 0;

                  const surfaceStyle =
                    depth === 0
                      ? {
                          background:
                            "linear-gradient(145deg, rgba(35, 40, 18, 0.84) 0%, rgba(26, 30, 13, 0.88) 60%, rgba(56, 62, 29, 0.78) 100%)",
                        }
                      : depth === 1
                      ? {
                          background:
                            "linear-gradient(145deg, rgba(74, 82, 41, 0.56) 0%, rgba(52, 58, 27, 0.64) 100%)",
                        }
                      : {
                          background:
                            "linear-gradient(145deg, rgba(110, 120, 66, 0.36) 0%, rgba(86, 94, 48, 0.44) 100%)",
                        };

                  return (
                    <div
                      key={card.index}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveCardIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveCardIndex(idx);
                        }
                      }}
                      style={{
                        ...surfaceStyle,
                        transform: `translateX(${translateX}px) scale(${scale})`,
                        zIndex,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className={`absolute right-0 top-0 w-[166px] sm:w-[178px] lg:w-[190px] h-[185px] sm:h-[205px] lg:h-[214px] rounded-[20px] p-4 sm:p-5 flex flex-col justify-between transition-all duration-700 cursor-pointer select-none ${
                        isFront
                          ? "backdrop-blur-md border border-white/15 shadow-[0_24px_48px_rgba(15,18,6,0.32)]"
                          : depth === 1
                          ? "backdrop-blur-[8px] border border-white/10"
                          : "backdrop-blur-[4px] border border-white/10"
                      }`}
                    >
                      <span
                        className={`text-[15px] sm:text-[17px] font-medium tracking-tight ${
                          isFront
                            ? "text-white"
                            : depth === 1
                            ? "text-white/75"
                            : "text-white/60"
                        }`}
                      >
                        {card.index}
                      </span>

                      {isFront && (
                        <div className="flex items-end justify-between gap-2">
                          <p className="text-[11px] sm:text-[12px] leading-[1.35] font-normal text-white/90">
                            {card.titleLines.map((line, lineIdx) => (
                              <span key={lineIdx} className="block">
                                {line}
                              </span>
                            ))}
                          </p>

                          <a
                            href={card.href}
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Explore ${card.titleLines.join(" ")}`}
                            className="w-8 h-8 rounded-full border border-white/45 hover:border-white hover:bg-white/10 flex items-center justify-center text-white/95 shrink-0 transition-colors"
                          >
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 14 14"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Footer Row */}
        <Reveal
          direction="up"
          distance={20}
          duration={750}
          delay={340}
          immediate
          className="relative z-20 mt-6 lg:mt-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <p className="max-w-[390px] text-[11.5px] sm:text-[12px] leading-[1.55] font-normal text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
            {content.hero.description}
          </p>

          <Link
            href={content.hero.cta.href}
            className="self-start sm:self-auto inline-flex items-center gap-3 rounded-full bg-[#2e3317]/60 hover:bg-[#2e3317]/80 backdrop-blur-md border border-white/30 px-6 py-3 text-[11.5px] font-medium text-white/95 transition-all duration-200 shadow-lg whitespace-nowrap"
          >
            <span>{content.hero.cta.label}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7H12M12 7L8 3M12 7L8 11"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
