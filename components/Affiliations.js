import { affiliations } from "@/lib/content";
import Container from "./ui/Container";

const wordmark = {
  sans: "font-sans text-[1.3rem] font-semibold tracking-[-0.04em]",
  serif: "font-serif text-[1.5rem] tracking-[-0.01em]",
};

export default function Affiliations() {
  return (
    <Container as="section" aria-label="Affiliations" className="enter" style={{ "--delay": "420ms" }}>
      <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-4 border-y border-line py-7 sm:gap-x-20">
        {affiliations.map((item) => (
          <li
            key={item.name}
            className={`whitespace-nowrap text-ink/45 transition-colors duration-base ease-out hover:text-ink ${wordmark[item.style]}`}
          >
            {item.name}
          </li>
        ))}
      </ul>
    </Container>
  );
}
