import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Briefcase, Mail, Loader2, Copy, Check, AlertCircle, Clock } from "lucide-react";
import emailjs from "@emailjs/browser";
import SectionWrapper from "../SectionWrapper";
import SectionHeading from "../ui/SectionHeading";
import MagneticButton from "../ui/MagneticButton";
import { Reveal } from "../ui/Reveal";

const EMAIL = "engr.muhammadrizwan06@gmail.com";

type Field = "name" | "email" | "subject" | "message";
type Status = "idle" | "sending" | "sent" | "error";

const EMPTY = { name: "", email: "", subject: "", message: "" };

const fields: { key: Exclude<Field, "message">; label: string; type: string }[] = [
  { key: "name", label: "Full name", type: "text" },
  { key: "email", label: "Email address", type: "email" },
  { key: "subject", label: "Subject", type: "text" },
];

const inputCls =
  "peer w-full rounded-xl border border-border bg-background/50 px-4 pb-2.5 pt-6 text-foreground placeholder-transparent transition-all focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30";
const labelCls =
  "pointer-events-none absolute left-4 top-2 text-xs text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary";

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const e: Partial<Record<Field, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    else if (form.name.length > 100) e.name = "Name must be under 100 characters";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email address";
    if (!form.subject.trim()) e.subject = "Please enter a subject";
    if (!form.message.trim()) e.message = "Please describe your project";
    else if (form.message.length > 2000) e.message = "Message must be under 2000 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { ...form, time: new Date().toLocaleString() },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      if (res.status !== 200) throw new Error(`EmailJS status ${res.status}`);
      setStatus("sent");
      setForm(EMPTY);
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const update = (key: Field, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  return (
    <SectionWrapper id="contact">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Have a project"
            highlight="in mind?"
            subtitle="Share a few details about your project and I will respond within 24 hours."
            className="!mb-10"
          />

          <Reveal stagger={0.1} className="space-y-3">
            <motion.button
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              onClick={copyEmail}
              className="group flex w-full items-center gap-4 rounded-xl border border-border/60 bg-background/40 p-4 text-left transition-colors hover:border-primary/40"
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Mail size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-muted-foreground">Email · click to copy</span>
                <span className="block truncate text-sm font-medium">{EMAIL}</span>
              </span>
              <span className="text-muted-foreground group-hover:text-primary">
                {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
              </span>
            </motion.button>
            {[
              { icon: Briefcase, label: "Availability", value: "Remote · Freelance and full-time" },
              { icon: Clock, label: "Response time", value: "Within 24 hours" },
            ].map(({ icon: Icon, label, value }) => (
              <motion.div
                key={label}
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                className="flex items-center gap-4 rounded-xl border border-border/60 bg-background/40 p-4"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">{label}</span>
                  <span className="block text-sm font-medium">{value}</span>
                </span>
              </motion.div>
            ))}
          </Reveal>
        </div>

        <Reveal variant="slideRight">
          <form onSubmit={handleSubmit} noValidate className="glass-card relative space-y-4 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map(({ key, label, type }) => (
                <div key={key} className={key === "subject" ? "sm:col-span-2" : ""}>
                  <div className="relative">
                    <input
                      id={key}
                      type={type}
                      value={form[key]}
                      onChange={(e) => update(key, e.target.value)}
                      placeholder={label}
                      aria-invalid={!!errors[key]}
                      aria-describedby={errors[key] ? `${key}-error` : undefined}
                      className={inputCls}
                    />
                    <label htmlFor={key} className={labelCls}>
                      {label}
                    </label>
                  </div>
                  {errors[key] && (
                    <p id={`${key}-error`} className="mt-1.5 text-xs text-destructive">
                      {errors[key]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div>
              <div className="relative">
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Project details"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputCls} resize-none`}
                />
                <label htmlFor="message" className={labelCls}>
                  Project details
                </label>
              </div>
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-xs text-destructive">
                  {errors.message}
                </p>
              )}
            </div>

            <AnimatePresence mode="wait">
              {status === "error" && (
                <motion.p
                  key="err"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  role="alert"
                  className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-red-300"
                >
                  <AlertCircle size={16} /> Your message could not be sent. Please try again or email me directly.
                </motion.p>
              )}
            </AnimatePresence>

            <MagneticButton type="submit" disabled={status === "sending"} className="w-full">
              {status === "sending" ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <Send size={18} /> Send message
                </>
              )}
            </MagneticButton>

            {/* Success overlay with a drawn checkmark */}
            <AnimatePresence>
              {status === "sent" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 rounded-xl bg-card/95 backdrop-blur"
                >
                  <svg viewBox="0 0 52 52" className="h-16 w-16">
                    <motion.circle
                      cx="26"
                      cy="26"
                      r="24"
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <motion.path
                      d="M15 27l7 7 15-15"
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                    />
                  </svg>
                  <p className="font-display text-xl font-semibold">Message sent!</p>
                  <p className="text-sm text-muted-foreground">Thank you. I will be in touch shortly.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
