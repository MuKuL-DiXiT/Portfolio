import React, { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import SideBorders from "./components/SideBorders";
import BlueprintGrid from "./components/BlueprintGrid";

const Contacts = lazy(() => import("./components/Contacts"));
const Footer = lazy(() => import("./components/Footer"));
const ProjectDetail = lazy(() => import("./components/ProjectDetail"));

function AppContent({ darkMode, setDarkMode }) {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.shiftKey && !e.repeat && !["INPUT", "TEXTAREA"].includes(e.target?.tagName)) {
        switch (e.key.toLowerCase()) {
          case "m":
            setDarkMode((prev) => !prev);
            break;
          case "h":
            window.location.hash = "#home";
            break;
          case "s":
            window.location.hash = "#skills";
            break;
          case "p":
            window.location.hash = "#projects";
            break;
          case "c":
            window.location.hash = "#contacts";
            break;
          default:
            break;
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setDarkMode]);

  useEffect(() => {
    const sections = ["home", "projects", "skills", "contacts"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-30% 0px -45% 0px",
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
      <BlueprintGrid darkMode={darkMode} />
      <SideBorders />
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSection={activeSection}
      />

      <main className="relative z-10 flex-1">
        <Home />
        <Projects darkMode={darkMode} />
        <Skills />
        <div className="relative">
          <div className="sticky top-16 sm:top-20 z-10">
            <Suspense
              fallback={
                <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-16 text-sm font-mono text-[var(--muted)]">
                  Loading contact form...
                </div>
              }
            >
              <Contacts />
            </Suspense>
          </div>
          <div className="relative z-20">
            <Suspense fallback={<div className="h-24 w-full" />}>
              <Footer darkMode={darkMode} />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.documentElement.style.colorScheme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.style.colorScheme = "light";
    }
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  return (
    <Router>
      <Suspense
        fallback={
          <div className="h-screen w-screen flex items-center justify-center bg-[var(--bg)] text-[var(--muted)] text-sm font-mono">
            Loading...
          </div>
        }
      >
        <Routes>
          <Route
            path="/"
            element={<AppContent darkMode={darkMode} setDarkMode={setDarkMode} />}
          />
          <Route
            path="/projects/:slug"
            element={<ProjectDetail darkMode={darkMode} setDarkMode={setDarkMode} />}
          />
        </Routes>
      </Suspense>
    </Router>
  );
}
