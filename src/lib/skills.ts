import type { Lang } from "@/i18n/provider";

export type SkillGroupId =
  | "backend"
  | "data"
  | "architecture"
  | "security"
  | "infra"
  | "also";

export interface SkillGroup {
  id: SkillGroupId;
  /** nome da tecnologia; use { pt, en } quando o texto muda com o idioma. */
  items: (string | Record<Lang, string>)[];
}

/**
 * Só o que você defenderia numa entrevista. Os rótulos dos grupos ficam nos
 * dicionários de i18n (`skills.groups`).
 */
export const skills: SkillGroup[] = [
  {
    id: "backend",
    items: [
      "Node.js",
      "NestJS",
      "TypeScript",
      "Python",
      "FastAPI",
      "REST",
      "GraphQL",
      "gRPC",
      { pt: "Go (aprendendo)", en: "Go (learning)" },
    ],
  },
  {
    id: "data",
    items: ["PostgreSQL", "Prisma", "Drizzle", "Redis", "NATS JetStream"],
  },
  {
    id: "architecture",
    items: [
      "Clean Architecture",
      "DDD",
      { pt: "arquitetura orientada a eventos", en: "event-driven design" },
      "Jest",
      "Vitest",
    ],
  },
  {
    id: "security",
    items: [
      "OIDC",
      "JWT",
      "RBAC",
      "argon2",
      { pt: "webhooks assinados", en: "signed webhooks" },
    ],
  },
  {
    id: "infra",
    items: ["Docker", "GitHub Actions", "Linux", "Vercel", "Render"],
  },
  {
    id: "also",
    items: [
      "React",
      "Next.js",
      { pt: "LLMs com tool calling", en: "LLM tool calling" },
      "RAG",
    ],
  },
];
