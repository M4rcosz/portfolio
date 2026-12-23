# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: tech recruiters and engineering managers hiring for backend (or backend-leaning fullstack) roles. They arrive from a CV, LinkedIn or a job application, skim for one to two minutes, and decide whether Marcos is worth an interview. They are not necessarily engineers themselves (recruiters), but the engineering manager who reads after them is.

## Product Purpose

A personal, single-page portfolio for Marcos (handle `m4rcosz`, site `m4rcosz.com`), a backend developer open to opportunities. Success: a hiring visitor leaves convinced he ships real backend systems end to end and thinks like an engineer about them, and then contacts him or opens his CV.

## Positioning

Projects first, depth second. The proof is shipped work, not a skills list:

- **Nexio**: a multi-unit restaurant ordering platform (API + web) he built and shipped alone, live on Vercel, with more than 1,900 automated tests, Clean Architecture and DDD across 9 bounded contexts.
- **zNuvo**: an event-driven, multi-tenant omnichannel support SaaS in development (NestJS, Go, NATS JetStream, PostgreSQL Row-Level Security); private repo, code on request.

Engineering depth (idempotency, concurrency, money as decimals, webhooks as source of truth, tenant isolation) shows through how each project is described, not as a separate claim.

## Operating Context

- Visitors land on `/` (Portuguese) or `/en` (English), detected from cookie and `Accept-Language`.
- Each project shows live GitHub stats (version, commit count, start date) fetched server-side with a 1h cache; private repos are read with a token and never linked.
- Nexio has a live demo and screenshots per language (its security headers block embedding); the CV is a per-language PDF in `/public`.
- Current role: Support Analyst at cVortex (Feb 2026 to present), building automations and LLM integrations.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion, lucide-react; pnpm. Deployed from `main`.
- **Must keep:** PT/EN bilingual routing (`/` and `/en`) with a language toggle, and live GitHub stats per project.
- **Optional (may be redesigned or dropped):** the hero status panel, the `Mz` monogram logo, the in-page CV viewer (the CV itself must stay reachable).
- Content lives in `src/i18n/dictionaries/{pt,en}.ts`, `src/lib/projects.ts`, `src/lib/experience.ts`, `src/lib/skills.ts`, `src/lib/site.ts`.

## Brand Commitments

- **Colors are binding: black, white and red only** (rubro-negro, plus the neutral greys in the tokens). Near-black ground `#0A0A0B`, red `#E11D2A`, hover red `#DC2626`, light text `#F5F5F5`. Dark ground is the identity, not a theme option; the contact block is the single white section.
- Name presented as "Marcos", role "Backend Developer" / "Desenvolvedor Backend".

## Evidence on Hand

- Real projects and descriptions in `src/lib/projects.ts`; real experience in `src/lib/experience.ts`.
- Real metrics: 1,846 unit + 97 e2e tests on Nexio, live commit counts and versions from GitHub, ~20 hours a week saved by automations at cVortex.
- CVs: `public/marcos-cv.pdf`, `public/marcos-cv-en.pdf`.
- No testimonials, no client logos, no photos of Marcos: none may be invented.

## Product Principles

1. Shipped work is the headline; everything else supports it.
2. Every claim is something a hiring manager could verify (live demo, GitHub stats, test counts).
3. Readable in two minutes by a recruiter, rewarding for an engineer who keeps reading.
4. Both languages are first-class; no copy exists in only one.
