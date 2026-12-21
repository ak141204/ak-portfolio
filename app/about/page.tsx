import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Aditya Kohinoorkar — final-year BTech Computer Engineering student at MIT Academy of Engineering, Alandi, Pune, interested in software engineering, data science, analytics and intelligent systems.",
};

const principles = [
  {
    number: "01",
    title: "Engineering fundamentals",
    body: "A Computer Engineering foundation spanning programming, OOP, DBMS, operating systems, computer networks and software development.",
  },
  {
    number: "02",
    title: "Analytical thinking",
    body: "Statistical analysis, experimentation methods and data-driven decision making applied to real engineering problems.",
  },
  {
    number: "03",
    title: "Practical implementation",
    body: "Internships, research and hands-on projects that turn complex problems into working technology solutions.",
  },
];

const interests = [
  "Software engineering",
  "Data science",
  "Analytics",
  "Intelligent systems",
  "AI/ML research",
  "Experimentation systems",
  "Product-oriented engineering",
];

export default function AboutPage() {
  const { education, incoming, about } = siteConfig;

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Engineering fundamentals, analytical thinking and practical implementation."
        description="A final-year Computer Engineering student exploring software engineering, data science, analytics and intelligent systems."
      />

      <Container className="py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy">
              Profile
            </h2>
            <Prose
              paragraphs={about}
              className="mt-5 text-lg leading-8"
            />
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
              <ButtonLink href="/projects">
                Explore projects <span aria-hidden="true">→</span>
              </ButtonLink>
              <ButtonLink href="/experience" variant="secondary">
                View experience
              </ButtonLink>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Education
              </p>
              <p className="mt-3 text-lg font-semibold tracking-tight text-navy">
                {education.degree}
              </p>
              <p className="mt-1 text-sm leading-6 text-muted">
                {education.institution}
              </p>
              <span className="mt-4 inline-flex rounded-full border border-line bg-offwhite px-3 py-1 text-xs font-medium text-navy">
                {education.status} student
              </span>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Next step
              </p>
              <p className="mt-3 font-semibold text-navy">
                {incoming.organisation}
              </p>
              <p className="mt-1 text-sm text-muted">
                Incoming · {incoming.timing}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Six-month internship + job opportunity across data analytics,
                data science and data engineering.
              </p>
              <ButtonLink
                href="/experience"
                variant="link"
                className="mt-3"
              >
                Experience timeline <span aria-hidden="true">→</span>
              </ButtonLink>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Areas of interest
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-line bg-offwhite px-3 py-1 text-xs font-medium text-navy"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Container>

      <section className="border-y border-line bg-offwhite py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Approach"
            title="How I work."
            description="A belief in combining engineering fundamentals, analytical thinking and practical implementation to build solutions that address real-world challenges."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal
                key={principle.number}
                delay={index * 0.05}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-line bg-white p-6">
                  <p className="text-xs font-semibold tracking-[0.18em] text-accent">
                    {principle.number}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-navy">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <CtaPanel />
      </Container>
    </>
  );
}
