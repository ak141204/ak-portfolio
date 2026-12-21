import type { Metadata } from "next";
import { ContactBand } from "@/components/home/ContactBand";
import { FocusPillars } from "@/components/home/FocusPillars";
import { Hero } from "@/components/home/Hero";
import { IncomingRole } from "@/components/home/IncomingRole";
import { JourneyStrip } from "@/components/home/JourneyStrip";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Aditya Kohinoorkar — Engineering Intelligence. Building Solutions.",
  },
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FocusPillars />
      <IncomingRole />
      <SelectedProjects />
      <JourneyStrip />
      <ContactBand />
    </>
  );
}
