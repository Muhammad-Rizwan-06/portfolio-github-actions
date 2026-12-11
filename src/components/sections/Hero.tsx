import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, FileText, Github, Linkedin, MessageCircle } from "lucide-react";
import Typewriter from "../Typewriter";
import MagneticButton from "../ui/MagneticButton";
import Marquee from "../ui/Marquee";
import { scrollToId } from "@/lib/scroll";
import { ease } from "@/lib/motion";

const RESUME_URL =
  "https://drive.google.com/file/d/1sF91qgyA25mbwmHPV6RbrYTl_8VIHp4U/view?usp=sharing";

const socials = [
  { icon: Github, href: "https://github.com/Muhammad-Rizwan-06", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/EngrMrRizwan", label: "LinkedIn" },
  { icon: MessageCircle, href: "https://wa.me/923061787775", label: "WhatsApp" },
];

const techStack = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "Django",
  "AWS",
  "DynamoDB",
  "MongoDB",
  "MySQL",
  "Docker",
  "Tailwind CSS",
  "CI/CD",
];

const FIRST = "Muhammad";
const LAST = "Rizwan";

const letter = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.8, ease: ease.out } },
};

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: ease.out },
});

const Hero = () => {
  // Mouse parallax for the background blobs.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const blobAX = useTransform(sx, (v) => v * 40);
  const blobAY = useTransform(sy, (v) => v * 40);
  const blobBX = useTransform(sx, (v) => v * -30);
  const blobBY = useTransform(sy, (v) => v * -30);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section id="hero" className="relative min-h-[100svh] flex flex-col overflow-hidden">
      {/* Background: gradient mesh + grid */}
      <div className="absolute inset-0 -z-0 overflow-hidden" aria-hidden>
        <motion.div
          style={{ x: blobAX, y: blobAY }}
          className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-primary/20 blur-[140px] animate-pulse-glow"
        />
        <motion.div
          style={{ x: blobBX, y: blobBY }}
          className="absolute -bottom-40 -right-40 h-[560px] w-[560px] rounded-full bg-amber-600/15 blur-[150px] animate-pulse-glow [animation-delay:1.5s]"
        />
        <div className="absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="relative z-10 flex flex-1 items-center pt-28 pb-12 md:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
            {/* Text */}
            <div className="order-2 md:order-1">
              <motion.div {...fadeUp(0.2)} className="mb-6">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Available for freelance and full-time roles
                </span>
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="show"
                transition={{ staggerChildren: 0.035, delayChildren: 0.3 }}
                className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight mb-6"
                aria-label={`${FIRST} ${LAST}`}
              >
                <span className="block" aria-hidden>
                  {FIRST.split("").map((c, i) => (
                    <span key={`f${i}`} className="inline-block overflow-hidden align-bottom">
                      <motion.span variants={letter} className="inline-block">
                        {c}
                      </motion.span>
                    </span>
                  ))}
                </span>
                <span className="block" aria-hidden>
                  {LAST.split("").map((c, i) => (
                    <span key={`l${i}`} className="inline-block overflow-hidden align-bottom">
                      <motion.span variants={letter} className="inline-block gradient-text">
                        {c}
                      </motion.span>
                    </span>
                  ))}
                  <span className="inline-block overflow-hidden align-bottom">
                    <motion.span variants={letter} className="inline-block text-primary">
                      .
                    </motion.span>
                  </span>
                </span>
              </motion.h1>

              <motion.div {...fadeUp(0.7)} className="font-display text-xl sm:text-2xl mb-5 h-9">
                <Typewriter />
              </motion.div>

              <motion.p
                {...fadeUp(0.8)}
                className="text-base sm:text-lg text-muted-foreground mb-9 max-w-xl leading-relaxed"
              >
                Full stack engineer building production-grade web platforms, from React interfaces
                to scalable backends and cloud infrastructure, for startups and growing businesses.
              </motion.p>

              <motion.div {...fadeUp(0.9)} className="flex flex-wrap items-center gap-4 mb-10">
                <MagneticButton onClick={() => scrollToId("projects")}>
                  View my work <ArrowRight size={18} />
                </MagneticButton>
                <MagneticButton href={RESUME_URL} external variant="secondary">
                  <FileText size={18} /> Resume
                </MagneticButton>
              </motion.div>

              <motion.ul {...fadeUp(1)} className="flex items-center gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background/40 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:text-primary"
                    >
                      <Icon size={19} />
                    </a>
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: ease.out }}
              className="order-1 md:order-2 flex justify-center"
            >
              <div className="relative w-56 sm:w-72 md:w-full md:max-w-md aspect-square">
                {/* Rotating gradient ring */}
                {/* Rotating gradient border: an oversized gradient spins inside a clipped frame */}
                <div className="absolute -inset-[3px] overflow-hidden rounded-[2rem]" aria-hidden>
                  <div className="absolute -inset-1/4 bg-[conic-gradient(from_0deg,hsl(var(--primary)),transparent_40%,hsl(var(--primary))_70%,transparent)] animate-spin-slow opacity-80" />
                </div>
                <div className="absolute inset-0 rounded-[2rem] bg-primary/20 blur-3xl" />
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-card p-1.5">
                  <img
                    src="/my-picc.png"
                    alt="Portrait of Muhammad Rizwan"
                    className="h-full w-full rounded-[1.6rem] object-cover"
                  />
                </div>

                {/* Floating info chips */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                  transition={{
                    opacity: { delay: 1.2 },
                    x: { delay: 1.2 },
                    y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="absolute -left-4 sm:-left-8 bottom-10 glass-card px-4 py-2.5 shadow-xl hidden sm:block"
                >
                  <p className="text-[11px] text-muted-foreground">Currently at</p>
                  <p className="text-sm font-semibold">DMD Solutions</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
                  transition={{
                    opacity: { delay: 1.4 },
                    x: { delay: 1.4 },
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="absolute -right-4 sm:-right-6 top-10 glass-card px-4 py-2.5 shadow-xl hidden sm:block"
                >
                  <p className="text-[11px] text-muted-foreground">Track record</p>
                  <p className="text-sm font-semibold">10+ projects shipped</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        onClick={() => scrollToId("about")}
        aria-label="Scroll to About"
        className="relative z-10 mx-auto mb-8 hidden md:flex h-10 w-6 justify-center rounded-full border-2 border-muted-foreground/40 pt-2"
      >
        <span className="h-2 w-1 rounded-full bg-primary animate-scroll-dot" />
      </motion.button>

      {/* Tech strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="relative z-10 border-y border-border/40 bg-background/30 py-5 backdrop-blur-sm"
      >
        <Marquee items={techStack} />
      </motion.div>
    </section>
  );
};

export default Hero;
