import SectionWrapper from "../SectionWrapper";
import { motion } from "framer-motion";
import { Cloud, Server, Database, Shield, Code2, Layers } from "lucide-react";

const highlights = [
  { icon: Code2, label: "React & Node.js" },
  { icon: Database, label: "MongoDB & DynamoDB" },
  { icon: Server, label: "REST APIs" },
  { icon: Cloud, label: "AWS Cloud" },
  { icon: Layers, label: "CI/CD & Docker" },
  { icon: Shield, label: "Auth & Security" },
];

const stats = [
  { value: "2+", label: "Companies" },
  { value: "5+", label: "Projects Shipped" },
  { value: "3.88/4", label: "CGPA" },
];

const About = () => {
  return (
    <SectionWrapper id="about">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center place-content-center">
        {/* Text */}
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary mb-2 block"
          >
            About Me
          </motion.span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
            Building the future,{" "}
            <span className="gradient-text">one line at a time</span>
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Full Stack Developer specializing in MERN, Django, and AWS
              Serverless, currently studying Computer Engineering at Bahauddin
              Zakariya University (CGPA 3.88/4.0) while working professionally
              on real-world products.
            </p>
            <p>
              At DMD Solutions, I architected the complete serverless backend
              for Builtrly CRM using AWS Lambda, API Gateway, and DynamoDB with
              single-table design. Previously at Solution Nex, I built a
              full-stack inventory & expense management system and a Django-based
              tournament management platform with AI-powered match processing.
            </p>
            <p>
              I care about clean architecture, scalable APIs, and writing code
              that's straightforward to maintain — from database design to
              CloudFront deployments with custom SSL.
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Visual side */}
        <div className="relative group">
          <div className="glass-card p-8 relative overflow-hidden hover:shadow-2xl hover:border-primary/30 transition-all duration-300 group-hover:scale-105">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/10 rounded-full blur-[60px]" />

            <div className="grid grid-cols-2 gap-4 relative z-10">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg bg-background/40 border border-border/50 text-center hover:border-primary/50 hover:bg-primary/10 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <item.icon size={28} className="text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
