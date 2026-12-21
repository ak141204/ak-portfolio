import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { skillCategories } from "@/content/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Categorized technical skills of Aditya Kohinoorkar — programming, data science and analytics, software development, databases, cloud and DevOps, and computer science fundamentals.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="Categorized technical skills."
        description="A defensible view of the languages, methods and tools I work with, grouped by category — no proficiency bars, only technologies supported by hands-on experience."
      />

      <Container className="py-14 sm:py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Reveal
              key={category.id}
              delay={index * 0.04}
              className="h-full"
            >
              <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-accent">
                  {category.number}
                </p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-navy">
                  {category.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-line bg-offwhite px-2.5 py-1.5 text-sm font-medium text-navy"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                {category.appliedIn.length > 0 ? (
                  <div className="mt-auto pt-6">
                    <div className="border-t border-line/70 pt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                        Applied in
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {category.appliedIn.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="text-sm font-medium text-accent transition-colors hover:text-accent-dark"
                            >
                              {link.label} <span aria-hidden="true">→</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-offwhite p-6 sm:p-8">
          <p className="text-sm leading-7 text-muted">
            Every skill listed above is one I can explain and support with
            coursework, projects or hands-on practice. Explore how they come
            together in the{" "}
            <Link
              href="/projects"
              className="font-medium text-accent transition-colors hover:text-accent-dark"
            >
              project case studies
            </Link>{" "}
            and the{" "}
            <Link
              href="/experience"
              className="font-medium text-accent transition-colors hover:text-accent-dark"
            >
              experience timeline
            </Link>
            .
          </p>
        </div>
      </Container>

      <Container className="pb-16">
        <CtaPanel />
      </Container>
    </>
  );
}
