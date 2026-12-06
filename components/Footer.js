import { site } from "@/lib/content";
import Container from "./ui/Container";
import TextLink from "./ui/TextLink";
import LocalTime from "./LocalTime";

const links = [
  { label: "GitHub", href: site.links.github, external: true },
  { label: "LinkedIn", href: site.links.linkedin, external: true },
  { label: "Email", href: `mailto:${site.email}` },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" aria-labelledby="contact-title" className="mt-section pb-10">
      <Container>
        <div className="border-t border-line pt-14 sm:pt-16">
          <h2 id="contact-title" className="font-serif text-[2.5rem] italic leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
            Say hello.
          </h2>
          <p className="mt-3 text-[15px] text-ink-secondary">
            The best way to reach me is{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-base ease-out hover:decoration-ink"
            >
              {site.email}
            </a>
            .
          </p>

          <nav aria-label="Elsewhere" className="mt-10">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
              {links.map((link) => (
                <li key={link.label}>
                  <TextLink href={link.href} external={link.external} className="min-h-11">
                    {link.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {site.name}
            </p>
            <p>
              Toronto <span aria-hidden="true">·</span> <LocalTime timeZone={site.timeZone} />
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
