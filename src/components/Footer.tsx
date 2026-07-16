import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  ArrowRight,
  Heart,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/Muhammad-Rizwan-06",
      label: "GitHub",
      color: "hover:text-white",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/EngrMrRizwan",
      label: "LinkedIn",
      color: "hover:text-blue-400",
    },
  ];

  const quickLinks = [
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "Experience", href: "/experience" },
  ];

  return (
    <footer className="bg-background/50 backdrop-blur-sm border-t border-border/30">
      {/* Main Content */}
      <div className="container max-w-6xl py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12 md:place-content-center lg:place-content-center">
          {/* Social Media Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:place-items-center"
          >
            <div>
                <h3 className="text-sm font-semibold text-primary mb-6 uppercase tracking-wider">
                Social Media
                </h3>
                <div className="space-y-3">
                {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                    <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ x: 8 }}
                        className={`flex items-center gap-3 text-muted-foreground transition-all duration-300 group ${social.color}`}
                    >
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all">
                        <Icon size={18} />
                        </div>
                        <span className="text-sm font-medium">{social.label}</span>
                        <ArrowRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                    </motion.a>
                    );
                })}
                </div>
            </div>
          </motion.div>

          {/* Contact Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:place-items-center"
          >
            <div>
                <h3 className="text-sm font-semibold text-primary mb-6 uppercase tracking-wider">
                Contact Info
                </h3>
                <div className="space-y-4">
                <div className="flex items-start gap-3 group cursor-pointer">
                    <Mail size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground mb-1">
                        Email
                    </span>
                    <a
                        href="mailto:engr.muhammadrizwan06@gmail.com"
                        className="text-sm text-foreground group-hover:text-primary transition-colors break-all"
                    >
                        engr.muhammadrizwan06@gmail.com
                    </a>
                    </div>
                </div>
                <div className="flex items-start gap-3 group cursor-pointer">
                    <Phone
                    size={18}
                    className="text-primary mt-0.5 flex-shrink-0"
                    />
                    <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground mb-1">
                        Phone
                    </span>
                    <a
                        href="tel:+923226859042"
                        className="text-sm text-foreground group-hover:text-primary transition-colors"
                    >
                        +92 306 1787775
                    </a>
                    </div>
                </div>
                <div className="flex items-start gap-3 group cursor-pointer">
                    <MessageCircle
                    size={18}
                    className="text-primary mt-0.5 flex-shrink-0"
                    />
                    <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground mb-1">
                        WhatsApp
                    </span>
                    <a
                        href="https://wa.me/923061787775"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-foreground group-hover:text-primary transition-colors break-all"
                    >
                        +92 306 1787775 (WhatsApp)
                    </a>
                    </div>
                </div>
                <div className="flex items-start gap-3 group cursor-pointer">
                    <MapPin
                    size={18}
                    className="text-primary mt-0.5 flex-shrink-0"
                    />
                    <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground mb-1">
                        Location
                    </span>
                    <span className="text-sm text-foreground">
                        Multan, Punjab, Pakistan
                    </span>
                    </div>
                </div>
                </div>
            </div>
          </motion.div>

          {/* Quick Links Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:place-items-center"
          >
            <div>
                <h3 className="text-sm font-semibold text-primary mb-6 uppercase tracking-wider">
                Quick Links
                </h3>
                <div className="space-y-3">
                {quickLinks.map((link) => (
                    <motion.div
                    key={link.label}
                    whileHover={{ x: 8 }}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all duration-300 group text-sm"
                    >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-all" />
                    <Link to={link.href}>{link.label}</Link>
                    </motion.div>
                ))}
                </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent my-8" />

        {/* Bottom Section */}
        <div className="flex items-center justify-center gap-6">
          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground text-center sm:text-right"
          >
            © {currentYear} Muhammad Rizwan. All rights reserved.
          </motion.p>
        </div>
      </div>

      {/* Decorative Bottom Border */}
      <div className="h-px bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0" />
    </footer>
  );
};

export default Footer;
