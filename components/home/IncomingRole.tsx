import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/content/site";

export function IncomingRole() {
  const { incoming } = siteConfig;

  return (
    <section id="incoming" className="scroll-mt-24 bg-white py-20">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-10 text-white sm:px-12 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-light"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                  Incoming Professional Opportunity
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {incoming.organisation}
                </h2>
                <p className="mt-2 text-lg text-slate-200">
                  {incoming.opportunity} · {incoming.timing}
                </p>
                <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
                  {incoming.summary}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <ButtonLink href="/experience" variant="inverse">
                    View experience timeline{" "}
                    <span aria-hidden="true">→</span>
                  </ButtonLink>
                  <ButtonLink href="/research" variant="link-light">
                    Explore the research <span aria-hidden="true">→</span>
                  </ButtonLink>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                  Focus areas
                </p>
                <ul className="mt-4 space-y-3">
                  {incoming.focus.map((item, index) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="text-xs font-semibold tabular-nums text-blue-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base font-medium text-white">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-slate-300">
                  {incoming.afterJoiningNote}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
