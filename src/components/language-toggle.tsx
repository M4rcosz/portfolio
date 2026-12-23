"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/provider";

/** Botão que mostra o outro idioma e troca para ele. */
export function LanguageToggle({ className }: { className?: string }) {
  const { lang, toggle, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggle}
      lang={lang === "pt" ? "en" : "pt-BR"}
      aria-label={t.console.switchLang}
      className={cn(
        "grid size-11 cursor-pointer place-items-center font-mono text-sm text-foreground transition-colors hover:bg-secondary",
        className,
      )}
    >
      {lang === "pt" ? "EN" : "PT"}
    </button>
  );
}
