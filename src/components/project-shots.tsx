"use client";

import * as React from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ProjectShot } from "@/lib/projects";
import { useLanguage } from "@/i18n/provider";

/** Capturas de tela do projeto, uma por vez, trocadas pelos botões do topo. */
export function ProjectShots({ shots }: { shots: ProjectShot[] }) {
  const { lang, t } = useLanguage();
  const [active, setActive] = React.useState(shots[0].id);
  const shot = shots.find((s) => s.id === active) ?? shots[0];

  return (
    <div className="border border-border-strong bg-card">
      {shots.length > 1 ? (
        <div
          role="group"
          aria-label={t.projects.shots}
          className="flex border-b border-border-strong"
        >
          {shots.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s.id)}
              aria-pressed={s.id === shot.id}
              className={cn(
                "min-h-11 cursor-pointer border-b-2 px-4.5 text-[0.9375rem] font-medium transition-colors focus-visible:-outline-offset-4",
                s.id === shot.id
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {s.label[lang]}
            </button>
          ))}
        </div>
      ) : null}
      <Image
        key={shot.src[lang]}
        src={shot.src[lang]}
        alt={shot.alt[lang]}
        width={1920}
        height={1080}
        sizes="(min-width: 1024px) 660px, 100vw"
        className="aspect-video h-auto w-full bg-muted"
      />
    </div>
  );
}
