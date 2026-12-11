import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Part of the title rendered with the gradient. Appended after `title`. */
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

const word = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.7, ease: ease.out } },
};

const SectionHeading = ({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) => {
  const words = title.split(" ").filter(Boolean);
  const highlightWords = highlight ? highlight.split(" ") : [];
  const centered = align === "center";

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.06 }}
      className={`mb-12 md:mb-16 ${centered ? "text-center mx-auto" : ""} max-w-3xl ${className}`}
    >
      <motion.span
        variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 bg-primary/60" />
        {eyebrow}
      </motion.span>

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
        {words.map((w, i) => (
          <span key={`w-${i}`} className="inline-block overflow-hidden align-bottom pb-1 mr-[0.25em]">
            <motion.span variants={word} className="inline-block">
              {w}
            </motion.span>
          </span>
        ))}
        {highlightWords.map((w, i) => (
          <span key={`h-${i}`} className="inline-block overflow-hidden align-bottom pb-1 mr-[0.25em]">
            <motion.span variants={word} className="inline-block gradient-text">
              {w}
            </motion.span>
          </span>
        ))}
      </h2>

      {subtitle && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { delay: 0.3 } } }}
          className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
