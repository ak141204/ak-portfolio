import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/content/site";

export function FocusPillars() {
  return (
    <section className="border-b border-line bg-offwhite py-20">
      <Container>
        <SectionHeading
          eyebrow="What I focus on"
          title="Engineering across software, data and intelligent systems."
          description="Four connected areas shape how I approach technical problems — from full-stack development to statistical reliability and applied AI/ML research."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.focusPillars.map((pillar, index) => (
            <Reveal key={pillar.number} delay={index * 0.05} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-accent">
                  {pillar.number}
                </p>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {pillar.description}
                </p>
                <Link
                  href={pillar.href}
                  className="mt-auto inline-flex items-center gap-1.5 border-t border-line/70 pt-4 text-sm font-medium text-accent transition-colors hover:text-accent-dark"
                >
                  {pillar.linkLabel} <span aria-hidden="true">→</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
