import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Largura e respiro laterais padrão da página. */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[80rem] px-5 sm:px-10", className)}>
      {children}
    </div>
  );
}

/** Seção da página: linha no topo, respiro vertical e título com "/". */
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-16 border-t border-border py-16 sm:py-24"
    >
      <Container>
        <h2
          id={`${id}-title`}
          className="text-[clamp(2.125rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
        >
          <span aria-hidden className="font-mono font-medium text-primary">
            /
          </span>
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}

/** Estado do projeto: quadrado rubro cheio = no ar; vazado = em construção. */
export function StatusMark({ live, label }: { live: boolean; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden
        className={cn(
          "size-2",
          live ? "bg-primary" : "border-[1.5px] border-muted-foreground",
        )}
      />
      {label}
    </span>
  );
}

/** Tecla de atalho. */
export function Kbd({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <kbd
      className={cn(
        "inline-grid h-5 min-w-5 place-items-center border border-border bg-secondary px-1 font-mono text-[11px] font-medium text-muted-foreground",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

/** Link de texto com sublinhado rubro. */
export const textLink =
  "inline-flex min-h-11 items-center font-medium text-foreground underline decoration-primary underline-offset-[6px] transition-colors hover:decoration-foreground";
