"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { useT } from "@/i18n/provider";
import { buttonVariants } from "@/components/ui/button";
import { ResumePreview } from "@/components/resume-preview";
import { Container } from "@/components/panel";

/** contorno preto sobre o bloco branco; no hover o botão fica preto. */
const onWhite =
  "text-background [--fill:var(--foreground)] [--line:var(--background)] hover:text-foreground hover:[--fill:var(--background)] hover:[--line:var(--background)]";

export function Contact() {
  const t = useT();
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-16 bg-foreground py-18 text-background selection:bg-primary selection:text-primary-foreground sm:py-32"
    >
      <Container>
        <h2
          id="contact-title"
          className="-ml-[0.02em] text-[clamp(3.25rem,10vw,8.75rem)] font-semibold leading-[0.92] tracking-[-0.06em]"
        >
          {t.contact.title}
        </h2>
        <p className="mt-7 max-w-[32em] text-xl font-medium leading-relaxed">
          {t.contact.description}
        </p>

        <div className="mt-9 flex flex-wrap gap-x-4 gap-y-3.5">
          <a
            href={`mailto:${site.email}`}
            className={buttonVariants({ size: "lg" })}
          >
            {site.email}
          </a>
          <button
            type="button"
            onClick={copy}
            aria-label={t.console.copyEmail}
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "size-[50px]",
              onWhite,
            )}
          >
            {copied ? <Check /> : <Copy />}
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? t.console.copied : ""}
          </span>
          <ResumePreview variant="outline" className={onWhite} />
          {[
            { href: site.linkedin, label: "LinkedIn" },
            { href: site.github, label: "GitHub" },
          ].map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), onWhite)}
            >
              {channel.label}
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
