import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const phrases = [
  "Building Scalable Web Applications",
  "Developing Custom SaaS Solutions",
  "Creating Secure Backend Systems",
  "Deploying to AWS Cloud",
  "Automating DevOps Workflows",
  "Designing High-Performance APIs",
  "Optimizing Performance & Scalability",
];

const TYPING_SPEED = 60;
const DELETING_SPEED = 20;
const PAUSE_AFTER_TYPE = 800;
const PAUSE_AFTER_DELETE = 400;

const Typewriter = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < currentPhrase.length) {
            setCharIndex((c) => c + 1);
          } else {
            setTimeout(() => setIsDeleting(true), PAUSE_AFTER_TYPE);
          }
        } else {
          if (charIndex > 0) {
            setCharIndex((c) => c - 1);
          } else {
            setIsDeleting(false);
            setPhraseIndex((p) => (p + 1) % phrases.length);
          }
        }
      },
      isDeleting ? DELETING_SPEED : charIndex === phrases[phraseIndex].length ? PAUSE_AFTER_TYPE : TYPING_SPEED
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="inline-flex items-center"
    >
      <span className="gradient-text font-medium">
        {phrases[phraseIndex].substring(0, charIndex)}
      </span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[2px] h-[1.2em] bg-primary ml-0.5 align-middle"
      />
    </motion.span>
  );
};

export default Typewriter;
