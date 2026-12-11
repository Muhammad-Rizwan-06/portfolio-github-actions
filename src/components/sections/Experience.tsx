import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar } from "lucide-react";
import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import { ease } from "@/lib/motion";

const experiences = [
  {
    company: "DMD Solutions",
    type: "Onsite · Part-time",
    logo: "/dmd.webp",
    phases: [
      {
        label: "Full Stack Developer",
        period: "May 2026 - Present",
        bullets: [
          "Shipped multiple live client products, including HiDoctor (hidoctor.pk), Builtrly CRM (app.builtrly.com), the HLPS clinic booking platform (app.hlps.pk) and Haan animated digital invitations (haan.pk).",
          "HiDoctor: built a healthcare marketplace for clinic visits and video consultations with verified doctors, plus an AI assistant that finds doctors, checks availability, and books, cancels or reschedules appointments through conversation.",
          "Builtrly: architected the cloud backend on AWS with DynamoDB (single-table design), with REST APIs for contracts, inspections, work orders, invoices, subcontractors and users.",
          "Builtrly: deployed the React + Vite frontend on S3 + CloudFront with a custom domain and ACM wildcard SSL, and wrote the full API documentation.",
          "HLPS: built specialist search with filters, live availability and in-clinic or video session booking, plus separate admin, patient and specialist dashboards and an AI assistant.",
          "Haan: built an animated wedding invitation and save-the-date product with a design catalogue, one-time checkout and a client portal, now used for 1,500+ celebrations.",
        ],
      },
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL / MySQL", "AWS Lambda", "API Gateway", "DynamoDB", "S3", "CloudFront", "AI Integration"],
  },
  {
    company: "Solution Nex",
    type: "Onsite",
    logo: "/SN_BLACK_BG.png",
    phases: [
      {
        label: "Full Stack Developer",
        period: "Nov 2025 - May 2026",
        bullets: [
          "Delivered BMS, a multi-tenant MERN business management system where each company gets an isolated workspace for inventory, invoicing, quotations, ledger, expenses and investments. It now handles sales worth crores of rupees in production.",
          "Built real-time dashboards for revenue, gross and net profit, expenses and monthly trends.",
          "Cut manual paperwork by moving day book, invoice and expense workflows into the app.",
          "Designed a Django tournament platform with configurable brackets, player registration and admin tools.",
          "Added AI-powered match result processing with automated prize calculation and payout workflows.",
        ],
      },
      {
        label: "Full Stack Intern",
        period: "Before Nov 2025",
        bullets: [
          "Built the first version of BMS: inventory and stock control with multi-shop monitoring.",
          "Implemented JWT authentication with role-based access control.",
          "Optimized database queries for high-concurrency use.",
        ],
      },
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Django", "MySQL", "Multi-tenant Architecture", "Gemini AI", "JWT", "Tailwind CSS"],
  },
];

const Experience = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <SectionWrapper id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've"
        highlight="shipped"
        subtitle="Production systems delivered for clients, from architecture to deployment."
      />

      <div ref={timelineRef} className="relative pl-8 md:pl-12">
        {/* Track + scroll-linked progress line */}
        <div className="absolute left-[11px] md:left-[19px] top-2 bottom-2 w-px bg-border/60" aria-hidden />
        <motion.div
          style={{ scaleY: progress }}
          className="absolute left-[11px] md:left-[19px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-primary via-amber-400 to-primary/30"
          aria-hidden
        />

        <ol className="space-y-10">
          {experiences.map((exp, i) => (
            <motion.li
              key={exp.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? 48 : -48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: ease.out }}
              className="relative"
            >
              {/* Node */}
              <span
                className="absolute -left-8 md:-left-12 top-6 flex h-6 w-6 md:h-10 md:w-10 items-center justify-center rounded-full border border-primary/40 bg-background"
                aria-hidden
              >
                <span className="h-2 w-2 md:h-3 md:w-3 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
              </span>

              <div className="spotlight glass-card overflow-hidden transition-colors hover:border-primary/30">
                <header className="flex items-center gap-4 border-b border-border/40 bg-gradient-to-r from-primary/5 to-transparent p-5 sm:p-6">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-background ring-1 ring-primary/15">
                    <img src={exp.logo} alt={`${exp.company} logo`} className="h-10 w-10 object-contain" loading="lazy" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{exp.company}</h3>
                    <p className="text-xs text-muted-foreground">{exp.type}</p>
                  </div>
                </header>

                <div className="space-y-7 p-5 sm:p-6">
                  {exp.phases.map((phase) => (
                    <div key={phase.label}>
                      <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <h4 className="font-semibold text-primary">{phase.label}</h4>
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Calendar size={13} className="text-primary" />
                          {phase.period}
                        </span>
                      </div>
                      <motion.ul
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        transition={{ staggerChildren: 0.06, delayChildren: 0.2 }}
                        className="space-y-2"
                      >
                        {phase.bullets.map((bullet) => (
                          <motion.li
                            key={bullet}
                            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                            className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                          >
                            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                            <span>{bullet}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>
                  ))}

                  <ul className="flex flex-wrap gap-2 border-t border-border/40 pt-5">
                    {exp.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
};

export default Experience;
