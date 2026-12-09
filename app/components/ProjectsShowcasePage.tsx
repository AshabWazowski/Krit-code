"use client";

import Image from "next/image";
import { useState } from "react";
import ArrowIcon from "./ArrowIcon";
import Reveal from "./Reveal";
import SteppedGlassHeadline from "./SteppedGlassHeadline";
import SubpageHeader from "./SubpageHeader";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  domain: string;
  accentColor: string;
  summary: string;
  tags: string[];
  image: string;
  imageAlt: string;
  href: string;
  objectPosition?: string;
}

export interface ProjectsPageContent {
  eyebrow: string;
  headlineTop: string;
  headlineBottom: string;
  subtitle: string;
  backLabel: string;
  categories: string[];
  projects: ProjectItem[];
}

export default function ProjectsShowcasePage({
  content,
  brand,
}: {
  content: ProjectsPageContent;
  brand: {
    prefix: string;
    accent: string;
    fullName: string;
  };
}) {
  const [selectedCategory, setSelectedCategory] = useState(
    content.categories[0] ?? "All"
  );

  const visibleProjects =
    selectedCategory === "All"
      ? content.projects
      : content.projects.filter((p) => p.category === selectedCategory);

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
        activeItem="portfolio"
        backLabel={content.backLabel}
      />

      {/* Hero Intro + Filter Pills */}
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
                sizeClassName="text-[clamp(2.8rem,6.4vw,5.4rem)]"
                rowPaddingTopClass="px-6 sm:px-8 pt-3.5 sm:pt-4 pb-1"
                rowPaddingBottomClass="px-6 sm:px-8 pt-0.5 pb-3.5 sm:pb-4"
              />
            </Reveal>
          </div>

          <Reveal direction="up" distance={20} duration={750} delay={220} immediate>
            <div className="flex flex-col items-start lg:items-end gap-5 max-w-[460px]">
              <p className="text-[13px] sm:text-[14px] leading-[1.6] text-white/70 lg:text-right">
                {content.subtitle}
              </p>

              {/* Category Filter Pills */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2"
              >
                {content.categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full px-4 py-2 text-[11.5px] font-medium transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-[#6dd4bf] text-[#071514] shadow-sm"
                          : "bg-white/[0.05] border border-white/15 text-white/75 hover:text-white hover:bg-white/[0.1]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Center-out hairline divider */}
        <div
          aria-hidden="true"
          className="mt-12 w-full h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
      </section>

      {/* Projects Grid */}
      <section className="relative z-10 mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {visibleProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              direction="up"
              distance={38}
              duration={780}
              delay={80 + idx * 95}
            >
              <article className="group h-full rounded-[26px] bg-[#151616] border border-white/[0.07] hover:border-white/25 p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
                {/* Preview Screenshot */}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block w-full aspect-[16/10] rounded-[20px] overflow-hidden bg-[#0a0b0b]"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    style={{ objectPosition: project.objectPosition ?? "center" }}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-10 h-10 rounded-full bg-white text-[#141515] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-105"
                  >
                    <ArrowIcon size={15} />
                  </span>
                </a>

                {/* Card Details */}
                <div className="px-2 pt-5 pb-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 text-[11px] font-medium text-white/60">
                        <span className="text-white/90">{project.index}</span>
                        <span aria-hidden="true">/</span>
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: project.accentColor }}
                          />
                          {project.category}
                        </span>
                      </div>

                      <span
                        className="text-[11px] font-normal truncate"
                        style={{ color: project.accentColor }}
                      >
                        {project.domain}
                      </span>
                    </div>

                    <h2 className="mt-3 text-[22px] sm:text-[24px] font-medium tracking-[-0.02em] text-white">
                      {project.title}
                    </h2>

                    <p className="mt-2 text-[13px] leading-[1.6] text-white/68">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 text-[10.5px] font-medium text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] hover:bg-[#6dd4bf] hover:border-[#6dd4bf] hover:text-[#071514] px-4 py-2 text-[11.5px] font-medium text-white transition-all duration-200 whitespace-nowrap"
                    >
                      <span>Visit Live App</span>
                      <ArrowIcon size={13} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
