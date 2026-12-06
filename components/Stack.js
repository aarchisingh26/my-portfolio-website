import { FaJava } from "react-icons/fa6";
import { SiAmazonwebservices, SiC, SiCplusplus, SiDatadog, SiDocker, SiExpress, SiFastapi, SiFlask, SiGit, SiGnubash, SiGo, SiGooglecloud, SiJavascript, SiJson, SiKubernetes, SiLinux, SiMongodb, SiMysql, SiNodedotjs, SiNumpy, SiOracle, SiPandas, SiPostgresql, SiPostman, SiPython, SiReact, SiScikitlearn, SiSwift, SiTerraform, SiTypescript } from "react-icons/si";
import { TbBrandPowershell, TbSql } from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";
import { stack } from "@/lib/content";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

const icons = {
  FaJava,
  SiAmazonwebservices,
  SiC,
  SiCplusplus,
  SiDatadog,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGnubash,
  SiGo,
  SiGooglecloud,
  SiJavascript,
  SiJson,
  SiKubernetes,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiOracle,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSwift,
  SiTerraform,
  SiTypescript,
  TbBrandPowershell,
  TbSql,
  VscAzure,
};

export default function Stack() {
  return (
    <Container as="section" id="stack" aria-labelledby="stack-title" className="mt-section">
      <Reveal>
        <SectionHeader id="stack-title" title="Stack" />
      </Reveal>

      <dl className="border-t border-line">
        {stack.map((group, i) => (
          <Reveal
            key={group.category}
            delay={i * 50}
            className="grid gap-3 border-b border-line py-5 sm:grid-cols-[10.5rem_1fr] sm:gap-4"
          >
            <dt className="pt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
              {group.category}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => {
                  const Icon = icons[item.icon];
                  return (
                    <li
                      key={item.name}
                      style={{ "--brand": item.brand }}
                      className="group inline-flex items-center gap-1.5 rounded-tile border border-line bg-card px-2.5 py-1.5 text-[13px] text-ink transition-colors duration-base ease-out hover:border-line-strong"
                    >
                      {Icon && (
                        <Icon
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-ink-secondary transition-colors duration-base ease-out group-hover:text-[var(--brand)]"
                        />
                      )}
                      {item.name}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Container>
  );
}
