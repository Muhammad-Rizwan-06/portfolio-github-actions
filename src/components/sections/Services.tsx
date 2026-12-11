import { Link } from "react-router-dom";
import { Code2, Briefcase, Plug, Cloud, Database, Wrench, ArrowRight, MessageCircle, Sparkles, LucideIcon } from "lucide-react";
import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";
import MagneticButton from "../ui/MagneticButton";
import { Reveal, RevealItem } from "../ui/Reveal";

const WA_NUMBER = "923061787775";

interface Service {
  title: string;
  icon: LucideIcon;
  description: string;
  what: string[];
  featured?: boolean;
}

const services: Service[] = [
  {
    title: "AI Integration",
    icon: Sparkles,
    description:
      "Add practical AI to your product: assistants that answer your customers, pipelines that process documents and data, and workflows that remove repetitive manual work.",
    what: ["LLM chat assistants", "Document & data processing", "AI workflow automation", "MCP integrations"],
    featured: true,
  },
  {
    title: "Full Stack Web Development",
    icon: Code2,
    description: "Modern, high-performance web applications designed to scale with your business.",
    what: ["Custom web apps", "Business websites", "Admin dashboards", "Customer portals"],
  },
  {
    title: "Custom Business Software",
    icon: Briefcase,
    description: "Replace spreadsheets and manual processes with software built around your team's workflows.",
    what: ["CRM & ERP", "Inventory", "Finance & invoicing", "Role-based access"],
  },
  {
    title: "APIs & Integrations",
    icon: Plug,
    description: "Secure, well-documented APIs that connect your product to payment gateways, email, cloud services and third-party tools.",
    what: ["REST APIs", "Payment gateways", "Email & notifications", "Third-party services"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    description: "Deploy on AWS, automate releases and run reliable infrastructure without the operational overhead.",
    what: ["AWS deployment", "Docker", "CI/CD pipelines", "Domains & SSL"],
  },
  {
    title: "Database Design",
    icon: Database,
    description: "Data models that remain fast and reliable as your users and data grow.",
    what: ["MongoDB · MySQL · DynamoDB", "Query optimization", "Data modeling", "Migrations"],
  },
  {
    title: "Maintenance & Support",
    icon: Wrench,
    description: "Ongoing support to keep your application secure, performant and evolving after launch.",
    what: ["Bug fixes", "Performance tuning", "New features", "Monitoring & updates"],
  },
];

const process = [
  { step: "Discover", text: "We define goals, users and constraints, then agree on a clear scope and estimate." },
  { step: "Design", text: "Architecture, data model and user flows are agreed before development begins." },
  { step: "Build", text: "Regular demos on a staging environment, so progress is always visible." },
  { step: "Launch & support", text: "Production deployment, handover documentation and ongoing support as required." },
];

const waLink = (service?: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    service ? `Hi Rizwan, I'm interested in your ${service} service.` : "Hi Rizwan, I have a project in mind."
  )}`;

const Services = () => {
  return (
    <div className="pt-16">
      <SectionWrapper id="services">
        <SectionHeading
          eyebrow="Services"
          title="How I can"
          highlight="help you"
          subtitle="Whether you have an early idea or a detailed specification, I can help you design, build and maintain it."
        />

        <Reveal stagger={0.07} className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, icon: Icon, description, what, featured }, i) => (
            <RevealItem key={title} className={featured ? "md:col-span-2 lg:col-span-3" : ""}>
              <SpotlightCard
                className={`group h-full p-6 sm:p-7 ${featured ? "border-primary/40 bg-gradient-to-br from-primary/10 to-transparent" : ""}`}
                tilt={featured ? 1 : 4}
              >
                <div className="flex h-full flex-col">
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon size={22} />
                    </div>
                    <span className="font-display text-3xl font-bold text-border transition-colors group-hover:text-primary/30">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground mb-5">{description}</p>
                  <ul className="mb-6 flex flex-wrap gap-1.5">
                    {what.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] text-primary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    Discuss this service
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </SpotlightCard>
            </RevealItem>
          ))}
        </Reveal>
      </SectionWrapper>

      {/* Process */}
      <SectionWrapper id="process" className="!pt-0">
        <SectionHeading eyebrow="Process" title="How I" highlight="deliver projects" />
        <Reveal stagger={0.1} as="ul" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(({ step, text }, i) => (
            <RevealItem as="li" key={step} className="relative">
              <div className="glass-card h-full p-6">
                <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full gradient-bg font-display text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="font-display font-semibold mb-2">{step}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-muted-foreground">Not sure which service fits your needs? Let's discuss your project.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <MagneticButton href={waLink()} external>
              <MessageCircle size={18} /> Chat on WhatsApp
            </MagneticButton>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/40 px-7 py-3 text-sm sm:text-base font-semibold transition-colors hover:border-primary/50 hover:text-primary"
            >
              Send a message <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </SectionWrapper>
    </div>
  );
};

export default Services;
