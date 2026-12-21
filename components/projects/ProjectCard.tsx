import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { projectHref, type Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative grid gap-5 rounded-2xl border border-line bg-white p-6 transition-all duration-200 hover:border-navy hover:shadow-[0_24px_55px_-34px_rgba(17,24,39,0.5)] sm:p-8 md:grid-cols-[140px_minmax(0,1fr)] md:gap-10">
      <div>
        <p className="text-5xl font-semibold leading-none tracking-tight text-line">
          {project.order}
        </p>
        <p className="mt-3 hidden text-xs font-medium uppercase tracking-[0.16em] text-muted md:block">
          Case study
        </p>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {project.category}
          </span>
          {project.recognition ? (
            <Badge tone="accent">{project.recognition}</Badge>
          ) : null}
          {project.repo ? (
            <Badge tone="neutral">Open-source repository</Badge>
          ) : null}
        </div>

        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
          <Link
            href={projectHref(project.slug)}
            className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
          >
            {project.title}
          </Link>
        </h2>
        <p className="mt-1 text-base font-medium text-navy/80">
          {project.subtitle}
        </p>
        <p className="mt-3 max-w-3xl text-base leading-7 text-muted">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-md border border-line bg-offwhite px-2.5 py-1 text-xs font-medium text-navy"
            >
              {item}
            </span>
          ))}
        </div>

        <p className="mt-6 text-sm font-medium text-accent">
          Read the full case study{" "}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
          >
            →
          </span>
        </p>
      </div>
    </article>
  );
}
