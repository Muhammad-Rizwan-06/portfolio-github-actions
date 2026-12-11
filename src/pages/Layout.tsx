import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Lenis from "lenis";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/Whatsapp";
import { registerLenis } from "@/lib/scroll";
import { ease } from "@/lib/motion";

const INTRO_KEY = "intro-seen";

const Intro = () => (
  <motion.div
    key="intro"
    className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    exit={{ clipPath: "inset(0 0 100% 0)" }}
    transition={{ duration: 0.7, ease: ease.inOut }}
  >
    <div className="overflow-hidden">
      <motion.p
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.6, ease: ease.out }}
        className="font-display text-3xl sm:text-5xl font-bold"
      >
        Rizwan<span className="gradient-text">.</span>
      </motion.p>
    </div>
  </motion.div>
);

const Layout = () => {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem(INTRO_KEY);
    } catch {
      return false;
    }
  });

  // Intro plays once per browser session.
  useEffect(() => {
    if (!showIntro) return;
    const t = setTimeout(() => {
      setShowIntro(false);
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* storage unavailable */
      }
    }, 1100);
    return () => clearTimeout(t);
  }, [showIntro]);

  // Smooth scrolling, skipped for users who prefer reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    registerLenis(lenis);
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-background text-foreground">
        <AnimatePresence>{showIntro && <Intro />}</AnimatePresence>
        <div className="grain" aria-hidden />
        <ScrollProgress />
        <Navbar />
        <main className="relative z-[2]">
          <Outlet />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
};

export default Layout;
