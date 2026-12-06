import { experience } from "@/lib/content";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import { Plus } from "./ui/Icons";

export default function Experience() {
  return (
    <Container as="section" id="experience" aria-labelledby="experience-title" className="mt-section">
      <Reveal>
        <SectionHeader id="experience-title" title="Experience" />
      </Reveal>

      <ol className="border-t border-line">
        {experience.map((job, i) => (
          <Reveal as="li" key={`${job.company}-${job.dates}`} delay={i * 60} className="border-b border-line py-7">
            <article className="grid grid-cols-[2.25rem_1fr] gap-x-4 sm:grid-cols-[2.25rem_1fr_auto] sm:gap-x-5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-card font-serif text-[1.05rem] italic text-ink"
              >
                {job.monogram}
              </span>

              <div className="min-w-0">
                <h3 className="text-[15px] font-medium leading-snug text-ink">
                  {job.company}
                  <span className="text-ink-secondary"> — {job.role}</span>
                </h3>
                <p className="mt-1 font-mono text-[12px] text-ink-secondary sm:hidden">{job.dates}</p>
                <p className="mt-2.5 max-w-[34rem] text-[15px] leading-relaxed text-ink-secondary">
                  {job.summary}
                </p>

                {job.details?.length > 0 && (
                  <details className="group/details mt-3 max-w-[34rem]">
                    <summary className="inline-flex min-h-8 cursor-pointer list-none items-center gap-1.5 text-[13px] text-ink-secondary transition-colors duration-base ease-out hover:text-ink [&::-webkit-details-marker]:hidden">
                      <Plus className="h-2.5 w-2.5 transition-transform duration-base ease-out group-open/details:rotate-45" />
                      <span className="group-open/details:hidden">More detail</span>
                      <span className="hidden group-open/details:inline">Less detail</span>
                    </summary>
                    <ul className="mt-3 space-y-2 border-l border-line pl-4 text-[14px] leading-relaxed text-ink-secondary">
                      {job.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </details>
                )}

                {job.tags?.length > 0 && (
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
                    {job.tags.join(" · ")}
                  </p>
                )}
              </div>

              <p className="hidden whitespace-nowrap pt-0.5 font-mono text-[12px] text-ink-secondary sm:block">
                {job.dates}
              </p>
            </article>
          </Reveal>
        ))}
      </ol>
    </Container>
  );
}
