import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-surface-dark-border bg-surface-dark text-surface-dark-muted">
      <div className="container-hemi py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-6">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1 font-display text-xl font-semibold tracking-tight text-surface-dark-foreground"
            >
              <span>{siteConfig.brand.fullName}</span>
              <span className="size-1.5 self-center rounded-full bg-primary" aria-hidden="true" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">{siteConfig.footer.description}</p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-medium tracking-normal text-surface-dark-foreground">
              Pages
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.footer.pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="transition-colors hover:text-surface-dark-foreground">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-medium tracking-normal text-surface-dark-foreground">
              Work
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.projects.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-surface-dark-foreground"
                  >
                    {project.shortName}
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-medium tracking-normal text-surface-dark-foreground">
              Contact
            </h2>
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="mt-4 inline-block text-sm transition-colors hover:text-surface-dark-foreground"
            >
              {siteConfig.brand.email}
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-surface-dark-border pt-6 text-sm">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.fullName} · {siteConfig.brand.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
