import footerContent from "@/public/static/data/footer-content.json";
import LegalPageView from "../components/LegalPageView";

export default function CookiesPage() {
  return <LegalPageView doc={footerContent.legalPages.cookies} />;
}
