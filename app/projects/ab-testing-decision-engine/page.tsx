import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getProject } from "@/content/projects";

const project = getProject("ab-testing-decision-engine");

export const metadata: Metadata = {
  title: "A/B Testing Decision Engine — Experimentation Reliability",
  description: project?.summary,
};

export default function AbTestingDecisionEnginePage() {
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
