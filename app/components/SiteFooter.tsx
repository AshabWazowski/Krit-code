import Link from "next/link";
import Reveal from "./Reveal";
import SocialIcon from "./SocialIcon";

export interface SiteFooterContent {
  brand: {
    prefix: string;
    accent: string;
    fullName: string;
  };
  socials: Array<{
    id: string;
    label: string;
    href: string;
  }>;
  footer: {
    tagline: string;
    columns: Array<{
      heading: string;
      links: Array<{
        label: string;
        href: string;
        external: boolean;
      }>;
    }>;
    copyright: string;
  };
}

export default function SiteFooter({ content }: { content: SiteFooterContent }) {
  return (
    <footer className="w-full bg-[#000000] border-t border-white/[0.08] pt-12 pb-10 px-4 sm:px-8 lg:px-14 overflow-hidden">
      <div className="mx-auto max-w-[1260px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-12">
          {/* Brand + Social Handler Icons */}
          <Reveal direction="up" distance={20} duration={700} delay={40}>
            <div className="flex flex-col items-start">
              <Link
                href="/#home"
                aria-label={content.brand.fullName}
                className="text-[24px] font-bold tracking-[-0.03em] leading-none"
              >
                <span className="text-white">{content.brand.prefix}</span>
                <span className="text-[#a8ec26] font-extrabold">
                  {content.brand.accent}
                </span>
              </Link>

              <p className="mt-4 max-w-[310px] text-[12.5px] leading-[1.6] text-white/60">
                {content.footer.tagline}
              </p>

              {/* Circular Social Handler Icon Buttons */}
              <div className="mt-6 flex items-center gap-2.5">
                {content.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.03] hover:bg-[#6dd4bf] hover:border-[#6dd4bf] hover:text-[#071514] text-white/80 flex items-center justify-center transition-all duration-200"
                  >
                    <SocialIcon id={social.id} size={14} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Redirection Columns */}
          {content.footer.columns.map((col, idx) => (
            <Reveal
              key={col.heading}
              direction="up"
              distance={20}
              duration={700}
              delay={110 + idx * 70}
            >
              <div className="flex flex-col">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">
                  {col.heading}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13px] text-white/75 hover:text-[#88e2ca] transition-colors"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-[13px] text-white/75 hover:text-[#88e2ca] transition-colors"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Legal Line */}
        <Reveal direction="up" distance={14} duration={650} delay={240} blur={false}>
          <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11.5px] text-white/45">
            <p>{content.footer.copyright}</p>
            <div className="flex items-center gap-5">
              <Link href="/#home" className="hover:text-white transition-colors">
                Back to top ↑
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
