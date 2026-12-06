import { ArrowUpRight } from "./Icons";

/** Understated inline link with a nudging arrow for external destinations. */
export default function TextLink({ href, external = false, className = "", children, ...props }) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-1 text-ink-secondary underline-offset-4 transition-colors duration-base ease-out hover:text-ink ${className}`}
      {...externalProps}
      {...props}
    >
      {children}
      {external && <ArrowUpRight className="link-arrow h-2.5 w-2.5" />}
    </a>
  );
}
