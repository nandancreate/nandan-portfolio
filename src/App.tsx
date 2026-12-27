import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { initSectionAnimations } from "./animations";
import { CommandPalette } from "./components/CommandPalette";
import { Contact } from "./components/Contact";
import { Currently } from "./components/Currently";
import { CustomCursor } from "./components/CustomCursor";
import { Hero } from "./components/Hero";
import { MediaShowcase } from "./components/MediaShowcase";
import { Navbar, type PageView } from "./components/Navbar";
import { ProjectModal } from "./components/ProjectModal";
import { Projects } from "./components/Projects";
import { QuoteRotator } from "./components/QuoteRotator";
import { ResumeSoon } from "./components/ResumeSoon";
import { profile, type Project } from "./data/content";
import "./App.css";

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const VALID_PAGES: PageView[] = ["overview", "work", "resume"];

function getPageFromHash(): PageView {
  const hash = window.location.hash.replace(/^#/, "").toLowerCase() as PageView;
  return VALID_PAGES.includes(hash) ? hash : "overview";
}

function App() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("portfolio-theme") !== "light";
  });
  const [activePage, setActivePage] = useState<PageView>(() => getPageFromHash());
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const cleanup = initSectionAnimations(mainRef.current);
    return cleanup;
  }, [activePage]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageView) => {
    const nextHash = `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast("Email copied to clipboard");
      window.setTimeout(() => setToast(null), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }, []);

  return (
    <div className="site">
      <CustomCursor />

      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        dark={dark}
        onToggleTheme={() => setDark((value) => !value)}
      />

      <main ref={mainRef}>
        <AnimatePresence mode="wait">
          {activePage === "overview" && (
            <motion.div
              key="overview"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <Hero onViewWork={() => handleNavigate("work")} />
              <Currently />
              <MediaShowcase onSelectProject={setSelectedProject} />
              <Projects onSelectProject={setSelectedProject} />
              <QuoteRotator />
              <Contact onNavigate={handleNavigate} />
            </motion.div>
          )}

          {activePage === "work" && (
            <motion.div
              key="work"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="subpage-top"
            >
              <MediaShowcase onSelectProject={setSelectedProject} />
              <Projects
                onSelectProject={setSelectedProject}
                kicker="Index"
                title="All projects"
              />
              <Contact onNavigate={handleNavigate} />
            </motion.div>
          )}

          {activePage === "resume" && (
            <motion.div
              key="resume"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="subpage-top"
            >
              <ResumeSoon
                onNavigate={handleNavigate}
                onCopyEmail={handleCopyEmail}
              />
              <Contact onNavigate={handleNavigate} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
        dark={dark}
        onToggleTheme={() => setDark((value) => !value)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
