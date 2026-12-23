"use client";

import { useT } from "@/i18n/provider";
import { Section } from "@/components/panel";

export function About() {
  const t = useT();

  return (
    <Section id="about" title={t.about.title}>
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-18">
        <p className="text-[clamp(1.3125rem,2vw,1.625rem)] leading-[1.45] tracking-[-0.015em]">
          {t.about.lead}
        </p>
        <p className="text-[1.0625rem] leading-relaxed text-foreground/80">
          {t.about.body}
        </p>
      </div>
    </Section>
  );
}
