"use client";

import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "./ArrowIcon";
import Reveal from "./Reveal";
import SteppedGlassHeadline from "./SteppedGlassHeadline";
import SubpageHeader from "./SubpageHeader";

export interface TeamMember {
  id: string;
  index: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  accentColor: string;
  bio: string;
  focus: string[];
}

export interface TeamPageContent {
  eyebrow: string;
  headlineTop: string;
  headlineBottom: string;
  subtitle: string;
  backLabel: string;
  stats: Array<{
    value: string;
    label: string;
  }>;
  members: TeamMember[];
}

export default function TeamShowcasePage({
  content,
  brand,
}: {
  content: TeamPageContent;
  brand: {
    prefix: string;
    accent: string;
    fullName: string;
  };
}) {
  return (
    <div className="relative w-full bg-[#000000] text-white overflow-hidden">
      {/* Subtle olive-dark radial atmosphere */}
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
        activeItem="team"
        backLabel={content.backLabel}
      />

      {/* Hero Intro + Stats */}
      <section className="relative z-10 mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-10 sm:pb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col items-start">
            <Reveal direction="up" distance={14} duration={650} delay={80} immediate>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/15 px-4 py-1.5">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#6dd4bf]"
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
            <div className="flex flex-col items-start lg:items-end gap-6 max-w-[460px]">
              <p className="text-[13px] sm:text-[14px] leading-[1.6] text-white/70 lg:text-right">
                {content.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-7 sm:gap-9">
                {content.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col items-start lg:items-end">
                    <span className="text-[26px] sm:text-[30px] font-semibold text-white leading-none tracking-[-0.02em]">
                      {stat.value}
                    </span>
                    <span className="text-[11px] text-white/55 mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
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

      {/* Team Members Grid */}
      <section className="relative z-10 mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {content.members.map((member, idx) => (
            <Reveal
              key={member.id}
              direction="up"
              distance={40}
              duration={780}
              delay={100 + idx * 105}
            >
              <article className="group h-full rounded-[26px] bg-[#151616] border border-white/[0.07] hover:border-white/25 p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
                <div>
                  {/* Portrait Photo Frame */}
                  <div className="relative w-full aspect-[4/4.6] rounded-[20px] overflow-hidden bg-[#1e2020]">
                    <Image
                      src={member.image}
                      alt={member.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 31vw"
                      style={{ objectPosition: member.objectPosition ?? "50% 20%" }}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent"
                    />
                    <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-white">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: member.accentColor }}
                      />
                      <span>{member.index}</span>
                    </span>
                  </div>

                  {/* Name & Role */}
                  <div className="px-1.5 pt-5">
                    <h2 className="text-[22px] sm:text-[24px] font-medium tracking-[-0.02em] text-white">
                      {member.name}
                    </h2>
                    <p
                      className="mt-1 text-[12.5px] font-medium"
                      style={{ color: member.accentColor }}
                    >
                      {member.role}
                    </p>
                    <p className="mt-3 text-[12.5px] sm:text-[13px] leading-[1.6] text-white/68">
                      {member.bio}
                    </p>
                  </div>
                </div>

                {/* Focus Tags */}
                <div className="mt-5 px-1.5 pt-4 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                  {member.focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 text-[10.5px] font-medium text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom Cross-Link Banner to Projects */}
        <Reveal direction="up" distance={24} duration={760} delay={220}>
          <div className="mt-12 rounded-[24px] bg-[#111212] border border-white/[0.07] px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#a8ec26] font-medium">
                Explore Our Shipped Work
              </p>
              <p className="mt-1 text-[16px] sm:text-[18px] font-medium text-white">
                See what our team has designed and engineered live.
              </p>
            </div>
            <Link
              href="/projject"
              className="inline-flex items-center gap-3 rounded-full bg-[#464d21] hover:bg-[#565f29] text-[#f2f5db] px-6 py-3 text-[12px] font-medium transition-colors whitespace-nowrap"
            >
              <span>View All Projects</span>
              <ArrowIcon size={14} />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
