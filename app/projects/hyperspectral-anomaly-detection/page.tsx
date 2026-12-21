import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getProject } from "@/content/projects";

const project = getProject("hyperspectral-anomaly-detection");

export const metadata: Metadata = {
  title: "Hyperspectral Image Anomaly Detection — INCOWO 2026 Research",
  description: project?.summary,
};

export default function HyperspectralAnomalyDetectionPage() {
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
