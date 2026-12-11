import { motion } from "framer-motion";
import { Monitor, Server, Cloud, Database, Wrench, Sparkles, LucideIcon } from "lucide-react";
import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";
import { Reveal, RevealItem } from "../ui/Reveal";

interface Category {
  title: string;
  icon: LucideIcon;
  blurb: string;
  skills: string[];
  span: string;
}

const skillCategories: Category[] = [
  {
    title: "Frontend",
    icon: Monitor,
    blurb: "Fast, accessible user interfaces",
    skills: ["React.js", "TypeScript", "Redux Toolkit", "JavaScript (ES6+)", "Tailwind CSS", "Responsive Design"],
    span: "lg:col-span-2",
  },
  {
    title: "Backend",
    icon: Server,
    blurb: "Secure, well-documented APIs",
    skills: ["Node.js", "Express.js", "Django", "REST APIs", "JWT Auth", "Role-Based Access Control"],
    span: "lg:col-span-2",
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    blurb: "Cloud infrastructure and automated delivery",
    skills: ["AWS EC2", "S3", "CloudFront", "Lambda", "API Gateway", "SES", "CloudWatch", "Docker", "GitHub Actions", "Jenkins", "CI/CD"],
    span: "lg:col-span-2",
  },
  {
    title: "Databases",
    icon: Database,
    blurb: "Data models that scale",
    skills: ["DynamoDB (Single-Table Design)", "MongoDB", "MySQL"],
    span: "lg:col-span-2",
  },
  {
    title: "Tools & Practices",
    icon: Wrench,
    blurb: "Engineering practices",
    skills: ["Git", "Postman", "Cloud Architecture", "Serverless", "Microservices"],
    span: "lg:col-span-2",
  },
  {
    title: "AI & LLMs",
    icon: Sparkles,
    blurb: "Practical AI in production apps",
    skills: ["Claude API", "Gemini API", "OpenAI API", "Prompt Engineering", "MCP (Model Context Protocol)", "AI Assistants"],
    span: "lg:col-span-2",
  },
];

const chip = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0 },
};

const Skills = () => {
  return (
    <SectionWrapper id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="The toolkit"
        highlight="behind the work"
        subtitle="The technologies I use to design, build and operate production systems."
      />

      <Reveal stagger={0.08} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {skillCategories.map(({ title, icon: Icon, blurb, skills, span }) => (
          <RevealItem key={title} className={span}>
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">{title}</h3>
                  <p className="text-xs text-muted-foreground">{blurb}</p>
                </div>
              </div>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ staggerChildren: 0.04, delayChildren: 0.2 }}
                className="flex flex-wrap gap-2"
              >
                {skills.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={chip}
                    className="cursor-default rounded-lg border border-border/60 bg-background/50 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>
            </SpotlightCard>
          </RevealItem>
        ))}
      </Reveal>
    </SectionWrapper>
  );
};

export default Skills;
