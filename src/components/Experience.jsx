import React, { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1];

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Mark My Ad (Remote)",
    period: "Nov 2025 - Present",
    status: "Current",
    bullets: [
      "Work on the Node.js/MongoDB backend of a multi-tenant WhatsApp SaaS chatbot.",
      "Designed and developed a customizable website chat bubble widget, shipped as a scalable SaaS product.",
      "Engineered robust communication integrations utilizing webhooks and Meta Cloud APIs.",
      "Curated image datasets on Roboflow and trained machine learning computer vision models for automated pothole detection.",
    ],
    stack: ["Node.js", "MongoDB", "SaaS", "Webhooks", "Meta Cloud API", "Roboflow", "Computer Vision"],
  },
];

const Experience = memo(function Experience() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full py-16 sm:py-24"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          label="01 / Experience"
          title="Work & Engineering"
        />

        <div className="relative pl-6 sm:pl-8 border-l border-[var(--border)] space-y-10">
          {experiences.map((item) => (
            <motion.article
              key={`${item.company}-${item.period}`}
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.45, ease: EASE }}
              className="relative rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 transition-colors duration-200 hover:border-[var(--accent)]/60"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[37px] top-8 w-3 h-3 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg)]"
              />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 border-b border-[var(--border)]">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[var(--text)]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[var(--accent)] mt-0.5">
                    {item.company}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 self-start sm:self-center">
                  <span className="font-mono text-xs text-[var(--muted)]">
                    {item.period}
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25">
                    {item.status}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm sm:text-[15px] leading-relaxed text-[var(--muted)]">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-6">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded-[var(--radius-sm)] bg-[var(--bg)] border border-[var(--border)] text-[var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Experience;
