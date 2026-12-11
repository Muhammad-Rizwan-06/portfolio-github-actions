import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const phrases = [
  "Full Stack Developer",
  "Cloud & DevOps on AWS",
  "MERN & Django",
  "AI-powered web apps",
];

const TYPING_SPEED = 70;
const DELETING_SPEED = 35;
const PAUSE_AFTER_TYPE = 1600;
const PAUSE_AFTER_DELETE = 300;

const Typewriter = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[phraseIndex];
    let delay = isDeleting ? DELETING_SPEED : TYPING_SPEED;
    let step: () => void;

    if (!isDeleting && charIndex === phrase.length) {
      delay = PAUSE_AFTER_TYPE;
      step = () => setIsDeleting(true);
    } else if (isDeleting && charIndex === 0) {
      delay = PAUSE_AFTER_DELETE;
      step = () => {
        setIsDeleting(false);
        setPhraseIndex((p) => (p + 1) % phrases.length);
      };
    } else {
      step = () => setCharIndex((c) => c + (isDeleting ? -1 : 1));
    }

    // Single timer per state change, always cleaned up.
    const t = setTimeout(step, delay);
    return () => clearTimeout(t);
  }, [charIndex, isDeleting, phraseIndex]);

  return (
    <span className="inline-flex items-center" aria-label={phrases.join(", ")}>
      <span className="gradient-text font-medium" aria-hidden>
        {phrases[phraseIndex].substring(0, charIndex)}
      </span>
      <motion.span
        aria-hidden
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[2px] h-[1.1em] bg-primary ml-1 align-middle"
      />
    </span>
  );
};

export default Typewriter;
