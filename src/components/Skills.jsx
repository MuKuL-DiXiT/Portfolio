import React, { useState, useEffect, memo } from "react";
import { motion, useAnimation, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FaJs,
  FaReact,
  FaHtml5,
  FaCss3,
  FaNodeJs,
  FaTags,
  FaChartPie,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiSocketdotio,
  SiMysql,
  SiGit,
  SiJsonwebtokens,
  SiCplusplus,
  SiC,
  SiGithub,
  SiNextdotjs,
  SiPostman,
  SiTypescript,
  SiVercel,
  SiRender,
  SiDocker,
  SiPython,
  SiNumpy,
  SiPandas,
  SiPrisma,
  SiPostgresql,
  SiTensorflow,
} from "react-icons/si";
import { Brain, Database, MessageSquareText, Network } from "lucide-react";
import SectionHeader from "./SectionHeader";

const Skills = memo(function Skills() {
  const [activeSkill, setActiveSkill] = useState(null);
  const reducedMotion = useReducedMotion();

  const skills = [
    // Backend
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" />, tag: "Backend" },
    { name: "Express", icon: <SiExpress className="text-[var(--text)]" />, tag: "Backend" },

    // Databases & ORM
    { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-500" />, tag: "Database" },
    { name: "MongoDB", icon: <SiMongodb className="text-green-600" />, tag: "Database" },
    { name: "MySQL", icon: <SiMysql className="text-sky-500" />, tag: "Database" },
    { name: "Prisma", icon: <SiPrisma className="text-[var(--text)]" />, tag: "Database" },
    { name: "Mongoose", icon: <SiMongoose className="text-red-500 text-3xl" />, tag: "Database" },

    // Auth / APIs / Real-time
    { name: "JWT", icon: <SiJsonwebtokens className="text-[var(--text)]" />, tag: "Authorization" },
    { name: "Socket.io", icon: <SiSocketdotio className="text-[var(--text)]" />, tag: "WebSockets" },
    { name: "Postman", icon: <SiPostman className="text-orange-500" />, tag: "Testing" },

    // AI / ML / Data Science
    { name: "LLM", icon: <Brain className="text-indigo-400 w-7 h-7" />, tag: "AI / ML" },
    { name: "RAG", icon: <Database className="text-indigo-400 w-7 h-7" />, tag: "AI / ML" },
    { name: "NLP", icon: <MessageSquareText className="text-indigo-400 w-7 h-7" />, tag: "AI / ML" },
    { name: "TensorFlow", icon: <SiTensorflow className="text-orange-500" />, tag: "Deep Learning" },
    { name: "NumPy", icon: <SiNumpy className="text-blue-500" />, tag: "Computation" },
    { name: "Pandas", icon: <SiPandas className="text-indigo-400" />, tag: "Computation" },
    { name: "MatPlotLib", icon: <FaChartPie className="text-red-500" />, tag: "Computation" },

    // Frontend
    { name: "React", icon: <FaReact className="text-sky-400" />, tag: "Frontend" },
    { name: "Next.js", icon: <SiNextdotjs className="text-[var(--text)]" />, tag: "Frontend" },

    // Architecture & DevOps
    { name: "System Design", icon: <Network className="text-indigo-400 w-7 h-7" />, tag: "Architecture" },
    { name: "Docker", icon: <SiDocker className="text-blue-500" />, tag: "DevOps" },
    { name: "Git", icon: <SiGit className="text-orange-500" />, tag: "Version Control" },
    { name: "GitHub", icon: <SiGithub className="text-[var(--text)]" />, tag: "Version Control" },
    { name: "Vercel", icon: <SiVercel className="text-[var(--text)]" />, tag: "Deployment" },
    { name: "Render", icon: <SiRender className="text-[var(--text)]" />, tag: "Deployment" },

    // Languages
    { name: "JavaScript", icon: <FaJs className="text-yellow-400" />, tag: "Language" },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-500" />, tag: "Language" },
    { name: "C++", icon: <SiCplusplus className="text-sky-500" />, tag: "Language" },
    { name: "Python", icon: <SiPython className="text-[var(--text)]" />, tag: "Language" },
    { name: "C", icon: <SiC className="text-sky-500" />, tag: "Language" },

    // Markup & Styling
    { name: "HTML", icon: <FaHtml5 className="text-red-500" />, tag: "Markup" },
    { name: "CSS", icon: <FaCss3 className="text-blue-500" />, tag: "Styling" },
    { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-500" />, tag: "Styling" },
  ];

  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false,
    rootMargin: "-10% 0px -10% 0px",
  });

  useEffect(() => {
    if (reducedMotion) {
      controls.set("visible");
      return;
    }
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls, reducedMotion]);

  const cardVariants = {
    hidden: (i) => ({
      opacity: 0.3,
      x: ((i % 4) - 1.5) * 400,
      y: (Math.floor(i / 4) - 1) * 300,
      rotate: (i % 2 === 0 ? 1 : -1) * 15,
      scale: 0.8,
      transition: {
        delay: i * 0.03,
        duration: 1,
        ease: "easeInOut",
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    }),
    visible: (i) => ({
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 1,
        ease: "easeInOut",
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    }),
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="skills-heading"
          label="02 / Skills"
          title="Technical Stack"
        />

        <div
          ref={ref}
          className="relative w-full py-4 flex items-center justify-center"
        >
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 relative z-10">
            {skills.map((skill, idx) => {
              const isSelected = activeSkill === skill.name;
              return (
                <motion.button
                  key={skill.name}
                  type="button"
                  custom={idx}
                  variants={reducedMotion ? undefined : cardVariants}
                  initial={reducedMotion ? false : "hidden"}
                  animate={reducedMotion ? undefined : controls}
                  onMouseEnter={() => setActiveSkill(skill.name)}
                  onMouseLeave={() => setActiveSkill(null)}
                  onClick={() =>
                    setActiveSkill((prev) =>
                      prev === skill.name ? null : skill.name
                    )
                  }
                  onFocus={() => setActiveSkill(skill.name)}
                  onBlur={() => setActiveSkill(null)}
                  aria-label={`${skill.name} (${skill.tag})`}
                  aria-pressed={isSelected}
                  className={`skill-box group h-20 w-20 sm:w-28 sm:h-24 flex flex-col items-center justify-center gap-1.5 rounded-[var(--radius-lg)] border transition-all duration-200 will-change-transform cursor-pointer ${
                    isSelected
                      ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text)] scale-105 z-20"
                      : "bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]"
                  }`}
                  style={{ willChange: "transform" }}
                >
                  <div className="text-2xl sm:text-3xl">{skill.icon}</div>

                  <div
                    className={`text-xs font-medium leading-tight px-1 ${
                      isSelected ? "inline-block" : "hidden"
                    }`}
                  >
                    {skill.name}
                  </div>

                  <div
                    className={`text-[10px] font-mono ${
                      isSelected ? "hidden sm:inline-block" : "hidden"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1 bg-[var(--bg)] border border-[var(--border)] text-[var(--muted)] px-2 py-0.5 rounded-full">
                      <FaTags className="text-[9px]" aria-hidden="true" />
                      {skill.tag}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});

export default Skills;
