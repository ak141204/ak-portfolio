import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectHref, projects } from "@/content/projects";

const cardBadges: Record<string, string> = {
  "corridor-finance": "Hackathon team",
  "hyperspectral-anomaly-detection": "INCOWO 2026",
};

export function SelectedProjects() {
  return (
    <section className="border-b border-line bg-white py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Three projects, examined in depth."
            description="Each case study covers the problem, my contribution, architecture, technical decisions, validation and reflection."
          />
          <ButtonLink href="/projects" variant="link" className="shrink-0">
            All projects <span aria-hidden="true">→</span>
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06} className="h-full">
              <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy hover:shadow-[0_20px_45px_-28px_rgba(17,24,39,0.45)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Project {project.order}
                  </span>
                  {cardBadges[project.slug] ? (
                    <Badge tone="accent" className="text-[11px]">
                      {cardBadges[project.slug]}
                    </Badge>
                  ) : null}
                </div>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-navy">
                  <Link href={projectHref(project.slug)}>
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm font-medium text-navy/80">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-sm leading-6 text-muted">
                  {project.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-line bg-offwhite px-2 py-1 text-[11px] font-medium text-navy"
                    >
                      {item}
                    </span>
                  ))}
                  {project.stack.length > 5 ? (
                    <span className="px-1 py-1 text-[11px] text-muted">
                      +{project.stack.length - 5} more
                    </span>
                  ) : null}
                </div>
                <p className="mt-auto pt-6 text-sm font-medium text-accent">
                  Read case study{" "}
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
