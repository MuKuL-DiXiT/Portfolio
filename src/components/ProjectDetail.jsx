import React, { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Sun,
  Moon,
} from "lucide-react";
import { projectsData } from "../data/projectsData";
import BlueprintGrid from "./BlueprintGrid";

const EASE = [0.22, 1, 0.36, 1];

function DiagramNode({ x, y, w, h, title, sub, accent = false }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill="var(--bg)"
        stroke={accent ? "var(--accent)" : "var(--border)"}
        strokeWidth={accent ? 1.5 : 1}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 - (sub ? 5 : 0)}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="var(--text)"
        fontSize="12"
        fontWeight="600"
        fontFamily="Inter, Montserrat, sans-serif"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--muted)"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function DiagramArrow({ x1, y1, x2, y2, label }) {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="var(--accent)"
        strokeWidth={1.5}
        markerEnd="url(#arrowHead)"
      />
      {label && (
        <text
          x={midX}
          y={midY - 7}
          textAnchor="middle"
          fill="var(--muted)"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function ProjectDiagram({ slug }) {
  return (
    <section className="rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="text-base font-semibold text-[var(--text)]">
          System Flow Diagram
        </h2>
        <span className="font-mono text-[11px] text-[var(--muted)]">
          Architecture Overview
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 720 220"
          className="w-full min-w-[560px] h-auto"
          role="img"
          aria-label={`System architecture diagram for ${slug}`}
        >
          <defs>
            <marker
              id="arrowHead"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L7,3 z" fill="var(--accent)" />
            </marker>
          </defs>

          {slug === "agenticrail" && (
            <>
              <DiagramNode x={16} y={24} w={150} h={64} title="Buyer Agent" sub="Budget Policy" accent />
              <DiagramNode x={16} y={132} w={150} h={64} title="LLM + RAG" sub="Context & Pricing" />
              <DiagramArrow x1={91} y1={132} x2={91} y2={92} label="reason" />
              <DiagramArrow x1={166} y1={56} x2={224} y2={56} label="offer" />
              <DiagramNode x={228} y={24} w={165} h={64} title="Protocol Floor" sub="Node.js / TS Rail" accent />
              <DiagramArrow x1={393} y1={56} x2={450} y2={56} label="lock" />
              <DiagramNode x={454} y={24} w={165} h={64} title="Settlement Engine" sub="Asset Transfer" />
              <DiagramArrow x1={536} y1={88} x2={536} y2={128} label="settle" />
              <DiagramNode x={454} y={132} w={165} h={64} title="Merchant Agent" sub="Fulfillment" accent />
              <DiagramArrow x1={454} y1={164} x2={396} y2={164} label="ack" />
              <DiagramNode x={228} y={132} w={165} h={64} title="React Telemetry" sub="Live Deal State" />
            </>
          )}

          {slug === "pyproxy" && (
            <>
              <DiagramNode x={16} y={76} w={130} h={68} title="Client" sub="TCP Stream" />
              <DiagramArrow x1={146} y1={110} x2={198} y2={110} />
              <DiagramNode x1={202} y={76} w={165} h={68} title="PyProxy Core" sub="Scheduler & Buffer" accent />
              <DiagramArrow x1={284} y1={76} x2={284} y2={48} />
              <DiagramNode x={202} y={6} w={165} h={40} title="Health Daemon" sub="HTTP / TCP Pings" />
              <DiagramArrow x1={367} y1={92} x2={446} y2={48} label="route" />
              <DiagramArrow x1={367} y1={110} x2={446} y2={110} label="retry" />
              <DiagramArrow x1={367} y1={128} x2={446} y2={172} />
              <DiagramNode x={450} y={18} w={155} h={52} title="Backend Node 1" sub="Healthy" accent />
              <DiagramNode x={450} y={84} w={155} h={52} title="Backend Node 2" sub="Healthy" accent />
              <DiagramNode x={450} y={150} w={155} h={52} title="Backend Node N" sub="Failover Pool" />
            </>
          )}

          {slug === "futures-hope" && (
            <>
              <DiagramNode x={16} y={76} w={145} h={68} title="React Client" sub="Feed & Chat UI" accent />
              <DiagramArrow x1={161} y1={95} x2={224} y2={58} label="REST" />
              <DiagramArrow x1={161} y1={125} x2={224} y2={162} label="WS" />
              <DiagramNode x={228} y={24} w={165} h={64} title="Express API" sub="Auth & Causes" />
              <DiagramNode x={228} y={132} w={165} h={64} title="Socket.io Hub" sub="Rooms & Messaging" accent />
              <DiagramArrow x1={393} y1={56} x2={466} y2={95} />
              <DiagramArrow x1={393} y1={164} x2={466} y2={125} />
              <DiagramNode x={470} y={76} w={175} h={68} title="MongoDB + Mongoose" sub="Posts, Bonds, Proofs" accent />
            </>
          )}

          {slug === "smarteye" && (
            <>
              <DiagramNode x={16} y={76} w={125} h={68} title="OBS Studio" sub="Live Feed" />
              <DiagramArrow x1={141} y1={110} x2={176} y2={110} label="RTMP" />
              <DiagramNode x={180} y={76} w={130} h={68} title="Nginx RTMP" sub="Stream Bridge" accent />
              <DiagramArrow x1={310} y1={110} x2={346} y2={110} />
              <DiagramNode x={350} y={76} w={135} h={68} title="OpenCV" sub="Frame Queue" />
              <DiagramArrow x1={485} y1={110} x2={520} y2={110} />
              <DiagramNode x={524} y={24} w={170} h={64} title="CNN-LSTM Model" sub="TensorFlow" accent />
              <DiagramArrow x1={609} y1={88} x2={609} y2={128} label="score" />
              <DiagramNode x={524} y={132} w={170} h={64} title="Alert Dispatcher" sub="Escalation Hook" />
            </>
          )}
        </svg>
      </div>
    </section>
  );
}

export default function ProjectDetail({ darkMode, setDarkMode }) {
  const { slug } = useParams();
  const reducedMotion = useReducedMotion();

  const project = useMemo(() => {
    return projectsData.find((p) => p.slug === slug);
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg)] text-[var(--text)] px-4 text-center">
        <AlertTriangle className="w-10 h-10 text-[var(--accent)] mb-4" aria-hidden="true" />
        <h1 className="text-2xl font-semibold mb-2">Project Not Found</h1>
        <p className="text-sm text-[var(--muted)] mb-6">
          The requested project details could not be located.
        </p>
        <Link
          to="/"
          className="px-5 py-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-sm font-medium hover:border-[var(--accent)] transition-colors duration-200"
        >
          Return to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.35, ease: EASE }}
      className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300"
    >
      <BlueprintGrid darkMode={darkMode} />
      <div className="relative z-10 max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 pb-8 border-b border-[var(--border)]">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--text)] transition-colors duration-200"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
            className="p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-colors duration-200"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* Header */}
        <header className="py-8 sm:py-10 border-b border-[var(--border)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Project Details
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
              {project.title}
            </h1>
            <p className="text-base text-[var(--muted)]">{project.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.links?.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)] border border-[var(--border)] text-sm font-medium text-[var(--text)] hover:border-[var(--accent)] transition-colors duration-200"
              >
                <FaGithub className="w-4 h-4" aria-hidden="true" />
                <span>Repository</span>
              </a>
            )}
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity duration-200"
              >
                <span>Live Preview</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-10 items-start">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <ProjectDiagram slug={project.slug} />

            <section className="rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6">
              <h2 className="text-base font-semibold text-[var(--text)] mb-3">
                Overview
              </h2>
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                {project.overview}
              </p>
            </section>

            <section className="rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6">
              <h2 className="text-base font-semibold text-[var(--text)] mb-3">
                Architecture
              </h2>
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                {project.architecture}
              </p>
            </section>

            <section className="rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6">
              <h2 className="text-base font-semibold text-[var(--text)] mb-4">
                Key Features
              </h2>
              <ul className="space-y-2.5 text-sm text-[var(--muted)]">
                {project.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="text-[var(--accent)] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            {(project.challenges || project.outcomes) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.challenges && (
                  <section className="rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6">
                    <h2 className="text-base font-semibold text-[var(--text)] mb-2">
                      Challenges
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">
                      {project.challenges}
                    </p>
                  </section>
                )}
                {project.outcomes && (
                  <section className="rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6">
                    <h2 className="text-base font-semibold text-[var(--text)] mb-2">
                      Outcomes
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">
                      {project.outcomes}
                    </p>
                  </section>
                )}
              </div>
            )}

            {project.extras && (
              <section className="rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6 flex flex-col gap-6">
                <h2 className="text-base font-semibold text-[var(--text)]">
                  Deployment &amp; Configuration
                </h2>

                {project.extras.docker && (
                  <div className="flex flex-col gap-2">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                      Docker
                    </h3>
                    <pre className="p-3 rounded-[var(--radius-md)] bg-[var(--bg)] border border-[var(--border)] font-mono text-xs text-[var(--text)] overflow-x-auto">
                      {project.extras.docker.pullCmd}
                      {"\n"}
                      {project.extras.docker.runCmd}
                    </pre>
                  </div>
                )}

                {project.extras.cli && (
                  <div className="flex flex-col gap-2">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                      CLI Commands
                    </h3>
                    <div className="space-y-2">
                      {project.extras.cli.commands.map((c, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-[var(--radius-md)] bg-[var(--bg)] border border-[var(--border)]"
                        >
                          <code className="font-mono text-xs text-[var(--text)]">
                            {c.cmd}
                          </code>
                          <p className="text-xs text-[var(--muted)] mt-1">{c.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.extras.configuration?.envVars && (
                  <div className="flex flex-col gap-2">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                      Environment Variables
                    </h3>
                    <div className="space-y-2">
                      {project.extras.configuration.envVars.map((env) => (
                        <div
                          key={env.name}
                          className="p-3 rounded-[var(--radius-md)] bg-[var(--bg)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                        >
                          <div>
                            <code className="font-mono text-xs font-medium text-[var(--text)]">
                              {env.name}
                            </code>
                            <p className="text-xs text-[var(--muted)]">{env.desc}</p>
                          </div>
                          <span className="font-mono text-xs text-[var(--accent)] shrink-0">
                            default: {env.default}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Right sidebar: Tech stack */}
          <aside className="rounded-[var(--radius-lg)] bg-[var(--surface)] border border-[var(--border)] p-6">
            <h2 className="text-base font-semibold text-[var(--text)] mb-4">
              Tech Stack
            </h2>
            <ul className="space-y-4">
              {project.techStack.map((tech) => (
                <li
                  key={tech.name}
                  className="pb-4 last:pb-0 border-b last:border-b-0 border-[var(--border)]"
                >
                  <p className="text-sm font-medium text-[var(--text)]">
                    {tech.name}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--muted)] mt-1">
                    {tech.description}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </motion.div>
  );
}
