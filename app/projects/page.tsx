import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies by Aditya Kohinoorkar — Corridor Finance (cross-border remittance platform), A/B Testing Decision Engine and Hyperspectral Image Anomaly Detection research.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Selected projects, documented as engineering case studies."
        description="Three projects spanning full-stack fintech, statistical experimentation and AI/ML research. Every case study explains the problem, contribution, architecture, technical decisions, validation and reflection."
      />

      <Container className="py-14 sm:py-16">
        <div className="space-y-6">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-line bg-offwhite p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Inside every case study
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-navy">
            The same eight-part structure, applied consistently.
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            Overview, problem, solution, contribution, architecture, technical
            decisions, validation and reflection. Individual contributions are
            kept distinct from team work.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "01 Overview",
              "02 Problem",
              "03 Solution",
              "04 Contribution",
              "05 Architecture",
              "06 Decisions",
              "07 Validation",
              "08 Reflection",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-navy"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Container>

      <Container className="pb-16">
        <CtaPanel />
      </Container>
    </>
  );
}
