import SectionWrapper from "../SectionWrapper";
import { motion } from "framer-motion";

const services = [
  {
    title: "Full Stack Web Development",
    description:
      "Build modern, scalable web applications that deliver exceptional user experiences and support your business as it grows.",
    what: [
      "Custom web applications",
      "Business websites",
      "Admin dashboards",
      "Customer & employee portals",
    ],
  },
  {
    title: "Custom Business Software",
    description:
      "Transform manual processes into efficient digital solutions with software built specifically for your business needs.",
    what: [
      "CRM & ERP systems",
      "Inventory management",
      "Finance & invoicing",
      "Role-based access control",
    ],
  },
  {
    title: "API Development & Integrations",
    description:
      "Connect your application with payment gateways, email services, cloud platforms, and third-party tools through secure, reliable APIs.",
    what: [
      "REST API development",
      "Payment gateway integration",
      "Email & notification services",
      "Third-party integrations",
    ],
  },
  {
    title: "Cloud & DevOps Solutions",
    description:
      "Deploy, automate, and scale your applications using modern cloud infrastructure and DevOps best practices.",
    what: [
      "AWS cloud deployment",
      "Docker containerization",
      "CI/CD automation",
      "Domain, SSL & infrastructure setup",
    ],
  },
  {
    title: "Database Design & Optimization",
    description:
      "Design fast, secure, and scalable databases that keep your applications reliable as your data and users grow.",
    what: [
      "MongoDB, MySQL & DynamoDB",
      "Performance optimization",
      "Data modeling",
      "Migration & maintenance",
    ],
  },
  {
    title: "Maintenance & Technical Support",
    description:
      "Keep your application secure, optimized, and continuously improving with ongoing maintenance and feature development.",
    what: [
      "Bug fixes & troubleshooting",
      "Performance optimization",
      "New feature development",
      "Monitoring & updates",
    ],
  },
];

const WA_NUMBER = "923061787775";

const Services = () => {
  return (
    <SectionWrapper id="services">
      <div className="mb-12">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm font-medium text-primary mb-2 block"
        >
          What I Offer
        </motion.span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          Services & <span className="gradient-text">Expertise</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          Whether you have a rough idea or a detailed spec, I can help you build it — and keep it running.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            className="group glass-card p-5 rounded-xl hover:border-primary/30 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <h3 className="font-display font-semibold text-base mb-1.5 text-foreground group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {service.what.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/923061787775?text=Hi%20Rizwan%2C%20I'm%20interested%20in%20your%20${encodeURIComponent(service.title)}%20service.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-black font-medium px-3 py-1.5 rounded-lg bg-[#25d366]  border border-[#25d366]/30 hover:bg-[#25d366] hover:text-white transition-all duration-200"
                >
                  <img src="/whatsapp.png" alt="WhatsApp" className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-primary/20  border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                >
                  Get in touch →
                </a>

              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Services;
