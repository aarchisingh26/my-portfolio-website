import { about } from "@/lib/content";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

export default function About() {
  const [lead, ...rest] = about.paragraphs;
  return (
    <Container as="section" id="about" aria-labelledby="about-title" className="mt-section">
      <Reveal>
        <SectionHeader id="about-title" title="About" />
      </Reveal>

      <div className="grid gap-10 sm:grid-cols-[1fr_14rem] sm:gap-14">
        <Reveal>
          <p className="text-[1.1875rem] leading-[1.6] tracking-[-0.01em] text-ink sm:text-[1.3125rem]">
            {lead}
          </p>
          {rest.map((p) => (
            <p key={p} className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={80}>
          <dl className="space-y-5 border-t border-line pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-1">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-[14px] leading-snug text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Container>
  );
}
