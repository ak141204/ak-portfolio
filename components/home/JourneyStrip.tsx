import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/content/site";

export function JourneyStrip() {
  const lastIndex = siteConfig.journey.length - 1;

  return (
    <section className="border-b border-line bg-offwhite py-20">
      <Container>
        <SectionHeading
          eyebrow="Portfolio narrative"
          title="The journey so far."
          description="A coherent progression: academic foundations, practical experience, research, engineering implementation and an upcoming industry opportunity."
        />
        <Reveal className="mt-12">
          <ol className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {siteConfig.journey.map((step, index) => {
              const isLast = index === lastIndex;
              return (
                <li
                  key={step.title}
                  className={`flex flex-col rounded-xl border p-4 ${
                    isLast
                      ? "border-blue-200 bg-blue-50"
                      : "border-line bg-white"
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-semibold ${
                      isLast
                        ? "bg-accent text-white"
                        : "border border-line bg-white text-navy"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-sm font-semibold leading-5 tracking-tight text-navy">
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    {step.detail}
                  </p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
