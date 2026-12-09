import Link from "next/link";
import bannerContent from "@/public/static/data/banner-content.json";
import footerContent from "@/public/static/data/footer-content.json";
import SiteFooter from "./SiteFooter";

export interface LegalDocument {
  title: string;
  updated: string;
  summary: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
}

export default function LegalPageView({ doc }: { doc: LegalDocument }) {
  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col justify-between">
      <header className="w-full px-6 sm:px-10 lg:px-14 pt-7 pb-5 border-b border-white/[0.08] flex items-center justify-between">
        <Link
          href="/#home"
          className="text-[22px] font-bold tracking-[-0.03em] leading-none"
        >
          <span className="text-white">{bannerContent.brand.prefix}</span>
          <span className="text-[#a8ec26] font-extrabold">
            {bannerContent.brand.accent}
          </span>
        </Link>

        <Link
          href="/"
          className="rounded-full border border-white/20 hover:bg-white/10 px-5 py-2 text-[12px] font-medium text-white transition-colors"
        >
          ← Back to BizDash
        </Link>
      </header>

      <main className="flex-1 w-full max-w-[780px] mx-auto px-6 py-14 sm:py-20">
        <span className="text-[11px] uppercase tracking-[0.12em] text-[#6dd4bf] font-medium">
          {doc.updated}
        </span>
        <h1 className="mt-3 text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium tracking-[-0.02em] text-white">
          {doc.title}
        </h1>
        <p className="mt-3 text-[14px] leading-relaxed text-white/65">
          {doc.summary}
        </p>

        <div className="mt-10 flex flex-col gap-8">
          {doc.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl bg-[#111212] border border-white/[0.07] p-6"
            >
              <h2 className="text-[16px] font-medium text-white">
                {section.heading}
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-white/70">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </main>

      <SiteFooter
        content={{
          brand: bannerContent.brand,
          socials: footerContent.socials,
          footer: footerContent.footer,
        }}
      />
    </div>
  );
}
