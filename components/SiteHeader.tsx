"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-200",
        scrolled || open
          ? "border-b border-border/80 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-background/0",
      )}
    >
      <nav
        aria-label="Primary"
        className="container-hemi flex h-16 items-center justify-between gap-3 sm:h-18 sm:gap-4"
      >
        <Link
          href="/"
          className="inline-flex shrink-0 items-baseline gap-1 font-display text-base font-semibold tracking-tight text-foreground sm:text-xl"
          aria-label="Hemi Technologies home"
        >
          <span>{siteConfig.brand.fullName}</span>
          <span className="size-1.5 shrink-0 self-center rounded-full bg-primary" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-2 sm:gap-8">
          <ul className="hidden items-center gap-7 md:flex">
            {siteConfig.nav.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm transition-colors hover:text-foreground",
                    pathname === link.href ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-foreground px-3 py-2 text-xs font-medium text-background transition-opacity hover:opacity-85 sm:px-4 sm:text-sm"
          >
            {siteConfig.nav.ctaLabel}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <ul id="mobile-nav" className="container-hemi flex flex-col pb-4 md:hidden">
          {siteConfig.nav.links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-t border-border/70 py-3.5 text-base text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
