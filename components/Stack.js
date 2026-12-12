import { SiAmazonwebservices, SiBitbucket, SiC, SiConfluence, SiCplusplus, SiCss3, SiDatadog, SiDocker, SiExpress, SiFastapi, SiFlask, SiGit, SiGithub, SiGithubactions, SiGnubash, SiGo, SiGooglecloud, SiHtml5, SiJavascript, SiJira, SiJson, SiKubernetes, SiLinux, SiMysql, SiNodedotjs, SiNumpy, SiOracle, SiPandas, SiPostgresql, SiPostman, SiPython, SiRacket, SiReact, SiScikitlearn, SiScipy, SiTerraform, SiTypescript } from "react-icons/si";
import { TbBrandPowershell, TbSql } from "react-icons/tb";
import { VscAzure, VscVscode } from "react-icons/vsc";
import { skillIcons, stack, stackCollapseFrom } from "@/lib/content";
import { Plus } from "./ui/Icons";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

const icons = {
  SiAmazonwebservices,
  SiBitbucket,
  SiC,
  SiConfluence,
  SiCplusplus,
  SiCss3,
  SiDatadog,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGnubash,
  SiGo,
  SiGooglecloud,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiJson,
  SiKubernetes,
  SiLinux,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiOracle,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiRacket,
  SiReact,
  SiScikitlearn,
  SiScipy,
  SiTerraform,
  SiTypescript,
  TbBrandPowershell,
  TbSql,
  VscAzure,
  VscVscode,
};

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
  // Categories from `stackCollapseFrom` onward sit behind a "View More Skills" toggle.
  const split = stack.findIndex((g) => g.category === stackCollapseFrom);
  const visible = split === -1 ? stack : stack.slice(0, split);
  const more = split === -1 ? [] : stack.slice(split);

  return (
    <Container as="section" id="stack" aria-labelledby="stack-title" className="mt-section">
      <Reveal>
        <SectionHeader id="stack-title" title="Stack" />
      </Reveal>

      <dl className="border-t border-line">
        {visible.map((group) => (
          <Reveal key={group.category} className={rowClass}>
            <CategoryRow group={group} />
          </Reveal>
        ))}
      </dl>

      {more.length > 0 && (
        <details className="group/more">
          <summary className="flex cursor-pointer list-none justify-center py-6 [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-2 text-[13px] font-medium text-ink-secondary transition-colors duration-base ease-out hover:border-line-strong hover:text-ink">
              <Plus className="h-2.5 w-2.5 transition-transform duration-base ease-out group-open/more:rotate-45" />
              <span className="group-open/more:hidden">View More Skills</span>
              <span className="hidden group-open/more:inline">View Fewer Skills</span>
            </span>
          </summary>
          <dl className="border-t border-line">
            {more.map((group) => (
              <div key={group.category} className={rowClass}>
                <CategoryRow group={group} />
              </div>
            ))}
          </dl>
        </details>
      )}
    </Container>
  );
}
