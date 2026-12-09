import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "./ArrowIcon";
import Reveal from "./Reveal";

export interface SectionFourContent {
  title: string;
  viewAllCta: {
    label: string;
    href: string;
  };
  works: Array<{
    id: string;
    title: string;
    countLabel: string;
    accentColor: string;
    image: string;
    imageAlt: string;
    href: string;
    objectPosition?: string;
  }>;
}

export default function BestWorksSection({
  content,
}: {
  content: SectionFourContent;
}) {
  return (
    <section
      id="portfolio"
      className="w-full bg-[#000000] pt-10 sm:pt-14 pb-20 sm:pb-24 lg:pb-28 px-4 sm:px-8 lg:px-14 overflow-hidden"
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <Reveal direction="left" distance={28} duration={760}>
            <h2 className="italic font-normal text-[clamp(2.2rem,4.1vw,3.4rem)] tracking-[-0.02em] leading-[1.1] text-white">
              {content.title}
            </h2>
          </Reveal>

          <Reveal direction="right" distance={24} duration={760} delay={80}>
            <Link
              href={content.viewAllCta.href}
              className="self-start sm:self-auto inline-flex items-center gap-3 rounded-full border border-white/25 bg-[#0e0e0e] hover:bg-[#1c1c1c] px-6 py-2.5 text-[11.5px] font-medium text-white transition-colors whitespace-nowrap"
            >
              <span>{content.viewAllCta.label}</span>
              <ArrowIcon size={14} />
            </Link>
          </Reveal>
        </div>

        {/* 4-Column Live Project Grid with Staggered Upward Reveal */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {content.works.map((work, idx) => (
            <Reveal
              key={work.id}
              direction="up"
              distance={40}
              duration={780}
              delay={100 + idx * 95}
            >
              <a
                href={work.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full rounded-[24px] bg-[#111212] border border-white/[0.06] hover:border-white/25 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative w-full aspect-[16/10] rounded-[22px] overflow-hidden bg-[#0a0b0b]">
                  <Image
                    src={work.image}
                    alt={work.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    style={{ objectPosition: work.objectPosition ?? "center" }}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="px-5 pt-4 pb-5 flex flex-col">
                  <span className="text-[12.5px] font-normal text-white/95 inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-200">
                    <span>{work.title}</span>
                    <ArrowIcon size={13} className="shrink-0 text-white/85" />
                  </span>
                  <span
                    className="mt-1 text-[11px] font-normal truncate"
                    style={{ color: work.accentColor }}
                  >
                    {work.countLabel}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
