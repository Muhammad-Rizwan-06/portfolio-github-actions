import { useState, useEffect, MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { scrollToId, scrollToTop } from "@/lib/scroll";
import { ease } from "@/lib/motion";

const navItems = [
  { label: "Home", href: "/", id: "hero" },
  { label: "About", href: "/about", id: "about" },
  { label: "Skills", href: "/skills", id: "skills" },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "Experience", href: "/experience", id: "experience" },
  { label: "Services", href: "/services", id: "services" },
];

const SECTION_IDS = ["hero", "about", "skills", "projects", "experience", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const onServicesPage = pathname === "/services";

  // Header stays visible; it only gains a glass background once the page scrolls.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  // Scroll-spy: highlight the section currently in the middle of the viewport.
  useEffect(() => {
    if (onServicesPage) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [onServicesPage, pathname]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const active = onServicesPage ? "services" : activeSection;

  const go = (e: MouseEvent, href: string, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (id === "services" || onServicesPage) {
      navigate(href);
      if (id === "services" || id === "hero") scrollToTop();
      return;
    }
    navigate(href);
    if (id === "hero") scrollToTop();
    else scrollToId(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: ease.out }}
        className="fixed top-0 left-0 right-0 z-50 px-3 pt-3"
      >
        <nav
          className={`mx-auto max-w-7xl rounded-2xl transition-all duration-500 ${
            scrolled
              ? "glass-card border-glass-border/40 shadow-xl shadow-black/20"
              : "bg-transparent border border-transparent"
          }`}
        >
          <div className="flex items-center justify-between h-14 md:h-16 px-4 sm:px-6">
            <Link
              to="/"
              onClick={(e) => go(e, "/", "hero")}
              className="font-display text-xl font-bold tracking-tight"
              aria-label="Muhammad Rizwan, home"
            >
              Rizwan<span className="gradient-text">.</span>
            </Link>

            {/* Desktop nav */}
            <ul className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => go(e, item.href, item.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative block px-3.5 py-2 text-sm rounded-full transition-colors ${
                        isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full gradient-bg"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10 font-medium">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href="/contact"
              onClick={(e) => go(e, "/contact", "contact")}
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Hire me <ArrowUpRight size={16} />
            </a>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen((o) => !o)}
              className="md:hidden relative z-[70] p-2 -mr-2 text-foreground"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.6, ease: ease.inOut }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl md:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
              className="flex h-full flex-col justify-center gap-2 px-8"
            >
              {[...navItems, { label: "Contact", href: "/contact", id: "contact" }].map((item, i) => (
                <motion.li
                  key={item.label}
                  variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href, item.id)}
                    className={`flex items-baseline gap-4 py-2 font-display text-4xl font-bold ${
                      active === item.id ? "gradient-text" : "text-foreground"
                    }`}
                  >
                    <span className="text-sm font-medium text-muted-foreground">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
