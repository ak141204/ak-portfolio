import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PrintButton } from "@/components/ui/PrintButton";
import { achievements } from "@/content/achievements";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { skillCategories } from "@/content/skills";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Aditya Kohinoorkar — Computer Engineering student and incoming Dentsu Global Services intern (January 2027). View, print or save as PDF.",
};

function ResumeHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="border-b border-line pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
      {children}
    </h2>
  );
}

export default function ResumePage() {
  const { email, github, linkedin, education, hero } = siteConfig;

  return (
    <>
      <div data-print-hide>
        <PageHeader
          eyebrow="Resume"
          title="Aditya Kohinoorkar — Resume"
          description="The same verified content as the rest of the portfolio, formatted for quick review. Use Print / Save as PDF to download a copy."
        >
          <PrintButton />
        </PageHeader>
      </div>

      <Container className="py-12 sm:py-14 print:px-0 print:py-0">
        <article className="mx-auto max-w-4xl rounded-2xl border border-line bg-white p-6 sm:p-10 print:border-0 print:p-0">
          <header className="border-b border-line pb-6">
            <p className="text-3xl font-semibold tracking-tight text-navy">
              {siteConfig.name}
            </p>
            <p className="mt-1 text-base font-medium text-accent">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 text-sm text-muted">
              {siteConfig.disciplines.join(" · ")}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${email}`}
                  className="underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                >
                  {email}
                </a>
              </li>
              <li>
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                >
                  LinkedIn: {linkedin.handle}
                </a>
              </li>
              <li>
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                >
                  GitHub: @{github.handle}
                </a>
              </li>
            </ul>
          </header>

          <div className="mt-8 space-y-9">
            <section className="print-avoid-break">
              <ResumeHeading>Profile</ResumeHeading>
              <div className="mt-4 space-y-3 text-sm leading-6 text-muted">
                <p>{hero.intro1}</p>
                <p>{hero.intro2}</p>
              </div>
            </section>

            <section className="print-avoid-break">
              <ResumeHeading>Education</ResumeHeading>
              <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="font-semibold text-navy">{education.degree}</p>
                <p className="text-sm text-muted">{education.status} student</p>
              </div>
              <p className="mt-1 text-sm text-muted">{education.institution}</p>
            </section>

            <section>
              <ResumeHeading>Experience</ResumeHeading>
              <div className="mt-5 space-y-6">
                {experiences.map((item) => (
                  <div key={item.id} className="print-avoid-break">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <p className="font-semibold text-navy">{item.company}</p>
                      <p className="text-sm text-muted">
                        {item.incoming
                          ? `Incoming · ${item.period}`
                          : item.status}
                      </p>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-accent">
                      {item.role}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {item.summary}
                    </p>
                    {!item.incoming ? (
                      <ul className="mt-2 space-y-1.5">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-2.5 text-sm leading-6 text-muted"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <ResumeHeading>Selected Projects</ResumeHeading>
              <div className="mt-5 space-y-6">
                {projects.map((project) => (
                  <div key={project.slug} className="print-avoid-break">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <p className="font-semibold text-navy">{project.title}</p>
                      <p className="text-sm text-muted">Project {project.order}</p>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-accent">
                      {project.subtitle}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {project.summary}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      <span className="font-medium text-navy">
                        {project.contributionLabel}:{" "}
                      </span>
                      {project.contribution.items.join(" ")}
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-muted">
                      <span className="font-medium text-navy">
                        Stack &amp; methods:{" "}
                      </span>
                      {project.stack.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="print-avoid-break">
              <ResumeHeading>Skills</ResumeHeading>
              <dl className="mt-4 space-y-2.5 text-sm leading-6">
                {skillCategories.map((category) => (
                  <div
                    key={category.id}
                    className="grid gap-1 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="font-medium text-navy">{category.title}</dt>
                    <dd className="text-muted">{category.skills.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="print-avoid-break">
              <ResumeHeading>
                Research, Achievements &amp; Certifications
              </ResumeHeading>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-muted">
                {achievements.map((item) => (
                  <li key={item.id} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    <span>
                      <span className="font-medium text-navy">
                        {item.title}
                      </span>
                      {item.issuer && item.issuer !== item.title
                        ? ` — ${item.issuer}`
                        : ""}
                      {item.description ? `. ${item.description}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </Container>
    </>
  );
}
