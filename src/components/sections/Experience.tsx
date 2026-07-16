import SectionWrapper from "../SectionWrapper";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "DMD Solutions",
    type: "Onsite · Part Time",
    logo: "dmd.webp",
    phases: [
      {
        label: "Full Stack Developer",
        period: "May 2026 – Present",
        bullets: [
          "Architected the complete serverless backend for Builtrly CRM using AWS Lambda, API Gateway, and DynamoDB with single-table design.",
          "Built and maintained REST APIs for Projects, Contracts, Inspections, Work Orders, Maintenance, Employees, Subcontractors, Invoices, and User Management.",
          "Integrated backend services with the React + Vite frontend, resolving API Gateway routing and DynamoDB conditional expression issues.",
          "Deployed the frontend to Amazon S3 and CloudFront with a custom domain and ACM wildcard SSL certificate.",
          "Produced comprehensive API documentation covering endpoint specs, request/response schemas, auth flows, and error handling.",
        ],
      },
    ],
    stack: ["AWS Lambda", "API Gateway", "DynamoDB", "React", "Vite", "S3", "CloudFront", "ACM", "TypeScript"],
  },
  {
    role: "Full Stack Developer",
    company: "Solution Nex",
    type: "Onsite",
    logo: "SN_BLACK_BG.png",
    phases: [
      {
        label: "Full Stack Developer",
        period: "Nov 2025 – May 2026",
        bullets: [
          "Built a full-stack inventory and expense management system using the MERN stack, supporting inventory, invoicing, and expense tracking across multiple outlets.",
          "Developed interactive analytics dashboards to monitor sales performance, inventory levels, and business expenses in real time.",
          "Streamlined invoice and expense management workflows, reducing manual effort across multiple shop locations.",
          "Designed and developed a scalable tournament management platform using Django with configurable tournament generation, player registration, and administration.",
          "Implemented AI-powered match result processing, automated prize calculation, and distribution workflows.",
        ],
      },
      {
        label: "Internship",
        period: "Before Nov 2025",
        bullets: [
          "Built scalable MERN Inventory Management System with stock control and multi-shop monitoring.",
          "Implemented JWT authentication with role-based access control.",
          "Optimized database queries for high concurrency.",
        ],
      },
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Django", "MySQL", "JWT", "Tailwind CSS"],
  },
];

const Experience = () => {
  return (
    <SectionWrapper id="experience">
      <span className="text-sm font-medium text-primary mb-2 block">
        Career
      </span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-12">
        Professional <span className="gradient-text">Experience</span>
      </h2>

      <div className="space-y-6">
        {experiences.map((exp, expIndex) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: expIndex * 0.1 }}
            className="group glass-card overflow-hidden hover:border-primary/30 hover:shadow-xl transition-all duration-300"
          >
            {/* Company Header */}
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-6 border-b border-border/30">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-background flex items-center justify-center flex-shrink-0 group-hover:shadow-lg transition-all duration-300 ring-2 ring-primary/10">
                  {exp.logo ? (
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="w-12 h-12 object-contain"
                    />
                  ) : (
                    <span className="text-xl font-bold text-primary">
                      {exp.company.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{exp.type}</p>
                </div>
              </div>
            </div>

            {/* Phases */}
            <div className="p-6 space-y-6">
              <div className="space-y-5">
                {exp.phases.map((phase, phaseIndex) => (
                  <div key={phase.label} className="relative">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-primary mt-2 flex-shrink-0" />
                        {phaseIndex < exp.phases.length - 1 && (
                          <div className="w-0.5 flex-1 min-h-[3rem] bg-gradient-to-b from-primary to-primary/20 my-1" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                          <h4 className="font-medium text-foreground">{phase.label}</h4>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar size={14} className="text-primary" />
                            <span>{phase.period}</span>
                          </div>
                        </div>
                        <ul className="space-y-1.5">
                          {phase.bullets.map((bullet, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="pt-2 border-t border-border/30">
                <h4 className="font-medium text-sm mb-3 text-foreground">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-medium group-hover:bg-primary/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Experience;