import { useState } from "react";
import SectionWrapper from "../SectionWrapper";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, CheckCircle, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    time: "",
  });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Valid email is required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    if (form.name.length > 100) e.name = "Name must be under 100 characters";
    if (form.message.length > 2000)
      e.message = "Message must be under 2000 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          time:new Date().toLocaleString()
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      if (response.status === 200) {
        setSent(true);
        setForm({ name: "", email: "", subject: "", message: "", time: "" });
        setTimeout(() => setSent(false), 3000);
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };


// const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   if (!validate()) return;

//   setIsSubmitting(true);

//   try {
//     const templateParams = {
//       name: form.name,
//       email: form.email,
//       subject: form.subject,
//       message: form.message,
//       time: new Date().toLocaleString(),
//     };

//     // Send to you
//     await emailjs.send(
//       import.meta.env.VITE_EMAILJS_SERVICE_ID,
//       import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
//       templateParams,
//       import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
//     );

//     // Send auto-reply to sender
//     await emailjs.send(
//       import.meta.env.VITE_EMAILJS_SERVICE_ID,
//       import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID, // New template
//       templateParams,
//       import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
//     );

//     setSent(true);
//     setForm({ name: "", email: "", subject: "", message: "", time: "" });
//     setTimeout(() => setSent(false), 3000);
//   } catch (error) {
//     console.error(error);
//     alert("Something went wrong. Please try again later.");
//   } finally {
//     setIsSubmitting(false);
//   }
// };
  return (
    <SectionWrapper id="contact">
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <span className="text-sm font-medium text-primary mb-2 block">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-6">
            Let's <span className="gradient-text">work together</span>
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Have a project in mind or want to discuss opportunities? I'd love to
            hear from you.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-muted-foreground">
              <MapPin size={18} className="text-primary" />
              <span>Multan, Punjab, Pakistan</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Mail size={18} className="text-primary" />
              <span>engr.muhammadrizwan06@gmail.com</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-card p-6 sm:p-8 space-y-5"
        >
          {[
            { key: "name", label: "Full Name", type: "text" },
            { key: "email", label: "Email", type: "email" },
            { key: "subject", label: "Subject", type: "text" },
          ].map(({ key, label, type }) => (
            <div key={key}>
              <label
                htmlFor={key}
                className="text-sm font-medium text-foreground mb-1.5 block"
              >
                {label}
              </label>
              <input
                id={key}
                type={type}
                value={form[key as keyof typeof form]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-background/60 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                placeholder={`Your ${label.toLowerCase()}`}
              />
              {errors[key] && (
                <p className="text-xs text-destructive mt-1">{errors[key]}</p>
              )}
            </div>
          ))}

          <div>
            <label
              htmlFor="message"
              className="text-sm font-medium text-foreground mb-1.5 block"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg bg-background/60 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none"
              placeholder="Your message"
            />
            {errors.message && (
              <p className="text-xs text-destructive mt-1">{errors.message}</p>
            )}
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-3 rounded-lg gradient-bg text-primary-foreground font-medium inline-flex items-center justify-center gap-2 transition-all ${
              isSubmitting ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {sent ? (
              <>
                <CheckCircle size={18} /> Sent Successfully!
              </>
            ) : isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Sending...
              </>
            ) : (
              <>
                <Send size={18} /> Send Message
              </>
            )}
          </motion.button>
        </form>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
