import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "glass-card border-b border-glass-border/30 shadow-lg"
        : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            to="/"
            className="font-display text-xl font-bold gradient-text"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Engr<span className="text-foreground">.</span>Muhammad Rizwan
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.href}
                onClick={() => {
                  if (item.href === "/")
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={({ isActive }) =>
                  `text-sm transition-colors relative group ${isActive
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                {({ isActive: linkActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 gradient-bg transition-all duration-300 ${linkActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
            <NavLink
              to="/services"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={({ isActive }) =>
                `text-sm px-5 py-2 rounded-lg font-medium glow-hover transition-all ${isActive
                  ? "gradient-bg text-primary-foreground"
                  : "gradient-bg text-primary-foreground hover:opacity-90"
                }`
              }
            >
              Services
            </NavLink>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-card border-t border-glass-border/30"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.href}
                  onClick={() => {
                    setIsOpen(false);
                    if (item.href === "/")
                      window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={({ isActive }) =>
                    `block transition-colors py-2 ${isActive
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/services"
                onClick={() => {
                  setIsOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={({ isActive }) =>
                  `block transition-colors py-2 ${isActive
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                Services
              </NavLink>
              <NavLink
                to="/contact`"
                onClick={() => {
                  setIsOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={({ isActive }) =>
                  `block transition-colors py-2 ${isActive
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                Hire Me
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block text-center py-2 rounded-lg font-medium transition-all ${isActive
                    ? "gradient-bg text-primary-foreground"
                    : "gradient-bg text-primary-foreground"
                  }`
                }
              >
                Hire Me
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
