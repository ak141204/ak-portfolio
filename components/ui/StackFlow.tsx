import type { ArchitectureBlock } from "@/content/projects";

export function StackFlow({ architecture }: { architecture: ArchitectureBlock }) {
  return (
    <div className="space-y-8">
      <p className="text-base leading-7 text-muted">{architecture.intro}</p>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Stack &amp; layers
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {architecture.layers.map((layer, index) => (
            <div
              key={layer.label}
              className="rounded-xl border border-line bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {layer.label}
                </h3>
                <span
                  aria-hidden="true"
                  className="text-xs font-medium tabular-nums text-muted"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {layer.items.map((item) => (
                  <li key={item} className="text-sm leading-6 text-navy">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-offwhite p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {architecture.pipelineTitle}
        </p>
        <ol className="mt-5">
          {architecture.pipeline.map((step, index) => (
            <li key={step.label} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-white text-[11px] font-semibold text-navy">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < architecture.pipeline.length - 1 ? (
                  <span aria-hidden="true" className="my-1 w-px flex-1 bg-line" />
                ) : null}
              </div>
              <div
                className={
                  index < architecture.pipeline.length - 1 ? "pb-5" : ""
                }
              >
                <p className="pt-0.5 text-sm font-semibold text-navy">
                  {step.label}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {architecture.note ? (
        <p className="text-sm leading-6 text-muted">{architecture.note}</p>
      ) : null}
    </div>
  );
}
