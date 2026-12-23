"use client";

import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";
import { ArchitectureMap } from "@/components/architecture-map";
import { ProjectShots } from "@/components/project-shots";
import { Section, textLink } from "@/components/panel";
import { buttonVariants } from "@/components/ui/button";
import { useLanguage } from "@/i18n/provider";

const external = { target: "_blank", rel: "noopener noreferrer" };

/**
 * Estudo de caso: visual e resumo lado a lado, quatro decisões de engenharia,
 * detalhes recolhidos e a stack.
 */
function ProjectCase({ project, flip }: { project: Project; flip: boolean }) {
  const { lang, t } = useLanguage();
  // repo privado: o servidor já remove esses links; aqui é só defesa extra
  const repos = project.private ? [] : (project.repos ?? []);

  return (
    <article
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="scroll-mt-28"
    >
      <div
        className={cn(
          "grid items-center gap-9 lg:gap-14",
          flip
            ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
            : "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
        )}
      >
        <div className={cn(!flip && "lg:order-2")}>
          <h3
            id={`${project.slug}-title`}
            className="text-[clamp(2.375rem,4vw,3.125rem)] font-semibold leading-none tracking-[-0.045em]"
          >
            {project.name}
          </h3>
          <p className="mt-3 text-xl font-medium leading-snug">
            {project.tagline[lang]}
          </p>
          <p className="mt-3.5 text-[1.0625rem] leading-relaxed text-foreground/80">
            {project.description[lang]}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                {...external}
                className={cn(buttonVariants({ size: "lg" }))}
              >
                {t.projects.demo}
              </a>
            ) : null}
            {project.private ? (
              <>
                <a
                  href="#contact"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                >
                  {t.projects.askCode}
                </a>
                <span className="text-[0.9375rem] text-muted-foreground">
                  {t.projects.privateRepo}
                </span>
              </>
            ) : null}
          </div>
          {project.docsUrl || repos.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap gap-x-5">
              {project.docsUrl ? (
                <a href={project.docsUrl} {...external} className={textLink}>
                  {t.projects.docs}
                </a>
              ) : null}
              {repos.map((repo) => (
                <a key={repo.url} href={repo.url} {...external} className={textLink}>
                  {repo.label[lang]}
                </a>
              ))}
            </div>
          ) : null}
          {project.demoNote ? (
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
              {project.demoNote[lang]}
            </p>
          ) : null}
        </div>

        {project.shots ? <ProjectShots shots={project.shots} /> : null}
        {project.architecture ? (
          <ArchitectureMap
            layers={project.architecture}
            label={`${t.projects.architecture}: ${project.name}`}
          />
        ) : null}
      </div>

      <ul className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {project.decisions[lang].map((decision) => (
          <li key={decision.title} className="border-t border-border pt-4.5">
            <h4 className="text-[1.1875rem] font-semibold leading-snug tracking-[-0.02em]">
              {decision.title}
            </h4>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {decision.text}
            </p>
          </li>
        ))}
      </ul>

      {project.details ? (
        <details className="mt-9 border-y border-border">
          <summary className="cursor-pointer py-4.5 font-medium marker:text-primary">
            {t.projects.details}
          </summary>
          <ul className="list-disc space-y-2.5 pb-6 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
            {project.details[lang].map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </details>
      ) : null}

      <p className="mt-6 font-mono text-sm leading-7 text-muted-foreground">
        <span className="sr-only">Stack: </span>
        {project.stack.join(", ")}
      </p>
    </article>
  );
}

export function Projects({
  projects,
}: {
  /** vem do servidor já sem os repos de projetos privados. */
  projects: Project[];
}) {
  const { t } = useLanguage();

  return (
    <Section id="projects" title={t.projects.title}>
      <div className="mt-12 space-y-24 sm:mt-14 sm:space-y-28">
        {projects.map((project, i) => (
          <ProjectCase key={project.slug} project={project} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}
