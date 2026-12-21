import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getProject } from "@/content/projects";

const project = getProject("corridor-finance");

export const metadata: Metadata = {
  title: "Corridor Finance — AI-Powered Cross-Border Remittance Platform",
  description: project?.summary,
};

export default function CorridorFinancePage() {
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
