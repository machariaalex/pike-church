import type { Metadata } from "next";
import HeroSection from "@/sections/HeroSection";
import QuickLinksSection from "@/sections/QuickLinksSection";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to Pike County Church of Christ – a Bible-centered congregation in eastern Kentucky. Join us for Sunday worship and Wednesday Bible study.",
};

/* -------------------------------------------------------
   Home Page
   Intentionally lean: Hero sets the tone, Quick Links
   route visitors to the page they need.
------------------------------------------------------- */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickLinksSection />
    </>
  );
}
