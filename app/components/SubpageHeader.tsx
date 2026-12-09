import Link from "next/link";
import Reveal from "./Reveal";

export default function SubpageHeader({
  brand,
  activeItem,
  backLabel = "Back to Home",
}: {
  brand: {
    prefix: string;
    accent: string;
    fullName: string;
  };
  activeItem: "about" | "portfolio" | "team";
  backLabel?: string;
}) {
  return (
    <header className="relative z-20 mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8">
      <Reveal
        direction="down"
        distance={16}
        duration={700}
        delay={40}
        immediate
        className="flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-8 lg:gap-14">
          <Link
            href="/"
            aria-label={brand.fullName}
            className="text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] leading-none shrink-0"
          >
            <span className="text-white">{brand.prefix}</span>
            <span className="text-[#a8ec26] font-extrabold">
              {brand.accent}
            </span>
          </Link>

          <nav
            aria-label="Subpage navigation"
            className="hidden md:flex items-center rounded-full bg-white/[0.06] backdrop-blur-md p-[3px] pr-5 border border-white/10"
          >
            <Link
              href="/#home"
              className="rounded-full text-[12px] font-medium text-white/70 hover:text-white px-4 lg:px-5 py-2 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/#products"
              className="rounded-full text-[12px] font-medium text-white/70 hover:text-white px-4 lg:px-5 py-2 transition-colors"
            >
              Products
            </Link>
            <Link
              href="/about"
              className={`rounded-full text-[12px] font-medium transition-colors px-5 py-2 ${
                activeItem === "about"
                  ? "bg-[#464d21] text-[#f2f5db] shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              About us
            </Link>
            <Link
              href="/projject"
              className={`rounded-full text-[12px] font-medium transition-colors px-5 py-2 ${
                activeItem === "portfolio"
                  ? "bg-[#464d21] text-[#f2f5db] shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Portfolio
            </Link>
            <Link
              href="/team"
              className={`rounded-full text-[12px] font-medium transition-colors px-5 py-2 ${
                activeItem === "team"
                  ? "bg-[#464d21] text-[#f2f5db] shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Team
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <Link
            href="/"
            className="rounded-full border border-white/20 hover:bg-white/[0.08] text-white px-5 py-2 text-[12px] font-medium transition-colors whitespace-nowrap"
          >
            ← {backLabel}
          </Link>
          <Link
            href="/#contact"
            className="hidden sm:inline-flex rounded-full bg-[#464d21] hover:bg-[#565f29] text-[#f2f5db] px-6 py-2 text-[12px] font-medium transition-colors whitespace-nowrap"
          >
            Contact Us
          </Link>
        </div>
      </Reveal>
    </header>
  );
}
