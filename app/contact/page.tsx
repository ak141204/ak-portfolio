import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Aditya Kohinoorkar — email, LinkedIn and GitHub. Open to professional opportunities, technical discussions and collaborations.",
};

export default function ContactPage() {
  const { email, linkedin, github, incoming, contactCopy } = siteConfig;

  const links = [
    {
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      external: false,
      note: "Best for detailed messages and opportunities.",
    },
    {
      label: "LinkedIn",
      value: linkedin.handle,
      href: linkedin.href,
      external: true,
      note: "Professional network and direct messages.",
    },
    {
      label: "GitHub",
      value: `@${github.handle}`,
      href: github.href,
      external: true,
      note: "Repositories and code.",
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={contactCopy.heading}
        description={contactCopy.paragraphs[0]}
      />

      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              Feel free to connect.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
              {contactCopy.paragraphs[1]}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href={`mailto:${email}`}>
                Email me <span aria-hidden="true">→</span>
              </ButtonLink>
              <CopyEmailButton email={email} />
            </div>

            <ul className="mt-10 space-y-4">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 transition-all duration-200 hover:border-navy hover:shadow-[0_20px_45px_-30px_rgba(17,24,39,0.45)] sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        {link.label}
                      </span>
                      <span className="mt-1.5 block break-all text-lg font-medium tracking-tight text-navy">
                        {link.value}
                      </span>
                      <span className="mt-1 block text-sm text-muted">
                        {link.note}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-navy transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white"
                    >
                      {link.external ? "↗" : "→"}
                    </span>
                    {link.external ? (
                      <span className="sr-only"> (opens in a new tab)</span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-5">
            <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid-light"
              />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                  Incoming · {incoming.timing}
                </p>
                <p className="mt-3 text-xl font-semibold tracking-tight text-white">
                  {incoming.organisation}
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  {incoming.opportunity}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {incoming.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <ButtonLink
                  href="/experience"
                  variant="link-light"
                  className="mt-5"
                >
                  Experience timeline <span aria-hidden="true">→</span>
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-offwhite p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Response note
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Email is the most reliable way to reach me for professional
                opportunities, technical discussions or collaborations.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
