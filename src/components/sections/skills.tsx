"use client";

import { skills } from "@/lib/skills";
import { useLanguage } from "@/i18n/provider";
import { Section } from "@/components/panel";

/** Índice de tecnologias: uma linha por grupo. */
export function Skills() {
  const { lang, t } = useLanguage();

  return (
    <Section id="skills" title={t.skills.title}>
      <dl className="mt-10 border-b border-border">
        {skills.map((group) => (
          <div
            key={group.id}
            className="grid gap-x-8 gap-y-1.5 border-t border-border py-5.5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
          >
            <dt className="text-[1.1875rem] font-semibold tracking-[-0.02em]">
              {t.skills.groups[group.id]}
            </dt>
            <dd className="text-[1.0625rem] leading-relaxed text-foreground/85">
              {group.items
                .map((item) => (typeof item === "string" ? item : item[lang]))
                .join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
