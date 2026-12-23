"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Copy,
  FileText,
  FolderGit2,
  Languages,
  Layers,
  Mail,
  Search,
  User,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { useMounted } from "@/lib/use-mounted";
import type { ProjectStatus } from "@/lib/projects";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Kbd } from "@/components/panel";
import { useLanguage } from "@/i18n/provider";

/** Eventos globais: qualquer botão da página pode abrir a paleta ou o CV. */
export const OPEN_PALETTE = "palette:open";
export const OPEN_RESUME = "resume:open";

export function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE));
}

/**
 * O mínimo que a navegação precisa de cada projeto. Vem do servidor por prop:
 * importar `projects` aqui levaria as URLs de repos privados para o bundle.
 */
export interface ProjectLink {
  slug: string;
  name: string;
  status: ProjectStatus;
}

interface Command {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: LucideIcon | typeof GithubIcon;
  run: () => void;
}

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

/** Atalho da plataforma: ⌘ no Mac, Ctrl no resto. */
const noop = () => () => {};
export function useModKey() {
  return React.useSyncExternalStore(
    noop,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl"),
    () => "Ctrl",
  );
}

/**
 * Paleta de comandos (⌘K / Ctrl+K): navega pelas seções, abre o CV, copia o
 * e-mail, abre as redes e troca o idioma. Teclado completo: setas, Enter, Esc.
 */
export function CommandPalette({ projects }: { projects: ProjectLink[] }) {
  const mounted = useMounted();
  const { lang, t, toggle } = useLanguage();
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const [toast, setToast] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listRef = React.useRef<HTMLUListElement>(null);
  const returnFocus = React.useRef<HTMLElement | null>(null);

  const commands = React.useMemo<Command[]>(() => {
    const go = t.console.sections;
    const act = t.console.actions;
    const links = t.console.links;
    return [
      { id: "projects", group: go, label: t.nav.projects, icon: FolderGit2, run: () => scrollTo("projects") },
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: go,
        label: p.name,
        hint: p.status === "live" ? t.console.live : t.console.building,
        icon: ArrowRight,
        run: () => scrollTo(p.slug),
      })),
      { id: "experience", group: go, label: t.nav.experience, icon: Briefcase, run: () => scrollTo("experience") },
      { id: "about", group: go, label: t.nav.about, icon: User, run: () => scrollTo("about") },
      { id: "skills", group: go, label: t.nav.skills, icon: Layers, run: () => scrollTo("skills") },
      { id: "contact", group: go, label: t.nav.contact, icon: Mail, run: () => scrollTo("contact") },
      { id: "cv", group: act, label: t.console.openCv, icon: FileText, run: () => window.dispatchEvent(new Event(OPEN_RESUME)) },
      {
        id: "copy",
        group: act,
        label: t.console.copyEmail,
        hint: site.email,
        icon: Copy,
        run: () => {
          void navigator.clipboard?.writeText(site.email).then(() => setToast(t.console.copied));
        },
      },
      { id: "mail", group: act, label: t.console.sendEmail, icon: Mail, run: () => (window.location.href = `mailto:${site.email}`) },
      { id: "lang", group: act, label: t.console.switchLang, hint: lang === "pt" ? "EN" : "PT", icon: Languages, run: toggle },
      { id: "gh", group: links, label: "GitHub", hint: "github.com/M4rcosz", icon: GithubIcon, run: () => window.open(site.github, "_blank", "noopener,noreferrer") },
      { id: "li", group: links, label: "LinkedIn", icon: LinkedinIcon, run: () => window.open(site.linkedin, "_blank", "noopener,noreferrer") },
    ];
  }, [t, lang, toggle, projects]);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  const close = React.useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  // ao fechar, devolve o foco a quem abriu a paleta
  React.useEffect(() => {
    if (open) return;
    const el = returnFocus.current;
    returnFocus.current = null;
    el?.focus?.();
  }, [open]);

  const run = React.useCallback(
    (cmd: Command) => {
      close();
      // deixa a paleta sair antes de rolar/abrir o painel
      window.setTimeout(cmd.run, 60);
    },
    [close],
  );

  // atalho global + evento de abertura
  React.useEffect(() => {
    const show = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => {
          if (!v) returnFocus.current = document.activeElement as HTMLElement | null;
          return !v;
        });
      }
    };
    window.addEventListener(OPEN_PALETTE, show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_PALETTE, show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // foco no campo + trava de scroll enquanto aberta
  React.useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // mantém o item ativo visível
  React.useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  React.useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = results[active];
      if (cmd) run(cmd);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      // mantém o foco no campo (único controle focável do diálogo)
      e.preventDefault();
    }
  };

  if (!mounted) return null;

  let lastGroup = "";

  return createPortal(
    <>
      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]">
            <motion.div
              className="absolute inset-0 bg-background/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={close}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t.console.open}
              className="relative w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)]"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 border-b border-border px-4">
                <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder={t.console.placeholder}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="palette-list"
                  aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
                  aria-autocomplete="list"
                  className="palette-input h-13 w-full bg-transparent py-4 text-[0.95rem] text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <Kbd>Esc</Kbd>
              </div>

              <ul
                id="palette-list"
                ref={listRef}
                role="listbox"
                aria-label={t.console.open}
                className="max-h-[min(24rem,55vh)] overflow-y-auto p-2"
              >
                {results.length === 0 ? (
                  <li className="px-3 py-8 text-center text-sm text-muted-foreground">
                    {t.console.noResults} “{query}”
                  </li>
                ) : (
                  results.map((cmd, i) => {
                    const header = cmd.group !== lastGroup ? cmd.group : null;
                    lastGroup = cmd.group;
                    const Icon = cmd.icon;
                    const isActive = i === active;
                    return (
                      <React.Fragment key={cmd.id}>
                        {header ? (
                          <li
                            role="presentation"
                            className="px-3 pb-1.5 pt-3 text-xs font-medium text-muted-foreground first:pt-1"
                          >
                            {header}
                          </li>
                        ) : null}
                        <li
                          id={`cmd-${cmd.id}`}
                          role="option"
                          aria-selected={isActive}
                          data-index={i}
                          onMouseMove={() => setActive(i)}
                          onClick={() => run(cmd)}
                          className={cn(
                            "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                            isActive
                              ? "bg-secondary text-foreground"
                              : "text-foreground/85",
                          )}
                        >
                          <Icon
                            aria-hidden
                            className={cn(
                              "size-4 shrink-0",
                              isActive ? "text-primary" : "text-muted-foreground",
                            )}
                          />
                          <span className="flex-1 truncate">{cmd.label}</span>
                          {cmd.hint ? (
                            <span className="truncate font-mono text-xs text-muted-foreground">
                              {cmd.hint}
                            </span>
                          ) : null}
                        </li>
                      </React.Fragment>
                    );
                  })
                )}
              </ul>

              <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd>
                  {t.console.navigate}
                </span>
                <span className="flex items-center gap-1.5">
                  <Kbd>↵</Kbd>
                  {t.console.select}
                </span>
                <span className="ml-auto flex items-center gap-1.5">
                  <Kbd>Esc</Kbd>
                  {t.console.close}
                </span>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* confirmação curta (ex.: e-mail copiado) */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4">
        <AnimatePresence>
          {toast ? (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="rounded-lg border border-border bg-card px-4 py-2.5 text-sm"
            >
              {toast}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </>,
    document.body,
  );
}
