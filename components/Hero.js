import { hero, site } from "@/lib/content";
import Container from "./ui/Container";
import TextLink from "./ui/TextLink";

const links = [
  { label: "GitHub", href: site.links.github, external: true },
  { label: "LinkedIn", href: site.links.linkedin, external: true },
  { label: "Email", href: `mailto:${site.email}` },
];

export default function Hero() {
  return (
    <Container as="section" aria-labelledby="hero-title" className="pb-16 pt-20 text-center sm:pb-20 sm:pt-28">
      <p className="enter font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
        {hero.eyebrow}
      </p>

      <h1 id="hero-title" className="mt-7 text-ink">
        <span
          className="enter block text-[2.5rem] font-medium leading-[1.05] tracking-[-0.035em] sm:text-[3.75rem]"
          style={{ "--delay": "80ms" }}
        >
          Hi, I’m Aarchi,
        </span>
        <span
          className="enter mt-1 block font-serif text-[2.75rem] italic leading-[1.02] tracking-[-0.01em] text-subtitle sm:text-[4.25rem]"
          style={{ "--delay": "160ms" }}
        >
          software engineer.
        </span>
      </h1>

      <p
        className="enter mx-auto mt-6 max-w-[30rem] text-[1.0625rem] leading-relaxed text-ink-secondary sm:text-[1.125rem]"
        style={{ "--delay": "240ms" }}
      >
        {hero.intro}
      </p>

      <ul
        className="enter mt-8 flex items-center justify-center gap-6 text-[14px]"
        style={{ "--delay": "320ms" }}
      >
        {links.map((link) => (
          <li key={link.label}>
            <TextLink href={link.href} external={link.external} className="min-h-11">
              {link.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </Container>
  );
}
