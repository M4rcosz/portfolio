"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { useT } from "@/i18n/provider";
import { Logo } from "@/components/logo";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { LanguageToggle } from "@/components/language-toggle";
import { Container } from "@/components/panel";
import {
  CommandPalette,
  openPalette,
  useModKey,
  type ProjectLink,
} from "@/components/command-palette";

const SECTION_IDS = [
  "projects",
  "experience",
  "about",
  "skills",
  "contact",
] as const;

/** duração do colapso do menu mobile (precisa casar com o exit abaixo). */
const MOBILE_MENU_EXIT_MS = 250;

/** Seção atualmente no centro da viewport (scroll-spy). */
function useActiveSection() {
  // No topo (home/hero) começa sem item ativo: como "top" não é um link do
  // menu, nenhum traço aparece. O destaque só surge quando uma das seções
  // do menu cruza o centro da viewport.
  const [active, setActive] = React.useState<string>("top");

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    // observa o hero (#top) também, para o destaque sumir ao voltar ao topo
    ["top", ...SECTION_IDS].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar({ projects }: { projects: ProjectLink[] }) {
  const t = useT();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const active = useActiveSection();
  const mod = useModKey();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#projects", id: "projects", label: t.nav.projects },
    { href: "#experience", id: "experience", label: t.nav.experience },
    { href: "#about", id: "about", label: t.nav.about },
    { href: "#skills", id: "skills", label: t.nav.skills },
    { href: "#contact", id: "contact", label: t.nav.contact },
  ];

  const scrollToSection = React.useCallback((href: string) => {
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    // scrollIntoView respeita o scroll-mt-20 das seções
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", href);
  }, []);

  /**
   * Navegação programática no lugar da âncora nativa: no mobile, o scroll
   * suave nativo é cancelado pelo colapso animado do painel do menu — então
   * fechamos o menu primeiro e só depois rolamos até a seção.
   */
  const handleNavClick = React.useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      if (open) {
        setOpen(false);
        window.setTimeout(() => scrollToSection(href), MOBILE_MENU_EXIT_MS + 30);
      } else {
        scrollToSection(href);
      }
    },
    [open, scrollToSection],
  );

  const socials = [
    { href: site.github, label: "GitHub", icon: GithubIcon },
    { href: site.linkedin, label: "LinkedIn", icon: LinkedinIcon },
    { href: `mailto:${site.email}`, label: "Email", icon: Mail },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-border bg-background"
          : "border-b border-transparent",
      )}
    >
      <nav aria-label="Main">
        <Container className="flex h-17 items-center justify-between gap-4">
        {/* logo */}
        <a
          href="#top"
          aria-label={site.name}
          className="group relative flex min-h-11 items-center"
          onClick={(e) => handleNavClick(e, "#top")}
        >
          <Logo className="h-7 w-auto text-primary transition-colors duration-200 group-hover:text-foreground" />
        </a>

        {/* abas das seções: a ativa ganha um traço rubro que desliza */}
        <div className="hidden items-center gap-1 md:flex lg:gap-2">
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex min-h-11 items-center px-2.5 text-[0.9375rem] transition-colors duration-200",
                  isActive
                    ? "text-foreground"
                    : "text-foreground/80 hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-2.5 bottom-1.5 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        {/* lado direito */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="hidden h-11 cursor-pointer items-center gap-3 border border-border-strong px-3.5 text-[0.9375rem] text-foreground/85 transition-colors hover:border-foreground hover:text-foreground md:inline-flex"
          >
            {t.console.open}
            <kbd className="hidden font-mono text-[0.8125rem] text-muted-foreground lg:inline">
              {mod} K
            </kbd>
          </button>
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="relative grid size-11 place-items-center border border-border-strong text-foreground transition-colors hover:border-foreground/30 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="size-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="size-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
        </Container>
      </nav>

      {/* menu mobile animado */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: MOBILE_MENU_EXIT_MS / 1000, ease: "easeInOut" }}
            className="overflow-hidden border-b border-border bg-background md:hidden"
          >
            <motion.div
              className="flex flex-col gap-1 px-4 py-4"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
              }}
            >
              {links.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    show: { opacity: 1, x: 0 },
                  }}
                  aria-current={active === link.id ? "location" : undefined}
                  className={cn(
                    "px-4 py-3 text-base transition-colors",
                    active === link.id
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  {link.label}
                </motion.a>
              ))}

              {/* socials no rodapé do menu */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  show: { opacity: 1, x: 0 },
                }}
                className="mt-3 flex items-center gap-2 border-t border-border px-4 pt-4"
              >
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      social.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={social.label}
                    className="grid size-11 place-items-center border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                  >
                    <social.icon className="size-4" />
                  </a>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <CommandPalette projects={projects} />
    </header>
  );
}
