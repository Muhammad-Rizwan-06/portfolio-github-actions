import SectionWrapper from "../SectionWrapper";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React.js", "Redux Toolkit", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "Django", "REST APIs", "JWT Authentication", "Role-Based Access Control"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS Lambda", "API Gateway", "S3", "CloudFront", "EC2", "SES", "CloudWatch", "Docker", "GitHub Actions", "Jenkins", "CI/CD"],
  },
  {
    title: "Databases",
    skills: ["DynamoDB (Single-Table Design)", "MongoDB", "MySQL"],
  },
  {
    title: "Tools & Practices",
    skills: ["Git", "Postman", "MCP (Model Context Protocol)", "Serverless Architecture", "Microservices"],
  },
];

const Skills = () => {
  return (
    <SectionWrapper id="skills">
      <span className="text-sm font-medium text-primary mb-2 block">
        Skills & Expertise
      </span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-12">
        Technologies I <span className="gradient-text">work with</span>
      </h2>

      {/* Main skill categories */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {skillCategories.slice(0, 3).map((category, catIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.1 }}
            className="glass-card p-6 group hover:border-primary/30 glow-hover transition-all"
          >
            <h3 className="font-display font-semibold text-lg mb-6 gradient-text relative inline-block pb-3">
              {category.title}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 + 0.1, duration: 0.6 }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary origin-left rounded-full"
              />
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1.5 text-sm rounded-md bg-background/60 border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Database and Tools - Half width each */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.slice(3).map((category, catIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (3 + catIndex) * 0.1 }}
            className="glass-card p-6 group hover:border-primary/30 glow-hover transition-all"
          >
            <h3 className="font-display font-semibold text-lg mb-6 gradient-text relative inline-block pb-3">
              {category.title}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (3 + catIndex) * 0.1 + 0.1, duration: 0.6 }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary origin-left rounded-full"
              />
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1.5 text-sm rounded-md bg-background/60 border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;
