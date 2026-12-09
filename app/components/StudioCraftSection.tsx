"use client";

import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "./ArrowIcon";
import Reveal from "./Reveal";

export interface SectionTwoContent {
  featuredCard: {
    titleLines: string[];
    description: string;
    image: string;
    imageAlt: string;
    href: string;
  };
  studioInfo: {
    title: string;
    description: string;
  };
  taglineLines: string[];
  teamBanner: {
    avatars: Array<{
      src: string;
      alt: string;
      objectPosition?: string;
    }>;
    countBadge: string;
    labelLines: string[];
    href: string;
  };
}

export default function StudioCraftSection({
  content,
}: {
  content: SectionTwoContent;
}) {
  return (
    <section
      id="about"
      className="w-full bg-[#000000] py-10 sm:py-14 lg:py-20 px-4 sm:px-8 lg:px-14 overflow-hidden"
    >
      <Reveal direction="up" distance={46} duration={820} blur={false}>
        <div className="mx-auto max-w-[1260px] rounded-[28px] bg-[#151616] px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-[1.03fr_1fr] gap-y-10 lg:gap-y-12 gap-x-10 lg:gap-x-16 items-center">
            {/* Top-Left: Featured Image Card with Left Frosted Glass Panel */}
            <Reveal direction="scale" duration={800} delay={80}>
              <a
                href={content.featuredCard.href}
                className="group relative block w-full h-[250px] sm:h-[290px] lg:h-[310px] rounded-[22px] overflow-hidden bg-[#c8d4de]"
              >
                <Image
                  src={content.featuredCard.image}
                  alt={content.featuredCard.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-[42%_36%] scale-[1.22] translate-x-[12%] origin-[56%_38%] transition-transform duration-500 group-hover:scale-[1.25]"
                />

                {/* Frosted Left Overlay Strip slides/wipes in from left like 00:04 -> 00:05 */}
                <Reveal
                  direction="left"
                  distance={34}
                  duration={760}
                  delay={240}
                  className="relative z-10 h-full w-[44%] sm:w-[40%]"
                >
                  <div className="h-full w-full backdrop-blur-[14px] bg-[#1b242c]/52 border-r border-white/10 px-5 sm:px-7 py-6 sm:py-8 flex flex-col justify-center">
                    <h3 className="text-[20px] sm:text-[23px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                      {content.featuredCard.titleLines.map((line, idx) => (
                        <span key={idx} className="block">
                          {line}
                        </span>
                      ))}
                    </h3>

                    <p className="mt-3 text-[10px] sm:text-[11px] leading-[1.45] font-normal text-white/80 max-w-[165px]">
                      {content.featuredCard.description}
                    </p>
                  </div>
                </Reveal>

                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#141515] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-105"
                >
                  <ArrowIcon size={16} />
                </span>
              </a>
            </Reveal>

            {/* Top-Right: Art Studio Heading + Copy */}
            <Reveal direction="right" distance={28} duration={780} delay={150}>
              <div className="flex flex-col justify-center lg:pl-2">
                <h2 className="text-[clamp(2.8rem,5.4vw,4.5rem)] font-normal tracking-[-0.025em] leading-[1.06] text-white">
                  {content.studioInfo.title}
                </h2>
                <p className="mt-4 sm:mt-5 max-w-[445px] text-[13px] sm:text-[14px] leading-[1.6] font-normal text-white/75">
                  {content.studioInfo.description}
                </p>
              </div>
            </Reveal>

            {/* Bottom-Left: Italic Interactive Design Tagline */}
            <Reveal direction="up" distance={22} duration={840} delay={220}>
              <div className="flex items-center lg:pt-1">
                <p className="italic font-semibold text-[clamp(2.15rem,4.1vw,3.65rem)] leading-[1.16] tracking-[-0.02em] text-white">
                  {content.taglineLines.map((line, idx) => (
                    <span key={idx} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>

            {/* Bottom-Right: Mint-Aqua Team Pill Banner */}
            <Reveal direction="scale" duration={820} delay={260}>
              <Link
                href={content.teamBanner.href}
                className="group w-full rounded-[22px] sm:rounded-[24px] px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 shadow-lg transition-transform duration-200 hover:scale-[1.01]"
                style={{
                  background:
                    "linear-gradient(105deg, #5cd1c7 0%, #6ce0ca 48%, #8cf3c7 100%)",
                }}
              >
                <div className="flex items-center -space-x-3 shrink-0">
                  {content.teamBanner.avatars.map((avatar, idx) => (
                    <Reveal
                      key={avatar.src}
                      direction="scale"
                      duration={560}
                      delay={340 + idx * 70}
                      blur={false}
                      className="relative"
                    >
                      <div
                        style={{ zIndex: idx + 1 }}
                        className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full border-[1.5px] border-white/85 overflow-hidden bg-[#2b333a]"
                      >
                        <Image
                          src={avatar.src}
                          alt={avatar.alt}
                          fill
                          sizes="48px"
                          style={{
                            objectPosition: avatar.objectPosition ?? "50% 20%",
                          }}
                          className="object-cover"
                        />
                      </div>
                    </Reveal>
                  ))}

                  <Reveal
                    direction="scale"
                    duration={560}
                    delay={560}
                    blur={false}
                    className="relative z-10"
                  >
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-[1.5px] border-white/80 bg-white/25 backdrop-blur-sm flex items-center justify-center text-[12px] font-medium text-white">
                      {content.teamBanner.countBadge}
                    </div>
                  </Reveal>
                </div>

                <div className="text-[12px] sm:text-[13px] leading-[1.35] font-medium text-white">
                  {content.teamBanner.labelLines.map((line, idx) => (
                    <span key={idx} className="block">
                      {line}
                    </span>
                  ))}
                </div>

                <span
                  aria-hidden="true"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#141515] flex items-center justify-center shadow-sm shrink-0 transition-transform duration-200 group-hover:scale-105"
                >
                  <ArrowIcon size={16} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
