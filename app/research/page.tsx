import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { SplitSection } from "@/components/ui/SplitSection";
import { research } from "@/content/research";

export const metadata: Metadata = {
  title: "Research — INCOWO 2026",
  description:
    "Research by Aditya Kohinoorkar: GoDec-Guided Contamination-Aware Autoencoding for Hyperspectral Anomaly Detection — accepted and presented at INCOWO 2026.",
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research · INCOWO 2026"
        title={research.title}
        description={research.summary}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent">
            Accepted and presented · {research.venue}
          </Badge>
          <Badge>Unsupervised anomaly detection</Badge>
          <Badge>Hyperspectral imaging</Badge>
          <Badge>Deep learning</Badge>
        </div>
      </PageHeader>

      <Container className="py-14 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <SplitSection id="recognition" index="01" title="Recognition & status">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-dark">
                  Status
                </p>
                <p className="mt-2 text-lg font-semibold tracking-tight text-navy">
                  {research.status} at {research.venue}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  The research paper was accepted and presented at{" "}
                  {research.venue}.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-dark">
                  Research focus
                </p>
                <ul className="mt-3 grid gap-2">
                  {research.focus.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-6 text-navy"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">
              {research.statusNote}
            </p>
          </SplitSection>

          <SplitSection id="overview" index="02" title="Overview">
            <Prose paragraphs={research.overview} className="text-lg leading-8" />
          </SplitSection>

          <SplitSection id="problem" index="03" title="Problem">
            <Prose paragraphs={research.problem} />
          </SplitSection>

          <SplitSection id="methodology" index="04" title="Methodology">
            <p className="text-base leading-7 text-muted">
              {research.methodologyIntro}
            </p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {research.methods.map((step, index) => (
                <li
                  key={step.label}
                  className="rounded-xl border border-line bg-white p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy text-[11px] font-semibold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-navy">
                      {step.label}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </SplitSection>

          <SplitSection id="related" index="05" title="Related case study">
            <div className="rounded-2xl border border-line bg-offwhite p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Project 03
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-navy">
                {research.shortTitle}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                Read how the research is presented as a structured engineering
                case study, including the methodology pipeline and the role of
                each stage.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ButtonLink href={research.projectHref}>
                  View case study <span aria-hidden="true">→</span>
                </ButtonLink>
                <ButtonLink href="/achievements" variant="link">
                  All achievements <span aria-hidden="true">→</span>
                </ButtonLink>
              </div>
            </div>
          </SplitSection>
        </div>
      </Container>

      <Container className="pb-16">
        <CtaPanel />
      </Container>
    </>
  );
}
