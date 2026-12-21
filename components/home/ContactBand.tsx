import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/content/site";

export function ContactBand() {
  return (
    <section className="bg-white py-20">
      <Container>
        <Reveal>
          <div className="rounded-3xl border border-line bg-offwhite p-8 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="Let's Connect"
                  title="Open to opportunities, technical discussions and collaborations."
                  description={siteConfig.contactCopy.paragraphs[0]}
                />
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <ButtonLink href="/contact">
                    Go to contact page <span aria-hidden="true">→</span>
                  </ButtonLink>
                  <ButtonLink
                    href={`mailto:${siteConfig.email}`}
                    variant="secondary"
                  >
                    Email me
                  </ButtonLink>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  Direct links
                </p>
                <ul className="mt-3 divide-y divide-line/70">
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-[0.14em] text-muted">
                          Email
                        </span>
                        <span className="mt-0.5 block break-all text-sm font-medium text-navy">
                          {siteConfig.email}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-accent transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-[0.14em] text-muted">
                          LinkedIn
                        </span>
                        <span className="mt-0.5 block break-all text-sm font-medium text-navy">
                          {siteConfig.linkedin.handle}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-accent transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-[0.14em] text-muted">
                          GitHub
                        </span>
                        <span className="mt-0.5 block break-all text-sm font-medium text-navy">
                          @{siteConfig.github.handle}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-accent transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
