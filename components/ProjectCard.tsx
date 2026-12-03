import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/config/site";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="block overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all duration-300 group-hover:-translate-y-1 group-hover:border-foreground/20 group-hover:shadow-md"
      >
        <div className="flex items-center gap-2 border-b border-border/80 bg-secondary/60 px-4 py-3">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="ml-2 truncate rounded-md bg-background/80 px-2.5 py-0.5 text-xs text-muted-foreground">
            {project.domainLabel}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt=""
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <div
              className={cn(
                "relative flex h-full w-full items-center justify-center p-8 transition-transform duration-500 group-hover:scale-[1.02]",
                project.previewTheme === "marketplace"
                  ? "bg-[radial-gradient(circle_at_20%_20%,oklch(0.55_0.24_265/0.16),transparent_55%),radial-gradient(circle_at_85%_80%,oklch(0.62_0.16_240/0.14),transparent_50%),linear-gradient(135deg,oklch(0.97_0.006_255),oklch(0.94_0.014_265))]"
                  : "bg-[radial-gradient(circle_at_25%_25%,oklch(0.78_0.11_65/0.24),transparent_55%),radial-gradient(circle_at_80%_75%,oklch(0.55_0.24_265/0.1),transparent_55%),linear-gradient(135deg,oklch(0.975_0.01_85),oklch(0.94_0.018_70))]",
              )}
            >
              <div className="w-full max-w-[340px] space-y-3 rounded-xl border border-foreground/8 bg-background/85 p-5 shadow-sm backdrop-blur-xs">
                <div className="flex items-center justify-between">
                  <span className="h-2.5 w-20 rounded-full bg-foreground/80" />
                  <span className="h-2 w-10 rounded-full bg-primary/70" />
                </div>
                <div className="space-y-2 pt-1">
                  <div className="h-2 w-full rounded-full bg-foreground/12" />
                  <div className="h-2 w-3/4 rounded-full bg-foreground/10" />
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="h-12 rounded-lg bg-foreground/6" />
                  <div className="h-12 rounded-lg bg-foreground/6" />
                  <div className="h-12 rounded-lg bg-primary/12" />
                </div>
              </div>
            </div>
          )}
        </div>
      </a>

      <div className="mt-6 flex flex-1 flex-col justify-between gap-4">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-2xl text-foreground">{project.name}</h3>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.name} site`}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              Visit site
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">{project.description}</p>
        </div>

        <p className="text-xs font-medium tracking-wide text-muted-foreground">{project.tags.join(" · ")}</p>
      </div>
    </article>
  );
}
