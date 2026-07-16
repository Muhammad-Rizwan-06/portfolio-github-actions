import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDown, ExternalLink } from "lucide-react";
import Typewriter from "../Typewriter";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/8 blur-[120px] animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-primary/6 blur-[120px] animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[150px] animate-pulse-glow"
          style={{ animationDelay: "0.8s" }}
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-4"
            >
              {/* <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium border border-primary/30 text-primary bg-primary/5">
                Full Stack Developer
              </span> */}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4"
            >
              Muhammad <span className="gradient-text">Rizwan</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg sm:text-xl mb-3 font-display h-8"
            >
              <Typewriter />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-base sm:text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed"
            >
              MERN & Django Developer crafting scalable web systems with
              precision, performance, and clean architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mb-5"
            >
              <a
                href="https://drive.google.com/file/d/18mTyUTeSsOhdNFs_QftRrwPFaJ89v03y/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="
                    relative inline-flex items-center gap-2
                    px-8 py-3
                    rounded-xl
                    font-semibold
                    text-black
                    bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600
                    shadow-lg shadow-yellow-500/20
                    transition-all duration-300
                    hover:scale-105
                    hover:shadow-yellow-400/40
                    hover:-translate-y-1
                    active:scale-95
                    "
              >
                <span className="tracking-wide">View Resume</span>
                <ExternalLink size={18} />

                {/* subtle glow layer */}
                <span className="absolute inset-0 rounded-xl bg-yellow-400/20 blur-xl opacity-0 hover:opacity-100 transition-opacity duration-300"></span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex items-center gap-5"
            >
              <a
                href="https://github.com/Muhammad-Rizwan-06"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground hover:text-primary text-glow-hover transition-all duration-300 hover:scale-110 hover:-rotate-6"
              >
                <img src="github.png" alt="GitHub" className="w-9 h-9 m-1   " />
              </a>
              <a
                href="https://linkedin.com/in/EngrMrRizwan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground hover:text-primary text-glow-hover transition-all duration-300 hover:scale-110 hover:-rotate-6"
              >
                <img src="linkedin.png" alt="LinkedIn" className="w-11 h-11" />
              </a>

              <a
                href="https://wa.me/923061787775"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-muted-foreground hover:text-primary text-glow-hover transition-all duration-300 hover:scale-110 hover:-rotate-6"
              >
                <img src="whatsapp.png" alt="Whatsapp" className="w-11 h-11" />
              </a>
            </motion.div>
          </div>

          {/* Right side - Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden md:flex justify-center items-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl opacity-60" />

              {/* Image container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden glass-card border border-primary/20 p-2 group hover:border-primary/40 transition-all duration-300">
                <img
                  src="/my-pic.jpeg"
                  alt="Muhammad Rizwan"
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Floating accent elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-primary/10 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-accent/10 blur-2xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
