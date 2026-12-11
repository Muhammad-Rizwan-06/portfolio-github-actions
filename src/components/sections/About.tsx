import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";
import CountUp from "../ui/CountUp";
import { Reveal, RevealItem } from "../ui/Reveal";
import { Cloud, Server, Database, Shield, Code2, Layers, GraduationCap, Briefcase } from "lucide-react";

const highlights = [
  { icon: Code2, label: "React & Node.js" },
  { icon: Database, label: "MongoDB & DynamoDB" },
  { icon: Server, label: "REST APIs" },
  { icon: Cloud, label: "AWS Cloud" },
  { icon: Layers, label: "CI/CD & Docker" },
  { icon: Shield, label: "Auth & RBAC" },
];

const stats = [
  { to: 2, suffix: "+", label: "Companies", decimals: 0 },
  { to: 10, suffix: "+", label: "Projects shipped", decimals: 0 },
  { to: 3.88, suffix: "", label: "CGPA / 4.0", decimals: 2 },
];

const About = () => {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        eyebrow="About"
        title="Engineering software"
        highlight="businesses rely on."
      />

      <Reveal stagger={0.1} className="grid grid-cols-1 gap-5 md:grid-cols-6">
        {/* Bio */}
        <RevealItem className="md:col-span-4">
          <SpotlightCard className="h-full p-7 sm:p-9" tilt={0}>
            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-muted-foreground">
              <p>
                I am a <span className="text-foreground font-medium">full stack engineer</span> who
                turns business requirements into reliable, maintainable software. I work with the
                MERN stack and Django at the application layer, and AWS cloud services at the
                infrastructure layer.
              </p>
              <p>
                At <span className="text-foreground font-medium">DMD Solutions</span>, I delivered
                live client products, including the HiDoctor healthcare platform with its AI booking
                assistant, Builtrly CRM, the HLPS clinic booking platform and Haan digital invitations. At{" "}
                <span className="text-foreground font-medium">Solution Nex</span>, I built a
                multi-tenant business management system that now processes sales worth crores of
                rupees, along with an AI-assisted tournament platform. My work increasingly
                includes AI features such as intelligent assistants and automated data processing.
                I prioritise clean
                architecture, well-documented APIs and code that other engineers can extend with
                confidence.
              </p>
            </div>
          </SpotlightCard>
        </RevealItem>

        {/* Stats */}
        <RevealItem className="md:col-span-2">
          <SpotlightCard className="h-full p-7" tilt={0}>
            <div className="flex h-full flex-col justify-between gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <CountUp
                    to={s.to}
                    decimals={s.decimals}
                    suffix={s.suffix}
                    className="block font-display text-4xl font-bold gradient-text"
                  />
                  <span className="text-sm text-muted-foreground">{s.label}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </RevealItem>

        {/* Education */}
        <RevealItem className="md:col-span-2">
          <SpotlightCard className="h-full p-7">
            <GraduationCap className="mb-4 text-primary" size={28} />
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Education</p>
            <p className="font-display text-lg font-semibold">Computer Engineering</p>
            <p className="text-sm text-muted-foreground">Bahauddin Zakariya University</p>
          </SpotlightCard>
        </RevealItem>

        {/* Availability */}
        <RevealItem className="md:col-span-2">
          <SpotlightCard className="h-full p-7">
            <Briefcase className="mb-4 text-primary" size={28} />
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Availability</p>
            <p className="font-display text-lg font-semibold">Remote and on-site</p>
            <p className="text-sm text-muted-foreground">Freelance and full-time roles</p>
          </SpotlightCard>
        </RevealItem>

        {/* Highlights */}
        <RevealItem className="md:col-span-2">
          <SpotlightCard className="h-full p-5" tilt={0}>
            <ul className="grid h-full grid-cols-2 gap-2.5">
              {highlights.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-start justify-center gap-2 rounded-lg border border-border/50 bg-background/40 p-3 transition-colors hover:border-primary/40"
                >
                  <Icon size={18} className="text-primary" />
                  <span className="text-xs font-medium leading-tight">{label}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </RevealItem>
      </Reveal>
    </SectionWrapper>
  );
};

export default About;
