import type { Lang } from "@/i18n/provider";

export interface ProjectRepo {
  /** texto do link (ex.: "Código da API"). */
  label: Record<Lang, string>;
  url: string;
  /** branch/ref para ler stats do GitHub (default: branch default do repo). */
  ref?: string;
}

/** estado do serviço: no ar ou em construção. */
export type ProjectStatus = "live" | "building";

/** Captura de tela do projeto. */
export interface ProjectShot {
  id: string;
  label: Record<Lang, string>;
  alt: Record<Lang, string>;
  /** imagem 16:9 em /public, por idioma. */
  src: Record<Lang, string>;
}

/** Uma camada do diagrama de arquitetura, de cima para baixo. */
export interface ArchitectureLayer {
  name: Record<Lang, string>;
  nodes: { name: Record<Lang, string>; note: Record<Lang, string> }[];
  /** o que liga esta camada à próxima. */
  flow?: Record<Lang, string>;
  /** camada em destaque (contorno rubro). */
  highlight?: boolean;
}

export interface Project {
  /** âncora do projeto (ex.: "nexio" → #nexio). */
  slug: string;
  name: string;
  status: ProjectStatus;
  /** o que é, em uma linha. */
  tagline: Record<Lang, string>;
  description: Record<Lang, string>;
  /** números fixos do painel do hero (versão e commits vêm do GitHub). */
  facts?: { tests?: number; contexts?: number; services?: string };
  /** as quatro decisões de engenharia que mais contam. */
  decisions: Record<Lang, { title: string; text: string }[]>;
  /** detalhes extras, dentro do bloco recolhido. */
  details?: Record<Lang, string[]>;
  /** só o essencial (até ~8 itens). */
  stack: string[];
  demoUrl?: string;
  /** aviso curto junto da demo. */
  demoNote?: Record<Lang, string>;
  /** link para documentação/Swagger da API. */
  docsUrl?: string;
  /** repositórios do projeto; os stats do GitHub são combinados entre eles. */
  repos?: ProjectRepo[];
  /**
   * repo privado: os stats são lidos no servidor (exige GITHUB_TOKEN com
   * acesso de leitura ao repo), mas os links de código nunca são exibidos.
   */
  private?: boolean;
  /** visuais do projeto; com mais de um, cada um vira um botão. */
  shots?: ProjectShot[];
  architecture?: ArchitectureLayer[];
}

/** Edite esta lista com seus projetos (textos sempre em pt e en). A ordem aqui é a do site. */
export const projects: Project[] = [
  {
    slug: "znuvo",
    name: "zNuvo",
    status: "building",
    tagline: {
      pt: "SaaS de atendimento omnichannel, em desenvolvimento",
      en: "Omnichannel support SaaS, in development",
    },
    description: {
      pt: "Cada empresa conecta seus canais e os agentes respondem todas as conversas em tempo real a partir de um único painel. O chat no site já funciona; WhatsApp e Instagram estão no roadmap.",
      en: "Each company connects its channels and its agents answer every conversation in real time from one dashboard. The website chat works today; WhatsApp and Instagram are on the roadmap.",
    },
    facts: { services: "NestJS, Go" },
    decisions: {
      pt: [
        {
          title: "Clientes isolados",
          text: "Row-Level Security no PostgreSQL e um usuário de privilégio mínimo por serviço.",
        },
        {
          title: "Tempo real em Go",
          text: "Protocolo WebSocket versionado, aberto com um ticket assinado que só funciona uma vez.",
        },
        {
          title: "Nenhum evento perdido",
          text: "A mudança e o evento são gravados na mesma transação e depois publicados no NATS.",
        },
        {
          title: "Login padronizado",
          text: "OIDC com PKCE via Zitadel e permissões por unidade organizacional.",
        },
      ],
      en: [
        {
          title: "Isolated tenants",
          text: "Row-Level Security in PostgreSQL, and one least-privilege user per service.",
        },
        {
          title: "Realtime in Go",
          text: "A versioned WebSocket protocol, opened with a signed ticket that works only once.",
        },
        {
          title: "No lost events",
          text: "The change and its event are saved in one transaction, then published to NATS.",
        },
        {
          title: "Standard login",
          text: "OIDC with PKCE through Zitadel, and permissions per organizational unit.",
        },
      ],
    },
    details: {
      pt: [
        "gRPC entre serviços, com contratos Protobuf versionados",
        "Widget em Preact isolado: launcher em Shadow DOM e painel em iframe",
        "Testes com Vitest, Testcontainers, Playwright e k6, com CI no GitHub Actions",
        "Observabilidade com OpenTelemetry e Grafana",
      ],
      en: [
        "gRPC between services, with versioned Protobuf contracts",
        "Isolated Preact widget: a Shadow DOM launcher and an iframe panel",
        "Tests with Vitest, Testcontainers, Playwright and k6, with CI on GitHub Actions",
        "Observability with OpenTelemetry and Grafana",
      ],
    },
    stack: [
      "NestJS",
      "Go",
      "TypeScript",
      "PostgreSQL",
      "NATS JetStream",
      "gRPC",
      "Redis",
      "OpenTelemetry",
    ],
    repos: [
      {
        label: { pt: "Código", en: "Code" },
        url: "https://github.com/M4rcosz/znuvo",
      },
    ],
    private: true,
    shots: [
      {
        id: "inbox",
        label: { pt: "Painel do agente", en: "Agent dashboard" },
        alt: {
          pt: "Caixa de entrada do zNuvo com uma conversa aberta (dados de exemplo)",
          en: "zNuvo inbox with an open conversation (sample data)",
        },
        src: {
          pt: "/projects/znuvo-inbox-pt.webp",
          en: "/projects/znuvo-inbox-en.webp",
        },
      },
    ],
    architecture: [
      {
        name: { pt: "Clientes", en: "Clients" },
        nodes: [
          {
            name: { pt: "Widget de chat", en: "Chat widget" },
            note: { pt: "Preact, iframe isolado", en: "Preact, isolated iframe" },
          },
          {
            name: { pt: "Painel do agente", en: "Agent dashboard" },
            note: { pt: "React, CSP estrita", en: "React, strict CSP" },
          },
        ],
        flow: { pt: "REST + WebSocket", en: "REST + WebSocket" },
      },
      {
        name: { pt: "Serviços", en: "Services" },
        nodes: [
          {
            name: { pt: "API", en: "API" },
            note: { pt: "NestJS, regras de negócio", en: "NestJS, business rules" },
          },
          {
            name: { pt: "Realtime", en: "Realtime" },
            note: { pt: "Go, fan-out por WebSocket", en: "Go, WebSocket fan-out" },
          },
        ],
        flow: {
          pt: "mudança + evento, uma transação",
          en: "change + event, one transaction",
        },
      },
      {
        name: { pt: "Dados", en: "Data" },
        nodes: [
          {
            name: { pt: "PostgreSQL", en: "PostgreSQL" },
            note: { pt: "Row-Level Security, outbox", en: "Row-Level Security, outbox" },
          },
          {
            name: { pt: "Redis", en: "Redis" },
            note: {
              pt: "Limites e tickets de uso único",
              en: "Limits and one-use tickets",
            },
          },
        ],
        flow: { pt: "relay do outbox", en: "outbox relay" },
      },
      {
        name: { pt: "Eventos", en: "Events" },
        nodes: [
          {
            name: { pt: "NATS JetStream", en: "NATS JetStream" },
            note: {
              pt: "Eventos duráveis que o Realtime envia a cada tela aberta",
              en: "Durable events that Realtime pushes to every open screen",
            },
          },
        ],
        highlight: true,
      },
    ],
  },
  {
    slug: "nexio",
    name: "Nexio",
    status: "live",
    tagline: {
      pt: "Plataforma para restaurantes, API e web",
      en: "Restaurant platform, API and web",
    },
    description: {
      pt: "Feita para redes de restaurantes com várias unidades: pedidos por app, web, totem, balcão e retirada, além de pagamentos e fidelidade. Projetei e coloquei no ar sozinho, do banco de dados ao deploy.",
      en: "Built for restaurant chains with many units: orders from app, web, kiosk, counter and pickup, plus payments and loyalty. I designed and shipped it alone, from the database to the deploy.",
    },
    facts: { tests: 1943, contexts: 9 },
    decisions: {
      pt: [
        {
          title: "9 bounded contexts",
          text: "Clean Architecture e DDD com domínio puro. Os contextos só conversam entre si por portas.",
        },
        {
          title: "Pagamentos idempotentes",
          text: "O webhook assinado é a fonte da verdade. Uma chamada repetida nunca cobra duas vezes, e dinheiro nunca é float.",
        },
        {
          title: "Estoque como ledger",
          text: "O saldo é a soma das transações, com dedução atômica na criação do pedido.",
        },
        {
          title: "1.943 testes automatizados",
          text: "1.846 unitários e 97 de ponta a ponta, com CI a cada push, junto de lint e type-check.",
        },
      ],
      en: [
        {
          title: "9 bounded contexts",
          text: "Clean Architecture and DDD with a pure domain. Contexts only talk to each other through ports.",
        },
        {
          title: "Idempotent payments",
          text: "A signed webhook is the source of truth. A repeated call never charges twice, and money is never a float.",
        },
        {
          title: "Inventory as a ledger",
          text: "Stock is the sum of its transactions, deducted atomically when the order is created.",
        },
        {
          title: "1,943 automated tests",
          text: "1,846 unit and 97 end-to-end, run by CI on every push along with lint and type-check.",
        },
      ],
    },
    details: {
      pt: [
        "Preço do pedido calculado no servidor, com máquina de estados e optimistic locking em cada transição",
        "JWT com refresh token rotativo e detecção de reúso, argon2 e RBAC com escopo por unidade",
        "Assistente de IA medido por token: débito de saldo e registro de consumo na mesma transação",
        "Paginação keyset e upload direto ao storage por URL assinada",
        "Web app em Next.js com área do cliente, PDV, totem e admin, em português e inglês",
      ],
      en: [
        "Orders priced on the server, with a state machine and optimistic locking on every transition",
        "JWT with rotating refresh tokens and reuse detection, argon2, and RBAC scoped per unit",
        "AI assistant metered by token: balance debit and usage record in the same transaction",
        "Keyset pagination and direct-to-storage upload via signed URL",
        "Next.js web app with customer area, POS, kiosk and admin, in Portuguese and English",
      ],
    },
    stack: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Next.js",
      "Docker",
      "GitHub Actions",
    ],
    demoUrl: "https://nexio-frontend-wheat.vercel.app/",
    demoNote: {
      pt: "O servidor da demo dorme quando está ocioso, então o primeiro acesso pode levar até um minuto.",
      en: "The demo server sleeps when idle, so the first load can take up to a minute.",
    },
    docsUrl: "https://nexios-core.onrender.com/api/docs",
    repos: [
      {
        label: { pt: "Código da API", en: "API code" },
        url: "https://github.com/M4rcosz/nexio-core",
        ref: "main",
      },
      {
        label: { pt: "Código da web", en: "Web code" },
        url: "https://github.com/M4rcosz/nexio-frontend",
      },
    ],
    shots: [
      {
        id: "web",
        label: { pt: "Web app", en: "Web app" },
        alt: {
          pt: "Página inicial do Nexio, com busca no catálogo e escolha da unidade",
          en: "Nexio home page, with catalog search and the unit picker",
        },
        src: {
          pt: "/projects/nexio-web-pt.webp",
          en: "/projects/nexio-web-en.webp",
        },
      },
      {
        id: "api",
        label: { pt: "Docs da API", en: "API docs" },
        alt: {
          pt: "Documentação da API do Nexio no Swagger",
          en: "Nexio API documentation in Swagger",
        },
        src: {
          pt: "/projects/nexio-api.webp",
          en: "/projects/nexio-api.webp",
        },
      },
    ],
  },
];
