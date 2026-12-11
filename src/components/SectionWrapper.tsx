import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  id: string;
  className?: string;
}

/** Section shell: consistent spacing and container. Children handle their own reveal animations. */
const SectionWrapper = ({ children, id, className = "" }: SectionWrapperProps) => {
  return (
    <section id={id} className={`section-padding relative scroll-mt-20 ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">{children}</div>
    </section>
  );
};

export default SectionWrapper;
