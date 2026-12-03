import {
  AppWindow,
  Bot,
  Check,
  Compass,
  Gauge,
  Globe,
  Handshake,
  MessagesSquare,
  Search,
  ShoppingBag,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { HeroTerminal } from "@/components/HeroTerminal";
import { ProcessList } from "@/components/ProcessList";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig, type ReasonId, type ServiceId } from "@/config/site";

const serviceIcons: Record<ServiceId, LucideIcon> = {
  websites: Globe,
  webapps: AppWindow,
  ai: Bot,
  consulting: Compass,
  ecommerce: ShoppingBag,
  brand: Search,
};

const reasonIcons: Record<ReasonId, LucideIcon> = {
  speed: Zap,
  communication: MessagesSquare,
  performance: Gauge,
  partnership: Handshake,
};

export default function HomePage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden pt-16 pb-24 sm:pt-20 md:pt-28 md:pb-32">
        <div className="hero-grid absolute inset-0 -z-20" aria-hidden="true" />
        <div
          className="absolute top-0 right-[-10%] -z-10 size-[28rem] rounded-full bg-primary/15 blur-[110px]"
          aria-hidden="true"
        />
        <div className="container-hemi grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-wide text-muted-foreground">
              {siteConfig.hero.eyebrow}
            </p>
            <h1 className="mt-6 max-w-3xl text-5xl leading-[1.03] text-foreground sm:text-6xl md:text-7xl">
              {siteConfig.hero.headline}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {siteConfig.hero.subline}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {siteConfig.hero.primaryCta}
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center rounded-full border border-border bg-background/60 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:border-foreground/30 hover:bg-secondary/60"
              >
                {siteConfig.hero.secondaryCta}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroTerminal />
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-20 border-t border-border/70 py-24 md:py-32">
        <div className="container-hemi">
          <Reveal>
            <SectionHeading {...siteConfig.sections.work} />
          </Reveal>
          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-10">
            {siteConfig.projects.map((project, index) => (
              <Reveal key={project.id} delayMs={index * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-20 border-t border-border/70 bg-secondary/30 py-24 md:py-32">
        <div className="container-hemi">
          <Reveal>
            <SectionHeading {...siteConfig.sections.services} />
          </Reveal>
          <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((service, index) => {
              const Icon = serviceIcons[service.id];
              return (
                <Reveal key={service.id} delayMs={(index % 3) * 70} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6 transition-colors duration-300 hover:border-primary/30 sm:p-7">
                    <div className="flex size-10 items-center justify-center rounded-xl border border-border bg-background">
                      <Icon className="size-5 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 text-xl leading-snug text-foreground">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                    <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-5">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm text-foreground/80">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 py-24 md:py-32">
        <div className="container-hemi">
          <Reveal>
            <SectionHeading {...siteConfig.sections.process} />
          </Reveal>
          <ProcessList steps={siteConfig.process} />
        </div>
      </section>

      <section className="border-t border-border/70 py-24 md:py-28">
        <div className="container-hemi">
          <Reveal>
            <SectionHeading {...siteConfig.sections.stack} />
          </Reveal>
          <Reveal delayMs={80}>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {siteConfig.techStack.map((technology) => (
                <li
                  key={technology}
                  className="flex items-center justify-center gap-2 rounded-xl border border-border/80 bg-card px-3 py-3.5 text-center font-mono text-xs text-foreground/80 transition-colors hover:border-primary/30 hover:text-foreground"
                >
                  <span className="size-1 rounded-full bg-primary/60" aria-hidden="true" />
                  {technology}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border/70 bg-secondary/30 py-24 md:py-32">
        <div className="container-hemi">
          <Reveal>
            <SectionHeading {...siteConfig.sections.why} />
          </Reveal>
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 md:mt-16">
            {siteConfig.reasons.map((reason, index) => {
              const Icon = reasonIcons[reason.id];
              return (
                <Reveal key={reason.id} delayMs={(index % 2) * 70}>
                  <article className="border-t border-border pt-6">
                    <Icon className="size-5 text-primary" aria-hidden="true" />
                    <h3 className="mt-5 text-xl text-foreground">{reason.title}</h3>
                    <p className="mt-2.5 max-w-md text-base leading-relaxed text-muted-foreground">
                      {reason.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
