import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProcessList } from "@/components/ProcessList";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

const { about } = siteConfig;

export const metadata: Metadata = {
  title: about.seo.title,
  description: about.seo.description,
  alternates: { canonical: "/about" },
  openGraph: { title: about.seo.title, description: about.seo.description, url: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden py-24 md:py-36">
        <div className="hero-grid absolute inset-0 -z-20" aria-hidden="true" />
        <div
          className="absolute top-0 right-[-12%] -z-10 size-96 rounded-full bg-primary/12 blur-[110px]"
          aria-hidden="true"
        />
        <div className="container-hemi">
          <p className="font-mono text-xs font-medium tracking-wide text-primary">{about.hero.eyebrow}</p>
          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.04] text-foreground sm:text-6xl md:text-7xl">
            {about.hero.headline}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {about.hero.intro}
          </p>
        </div>
      </section>

      <section className="border-y border-border/70 bg-secondary/30 py-20 md:py-28">
        <div className="container-hemi grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium tracking-wide text-primary">{about.mission.eyebrow}</p>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="max-w-3xl text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
                {about.mission.title}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {about.mission.description}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-hemi">
          <Reveal>
            <SectionHeading eyebrow={about.values.eyebrow} title={about.values.title} />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16">
            {about.values.items.map((value, index) => (
              <Reveal key={value.title} delayMs={(index % 2) * 70} className="h-full">
                <article className="h-full rounded-2xl border border-border/80 bg-card p-6 sm:p-8">
                  <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 text-2xl text-foreground">{value.title}</h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/70 bg-secondary/30 py-24 md:py-32">
        <div className="container-hemi">
          <Reveal>
            <SectionHeading {...about.process} />
          </Reveal>
          <ProcessList steps={siteConfig.process} />
        </div>
      </section>

      <section className="bg-surface-dark py-24 text-surface-dark-foreground md:py-32">
        <div className="container-hemi">
          <Reveal>
            <p className="font-mono text-xs font-medium tracking-wide text-primary">{about.cta.eyebrow}</p>
            <div className="mt-5 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <h2 className="max-w-3xl text-4xl leading-[1.06] sm:text-5xl md:text-6xl">{about.cta.headline}</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-surface-dark-muted">
                  {about.cta.description}
                </p>
              </div>
              <Link
                href="/#contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {about.cta.button}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
