"use client";

import { ArrowDown } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ArchitectureLayer } from "@/lib/projects";
import { useLanguage } from "@/i18n/provider";

/** Diagrama em camadas: o caminho de uma mudança, de cima para baixo. */
export function ArchitectureMap({
  layers,
  label,
}: {
  layers: ArchitectureLayer[];
  label: string;
}) {
  const { lang } = useLanguage();

  return (
    <ol
      aria-label={label}
      className="border border-border-strong bg-card p-4.5 sm:p-7"
    >
      {layers.map((layer) => (
        <li key={layer.name.en}>
          <p className="mb-2 text-sm text-muted-foreground">{layer.name[lang]}</p>
          <ul className="flex flex-wrap gap-2.5">
            {layer.nodes.map((node) => (
              <li
                key={node.name.en}
                className={cn(
                  "min-w-0 flex-[1_1_11rem] border px-4 py-3.5",
                  layer.highlight
                    ? "border-primary bg-primary/10"
                    : "border-border bg-foreground/[0.025]",
                )}
              >
                <p className="font-semibold leading-snug">{node.name[lang]}</p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">
                  {node.note[lang]}
                </p>
              </li>
            ))}
          </ul>
          {layer.flow ? (
            <p className="flex items-center gap-2 py-2.5 pl-3 font-mono text-[0.8125rem] text-muted-foreground">
              <ArrowDown aria-hidden className="size-5 text-primary" strokeWidth={1.5} />
              {layer.flow[lang]}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
