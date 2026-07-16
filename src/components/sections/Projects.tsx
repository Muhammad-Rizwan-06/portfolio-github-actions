import SectionWrapper from "../SectionWrapper";
import AnimatedCard from "../AnimatedCard";
import { motion } from "framer-motion";
import { Github, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";

const projects = [

  {
    title: "Inventory Management",
    description: "Multi-branch inventory & expense system with invoicing, real-time sales and stock dashboards across multiple shop locations.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    image: "inventory.png",
    isPublic: false,
    link: "",
  },
  {
    title: "Builtrly CRM",
    description: "Serverless roofing business platform on AWS Lambda, API Gateway & DynamoDB. Covers Contracts, Inspections, Work Orders, Invoices & User Management.",
    stack: ["AWS Lambda", "API Gateway", "DynamoDB", "React", "S3", "CloudFront", "TypeScript"],
    image: "builtrly.png",
    isPublic: false,
    link: "",
  },
  {
    title: "SmartPay FMS",
    description: "Fee management for semester & annual structures. Bulk rollover, real-time dashboards via MongoDB aggregation, JWT + RBAC, and challan verification.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    image: "feeSystem.png",
    isPublic: true,
    link: "https://github.com/Muhammad-Rizwan-06/fee-management-system",
  },
  {
    title: "Tournament Management",
    description: "Django platform with configurable bracket generation, player registration, AI-powered result processing, and automated prize distribution.",
    stack: ["Django", "MySQL", "Tailwind CSS", "Gemini AI"],
    image: "tournaments.png",
    isPublic: false,
    link: "",
  },
  {
    title: "Engineers Blog",
    description: "MERN blogging platform with JWT access/refresh tokens, full CRUD for posts & comments, category filtering, and live cover image uploads.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    image: "blog.png",
    isPublic: true,
    link: "https://github.com/Muhammad-Rizwan-06/engineers-blog-app",
  },
];

const CARD_GAP = 24;
const STEP = 280 + CARD_GAP;
const AUTO_INTERVAL = 3000;

const Projects = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [, forceUpdate] = useState(0);
  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const autoTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const maxOffsetRef = useRef(0);

  // Compute maxOffset from real DOM after mount and on resize
  const computeMax = useCallback(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    maxOffsetRef.current = Math.max(0, track.scrollWidth - viewport.clientWidth);
    forceUpdate((n) => n + 1); // trigger re-render so disabled state updates
  }, []);

  useEffect(() => {
    computeMax();
    const ro = new ResizeObserver(computeMax);
    if (viewportRef.current) ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, [computeMax]);

  const maxOffset = maxOffsetRef.current;
  const clamp = useCallback((val: number) => Math.max(0, Math.min(val, maxOffsetRef.current)), []);

  const snapTo = useCallback((raw: number) => {
    const snapped = Math.round(raw / STEP) * STEP;
    setOffset(clamp(snapped));
  }, [clamp]);

  // Auto-slide
  const startAuto = useCallback(() => {
    if (autoTimer.current) clearInterval(autoTimer.current);
    autoTimer.current = setInterval(() => {
      setOffset((prev) => {
        const next = prev + STEP;
        return next > maxOffsetRef.current ? 0 : next;
      });
    }, AUTO_INTERVAL);
  }, []);
  const stopAuto = useCallback(() => {
    if (autoTimer.current) {
      clearInterval(autoTimer.current);
      autoTimer.current = null;
    }
  }, []);

  useEffect(() => {
    startAuto();
    return () => stopAuto();
  }, [startAuto, stopAuto]);

  // Arrow navigation
  const goLeft = () => {
    stopAuto();
    setOffset((prev) => clamp(prev - STEP));
    startAuto();
  };

  const goRight = () => {
    stopAuto();
    setOffset((prev) => {
      const next = prev + STEP;
      return next > maxOffsetRef.current ? 0 : next;
    });
    startAuto();
  };

  // Mouse drag
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragStartOffset.current = offset;
    stopAuto();
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = dragStartX.current - e.clientX;
    setOffset(clamp(dragStartOffset.current + delta));
  };

  const onMouseUp = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const delta = dragStartX.current - e.clientX;
    snapTo(dragStartOffset.current + delta);
    startAuto();
  };

  const onMouseLeave = (e: React.MouseEvent) => {
    if (isDragging) {
      setIsDragging(false);
      const delta = dragStartX.current - e.clientX;
      snapTo(dragStartOffset.current + delta);
      startAuto();
    }
  };

  // Dot navigation
  const currentIndex = Math.round(offset / STEP);

  return (
    <SectionWrapper id="projects">
      <span className="text-sm font-medium text-primary mb-2 block">
        Portfolio
      </span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold mb-12">
        Featured <span className="gradient-text">Projects</span>
      </h2>

      <div className="relative">
        {/* Arrows */}
        <button
          onClick={goLeft}
          disabled={offset === 0}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-9 h-9 rounded-full bg-background border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
          aria-label="Previous project"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={goRight}
          disabled={offset >= maxOffset}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-9 h-9 rounded-full bg-background border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
          aria-label="Next project"
        >
          <ChevronRight size={18} />
        </button>

        {/* Slider viewport */}
        <div ref={viewportRef} className="overflow-hidden rounded-xl">
          <div
            ref={trackRef}
            className="flex"
            style={{
              gap: `${CARD_GAP}px`,
              transform: `translateX(-${offset}px)`,
              transition: isDragging ? "none" : "transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              cursor: isDragging ? "grabbing" : "grab",
              userSelect: "none",
            }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseLeave}
          >
            {projects.map((project) => (
              <div
                key={project.title}
                style={{ minWidth: "330px", width: "280px" }}
              >
                <AnimatedCard className="group hover:border-primary/30 glow-hover transition-all overflow-hidden p-0 h-full">
                  <div className="flex flex-col h-full">
                    <div className="w-full h-36 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform rounded-sm duration-400 pointer-events-none"
                        draggable={false}
                      />
                    </div>
                    <div className="p-4 pt-3 flex flex-col flex-1">
                      <h3 className="font-display font-semibold text-lg mb-2 text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">
                        {project.description}
                      </p>
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 text-xs rounded bg-primary/10 text-primary border border-primary/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        {project.isPublic && (
                          <div className="flex gap-3 pt-2">
                            <motion.a
                              whileHover={{ scale: 1.05 }}
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Github size={16} /> Code
                            </motion.a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </AnimatedCard>
              </div>
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                stopAuto();
                setOffset(clamp(i * STEP));
                startAuto();
              }}
              className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex
                ? "w-6 bg-primary"
                : "w-2 bg-border hover:bg-primary/40"
                }`}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Projects;
