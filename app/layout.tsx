import type { Metadata } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/400-italic.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/600-italic.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "BizDash — First an idea.",
  description:
    "Creative collection specialized in the field of interactive design and holographic experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-[#000000] text-[#1d2212] selection:bg-[#a6ec24] selection:text-[#1d2212]">
        {children}
      </body>
    </html>
  );
}
