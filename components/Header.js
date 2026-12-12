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

const menuSections = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const menuElsewhere = [
  { label: "GitHub", href: site.links.github, external: true },
  { label: "LinkedIn", href: site.links.linkedin, external: true },
  { label: "Email", href: `mailto:${site.email}` },
];

function external(isExternal) {
  return isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While open: Escape or a click outside closes the menu; focus moves into it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (!panelRef.current?.contains(e.target) && !buttonRef.current?.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    panelRef.current?.querySelector("a")?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-base ease-out ${
        scrolled ? "bg-bg/85 shadow-[0_1px_0_rgb(var(--rgb-line))] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <Container className="relative flex h-16 items-center justify-between">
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

        <div
          id="site-menu"
          ref={panelRef}
          aria-label="Site menu"
          className={`absolute right-gutter top-[calc(100%-2px)] w-[17rem] max-w-[calc(100vw-2*var(--gutter))] origin-top-right rounded-card border border-line bg-card p-2 shadow-card-hover transition-[opacity,transform,visibility] duration-base ease-out ${
            open ? "visible translate-y-0 scale-100 opacity-100" : "invisible pointer-events-none -translate-y-1 scale-[0.98] opacity-0"
          }`}
        >
          <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">Index</p>
          <ul>
            {menuSections.map((link, i) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline justify-between rounded-[12px] px-3 py-1.5 transition-colors duration-base ease-out hover:bg-ink/[0.04] focus-visible:bg-ink/[0.04]"
                >
                  <span className="font-serif text-[1.375rem] italic leading-tight text-ink transition-transform duration-base ease-out group-hover:translate-x-0.5">
                    {link.label}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted transition-colors duration-base ease-out group-hover:text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mx-3 my-2 border-t border-line" />

          <ul className="flex flex-wrap gap-x-4 px-3 pb-2">
            {menuElsewhere.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...external(link.external)}
                  onClick={() => setOpen(false)}
                  className="group inline-flex min-h-9 items-center gap-0.5 text-[13px] text-ink-secondary transition-colors duration-base ease-out hover:text-ink"
                >
                  {link.label}
                  {link.external && <ArrowUpRight className="link-arrow h-2.5 w-2.5" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </header>
  );
}
