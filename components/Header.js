"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import Container from "./ui/Container";
import PillLink from "./ui/PillLink";
import ThemeToggle from "./ThemeToggle";
import { ArrowUpRight, Close, HalfCircle, MenuLines } from "./ui/Icons";

const primaryLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: site.links.github, external: true },
];

const menuLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "GitHub", href: site.links.github, external: true },
  { label: "LinkedIn", href: site.links.linkedin, external: true },
];

function external(isExternal) {
  return isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-base ease-out ${
        scrolled || open ? "bg-bg/85 shadow-[0_1px_0_rgb(var(--rgb-line))] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="group flex items-center gap-2 text-ink"
          aria-label={`${site.name}, back to top`}
        >
          <span className="font-serif text-[1.625rem] italic leading-none">{site.shortName}</span>
          <HalfCircle className="h-3.5 w-3.5 transition-transform duration-base ease-out group-hover:rotate-180" />
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {primaryLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...external(link.external)}
                  className="group inline-flex items-center gap-0.5 rounded-full px-3 py-2 text-[14px] text-ink transition-colors duration-base ease-out hover:text-ink-secondary"
                >
                  {link.label}
                  {link.external && <ArrowUpRight className="link-arrow h-2.5 w-2.5 text-ink-secondary" />}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <PillLink href="#contact" variant="solid" className="ml-0.5">
            Contact
          </PillLink>

          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-base ease-out hover:bg-ink/5"
          >
            {open ? <Close /> : <MenuLines />}
          </button>
        </nav>
      </Container>

      <div
        id="site-menu"
        hidden={!open}
        className="border-t border-line"
      >
        <Container as="ul" className="grid grid-cols-2 gap-x-6 py-4 sm:grid-cols-4">
          {menuLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...external(link.external)}
                onClick={() => setOpen(false)}
                className="group flex min-h-11 items-center gap-1 text-[15px] text-ink transition-colors duration-base ease-out hover:text-ink-secondary"
              >
                {link.label}
                {link.external && <ArrowUpRight className="link-arrow h-2.5 w-2.5 text-ink-secondary" />}
              </a>
            </li>
          ))}
        </Container>
      </div>
    </header>
  );
}
