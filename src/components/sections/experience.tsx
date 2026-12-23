"use client";

import { experiences, formatExperiencePeriod } from "@/lib/experience";
import { useLanguage } from "@/i18n/provider";
import { Section } from "@/components/panel";

export function Experience() {
  const { lang, t } = useLanguage();

  return (
    <Section id="experience" title={t.experience.title}>
      <ol className="mt-12 space-y-16">
        {experiences.map((exp) => (
          <li
            key={exp.company}
            className="grid gap-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-18"
          >
            <div>
              <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">
                {exp.company}
              </h3>
              <p className="mt-1.5 text-[1.1875rem]">{exp.role[lang]}</p>
              {/* a duração é calculada na data de hoje: pode virar entre o
                  HTML do servidor e a hidratação */}
              <p
                suppressHydrationWarning
                className="tabular mt-1.5 font-mono text-[0.9375rem] text-muted-foreground"
              >
                {formatExperiencePeriod(exp, lang)}
              </p>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-foreground/80">
                {exp.description[lang]}
              </p>
            </div>

            <div>
              <p className="text-balance text-[clamp(1.75rem,3.4vw,2.625rem)] font-semibold leading-[1.15] tracking-[-0.035em]">
                {exp.result[lang]}
              </p>
              <ul className="mt-6 list-disc space-y-3 pl-5 text-[1.0625rem] leading-relaxed text-foreground/80 marker:text-primary">
                {exp.highlights[lang].map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
