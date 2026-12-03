"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const lines = siteConfig.hero.terminal.lines;

export function HeroTerminal() {
  const [typedLines, setTypedLines] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    let timeout: number | undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedLines(lines.map((line) => line.text));
      return;
    }

    const typeCharacter = (lineIndex: number, characterIndex: number) => {
      if (cancelled) return;
      const line = lines[lineIndex];
      if (!line) return;

      const nextCharacter = characterIndex + 1;
      setTypedLines((current) => {
        const next = [...current];
        next[lineIndex] = line.text.slice(0, nextCharacter);
        return next;
      });

      if (nextCharacter < line.text.length) {
        timeout = window.setTimeout(() => typeCharacter(lineIndex, nextCharacter), 24);
      } else {
        timeout = window.setTimeout(() => typeCharacter(lineIndex + 1, 0), 260);
      }
    };

    timeout = window.setTimeout(() => typeCharacter(0, 0), 350);

    return () => {
      cancelled = true;
      if (timeout !== undefined) window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      className="w-full max-w-md overflow-hidden rounded-2xl border border-surface-dark-border bg-surface-dark shadow-xl lg:ml-auto"
      role="img"
      aria-label="Terminal showing design approval, performance 100, and a live launch in Berlin"
    >
      <div className="flex items-center border-b border-surface-dark-border px-4 py-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-surface-dark-border" />
          <span className="size-2 rounded-full bg-surface-dark-border" />
          <span className="size-2 rounded-full bg-primary/70" />
        </div>
        <p className="mx-auto -translate-x-3 font-mono text-[11px] text-surface-dark-muted">
          {siteConfig.hero.terminal.title}
        </p>
      </div>
      <div aria-hidden="true" className="min-h-44 px-5 py-6 font-mono text-[13px] leading-7 sm:px-6 sm:text-sm">
        {typedLines.map((typedLine, index) => (
          <p
            key={lines[index]?.text ?? index}
            className={cn(
              "whitespace-pre-wrap",
              lines[index]?.kind === "success" ? "text-primary" : "text-surface-dark-foreground",
            )}
          >
            {typedLine}
          </p>
        ))}
        <span className="terminal-cursor text-primary">▋</span>
      </div>
    </div>
  );
}
