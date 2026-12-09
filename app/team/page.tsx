import bannerContent from "@/public/static/data/banner-content.json";
import footerContent from "@/public/static/data/footer-content.json";
import teamContent from "@/public/static/data/team-content.json";
import TeamShowcasePage from "../components/TeamShowcasePage";
import StudioContactSection from "../components/StudioContactSection";
import SiteFooter from "../components/SiteFooter";

export default function TeamPage() {
  return (
    <div className="w-full min-h-screen bg-[#000000] flex flex-col">
      <main className="flex-1">
        <TeamShowcasePage
          content={teamContent}
          brand={bannerContent.brand}
        />
        <StudioContactSection
          content={{
            contactSection: footerContent.contactSection,
            socials: footerContent.socials,
            legalLinks: footerContent.legalLinks,
          }}
        />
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
