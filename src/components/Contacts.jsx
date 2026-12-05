import React, { useState, useEffect, useRef, memo } from "react";
import Lottie from "lottie-react";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle, Mail, ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1];

const Contacts = memo(function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [planeData, setPlaneData] = useState(null);
  const [planeFlying, setPlaneFlying] = useState(false);

  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  // Lazy-load paper plane Lottie only when the section approaches the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || planeData) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          fetch("/send.json")
            .then((res) => res.json())
            .then((json) => setPlaneData(json))
            .catch(() => {});
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [planeData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setErrorMsg("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const response = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Unable to send message right now.");
      }

      setPlaneFlying(true);
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setPlaneFlying(false), reducedMotion ? 150 : 750);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="contacts"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="w-full py-16 sm:py-24"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-heading"
          label="04 / Contact"
          title="Get in touch"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left column: Contact Form */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.45, ease: EASE }}
            className="blueprint-card rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  className="w-full px-4 py-2.5 rounded-[var(--radius-md)] bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none transition-colors duration-200"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full px-4 py-2.5 rounded-[var(--radius-md)] bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none transition-colors duration-200"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Share a project idea, feedback, or suggestion..."
                  rows={4}
                  required
                  className="w-full px-4 py-2.5 rounded-[var(--radius-md)] bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none transition-colors duration-200 resize-none"
                />
              </div>

              {/* Status feedback */}
              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-2 text-xs font-medium text-red-500 bg-red-500/10 border border-red-500/25 rounded-[var(--radius-md)] px-3.5 py-2.5"
                >
                  <AlertCircle size={15} className="shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-2 text-xs font-medium text-emerald-500 bg-emerald-500/10 border border-emerald-500/25 rounded-[var(--radius-md)] px-3.5 py-2.5"
                >
                  <CheckCircle2 size={15} className="shrink-0" aria-hidden="true" />
                  <span>Message sent! Check your inbox for a confirmation email.</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-2 px-6 py-1.5 rounded-full bg-[var(--accent)] text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none"
                >
                  {status === "loading" ? (
                    <span className="inline-flex items-center gap-2 py-1.5">
                      <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      {planeData && (
                        <motion.span
                          animate={
                            planeFlying && !reducedMotion
                              ? { x: 90, y: -55, opacity: 0, scale: 0.9 }
                              : { x: 0, y: 0, opacity: 1, scale: 1 }
                          }
                          transition={{ duration: 0.6, ease: EASE }}
                          className="w-11 h-11 inline-flex items-center justify-center pointer-events-none shrink-0"
                          aria-hidden="true"
                        >
                          <Lottie
                            animationData={planeData}
                            loop={!reducedMotion}
                            autoplay={!reducedMotion}
                            className="w-12 h-12 scale-125"
                          />
                        </motion.span>
                      )}
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Right column: Editorial statement */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.08, ease: EASE }
            }
            className="flex flex-col gap-6 lg:pl-6"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Feedback &amp; Collaboration
            </span>

            <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] text-[var(--text)]">
              Your ideas, feedback &amp; suggestions are{" "}
              <span className="text-[var(--accent)]">always welcome.</span>
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)] max-w-md">
              Whether you want to talk backend architecture, collaborate on a SaaS build, or share thoughts on anything here — drop a note and you&apos;ll get a confirmation right in your inbox.
            </p>

            <div className="pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <a
                href="mailto:mukuldixit086@gmail.com"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200"
              >
                <Mail size={16} className="text-[var(--accent)]" aria-hidden="true" />
                <span>mukuldixit086@gmail.com</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <span className="font-mono text-xs text-[var(--muted)]">
                Remote &middot; IST (UTC+5:30)
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default Contacts;
