import { ButtonLink } from "@/components/ui/ButtonLink";

type CtaPanelProps = {
  title?: string;
  description?: string;
};

export function CtaPanel({
  title = "Let's connect",
  description = "Open to professional opportunities, technical discussions and collaborations across software development, data science and analytics.",
}: CtaPanelProps) {
  return (
    <div className="rounded-2xl border border-line bg-offwhite p-8 sm:p-10">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <ButtonLink href="/contact">
            Get in touch <span aria-hidden="true">→</span>
          </ButtonLink>
          <ButtonLink href="/resume" variant="secondary">
            View resume
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
