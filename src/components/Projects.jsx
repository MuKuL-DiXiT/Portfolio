import React, { memo, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Globe,
  Code2,
  Layers,
  Terminal,
  Crosshair,
  GitBranch,
  Workflow,
  Cpu,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

function LazyImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full aspect-[16/11] overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg)]">
      {!loaded && (
        <div className="absolute inset-0 shimmer-skeleton dark:dark-shimmer-skeleton" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

const StackCard = memo(function StackCard({
  project,
  index,
  total,
  progress,
  reducedMotion,
  darkMode,
}) {
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  const CategoryIcon = darkMode ? project.darkIcon : project.lightIcon;

  return (
    <div
      className="sticky pb-10 sm:pb-14"
      style={{
        top: reducedMotion ? "auto" : `calc(5rem + ${index * 14}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={reducedMotion ? undefined : { scale }}
        className="blueprint-card group grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 min-h-[380px] sm:min-h-[420px] transition-colors duration-200 hover:border-[var(--accent)] will-change-transform"
      >
        {/* Left column: Preview + category metadata */}
        <div className="md:col-span-5 flex flex-col justify-between gap-4">
          <LazyImage src={project.thumbnail} alt={`${project.title} preview`} />

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
              <CategoryIcon size={13} className="text-[var(--accent)]" aria-hidden="true" />
              <span>{project.category}</span>
            </span>
            <span className="font-mono text-[11px] text-[var(--muted)]">
              {project.stack.length} technologies
            </span>
          </div>
        </div>

        {/* Right column: Details, highlights, stack & links */}
        <div className="md:col-span-7 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--accent)]">
                0{index + 1} / 0{total}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25">
                {darkMode ? (
                  <Terminal size={11} aria-hidden="true" />
                ) : (
                  <Sparkles size={11} aria-hidden="true" />
                )}
                <span>{project.tagline}</span>
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-[var(--text)]">
              {project.title}
            </h3>

            <p className="text-sm leading-relaxed text-[var(--muted)]">
              {project.summary}
            </p>

            {/* Key highlights */}
            <ul className="mt-1 space-y-2 text-xs sm:text-[13px] text-[var(--muted)]">
              {project.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  {darkMode ? (
                    <Crosshair
                      size={13}
                      className="text-[var(--accent)] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      size={14}
                      className="text-[var(--accent)] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border)] text-[var(--muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
              <div className="flex items-center gap-4">
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200"
                  >
                    {darkMode ? (
                      <Terminal size={13} className="text-[var(--accent)]" aria-hidden="true" />
                    ) : (
                      <Globe size={13} className="text-[var(--accent)]" aria-hidden="true" />
                    )}
                    <span>Live</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
                {project.repoLink && (
                  <a
                    href={project.repoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] transition-colors duration-200"
                  >
                    {darkMode ? (
                      <GitBranch size={13} aria-hidden="true" />
                    ) : (
                      <Code2 size={13} aria-hidden="true" />
                    )}
                    <span>GitHub</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </div>

              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
              >
                {darkMode ? (
                  <Workflow size={13} aria-hidden="true" />
                ) : (
                  <Layers size={13} aria-hidden="true" />
                )}
                <span>Architecture &amp; Details</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
});

const Projects = memo(function Projects({ darkMode = false }) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const projects = useMemo(
    () => [
      {
        slug: "agenticrail",
        title: "agenticRail",
        category: "Agentic Commerce",
        tagline: "Autonomous Protocol",
        lightIcon: Sparkles,
        darkIcon: Cpu,
        summary:
          "Autonomous commerce rail where buyer agents negotiate, enforce budgets, and settle virtual assets with merchant agents.",
        highlights: [
          "Autonomous buyer and merchant agent negotiation protocol",
          "Real-time budget lock and spending-policy enforcement",
          "LLM + RAG-backed contextual decisioning and live telemetry",
        ],
        stack: ["LLM", "RAG", "Agentic AI", "Node.js", "TypeScript", "Python", "React"],
        liveLink: "https://agentic-rail-frontend-ut37.vercel.app/",
        thumbnail: "/agenticrail.jpg",
      },
      {
        slug: "pyproxy",
        title: "PyProxy",
        category: "Systems & Networking",
        tagline: "TCP Load Balancer",
        lightIcon: Layers,
        darkIcon: Terminal,
        summary:
          "Multi-threaded TCP load balancer and network proxy in Python with round-robin/least-connections routing, health checks, and mid-flight failover retries.",
        highlights: [
          "Round-robin and least-connections traffic scheduling",
          "Background HTTP/TCP health check daemon for target nodes",
          "Mid-flight payload buffering and automatic failover retries",
        ],
        stack: ["Python", "YAML", "Docker"],
        repoLink: "https://github.com/mukul-dixit/pyproxy",
        thumbnail: "/pyproxy.png",
      },
      {
        slug: "futures-hope",
        title: "Future's Hope",
        category: "Full-Stack Social",
        tagline: "Impact Platform",
        lightIcon: Globe,
        darkIcon: Workflow,
        summary:
          "Community-driven social platform for environmental and social impact initiatives with real-time chat, cause communities, and donation proof sharing.",
        highlights: [
          "Cause-oriented communities with real-time Socket.io chat",
          "Proof-based donation screenshot sharing for transparency",
          "MERN stack backend with Mongoose schema validation",
        ],
        stack: ["Express", "MongoDB", "Mongoose", "React", "Socket.io", "Tailwind"],
        liveLink: "https://futures-hope.vercel.app/",
        thumbnail: "/futureshope.jpg",
      },
      {
        slug: "smarteye",
        title: "smartEye",
        category: "Computer Vision",
        tagline: "Threat Detection",
        lightIcon: Code2,
        darkIcon: Crosshair,
        summary:
          "Real-time violence detection system ingesting live OBS feeds via RTMP Nginx and classifying frames with a CNN-LSTM model.",
        highlights: [
          "Live OBS stream ingestion over Nginx RTMP module",
          "OpenCV frame extraction pipeline feeding CNN-LSTM model",
          "Automated alert dispatch with contiguous-frame escalation",
        ],
        stack: ["Python", "TensorFlow", "OpenCV", "Nginx", "OBS Studio"],
        repoLink: "https://github.com/mukul-dixit/smartEye",
        thumbnail: "/smarteye.jpg",
      },
    ],
    []
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full py-16 sm:py-24"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="projects-heading"
          label="01 / Projects"
          title="Selected Work"
        />

        <div ref={containerRef} className="relative flex flex-col">
          {projects.map((project, idx) => (
            <StackCard
              key={project.slug}
              project={project}
              index={idx}
              total={projects.length}
              progress={scrollYProgress}
              reducedMotion={!!reducedMotion}
              darkMode={darkMode}
            />
          ))}
        </div>
      </div>
    </section>
  );
});

export default Projects;
