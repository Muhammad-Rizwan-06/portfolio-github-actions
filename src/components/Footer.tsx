import { Github, Linkedin, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { scrollToId } from "@/lib/scroll";
import { ease } from "@/lib/motion";

const socials = [
  { icon: Github, href: "https://github.com/Muhammad-Rizwan-06", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/EngrMrRizwan", label: "LinkedIn" },
  { icon: MessageCircle, href: "https://wa.me/923061787775", label: "WhatsApp" },
  { icon: Mail, href: "mailto:engr.muhammadrizwan06@gmail.com", label: "Email" },
];

const links = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/services" },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const navigate = useNavigate();

  // Index scrolls on route change; scrollToId covers clicks while already on /contact.
  const goContact = () => {
    navigate("/contact");
    scrollToId("contact");
  };

  return (
    <footer className="relative z-[2] border-t border-border/40">
      {/* CTA band */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: ease.out }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-card to-card p-8 sm:p-14 text-center"
        >
          <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/25 blur-[100px]" aria-hidden />
          <p className="relative mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Let's talk
          </p>
          <h2 className="relative mx-auto max-w-3xl font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            Let's build something <span className="gradient-text">people love to use.</span>
          </h2>
          <button
            onClick={goContact}
            className="group relative mt-10 inline-flex items-center gap-2 rounded-full gradient-bg px-8 py-4 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105"
          >
            Start a project
            <ArrowUpRight size={20} className="transition-transform group-hover:rotate-45" />
          </button>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/40">
        <div className="container mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-8 sm:px-6 md:flex-row md:justify-between lg:px-8">
          <p className="font-display text-lg font-bold">
            Rizwan<span className="gradient-text">.</span>
            <span className="ml-3 text-sm font-normal text-muted-foreground">© {year} Muhammad Rizwan</span>
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {links.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                >
                  <Icon size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
