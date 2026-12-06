import { ChevronRight } from "./Icons";

const variants = {
  solid:
    "bg-ink text-on-ink hover:bg-ink-hover px-3.5 py-1.5 text-[13px]",
  quiet:
    "border border-line bg-card text-ink-secondary hover:text-ink hover:border-line-strong px-3 py-1.5 text-[12px]",
};

/** Small rounded link. Use sparingly: the header button and section "view all" links. */
export default function PillLink({ href, variant = "quiet", external = false, arrow = false, className = "", children, ...props }) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-1 rounded-full font-medium leading-none transition-colors duration-base ease-out ${variants[variant]} ${className}`}
      {...externalProps}
      {...props}
    >
      {children}
      {arrow && <ChevronRight className="link-arrow--right h-2.5 w-2.5" />}
    </a>
  );
}
