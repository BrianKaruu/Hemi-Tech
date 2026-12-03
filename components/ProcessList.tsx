import { Reveal } from "@/components/Reveal";
import type { ProcessStep } from "@/config/site";

export function ProcessList({ steps }: { steps: readonly ProcessStep[] }) {
  return (
    <ol className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-12">
      {steps.map((step, index) => (
        <Reveal as="li" key={step.number} delayMs={index * 70} className="border-t border-border pt-6">
          <span className="font-mono text-xs font-medium text-primary">{step.number}</span>
          <h3 className="mt-4 text-xl text-foreground">{step.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">{step.description}</p>
        </Reveal>
      ))}
    </ol>
  );
}
