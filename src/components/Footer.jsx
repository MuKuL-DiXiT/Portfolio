import React, { memo } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const EASE = [0.22, 1, 0.36, 1];

const calendarTheme = {
  light: ["#EBEDF3", "#C7D2FE", "#A5B4FC", "#6366F1", "#4F46E5"],
  dark: ["#1E223D", "#2E345E", "#434C8A", "#636DF1", "#818CF8"],
};

const LIGHT_TOKENS = {
  "--bg": "#FAFAFC",
  "--surface": "#FFFFFF",
  "--border": "#E4E6EF",
  "--text": "#14162B",
  "--muted": "#50566E",
  "--accent": "#4F46E5",
};

const DARK_TOKENS = {
  "--bg": "#141413",
  "--surface": "#1F1E1D",
  "--border": "#2D2C29",
  "--text": "#FAF9F5",
  "--muted": "#9E988F",
  "--accent": "#F04E23",
};

const Footer = memo(function Footer({ darkMode }) {
  const reducedMotion = useReducedMotion();
  const invertedTokens = darkMode ? LIGHT_TOKENS : DARK_TOKENS;

  return (
    <footer
      style={invertedTokens}
      className="w-full py-16 sm:py-20 bg-[var(--bg)] text-[var(--text)] border-t border-[var(--border)] transition-colors duration-300"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="03 / Activity"
          title="GitHub Contributions"
        />

        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.45, ease: EASE }}
          className="rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-6 overflow-x-auto flex justify-center"
        >
          <GitHubCalendar
            username="MuKuL-DiXiT"
            blockSize={12}
            blockMargin={4}
            fontSize={12}
            colorScheme={darkMode ? "light" : "dark"}
            theme={calendarTheme}
          />
        </motion.div>

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)] font-mono">
          <span>Mukul Dixit — Backend / Full-Stack Developer</span>
          <span>Built with React, Tailwind CSS &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
