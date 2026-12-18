import { SiAmazonwebservices, SiC, SiCplusplus, SiDatadog, SiDocker, SiFastapi, SiGithubactions, SiGnubash, SiGo, SiGooglecloud, SiKubernetes, SiMysql, SiNodedotjs, SiNumpy, SiOracle, SiPandas, SiPostgresql, SiPython, SiReact, SiScikitlearn, SiScipy, SiTerraform, SiTypescript } from "react-icons/si";
import { TbSql } from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";
import { skillIcons, stack } from "@/lib/content";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

const icons = { SiAmazonwebservices, SiC, SiCplusplus, SiDatadog, SiDocker, SiFastapi, SiGithubactions, SiGnubash, SiGo, SiGooglecloud, SiKubernetes, SiMysql, SiNodedotjs, SiNumpy, SiOracle, SiPandas, SiPostgresql, SiPython, SiReact, SiScikitlearn, SiScipy, SiTerraform, SiTypescript, TbSql, VscAzure };

/**
 * One row per category: a dot-separated line of skills. Tools carry their logo
 * (monochrome, brand colour on hover) and read in full ink; concepts are secondary.
 */
function Skill({ name }) {
  const meta = skillIcons[name];
  const Icon = meta && icons[meta.icon];
  if (!Icon) return <span className="text-ink-secondary">{name}</span>;
  return (
    <span className="group inline-flex items-baseline gap-1.5 text-ink" style={{ "--brand": meta.brand }}>
      <Icon
        aria-hidden="true"
        className="h-3 w-3 translate-y-[1px] self-center text-ink-secondary transition-colors duration-base ease-out group-hover:text-[var(--brand)]"
      />
      {name}
    </span>
  );
}

const rowClass = "grid gap-2 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6";

function CategoryRow({ group }) {
  return (
    <>
      <dt className="pt-[3px] font-mono text-[11px] uppercase leading-snug tracking-[0.08em] text-ink-secondary">
        {group.category}
      </dt>
      <dd>
        <ul className="flex flex-wrap text-[13.5px] leading-[1.75]">
          {group.items.map((name) => (
            <li
              key={name}
              className="whitespace-nowrap after:mx-2 after:text-ink-muted after:content-['·'] last:after:content-none"
            >
              <Skill name={name} />
            </li>
          ))}
        </ul>
      </dd>
    </>
  );
}

export default function Stack() {
  return (
    <Container as="section" id="stack" aria-labelledby="stack-title" className="mt-section">
      <Reveal>
        <SectionHeader id="stack-title" title="Stack" />
      </Reveal>

      <dl className="border-t border-line">
        {stack.map((group) => (
          <Reveal key={group.category} className={rowClass}>
            <CategoryRow group={group} />
          </Reveal>
        ))}
      </dl>
    </Container>
  );
}
