import footerContent from "@/public/static/data/footer-content.json";
import LegalPageView from "../components/LegalPageView";

export default function PrivacyPage() {
  return <LegalPageView doc={footerContent.legalPages.privacy} />;
}
