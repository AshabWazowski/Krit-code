"use client";

import Link from "next/link";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import ArrowIcon from "./ArrowIcon";
import Reveal from "./Reveal";
import SocialIcon from "./SocialIcon";

export interface ContactAndFooterContent {
  contactSection: {
    eyebrow: string;
    headline: string;
    ctaLabel: string;
    email: string;
    modalTitle: string;
    modalSubtitle: string;
  };
  socials: Array<{
    id: string;
    label: string;
    href: string;
  }>;
  legalLinks: Array<{
    id: string;
    label: string;
    href: string;
    external: boolean;
  }>;
}

function buildNotchedStripPath(
  width: number,
  height: number,
  tabWidth: number,
  tabHeight: number,
  radius = 18
): string {
  if (width <= 0 || height <= tabHeight) return "";
  const safeTabW = Math.min(tabWidth, width - 4 * radius);
  const left = Math.round((width - safeTabW) / 2);
  const right = Math.round((width + safeTabW) / 2);
  const r = Math.min(radius, tabHeight / 2, safeTabW / 4);

  return [
    `M 0,${tabHeight}`,
    `L ${left - r},${tabHeight}`,
    `A ${r},${r} 0 0 0 ${left},${tabHeight - r}`,
    `L ${left},${r}`,
    `A ${r},${r} 0 0 1 ${left + r},0`,
    `L ${right - r},0`,
    `A ${r},${r} 0 0 1 ${right},${r}`,
    `L ${right},${tabHeight - r}`,
    `A ${r},${r} 0 0 0 ${right + r},${tabHeight}`,
    `L ${width},${tabHeight}`,
    `L ${width},${height}`,
    `L 0,${height}`,
    "Z",
  ].join(" ");
}

export default function StudioContactSection({
  content,
}: {
  content: ContactAndFooterContent;
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const tabRef = useRef<HTMLButtonElement>(null);
  const [stripPath, setStripPath] = useState<string>("");
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const measure = useCallback(() => {
    const strip = stripRef.current;
    const tab = tabRef.current;
    if (!strip || !tab) return;

    const width = Math.round(strip.offsetWidth);
    const height = Math.round(strip.offsetHeight);
    const tabWidth = Math.round(tab.offsetWidth);
    const tabHeight = Math.round(tab.offsetHeight);

    const nextPath = buildNotchedStripPath(width, height, tabWidth, tabHeight, 18);
    setStripPath((prev) => (prev === nextPath ? prev : nextPath));
  }, []);

  useLayoutEffect(() => {
    measure();
    const observer = new ResizeObserver(() => measure());
    if (stripRef.current) observer.observe(stripRef.current);
    if (tabRef.current) observer.observe(tabRef.current);
    return () => observer.disconnect();
  }, [measure]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#000000] pt-4 pb-8 sm:pb-12 px-4 sm:px-8 lg:px-14 overflow-hidden"
    >
      <Reveal direction="up" distance={60} duration={880} blur={false}>
        <div
          className="relative mx-auto max-w-[1260px] rounded-[26px] sm:rounded-[30px] overflow-hidden shadow-[0_30px_80px_rgba(74,199,192,0.12)]"
          style={{
            background:
              "radial-gradient(circle at 86% 18%, #bcefd6 0%, rgba(188,239,214,0) 48%), linear-gradient(125deg, #4fb9bc 0%, #6dd4bf 46%, #88e2ca 100%)",
          }}
        >
          {/* Subtle edge depth vignette matching reference card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: "inset 0 2px 28px rgba(10, 44, 44, 0.14)",
            }}
          />

          {/* Upper Centered CTA Statement */}
          <div className="relative z-10 px-6 sm:px-12 pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-14 flex flex-col items-center text-center">
            <Reveal direction="up" distance={16} duration={700} delay={160}>
              <p className="italic font-normal text-[clamp(1.15rem,2.15vw,1.75rem)] tracking-[-0.01em] text-[#091514]/85">
                {content.contactSection.eyebrow}
              </p>
            </Reveal>

            <Reveal direction="scale" duration={800} delay={240}>
              <h2 className="mt-2 sm:mt-3 text-[clamp(2.65rem,6.4vw,5.25rem)] font-bold tracking-[-0.03em] leading-[1.06] bg-gradient-to-r from-[#050c0b] via-[#0c1a18] to-[#3f6c63] bg-clip-text text-transparent">
                {content.contactSection.headline}
              </h2>
            </Reveal>
          </div>

          {/* Bottom Translucent Teal Band with Raised Centered Notched Tab */}
          <Reveal direction="up" distance={22} duration={760} delay={320} blur={false}>
            <div ref={stripRef} className="relative z-10 w-full">
          {/* Continuous notched shape behind the tab and strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#1c8a85]/22 backdrop-blur-[6px]"
            style={{
              clipPath: stripPath ? `path('${stripPath}')` : undefined,
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Raised Centered "Contact us →" Tab */}
            <button
              ref={tabRef}
              type="button"
              onClick={() => {
                setSubmitted(false);
                setModalOpen(true);
              }}
              className="group inline-flex items-center justify-center gap-3 px-9 sm:px-11 py-3.5 sm:py-4 text-[13px] sm:text-[14px] font-medium text-[#081413] hover:text-black transition-colors cursor-pointer"
            >
              <span>{content.contactSection.ctaLabel}</span>
              <ArrowIcon
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            {/* Bottom Row inside Card: Social Handler Icons/Links + Legal/Map Links */}
            <div className="w-full px-6 sm:px-10 lg:px-12 py-5 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] sm:text-[11.5px] font-medium text-[#0c2422]/85">
              {/* Social Links with Icons */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2">
                {content.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#040d0c] transition-colors"
                  >
                    <SocialIcon id={social.id} size={13} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>

              {/* Legal & Map Links */}
              <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-2.5 gap-y-1.5">
                {content.legalLinks.map((item, idx) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-2.5"
                  >
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#0c2422]/40">
                        |
                      </span>
                    )}
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#040d0c] underline-offset-4 hover:underline transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="hover:text-[#040d0c] underline-offset-4 hover:underline transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
            </div>
          </Reveal>
        </div>
      </Reveal>

      {/* Interactive Contact Modal triggered by "Contact us →" */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[460px] rounded-[24px] bg-[#141616] border border-white/15 p-6 sm:p-8 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="contact-modal-title"
                  className="text-[20px] font-semibold tracking-tight text-white"
                >
                  {content.contactSection.modalTitle}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/65">
                  {content.contactSection.modalSubtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close contact dialog"
                className="w-8 h-8 rounded-full border border-white/15 hover:bg-white/10 flex items-center justify-center text-white/75 cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-[#6dd4bf]/10 border border-[#6dd4bf]/30 p-5 text-center">
                <p className="text-[14px] font-medium text-[#88e2ca]">
                  Thanks{name ? `, ${name}` : ""}! Your inquiry is ready.
                </p>
                <p className="mt-1.5 text-[12px] text-white/70">
                  You can also email us directly at{" "}
                  <a
                    href={`mailto:${content.contactSection.email}?subject=BizDash%20Project%20Inquiry`}
                    className="underline text-white"
                  >
                    {content.contactSection.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-4 rounded-full bg-[#6dd4bf] text-[#071514] px-5 py-2 text-[12px] font-medium cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/15 px-4 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#6dd4bf]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/15 px-4 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#6dd4bf]"
                />
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your project..."
                  className="w-full rounded-xl bg-white/[0.05] border border-white/15 px-4 py-2.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#6dd4bf] resize-none"
                />
                <div className="mt-1 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${content.contactSection.email}`}
                    className="text-[11.5px] text-white/60 hover:text-white underline-offset-4 hover:underline"
                  >
                    {content.contactSection.email}
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#6dd4bf] hover:bg-[#88e2ca] text-[#071514] px-6 py-2.5 text-[12.5px] font-medium transition-colors cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowIcon size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
