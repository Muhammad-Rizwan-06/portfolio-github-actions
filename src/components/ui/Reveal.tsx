import { ReactNode } from "react";
import { motion } from "framer-motion";
import { variants, stagger as staggerVariants, VariantName } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: VariantName;
  delay?: number;
  /** When set, the element becomes a stagger container for <RevealItem> children. */
  stagger?: number;
  as?: "div" | "section" | "ul" | "li" | "span" | "p";
}

/** Animates its content into view once, when it scrolls into the viewport. */
export const Reveal = ({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
  stagger,
  as = "div",
}: RevealProps) => {
  const Component = motion[as];
  const v =
    stagger !== undefined
      ? staggerVariants(stagger, delay)
      : {
          hidden: variants[variant].hidden,
          show: {
            ...variants[variant].show,
            transition: { ...variants[variant].show.transition, delay },
          },
        };

  return (
    <Component
      className={className}
      variants={v}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </Component>
  );
};

/** Child of a staggered <Reveal>. Inherits the parent's in-view trigger. */
export const RevealItem = ({
  children,
  className,
  variant = "fadeUp",
  as = "div",
}: Omit<RevealProps, "delay" | "stagger">) => {
  const Component = motion[as];
  return (
    <Component className={className} variants={variants[variant]}>
      {children}
    </Component>
  );
};

export default Reveal;
