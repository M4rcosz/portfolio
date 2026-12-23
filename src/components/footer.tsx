"use client";

import { site } from "@/lib/site";
import { Container } from "@/components/panel";
import { useModKey } from "@/components/command-palette";
import { useT } from "@/i18n/provider";

export function Footer() {
  const t = useT();
  const mod = useModKey();

  return (
    <footer>
      <Container className="flex flex-wrap justify-between gap-x-6 gap-y-2.5 py-7 text-[0.9375rem] text-muted-foreground">
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {site.name}, @{site.handle}
        </p>
        <p>
          {t.footer.builtWith}{" "}
          <span className="hidden md:inline">
            {t.footer.navigate.replace("{key}", mod)}
          </span>
        </p>
      </Container>
    </footer>
  );
}
