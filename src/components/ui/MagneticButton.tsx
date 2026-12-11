import { ReactNode, useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

const styles = {
  primary:
    "gradient-bg text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40",
  secondary:
    "border border-border bg-background/40 backdrop-blur text-foreground hover:border-primary/50 hover:text-primary",
};

/** CTA that is gently pulled toward the cursor. Renders an <a> when `href` is set. */
const MagneticButton = ({
  children,
  href,
  onClick,
  variant = "primary",
  external,
  className = "",
  type = "button",
  disabled,
  ariaLabel,
}: MagneticButtonProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 15 });

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const cls = `relative inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm sm:text-base transition-[box-shadow,color,border-color,opacity] duration-300 disabled:opacity-60 disabled:cursor-not-allowed ${styles[variant]} ${className}`;

  const common = {
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    style: { x, y },
    whileTap: { scale: 0.96 },
    className: cls,
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...common}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...common}
    >
      {children}
    </motion.button>
  );
};

export default MagneticButton;
