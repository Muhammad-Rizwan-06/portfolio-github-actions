import { Github, Lock, ArrowUpRight, Globe, Sparkles } from "lucide-react";
import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";
import { Reveal, RevealItem } from "../ui/Reveal";

interface Project {
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  image: string;
  /** Public source code */
  link?: string;
  /** Live production URL */
  live?: string;
  featured?: boolean;
  /** Shows an "AI-powered" badge */
  ai?: boolean;
}

const projects: Project[] = [
  {
    title: "HiDoctor",
    tagline: "Healthcare marketplace with an AI booking assistant",
    description:
      "Platform to book clinic visits and video consultations with PMDC-verified doctors, and find hospitals, labs and pharmacies by city. Its AI assistant handles the full patient journey in conversation: finding the right doctor, checking availability, and booking, cancelling or rescheduling appointments.",
    stack: ["React", "Node.js", "Express", "LLM Tool Calling", "AI Assistant", "Video Consultations"],
    image: "/hidoctor.pk-with-AI-Assistant.png",
    live: "https://hidoctor.pk",
    featured: true,
    ai: true,
  },
  {
    title: "Builtrly CRM",
    tagline: "Cloud-based CRM for roofing businesses",
    description:
      "Replaced paper-based workflows with a single platform for contracts, inspections, work orders, invoicing and user management, running fully serverless on AWS.",
    stack: ["AWS Lambda", "API Gateway", "DynamoDB", "React", "TypeScript", "S3", "CloudFront"],
    image: "/builtrly.png",
    live: "https://app.builtrly.com",
    featured: true,
  },
  {
    title: "Business Management System (BMS)",
    tagline: "Multi-tenant SaaS for growing businesses",
    description:
      "Multi-tenant platform that gives each company an isolated workspace for inventory, invoicing, quotations, ledger, day book, expenses, investments and projects, with real-time revenue and profit dashboards. Processes sales worth crores of rupees in production.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Multi-tenant", "RBAC"],
    image: "/bms-multi-tenant.png",
    live: "https://bms.solutionnex.com",
  },
  {
    title: "Tournament Platform",
    tagline: "Tournaments with AI result processing",
    description:
      "Tournament management with configurable brackets, player registration, AI-powered result processing and automated prize distribution.",
    stack: ["Django", "MySQL", "Tailwind", "Gemini AI"],
    image: "/tournaments.png",
    ai: true,
    live: "https://ninjutsuetm.com",
  },
  {
    title: "HLPS Clinic Booking Platform",
    tagline: "Appointments for a mental health clinic",
    description:
      "Appointment platform for Happy Life Psychological Services. Patients filter specialists by type, concern, age group and language, review verified credentials, fees and live availability, and book in-clinic or video sessions. Includes dedicated admin, patient and specialist dashboards and an AI assistant.",
    stack: ["React", "Node.js", "Express", "REST APIs", "RBAC", "AI Assistant"],
    image: "/hlps-booking-website-with-admin-patient-and-specialists-dashboards-AI-Assistent.png",
    live: "https://app.hlps.pk",
    ai: true,
    featured: true,
  },
  {
    title: "Haan Digital Invitations",
    tagline: "Animated wedding invitations and save-the-dates",
    description:
      "Platform for animated digital wedding invitations. Customers browse a curated design collection, purchase with a one-time payment and manage their invitations through a client portal. Rated 4.9/5 across 1,500+ celebrations.",
    stack: ["React", "Node.js", "Express", "Animations", "Payments"],
    image: "/haan.pk.png",
    live: "https://haan.pk",
    featured: true,
  },
  {
    title: "SmartPay FMS",
    tagline: "Fee management for institutions",
    description:
      "Semester and annual fee structures, bulk rollover, challan verification and real-time dashboards built on MongoDB aggregation.",
    stack: ["React", "Node.js", "MongoDB", "RBAC"],
    image: "/feeSystem.png",
    link: "https://github.com/Muhammad-Rizwan-06/fee-management-system",
  },
  {
    title: "Engineers Blog",
    tagline: "Full-featured MERN blogging platform",
    description:
      "JWT access and refresh token authentication, full CRUD for posts and comments, category filtering and cover image uploads.",
    stack: ["React", "Node.js", "MongoDB", "JWT"],
    image: "/blog.png",
    link: "https://github.com/Muhammad-Rizwan-06/engineers-blog-app",
  },
];


const ProjectCard = ({ project }: { project: Project }) => {
  const { title, tagline, description, stack, image, link, live, featured, ai } = project;

  return (
    <SpotlightCard className="group h-full p-0" tilt={featured ? 2 : 4}>
      <article className={`flex h-full flex-col ${featured ? "lg:flex-row" : ""}`}>
        <div
          className={`relative overflow-hidden ${
            featured ? "aspect-[16/10] lg:aspect-auto lg:w-3/5" : "aspect-[16/10]"
          }`}
        >
          <img
            src={image}
            alt={`${title} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-80" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1 text-[11px] font-medium backdrop-blur">
            {live ? (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live in production
              </>
            ) : link ? (
              <>
                <Github size={12} /> Open source
              </>
            ) : (
              <>
                <Lock size={12} /> Client work · NDA
              </>
            )}
          </span>
          {ai && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/90 px-3 py-1 text-[11px] font-semibold text-primary-foreground backdrop-blur">
              <Sparkles size={12} /> AI-powered
            </span>
          )}
          </div>
        </div>

        <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:p-9 lg:justify-center" : ""}`}>
          {featured && (
            <span className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Featured project
            </span>
          )}
          <h3 className={`font-display font-bold ${featured ? "text-2xl lg:text-3xl" : "text-xl"}`}>
            {title}
          </h3>
          <p className="mt-1 text-sm text-primary/90">{tagline}</p>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-primary/20 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary"
              >
                {tech}
              </li>
            ))}
          </ul>

          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              <Globe size={15} /> Visit live site
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              View source
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
        </div>
      </article>
    </SpotlightCard>
  );
};

const Projects = () => {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Selected"
        highlight="work"
        subtitle="A selection of products currently in production and serving real customers."
      />

      <Reveal stagger={0.1} className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <RevealItem
            key={project.title}
            className={project.featured ? "md:col-span-2" : ""}
          >
            <ProjectCard project={project} />
          </RevealItem>
        ))}
      </Reveal>
    </SectionWrapper>
  );
};

export default Projects;
