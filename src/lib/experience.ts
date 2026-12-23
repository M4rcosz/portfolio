import type { Lang } from "@/i18n/provider";

export interface Experience {
  company: string;
  role: Record<Lang, string>;
  /** mês de início no formato "YYYY-MM". */
  startDate: string;
  /** mês de término "YYYY-MM"; omita se for o emprego atual. */
  endDate?: string;
  /** emprego atual: período calculado até hoje ("Presente · X meses"). */
  current?: boolean;
  /** contexto da empresa e do papel, em uma ou duas frases. */
  description: Record<Lang, string>;
  /** o principal resultado, em destaque. */
  result: Record<Lang, string>;
  /** o que sustenta o resultado. */
  highlights: Record<Lang, string[]>;
}

/** Edite com sua trajetória profissional. */
export const experiences: Experience[] = [
  {
    company: "cVortex",
    role: {
      pt: "Analista de Suporte",
      en: "Support Analyst",
    },
    startDate: "2026-02-10",
    current: true,
    description: {
      pt: "Plataforma SaaS omnichannel com IA. Atuo entre cliente, produto e engenharia.",
      en: "An omnichannel SaaS platform with AI. I work between customers, product and engineering.",
    },
    result: {
      pt: "Cerca de 20 horas por semana economizadas para a equipe com automações que criei.",
      en: "About 20 hours a week saved for the team with automations I built.",
    },
    highlights: {
      pt: [
        "Aplicações internas em Python e NestJS que substituíram configurações manuais recorrentes",
        "Integrações com LLMs nos agentes de IA da plataforma: tool calling, RAG e prompts ajustados em casos reais de clientes",
        "Investigação de problemas em produção com SQL e as APIs REST e GraphQL",
      ],
      en: [
        "Internal apps in Python and NestJS that replaced recurring manual setup",
        "LLM integrations in the platform's AI agents: tool calling, RAG and prompts tuned on real customer cases",
        "Production issues investigated with SQL and the REST and GraphQL APIs",
      ],
    },
  },
];

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Aceita "YYYY-MM" ou "YYYY-MM-DD" e devolve uma Date válida. */
function toDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

function formatDuration(months: number, lang: Lang): string {
  if (months < 1) return lang === "pt" ? "menos de 1 mês" : "less than a month";
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (lang === "pt") {
    if (years > 0) parts.push(`${years} ano${years > 1 ? "s" : ""}`);
    if (rest > 0) parts.push(`${rest} ${rest > 1 ? "meses" : "mês"}`);
    return parts.join(" e ");
  }
  if (years > 0) parts.push(`${years} year${years > 1 ? "s" : ""}`);
  if (rest > 0) parts.push(`${rest} month${rest > 1 ? "s" : ""}`);
  return parts.join(" and ");
}

/**
 * Monta o período: "Fev. de 2026 - Presente · 4 meses". A duração dos
 * empregos atuais é calculada até a data de hoje (atualiza sozinha).
 */
export function formatExperiencePeriod(exp: Experience, lang: Lang): string {
  const locale = lang === "pt" ? "pt-BR" : "en-US";
  const fmt = new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
  });

  const start = toDate(exp.startDate);
  const end = exp.endDate ? toDate(exp.endDate) : new Date();

  const startLabel = capitalize(fmt.format(start));
  const endLabel = exp.current
    ? lang === "pt"
      ? "Presente"
      : "Present"
    : capitalize(fmt.format(end));

  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  return `${startLabel} - ${endLabel} · ${formatDuration(months, lang)}`;
}
