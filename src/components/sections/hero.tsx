"use client";

import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";
import type { RepoStats } from "@/lib/github";
import { buttonVariants } from "@/components/ui/button";
import { ResumePreview } from "@/components/resume-preview";
import { Container, StatusMark, textLink } from "@/components/panel";
import { ScrambleText } from "@/components/scramble-text";
import { useLanguage } from "@/i18n/provider";

/** Bloco de um projeto no painel: estado e números verificáveis. */
function ProjectStatusRow({
  project,
  stats,
}: {
  project: Project;
  stats?: RepoStats;
}) {
  const { lang, t } = useLanguage();
  const live = project.status === "live";
  const number = new Intl.NumberFormat(lang === "pt" ? "pt-BR" : "en-US");
  const { tests, contexts, services } = project.facts ?? {};

  // só entra o que existe: sem resposta do GitHub, versão e commits somem
  const rows = [
    [t.projects.version, stats?.version],
    [t.projects.tests, tests && number.format(tests)],
    [t.projects.contexts, contexts],
    [t.projects.services, services],
    [t.projects.commits, stats?.commits && number.format(stats.commits)],
  ].filter(([, value]) => value);

  return (
    <div className="border-border-strong px-6 py-6 not-first:border-t">
      <div className="flex items-baseline justify-between gap-3">
        <a
          href={`#${project.slug}`}
          className="text-[1.375rem] font-medium lowercase hover:underline hover:decoration-primary"
        >
          {project.name}
        </a>
        <StatusMark live={live} label={live ? t.console.live : t.console.building} />
      </div>
      <dl className="tabular mt-4 grid gap-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Hero({
  projects,
  repoStats,
}: {
  projects: Project[];
  repoStats: Record<string, RepoStats>;
}) {
  const { t } = useLanguage();

  return (
    <section id="top" className="pb-16 pt-32 sm:pb-28 sm:pt-44">
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-18">
        <div>
          <h1 className="-ml-[0.06em] whitespace-nowrap text-[clamp(4.5rem,11vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.065em]">
            {/* efeito hacker: decifra na entrada + rajadas de glitch rubro */}
            <span className="glitch" data-text={t.hero.name}>
              <ScrambleText text={t.hero.name} />
            </span>
            <span aria-hidden className="caret-blink text-primary">
              _
            </span>
          </h1>
          <p className="mt-7 font-mono text-[clamp(1.0625rem,1.6vw,1.3125rem)] font-medium leading-normal">
            <span aria-hidden className="select-none text-primary">
              {"> "}
            </span>
            {t.hero.headline}
          </p>
          <p className="mt-5 max-w-[34em] text-[1.1875rem] leading-relaxed text-foreground/80">
            {t.hero.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3.5">
            <a href="#projects" className={cn(buttonVariants({ size: "lg" }))}>
              {t.hero.ctaProjects}
            </a>
            <ResumePreview listen variant="outline" />
            <a href="#contact" className={textLink}>
              {t.hero.ctaContact}
            </a>
          </div>
        </div>

        <aside
          aria-label={t.projects.panel}
          className="chamfer-line font-mono text-[0.9375rem] [--fill:var(--card)]"
        >
          {projects.map((project) => (
            <ProjectStatusRow
              key={project.slug}
              project={project}
              stats={repoStats[project.slug]}
            />
          ))}
        </aside>
      </Container>
    </section>
  );
}
