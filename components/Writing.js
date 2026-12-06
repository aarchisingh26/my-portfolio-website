import { writing } from "@/lib/content";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import { ArrowUpRight } from "./ui/Icons";

/** Abstract monochrome "cover": ribbons of a single curve, offset and fading. */
function Cover() {
  const lines = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg viewBox="0 0 320 400" aria-hidden="true" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="400" fill="#0d0d0d" />
      {lines.map((i) => (
        <path
          key={i}
          d={`M${140 + i * 9} 400 C ${140 + i * 9} 240, ${150 + i * 6} 170, ${300 - i * 4} ${-10 + i * 12}`}
          stroke="#fafafa"
          strokeOpacity={0.9 - i * 0.08}
          strokeWidth="3.2"
          fill="none"
        />
      ))}
      <rect y="300" width="320" height="100" fill="url(#fade)" />
      <defs>
        <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0d0d0d" stopOpacity="0" />
          <stop offset="1" stopColor="#0d0d0d" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FeaturedArticle({ article }) {
  const Tag = article.href ? "a" : "div";
  const linkProps = article.href ? { href: article.href } : {};
  return (
    <Tag
      {...linkProps}
      className="group grid overflow-hidden rounded-card border border-line bg-card p-2 shadow-card transition-[box-shadow,border-color] duration-base ease-out hover:border-line-strong hover:shadow-card-hover sm:grid-cols-[1fr_1fr]"
    >
      <div className="aspect-[4/5] overflow-hidden rounded-[14px] sm:aspect-auto sm:min-h-[22rem]">
        <Cover />
      </div>
      <div className="flex flex-col p-5 sm:p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
          {[article.date, article.status].filter(Boolean).join(" · ")}
        </p>
        <h3 className="mt-3 text-[15px] font-medium uppercase leading-snug tracking-[0.02em] text-ink">
          {article.title}
        </h3>
        <p className="mt-auto pt-10 text-[14.5px] leading-relaxed text-ink-secondary">{article.abstract}</p>
        {article.href && (
          <span className="mt-5 inline-flex items-center gap-1 text-[13px] text-ink">
            Read <ArrowUpRight className="link-arrow h-2.5 w-2.5" />
          </span>
        )}
      </div>
    </Tag>
  );
}

/** Renders only once there is real writing to show (see lib/content.js). */
export default function Writing() {
  if (!writing.length) return null;
  const [featured, ...rest] = writing;
  return (
    <Container as="section" id="writing" aria-labelledby="writing-title" className="mt-section">
      <Reveal>
        <SectionHeader id="writing-title" title="Research & writing" />
      </Reveal>
      <Reveal>
        <FeaturedArticle article={featured} />
      </Reveal>
      {rest.length > 0 && (
        <ul className="mt-6 border-t border-line">
          {rest.map((a) => (
            <li key={a.title} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
              <a href={a.href} className="text-[15px] text-ink hover:text-ink-secondary">{a.title}</a>
              <span className="shrink-0 font-mono text-[12px] text-ink-secondary">{a.date ?? a.status}</span>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
