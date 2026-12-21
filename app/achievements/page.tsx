import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { achievements } from "@/content/achievements";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Research recognition, internships, certifications, hackathons and technical mentorship — INCOWO 2026, Infosys Springboard 6.0, TCS iON and more.",
};

export default function AchievementsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Achievements"
        title="Research, internships, certifications and mentorship."
        description="Recognition and structured learning that complement the project work — kept factual and verifiable."
      />

      <Container className="py-14 sm:py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {achievements.map((item, index) => {
            const featured = Boolean(item.featured);
            return (
              <Reveal
                key={item.id}
                delay={index * 0.04}
                className={`h-full ${featured ? "md:col-span-2" : ""}`}
              >
                <article
                  className={`flex h-full flex-col rounded-2xl border p-6 sm:p-7 ${
                    featured
                      ? "border-blue-200 bg-blue-50"
                      : "border-line bg-white"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
                        featured
                          ? "border-blue-200 bg-white text-accent-dark"
                          : "border-line bg-offwhite text-navy"
                      }`}
                    >
                      {item.category}
                    </span>
                    {item.issuer ? (
                      <span className="text-sm font-medium text-muted">
                        {item.issuer}
                      </span>
                    ) : null}
                  </div>

                  <h2
                    className={`mt-4 font-semibold tracking-tight text-navy ${
                      featured
                        ? "text-2xl sm:text-3xl"
                        : "text-xl"
                    }`}
                  >
                    {item.title}
                  </h2>

                  {item.description ? (
                    <p className="mt-2 text-sm leading-6 text-muted sm:text-base sm:leading-7">
                      {item.description}
                    </p>
                  ) : null}

                  {item.href && item.linkLabel ? (
                    <Link
                      href={item.href}
                      className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent transition-colors hover:text-accent-dark"
                    >
                      {item.linkLabel} <span aria-hidden="true">→</span>
                    </Link>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>

      <Container className="pb-16">
        <CtaPanel />
      </Container>
    </>
  );
}
