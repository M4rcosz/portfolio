"use client";

import * as React from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";
import { ArchitectureMap } from "@/components/architecture-map";
import { useLanguage } from "@/i18n/provider";

const ARCHITECTURE = "architecture";

/**
 * Visual do projeto: capturas de tela e, se houver, o diagrama de
 * arquitetura. Um por vez, trocados pelos botões do topo.
 */
export function ProjectVisual({
  project,
}: {
  project: Pick<Project, "name" | "shots" | "architecture">;
}) {
  const { lang, t } = useLanguage();
  const { shots = [], architecture } = project;
  const views = [
    ...shots.map((s) => ({ id: s.id, label: s.label[lang] })),
    ...(architecture
      ? [{ id: ARCHITECTURE, label: t.projects.architecture }]
      : []),
  ];
  const [active, setActive] = React.useState(views[0]?.id);
  const shot = shots.find((s) => s.id === active);

  if (views.length === 0) return null;

  return (
    <div className="border border-border-strong bg-card">
      {views.length > 1 ? (
        <div
          role="group"
          aria-label={`${t.projects.views}: ${project.name}`}
          className="flex border-b border-border-strong"
        >
          {views.map((view) => (
            <button
              key={view.id}
              type="button"
              onClick={() => setActive(view.id)}
              aria-pressed={view.id === active}
              className={cn(
                "min-h-11 cursor-pointer border-b-2 px-4.5 text-[0.9375rem] font-medium transition-colors focus-visible:-outline-offset-4",
                view.id === active
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {view.label}
            </button>
          ))}
        </div>
      ) : null}

      {shot ? (
        <Image
          key={shot.src[lang]}
          src={shot.src[lang]}
          alt={shot.alt[lang]}
          width={1920}
          height={1080}
          sizes="(min-width: 1024px) 690px, 100vw"
          className="aspect-video h-auto w-full bg-muted"
        />
      ) : architecture ? (
        <ArchitectureMap
          layers={architecture}
          label={`${t.projects.architecture}: ${project.name}`}
        />
      ) : null}
    </div>
  );
}
