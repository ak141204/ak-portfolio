import Link from "next/link";
import { CaseStudySubnav } from "@/components/projects/CaseStudySubnav";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Prose } from "@/components/ui/Prose";
import { SplitSection } from "@/components/ui/SplitSection";
import { StackFlow } from "@/components/ui/StackFlow";
import { projectHref, projects, type Project } from "@/content/projects";

const CASE_STUDY_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "contribution", label: "Contribution" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Decisions" },
  { id: "validation", label: "Validation" },
  { id: "reflection", label: "Reflection" },
];

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-7 text-muted">
          <span
            aria-hidden="true"
            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const currentIndex = projects.findIndex(
    (item) => item.slug === project.slug,
  );
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-light"
        />
        <Container className="relative py-12 sm:py-16">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Projects", href: "/projects" },
              { label: project.title },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                Case Study · {project.order} · {project.category}
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.06] tracking-tight text-white text-balance sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-3 text-xl font-medium text-slate-200">
                {project.subtitle}
              </p>
              {project.researchTitle ? (
                <p className="mt-5 max-w-2xl border-l-2 border-blue-300 pl-4 text-sm leading-6 text-slate-300">
                  Research paper: {project.researchTitle}
                </p>
              ) : null}
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
                {project.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <Badge key={item} tone="outline-light">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                At a glance
              </p>
              <dl className="mt-4 space-y-4 text-sm">
                {project.recognition ? (
                  <div>
                    <dt className="text-slate-400">Recognition</dt>
                    <dd className="mt-1 font-medium text-white">
                      {project.recognition}
                    </dd>
                  </div>
                ) : null}
                {project.repo ? (
                  <div>
                    <dt className="text-slate-400">Repository</dt>
                    <dd className="mt-1">
                      <a
                        href={project.repo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all font-medium text-blue-300 underline decoration-blue-300/40 underline-offset-4 transition-colors hover:text-white"
                      >
                        {project.repo.label}{" "}
                        <span aria-hidden="true">↗</span>
                        <span className="sr-only">
                          {" "}
                          (opens in a new tab)
                        </span>
                      </a>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-slate-400">Engineering focus</dt>
                  <dd className="mt-1 leading-6 text-slate-200">
                    {project.focus.join(" · ")}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <CaseStudySubnav sections={CASE_STUDY_SECTIONS} />

      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <SplitSection id="overview" index="01" title="Overview">
            <Prose
              paragraphs={project.overview}
              className="text-lg leading-8"
            />
          </SplitSection>

          <SplitSection id="problem" index="02" title="Problem">
            <Prose paragraphs={project.problem} />
            {project.problemFactors ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {project.problemFactors.map((factor) => (
                  <div
                    key={factor.title}
                    className="rounded-xl border border-line bg-offwhite p-5"
                  >
                    <h3 className="text-sm font-semibold tracking-tight text-navy">
                      {factor.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {factor.body}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </SplitSection>

          <SplitSection id="solution" index="03" title="Solution">
            <Prose paragraphs={project.solution} />
          </SplitSection>

          <SplitSection
            id="contribution"
            index="04"
            title={project.contributionLabel}
          >
            <p className="text-sm font-medium text-navy">
              {project.contribution.attribution}
            </p>
            <div className="mt-4">
              <BulletList items={project.contribution.items} />
            </div>
          </SplitSection>

          <SplitSection id="architecture" index="05" title="Architecture">
            <StackFlow architecture={project.architecture} />
          </SplitSection>

          <SplitSection
            id="decisions"
            index="06"
            title="Technical decisions"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {project.technicalDecisions.map((decision, index) => (
                <div
                  key={decision.title}
                  className="rounded-xl border border-line bg-white p-5"
                >
                  <p className="text-xs font-semibold tabular-nums tracking-[0.16em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-navy">
                    {decision.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {decision.body}
                  </p>
                </div>
              ))}
            </div>
          </SplitSection>

          <SplitSection id="validation" index="07" title="Validation">
            <p className="text-base leading-7 text-muted">
              {project.validation.intro}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.validation.points.map((point) => (
                <div
                  key={point.label}
                  className="rounded-xl border border-line bg-offwhite p-5"
                >
                  {point.value ? (
                    <p className="text-2xl font-semibold tracking-tight text-navy">
                      {point.value}
                    </p>
                  ) : null}
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.14em] text-accent ${
                      point.value ? "mt-1.5" : ""
                    }`}
                  >
                    {point.label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {point.body}
                  </p>
                </div>
              ))}
            </div>
            {project.validation.note ? (
              <p className="mt-4 text-sm leading-6 text-muted">
                {project.validation.note}
              </p>
            ) : null}
          </SplitSection>

          <SplitSection id="reflection" index="08" title="Reflection">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                  Limitations
                </h3>
                <div className="mt-4">
                  <BulletList items={project.reflection.limitations} />
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                  What could improve
                </h3>
                <div className="mt-4">
                  <BulletList items={project.reflection.improvements} />
                </div>
              </div>
            </div>
          </SplitSection>
        </div>
      </Container>

      <Container className="pb-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <ButtonLink href="/projects" variant="secondary">
            <span aria-hidden="true">←</span> All projects
          </ButtonLink>
          <Link href={projectHref(nextProject.slug)} className="group">
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Next case study
            </span>
            <span className="mt-1 flex items-center gap-2 text-lg font-semibold tracking-tight text-navy transition-colors group-hover:text-accent">
              {nextProject.order} · {nextProject.title}
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>
          </Link>
        </div>
      </Container>

      <Container className="pb-20">
        <div className="mx-auto max-w-5xl">
          <CtaPanel />
        </div>
      </Container>
    </>
  );
}
