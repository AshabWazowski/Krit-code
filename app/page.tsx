import bannerContent from "@/public/static/data/banner-content.json";
import section2Content from "@/public/static/data/section2-content.json";
import section3Content from "@/public/static/data/section3-content.json";
import section4Content from "@/public/static/data/section4-content.json";
import footerContent from "@/public/static/data/footer-content.json";
import StudioBanner, { type BannerContent } from "./components/StudioBanner";
import StudioCraftSection, {
  type SectionTwoContent,
} from "./components/StudioCraftSection";
import StudioManifestoSection, {
  type SectionThreeContent,
} from "./components/StudioManifestoSection";
import BestWorksSection, {
  type SectionFourContent,
} from "./components/BestWorksSection";
import StudioContactSection from "./components/StudioContactSection";
import SiteFooter from "./components/SiteFooter";

export default function Home() {
  const heroContent: BannerContent = bannerContent;
  const craftContent: SectionTwoContent = section2Content;
  const manifestoContent: SectionThreeContent = section3Content;
  const worksContent: SectionFourContent = section4Content;

  return (
    <div className="w-full min-h-screen bg-[#000000] flex flex-col">
      <main className="flex-1">
        <StudioBanner content={heroContent} />
        <StudioCraftSection content={craftContent} />
        <StudioManifestoSection content={manifestoContent} />
        <BestWorksSection content={worksContent} />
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
          brand: heroContent.brand,
          socials: footerContent.socials,
          footer: footerContent.footer,
        }}
      />
    </div>
  );
}
