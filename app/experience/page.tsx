import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { experiences } from "@/content/experience";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Experience timeline of Aditya Kohinoorkar — incoming opportunity at Dentsu Global Services (January 2027), Product Development and Training Intern at Black Orange Talent Pvt. Ltd., and AI/ML Intern at Infosys Springboard 6.0.",
};

export default function ExperiencePage() {
  const [featured, ...rest] = experiences;
  const { education } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Internships, training and what comes next."
        description="A timeline spanning AI/ML, product development and an incoming industry opportunity at Dentsu Global Services."
      />

      <Container className="py-14 sm:py-16">
        <Reveal>
          <article className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-light"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-blue-300"
                  />
                  Incoming · {featured.period}
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                  Experience 01
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {featured.company}
              </h2>
              <p className="mt-2 text-lg text-slate-200">{featured.role}</p>
              <p className="mt-3 text-sm font-medium text-blue-300">
                {siteConfig.incoming.opportunity} · {featured.period}
              </p>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">
                {featured.summary}
              </p>

              {featured.focus ? (
                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                    Focus areas
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {featured.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {featured.note ? (
                <p className="mt-6 max-w-3xl border-t border-white/10 pt-5 text-sm leading-6 text-slate-300">
                  {featured.note}
                </p>
              ) : null}
            </div>
          </article>
        </Reveal>

        <div className="mt-12 space-y-10">
          {rest.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <article className="grid gap-6 border-t border-line pt-10 md:grid-cols-[260px_minmax(0,1fr)] md:gap-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Experience {String(index + 2).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-navy">
                    {item.company}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-navy/80">
                    {item.role}
                  </p>
                  <span className="mt-3 inline-flex rounded-full border border-line bg-offwhite px-3 py-1 text-xs font-medium text-navy">
                    {item.status}
                  </span>
                </div>

                <div>
                  <p className="text-base leading-7 text-muted">
                    {item.summary}
                  </p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-6 text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 rounded-2xl border border-line bg-offwhite p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Education
            </p>
            <p className="mt-2 text-lg font-semibold tracking-tight text-navy">
              {education.degree}
            </p>
            <p className="mt-1 text-sm text-muted">{education.institution}</p>
          </div>
          <ButtonLink href="/resume" variant="secondary" className="shrink-0">
            View resume
          </ButtonLink>
        </div>
      </Container>

      <Container className="pb-16">
        <CtaPanel />
      </Container>
    </>
  );
}
