/**
 * All editable site content lives here: contact email, projects, services, copy.
 */

export interface ProjectItem {
  id: string;
  name: string;
  shortName: string;
  description: string;
  tags: readonly string[];
  url: string;
  domainLabel: string;
  /** Optional screenshot path (e.g. "/work/marktwert.png" in /public). Replaces the abstract preview. */
  image?: string;
  previewTheme: "marketplace" | "community";
}

export type ServiceId = "websites" | "webapps" | "ai" | "consulting" | "ecommerce" | "brand";

export interface ServiceItem {
  id: ServiceId;
  title: string;
  description: string;
  bullets: readonly string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export type ReasonId = "speed" | "communication" | "performance" | "partnership";

export interface ReasonItem {
  id: ReasonId;
  title: string;
  description: string;
}

const projects: ProjectItem[] = [
  {
    id: "marktwert",
    name: "Marktwert",
    shortName: "Marktwert",
    description:
      "A European marketplace for buying and selling small and mid-sized businesses, with AI-powered valuations.",
    tags: ["Web app", "Product design", "AI"],
    url: "https://marktwert.app",
    domainLabel: "marktwert.app",
    previewTheme: "marketplace",
  },
  {
    id: "connection-life-church",
    name: "Connection Life Church Berlin",
    shortName: "CLC Berlin",
    description: "A warm, welcoming website for a growing church community in Berlin.",
    tags: ["Website", "Design", "Content"],
    url: "https://clcberlin.de",
    domainLabel: "clcberlin.de",
    previewTheme: "community",
  },
];

const services: ServiceItem[] = [
  {
    id: "websites",
    title: "Websites",
    description: "Fast, distinctive websites that turn attention into action.",
    bullets: ["Custom design & development", "Mobile-first and accessible", "Easy content editing"],
  },
  {
    id: "webapps",
    title: "Web apps & platforms",
    description: "Reliable digital products, from first release to scale.",
    bullets: ["Dashboards & customer portals", "Secure accounts & payments", "API & systems integrations"],
  },
  {
    id: "ai",
    title: "AI & automation",
    description: "Practical AI that saves time and improves workflows.",
    bullets: ["AI assistants & search", "Workflow automation", "Data & content processing"],
  },
  {
    id: "consulting",
    title: "Technology consulting",
    description: "Clear technical decisions without the jargon.",
    bullets: ["Technology & architecture audits", "Product roadmaps", "Build, buy & integrate advice"],
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    description: "Online stores designed to convert and easy to run.",
    bullets: ["Storefront design & build", "Payments & subscriptions", "Analytics & optimisation"],
  },
  {
    id: "brand",
    title: "Brand, SEO & Google presence",
    description: "A coherent digital presence that helps customers find you.",
    bullets: ["Visual identity & messaging", "Technical & local SEO", "Google Business optimisation"],
  },
];

const process: ProcessStep[] = [
  { number: "01", title: "Talk", description: "We learn your goals in a free call." },
  { number: "02", title: "Build", description: "We design and develop, sharing progress weekly." },
  { number: "03", title: "Launch", description: "We go live and stay on hand to support you." },
];

const reasons: ReasonItem[] = [
  {
    id: "speed",
    title: "Senior quality, startup speed",
    description: "Direct access to experienced designers and engineers, without agency layers.",
  },
  {
    id: "communication",
    title: "Plain-language communication",
    description: "Clear recommendations, honest trade-offs and no unnecessary jargon.",
  },
  {
    id: "performance",
    title: "Built for performance & SEO",
    description: "Fast, accessible and search-ready from the first release.",
  },
  {
    id: "partnership",
    title: "Long-term partner after launch",
    description: "Ongoing improvements, support and technical guidance as you grow.",
  },
];

export const siteConfig = {
  brand: {
    shortName: "Hemi",
    fullName: "Hemi Technologies",
    location: "Berlin",
    email: "hello@hemitechnologies.de",
    siteUrl: "https://www.hemitechnologies.de",
    copyrightYear: 2026,
  },
  seo: {
    title: "Hemi Technologies | Web Design, Development & Technology Consulting",
    description:
      "Hemi Technologies is a Berlin digital studio and technology consultancy designing and building websites, web apps and digital products.",
  },
  nav: {
    links: [
      { label: "Work", href: "/#work" },
      { label: "Services", href: "/#services" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/#contact" },
    ],
    ctaLabel: "Start a project",
  },
  hero: {
    eyebrow: "Berlin · Digital studio & technology consultancy",
    headline: "We build digital products that work as hard as you do.",
    subline:
      "Hemi Technologies designs, builds and grows websites, web apps and digital products, and helps businesses make smart technology decisions.",
    primaryCta: "Start a project",
    secondaryCta: "See our work",
    terminal: {
      title: "hemi — deploy",
      lines: [
        { text: "$ hemi deploy --client=you", kind: "command" },
        { text: "✓ design approved", kind: "success" },
        { text: "✓ performance 100", kind: "success" },
        { text: "✓ live in Berlin", kind: "success" },
      ],
    },
  },
  sections: {
    work: { eyebrow: "// 01: Selected work", title: "Selected work" },
    services: { eyebrow: "// 02: Services", title: "Digital expertise, end to end." },
    process: {
      eyebrow: "// 03: Process",
      title: "How we work",
      description: "A simple, transparent process with visible progress at every step.",
    },
    stack: {
      eyebrow: "// 04: Stack",
      title: "Modern tools. Thoughtfully chosen.",
      description: "Proven technology, selected around your product, not around trends.",
    },
    why: {
      eyebrow: "// 05: Why Hemi Technologies",
      title: "Small studio. Serious technology.",
      description: "Senior thinking and careful execution, without the agency overhead.",
    },
  },
  projects,
  services,
  process,
  techStack: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Supabase",
    "Stripe",
    "Tailwind CSS",
    "Vercel",
    "Cloudflare",
    "OpenAI",
    "Figma",
  ],
  reasons,
  about: {
    seo: {
      title: "About | Hemi Technologies",
      description:
        "Meet Hemi Technologies, a Berlin-based digital studio and technology consultancy for ambitious businesses.",
    },
    hero: {
      eyebrow: "// About Hemi Technologies",
      headline: "Technology partner for ambitious businesses.",
      intro:
        "Hemi Technologies is a Berlin-based digital studio and technology consultancy. We design, build and grow websites, web apps and digital products, and help businesses make smart technology decisions.",
    },
    mission: {
      eyebrow: "// Our mission",
      title: "Make great technology accessible to growing businesses.",
      description:
        "Clear, honest, and built to last. We make the complex simple, so you can move forward with confidence.",
    },
    values: {
      eyebrow: "// What we believe",
      title: "Principles behind every decision.",
      items: [
        {
          title: "Clarity over jargon",
          description: "You always know what we’re doing, why it matters and what comes next.",
        },
        {
          title: "Craft in every detail",
          description: "Thoughtful design, clean engineering and careful quality in every release.",
        },
        {
          title: "Speed with substance",
          description: "We move quickly without cutting corners or building throwaway work.",
        },
        {
          title: "Partnership, not projects",
          description: "We stay invested in your outcomes long after launch day.",
        },
      ],
    },
    process: {
      eyebrow: "// How we work with you",
      title: "A clear path from idea to impact.",
      description: "One senior team, open communication and visible progress from start to finish.",
    },
    cta: {
      eyebrow: "// Start a conversation",
      headline: "Let’s make your next move a smart one.",
      description: "Tell us what you’re working on. We’ll help you find the clearest way forward.",
      button: "Start a project",
    },
  },
  contact: {
    eyebrow: "// 06: Contact",
    headline: "Have a project in mind?",
    subline: "Tell us about it. We reply within 24 hours.",
  },
  footer: {
    description: "Websites, web apps and technology consulting for ambitious businesses.",
    pages: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
    ],
  },
};
