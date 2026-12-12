import { projects, site } from "@/lib/content";
import Container from "./ui/Container";
import PillLink from "./ui/PillLink";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import TextLink from "./ui/TextLink";
import { ArrowUpRight } from "./ui/Icons";
import ProjectIllustration from "./ProjectIllustration";

function ProjectCard({ project }) {
  const label = project.hrefLabel ?? (project.source ? "Open live demo" : "Open project");
  return (
    <article className="group relative flex h-full min-h-[22rem] flex-col rounded-card border border-line bg-card p-6 shadow-card transition-[transform,box-shadow,border-color] duration-base ease-out hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[13px] font-medium uppercase leading-snug tracking-[0.02em] text-ink">
            {project.name}
          </h3>
          {(project.subtitle || project.status) && (
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
              {[project.subtitle, project.status].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
        {/* The arrow is the card's primary link; its ::after stretches over the whole card. */}
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name}: ${label}`}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-on-ink transition-colors duration-base ease-out after:absolute after:inset-0 after:rounded-card after:content-[''] group-hover:bg-ink-hover"
        >
          <ArrowUpRight className="h-3 w-3 transition-transform duration-base ease-out group-hover:-translate-y-px group-hover:translate-x-px" />
        </a>
      </div>

      <div className="my-6 flex flex-1 items-center justify-center text-ink">
        <div className="h-[8.5rem] w-full max-w-[17rem] transition-transform duration-[400ms] ease-out group-hover:scale-[1.02]">
          <ProjectIllustration name={project.illustration} />
        </div>
      </div>

      <p className="text-[14.5px] leading-relaxed text-ink-secondary">{project.description}</p>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
          {project.tags.join(" · ")}
        </p>
        {project.source && (
          <TextLink href={project.source} external className="relative z-10 shrink-0 text-[13px]">
            Source
          </TextLink>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Container as="section" id="projects" aria-labelledby="projects-title" className="mt-section">
      <Reveal>
        <SectionHeader
          id="projects-title"
          title="Selected Projects"
          action={
            <PillLink href={site.links.githubRepos} external arrow>
              View all projects
            </PillLink>
          }
        />
      </Reveal>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.name} delay={(i % 2) * 80}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </Container>
  );
}
