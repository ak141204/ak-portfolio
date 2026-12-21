import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/content/site";

export function Hero() {
  const { hero, incoming, education } = siteConfig;

  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />
      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <Reveal>
              <a
                href="#incoming"
                className="inline-flex items-start gap-2.5 rounded-2xl border border-line bg-white px-3.5 py-2 text-xs font-medium leading-5 text-navy shadow-sm transition-colors hover:border-accent sm:items-center sm:rounded-full"
              >
                <span className="relative mt-1.5 flex h-2 w-2 shrink-0 sm:mt-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>
                  Incoming Professional Opportunity — {incoming.organisation} ·{" "}
                  {incoming.timing}
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mt-8 text-xs font-semibold uppercase leading-5 tracking-[0.2em] text-accent">
                {siteConfig.disciplines.join(" · ")}
              </p>
              <h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-tight text-navy sm:text-6xl lg:text-[4.25rem]">
                Aditya Kohinoorkar
              </h1>
              <p className="mt-6 text-2xl font-semibold leading-tight tracking-tight text-navy sm:text-3xl">
                Engineering Intelligence.{" "}
                <span className="text-accent">Building Solutions.</span>
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
                <p>{hero.intro1}</p>
                <p>{hero.intro2}</p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ButtonLink href="/projects">
                  View Projects <span aria-hidden="true">→</span>
                </ButtonLink>
                <ButtonLink href="/resume" variant="secondary">
                  Resume
                </ButtonLink>
                <ButtonLink href="/contact" variant="link">
                  Get in touch <span aria-hidden="true">→</span>
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <aside
              aria-label="Profile snapshot"
              className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-32px_rgba(17,24,39,0.35)]"
            >
              <div className="bg-navy p-6 text-white">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                    Incoming · {incoming.timing}
                  </p>
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-300" />
                  </span>
                </div>
                <p className="mt-3 text-2xl font-semibold tracking-tight">
                  {incoming.organisation}
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {incoming.opportunity}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {incoming.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-line">
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    Education
                  </p>
                  <p className="mt-2 font-medium text-navy">
                    {education.degree}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {education.institution}
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    Research recognition
                  </p>
                  <p className="mt-2 font-medium text-navy">INCOWO 2026</p>
                  <p className="mt-1 text-sm text-muted">
                    Research paper accepted and presented.
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                    Portfolio direction
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Project-led and evidence-based — built around three
                    detailed engineering case studies.
                  </p>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
          <Reveal>
            <p className="text-3xl font-semibold tracking-tight text-navy">
              03
            </p>
            <p className="mt-1 max-w-xs text-sm leading-6 text-muted">
              Selected projects documented as full engineering case studies.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-3xl font-semibold tracking-tight text-navy">
              01
            </p>
            <p className="mt-1 max-w-xs text-sm leading-6 text-muted">
              Research paper accepted and presented at INCOWO 2026.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-3xl font-semibold tracking-tight text-navy">
              2027
            </p>
            <p className="mt-1 max-w-xs text-sm leading-6 text-muted">
              Incoming opportunity at Dentsu Global Services, January 2027.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
