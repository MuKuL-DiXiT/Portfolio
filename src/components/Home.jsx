import React, { memo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, FileText, Terminal } from "lucide-react";
import { SiGithub, SiLeetcode, SiLinkedin } from "react-icons/si";

const RESUME_URL =
  "https://drive.google.com/file/d/1D7b3u4VSSMieN9m3rQXXAJ82SuZQh6MS/view?usp=sharing";

const socialLinks = [
  {
    url: "https://github.com/MuKuL-DiXiT",
    icon: SiGithub,
    label: "GitHub profile",
  },
  {
    url: "https://leetcode.com/u/Mukul_1608/",
    icon: SiLeetcode,
    label: "LeetCode profile",
  },
  {
    url: "https://www.linkedin.com/in/mukul-dixit-8b945227b/",
    icon: SiLinkedin,
    label: "LinkedIn profile",
  },
];

const currentRole = {
  role: "Software Engineer",
  company: "Mark My Ad (Remote)",
  period: "Nov 2025 - Present",
  productUrl: "https://samvados.com",
  bullets: [
    "Led SamvadOS, a multi-tenant SaaS in production, in an Agile team with REST APIs, JWT authentication and tenant isolation, deployed on AWS with Docker.",
    "Built an LLM + RAG pipeline (Pinecone, LlamaIndex, LangSmith) that turns plain-language requirements into chatbot flows, and used Claude Code for AI-assisted development and debugging.",
    "Cut average API latency by 37% (300 ms to 190 ms) across 10+ microservices by debugging and troubleshooting slow SQL and API paths, with tests gating changes to payment and profile code.",
    "Built FastAPI services in Python for MLOps of computer vision models, exposing them through REST APIs for the product teams.",
    "Built a CI/CD gate for automated bug fixes: one-click deploy only when all tests pass, with security guardrails on sensitive code.",
  ],
  stack: ["Python", "FastAPI", "Node.js", "LLM / RAG", "Pinecone", "AWS", "Docker", "CI/CD"],
};

const EASE = [0.22, 1, 0.36, 1];

const Home = memo(function Home() {
  const [imgLoaded, setImgLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  const leftColumnVariants = {
    hidden: reducedMotion
      ? { opacity: 1, x: 0, y: 0 }
      : { opacity: 0, x: -140, y: 110 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: reducedMotion
        ? { duration: 0 }
        : {
            duration: 1.15,
            ease: EASE,
            staggerChildren: 0.1,
            delayChildren: 0.08,
          },
    },
  };

  const photoVariants = {
    hidden: reducedMotion
      ? { opacity: 1, x: 0, y: 0, scale: 1 }
      : { opacity: 0, x: 140, y: -110, scale: 0.85 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: reducedMotion ? { duration: 0 } : { duration: 1.2, ease: EASE },
    },
  };

  const itemVariants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reducedMotion ? { duration: 0 } : { duration: 0.7, ease: EASE },
    },
  };

  const roleCardVariants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reducedMotion
        ? { duration: 0 }
        : { duration: 1.05, delay: 0.3, ease: EASE },
    },
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[84vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse md:flex-row items-center md:items-center justify-center md:justify-between gap-6 md:gap-8">
          {/* Left column: Enters from bottom-left */}
          <motion.div
            variants={leftColumnVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center md:items-start text-center md:text-left max-w-xl gap-5"
          >
            <motion.p
              variants={itemVariants}
              className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[var(--accent)]"
            >
              Backend / Full-Stack Developer
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text)]"
            >
              Mukul Dixit
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg leading-relaxed text-[var(--muted)] max-w-lg"
            >
              I build backend systems for SaaS products using Node.js and MongoDB.
            </motion.p>

            {/* Primary actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1"
            >
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-white text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5"
              >
                <FileText size={16} aria-hidden="true" />
                <span>Resume</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href="#contacts"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Contact</span>
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 pt-2"
            >
              {socialLinks.map(({ url, icon: Icon, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right column: Photo enters from top-right */}
          <motion.div
            variants={photoVariants}
            initial="hidden"
            animate="visible"
            className="shrink-0"
          >
            <div
              className={`relative profile_image h-48 w-48 sm:h-64 sm:w-64 border-8 border-[var(--text)]/80 dark:border-[#F03F13]/20 rounded-full shrink-0 overflow-hidden transition-colors duration-500 ${
                !imgLoaded ? "shimmer-skeleton dark:dark-shimmer-skeleton" : ""
              }`}
            >
              <img
                src="/hero-avatar.jpg"
                alt="Mukul Dixit"
                loading="eager"
                onLoad={() => setImgLoaded(true)}
                className={`w-full h-full object-cover object-top scale-110 transition-opacity duration-300 ${
                  imgLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </motion.div>
        </div>

        {/* Current Role Card (in Hero, not labeled Experience) */}
        <motion.div
          variants={roleCardVariants}
          initial="hidden"
          animate="visible"
          className="blueprint-card mt-10 sm:mt-12 rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-6 transition-colors duration-200 hover:border-[var(--accent)]/60"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-2.5">
              <Terminal size={16} className="text-[var(--accent)] shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-base sm:text-lg font-semibold text-[var(--text)]">
                  {currentRole.role}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-[var(--accent)]">
                  {currentRole.company}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
              <a
                href={currentRole.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--bg)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
              >
                <span>samvados.com</span>
                <ArrowUpRight size={11} aria-hidden="true" />
              </a>
              <span className="font-mono text-xs text-[var(--muted)]">
                {currentRole.period}
              </span>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25">
                Active
              </span>
            </div>
          </div>

          <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
            {currentRole.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-[var(--border)]">
            {currentRole.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-0.5 rounded-[var(--radius-sm)] bg-[var(--bg)] border border-[var(--border)] text-[var(--muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default Home;
