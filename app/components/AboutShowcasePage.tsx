"use client";

import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "./ArrowIcon";
import Reveal from "./Reveal";
import SteppedGlassHeadline from "./SteppedGlassHeadline";
import SubpageHeader from "./SubpageHeader";

export interface AboutPageContent {
  eyebrow: string;
  headlineTop: string;
  headlineBottom: string;
  subtitle: string;
  backLabel: string;
  story: {
    title: string;
    body: string;
    image: string;
    imageAlt: string;
    badge: string;
  };
  metrics: Array<{
    value: string;
    label: string;
  }>;
  services: Array<{
    index: string;
    title: string;
    description: string;
    accentColor: string;
    stack: string[];
  }>;
  ctaBanner: {
    eyebrow: string;
    headline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}

export default function AboutShowcasePage({
  content,
  brand,
}: {
  content: AboutPageContent;
  brand: {
    prefix: string;
    accent: string;
    fullName: string;
  };
}) {
  return (
    <div className="relative w-full bg-[#000000] text-white overflow-hidden">
      {/* Subtle warm olive-dark radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 22%, rgba(56, 66, 14, 0.38) 0%, rgba(18, 22, 4, 0.22) 55%, rgba(0, 0, 0, 0) 100%)",
        }}
      />

      <SubpageHeader
        brand={brand}
        activeItem="about"
        backLabel={content.backLabel}
      />

      {/* Hero Intro */}
      <section className="relative z-10 mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-10 sm:pb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col items-start">
            <Reveal direction="up" distance={14} duration={650} delay={80} immediate>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/15 px-4 py-1.5">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#a8ec26]"
                />
                <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-white/85">
                  {content.eyebrow}
                </span>
              </div>
            </Reveal>

            <Reveal direction="left" distance={32} duration={800} delay={130} immediate>
              <SteppedGlassHeadline
                headlineTop={content.headlineTop}
                headlineBottom={content.headlineBottom}
                as="h1"
                backdropGradient="linear-gradient(125deg, rgba(44, 50, 21, 0.78) 0%, rgba(22, 26, 12, 0.92) 60%, rgba(62, 68, 28, 0.80) 100%)"
                strokeColor="rgba(255, 255, 255, 0.16)"
                textColorClass="text-[#F1F5D6]"
                sizeClassName="text-[clamp(2.6rem,5.8vw,4.9rem)]"
                rowPaddingTopClass="px-6 sm:px-8 pt-3.5 sm:pt-4 pb-1"
                rowPaddingBottomClass="px-6 sm:px-8 pt-0.5 pb-3.5 sm:pb-4"
              />
            </Reveal>
          </div>

          <Reveal direction="up" distance={20} duration={750} delay={220} immediate>
            <div className="flex flex-col items-start lg:items-end gap-6 max-w-[460px]">
              <p className="text-[13px] sm:text-[14px] leading-[1.6] text-white/75 lg:text-right">
                {content.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-7 sm:gap-9">
                {content.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex flex-col items-start lg:items-end"
                  >
                    <span className="text-[26px] sm:text-[30px] font-semibold text-white leading-none tracking-[-0.02em]">
                      {metric.value}
                    </span>
                    <span className="text-[11px] text-white/55 mt-1">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div
          aria-hidden="true"
          className="mt-12 w-full h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
      </section>

      {/* Agency Story Bento Block */}
      <section className="relative z-10 mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14 pb-12">
        <Reveal direction="up" distance={42} duration={800}>
          <div className="rounded-[28px] bg-[#151616] border border-white/[0.06] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12 items-center">
            <Reveal direction="scale" duration={780} delay={100}>
              <div className="relative w-full h-[260px] sm:h-[310px] rounded-[22px] overflow-hidden bg-[#c8d4de]">
                <Image
                  src={content.story.image}
                  alt={content.story.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-[48%_44%] scale-[1.12] origin-[46%_44%]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#151616]/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[11px] font-medium text-white">
                  {content.story.badge}
                </span>
              </div>
            </Reveal>

            <Reveal direction="right" distance={26} duration={760} delay={160}>
              <div className="flex flex-col justify-center">
                <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.15] text-white">
                  {content.story.title}
                </h2>
                <p className="mt-4 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-white/72">
                  {content.story.body}
                </p>
              </div>
            </Reveal>
          </div>
        </Reveal>
      </section>

      {/* Capabilities / Services Grid */}
      <section className="relative z-10 mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {content.services.map((service, idx) => (
            <Reveal
              key={service.index}
              direction="up"
              distance={38}
              duration={780}
              delay={100 + idx * 100}
            >
              <div className="h-full rounded-[26px] bg-[#151616] border border-white/[0.07] hover:border-white/25 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-white/90">
                      {service.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: service.accentColor }}
                    />
                  </div>

                  <h3 className="mt-5 text-[20px] sm:text-[22px] font-medium tracking-[-0.02em] text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.62] text-white/68">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 text-[10.5px] font-medium text-white/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Cross-link Strip */}
        <Reveal direction="up" distance={24} duration={760} delay={200}>
          <div className="mt-10 rounded-[24px] bg-[#111212] border border-white/[0.07] px-6 sm:px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6dd4bf] font-medium">
                {content.ctaBanner.eyebrow}
              </p>
              <p className="mt-1 text-[16px] sm:text-[18px] font-medium text-white">
                {content.ctaBanner.headline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={content.ctaBanner.secondaryCta.href}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 hover:bg-white/[0.08] text-white px-5 py-2.5 text-[12px] font-medium transition-colors whitespace-nowrap"
              >
                <span>{content.ctaBanner.secondaryCta.label}</span>
                <ArrowIcon size={13} />
              </Link>
              <Link
                href={content.ctaBanner.primaryCta.href}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#464d21] hover:bg-[#565f29] text-[#f2f5db] px-6 py-2.5 text-[12px] font-medium transition-colors whitespace-nowrap"
              >
                <span>{content.ctaBanner.primaryCta.label}</span>
                <ArrowIcon size={13} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
