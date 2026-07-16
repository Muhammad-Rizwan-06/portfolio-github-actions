import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState, FC } from "react";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";

interface NotFoundProps {}

const NotFound: FC<NotFoundProps> = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [floatingElements, setFloatingElements] = useState<number[]>([]);

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
    setFloatingElements(Array.from({ length: 6 }, (_, i) => i));
  }, [location.pathname]);

  // SVG: Broken Connection Lines
  const BrokenConnectionSVG: FC = () => (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left node */}
      <motion.circle
        cx="40"
        cy="100"
        r="12"
        fill="currentColor"
        className="text-blue-500"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Right node */}
      <motion.circle
        cx="160"
        cy="100"
        r="12"
        fill="currentColor"
        className="text-purple-500"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
      />

      {/* Broken line - left part */}
      <motion.path
        d="M 52 100 Q 80 70 100 85"
        stroke="currentColor"
        className="text-blue-500"
        strokeWidth="2"
        fill="none"
        strokeDasharray="40"
        animate={{ strokeDashoffset: [0, -40] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      {/* Broken line - right part */}
      <motion.path
        d="M 100 115 Q 120 130 148 100"
        stroke="currentColor"
        className="text-purple-500"
        strokeWidth="2"
        fill="none"
        strokeDasharray="40"
        animate={{ strokeDashoffset: [0, -40] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      {/* Gap in middle */}
      <motion.circle
        cx="100"
        cy="100"
        r="8"
        fill="none"
        stroke="currentColor"
        className="text-yellow-500"
        strokeWidth="1.5"
        strokeDasharray="50"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );

  // SVG: Lost Satellite
  const LostSatelliteSVG: FC = () => (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Satellite body */}
      <motion.g
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <rect
          x="80"
          y="60"
          width="40"
          height="50"
          rx="4"
          fill="currentColor"
          className="text-slate-600"
        />

        {/* Solar panels */}
        <motion.rect
          x="50"
          y="75"
          width="30"
          height="50"
          fill="currentColor"
          className="text-amber-400"
          animate={{ rotateZ: [-5, 5, -5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.rect
          x="120"
          y="75"
          width="30"
          height="50"
          fill="currentColor"
          className="text-amber-400"
          animate={{ rotateZ: [5, -5, 5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Antenna */}
        <line
          x1="100"
          y1="60"
          x2="100"
          y2="30"
          stroke="currentColor"
          strokeWidth="2"
          className="text-slate-400"
        />
      </motion.g>

      {/* Signal waves - disconnected */}
      <motion.circle
        cx="100"
        cy="100"
        r="40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-yellow-400"
        opacity="0.3"
        animate={{ r: [40, 60] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <motion.circle
        cx="100"
        cy="100"
        r="60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="text-yellow-300"
        opacity="0.2"
        animate={{ r: [60, 85] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </svg>
  );

  // SVG: Floating particles
  interface FloatingParticleProps {
    index: number;
  }

  const FloatingParticle: FC<FloatingParticleProps> = ({ index }) => (
    <motion.div
      key={index}
      className="absolute w-2 h-2 rounded-full"
      style={{
        background: ["#fbbf24", "#fcd34d", "#fde047"][index % 3],
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
      animate={{
        y: [0, -100, 0],
        x: [0, Math.random() * 50 - 25, 0],
        opacity: [0, 0.6, 0],
      }}
      transition={{
        duration: 4 + Math.random() * 2,
        repeat: Infinity,
        delay: Math.random() * 2,
      }}
    />
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  } as const;

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(251, 191, 36, 0.1) 25%, rgba(251, 191, 36, 0.1) 26%, transparent 27%, transparent 74%, rgba(251, 191, 36, 0.1) 75%, rgba(251, 191, 36, 0.1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(251, 191, 36, 0.1) 25%, rgba(251, 191, 36, 0.1) 26%, transparent 27%, transparent 74%, rgba(251, 191, 36, 0.1) 75%, rgba(251, 191, 36, 0.1) 76%, transparent 77%, transparent)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {floatingElements.map((i) => (
          <FloatingParticle key={i} index={i} />
        ))}
      </div>

      {/* Gradient orbs */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-amber-500 rounded-full blur-3xl opacity-20"
        animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-40 left-10 w-96 h-96 bg-yellow-500 rounded-full blur-3xl opacity-15"
        animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 min-h-screen flex items-center justify-center px-4"
      >
        <div className="w-full max-w-lg">
          {/* Illustration Container */}
          <motion.div
            variants={itemVariants}
            className="mb-8 h-64 flex items-center justify-center"
          >
            <div className="grid grid-cols-2 gap-8 w-full h-full">
              {/* Left: Broken Connection */}
              <div className="flex items-center justify-center">
                <div className="w-32 h-32 text-slate-400">
                  <BrokenConnectionSVG />
                </div>
              </div>

              {/* Right: Lost Satellite */}
              <div className="flex items-center justify-center">
                <div className="w-32 h-32 text-slate-300">
                  <LostSatelliteSVG />
                </div>
              </div>
            </div>
          </motion.div>

          {/* 404 Text */}
          <motion.div variants={itemVariants} className="text-center mb-6">
            <div className="relative inline-block">
              <motion.h1
                className="text-8xl font-black tracking-tighter bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 bg-clip-text text-transparent"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                404
              </motion.h1>
              <motion.div
                className="absolute -top-4 -right-4 text-3xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              >
                ⚡
              </motion.div>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} className="text-center mb-4">
            <h2 className="text-3xl font-bold text-white mb-2">
              Lost in Space
            </h2>
            <p className="text-slate-400 text-sm">
              The page you're looking for has drifted into the void
            </p>
          </motion.div>

          {/* Path display */}
          <motion.div
            variants={itemVariants}
            className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 mb-8 backdrop-blur"
          >
            <p className="text-xs text-slate-500 mb-1">REQUESTED PATH</p>
            <p className="font-mono text-sm text-blue-400 break-all">
              {location.pathname}
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col gap-3">
            <Link
              to="/"
              className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-amber-400 to-yellow-400 px-6 py-3 font-semibold text-slate-900 transition-all hover:shadow-lg hover:shadow-amber-400/50 active:scale-95"
            >
              <motion.span
                className="relative z-10 flex items-center justify-center gap-2"
                whileHover={{ x: 5 }}
              >
                Return Home
              </motion.span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-300 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>

            <button
              onClick={() => navigate(-1)}
              className="group flex items-center justify-center gap-2 rounded-lg border border-amber-500/50 px-6 py-3 font-semibold text-amber-300 transition-all hover:bg-slate-800/50 hover:border-amber-400 active:scale-95"
            >
              <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Go Back
            </button>
          </motion.div>

          {/* Fun messages */}
          <motion.div
            variants={itemVariants}
            className="mt-10 text-center text-xs text-slate-500"
          >
            <p>🛰️ Our satellites are looking for you...</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
