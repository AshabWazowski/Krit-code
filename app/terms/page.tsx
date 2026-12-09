import footerContent from "@/public/static/data/footer-content.json";
import LegalPageView from "../components/LegalPageView";

export default function TermsPage() {
  return <LegalPageView doc={footerContent.legalPages.terms} />;
}
