import { motion } from "framer-motion";

const WA_LINK = "https://wa.me/923061787775";

/** Floating WhatsApp shortcut with a soft pulse ring. */
export function WhatsAppButton() {
  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-[4.25rem] right-4 sm:bottom-20 sm:right-5 z-40 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25d366] shadow-[0_10px_30px_rgba(37,211,102,0.35)]"
    >
      <span className="absolute inset-0 rounded-full border-2 border-[#25d366] animate-ping-slow" />
      <img src="/whatsapp.png" alt="" className="relative h-7 w-7 sm:h-8 sm:w-8" />
      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-card px-3 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-lg ring-1 ring-border transition-opacity duration-200 group-hover:opacity-100">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}

export default WhatsAppButton;
