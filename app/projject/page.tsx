import bannerContent from "@/public/static/data/banner-content.json";
import footerContent from "@/public/static/data/footer-content.json";
import projectsContent from "@/public/static/data/projects-content.json";
import ProjectsShowcasePage from "../components/ProjectsShowcasePage";
import StudioContactSection from "../components/StudioContactSection";
import SiteFooter from "../components/SiteFooter";

export default function ProjjectPage() {
  return (
    <div className="w-full min-h-screen bg-[#000000] flex flex-col">
      <main className="flex-1">
        <ProjectsShowcasePage
          content={projectsContent}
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
