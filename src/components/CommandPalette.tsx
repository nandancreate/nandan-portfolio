import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Copy, Moon, Search, Sun } from "lucide-react";
import { profile, projects, type Project } from "../data/content";
import type { PageView } from "./Navbar";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageView) => void;
  onSelectProject: (project: Project) => void;
  onCopyEmail: () => void;
  dark: boolean;
  onToggleTheme: () => void;
};

type CommandItem = {
  id: string;
  group: "Navigate" | "Projects" | "Actions";
  title: string;
  meta: string;
  action: () => void;
};

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onSelectProject,
  onCopyEmail,
  dark,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  const items = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = [
      {
        id: "nav-overview",
        group: "Navigate",
        title: "Overview",
        meta: "Home & showcase",
        action: () => {
          onNavigate("overview");
          onClose();
        },
      },
      {
        id: "nav-work",
        group: "Navigate",
        title: "Work",
        meta: "All projects & tech stack",
        action: () => {
          onNavigate("work");
          onClose();
        },
      },
      {
        id: "nav-resume",
        group: "Navigate",
        title: "Resume",
        meta: "Dropping soon",
        action: () => {
          onNavigate("resume");
          onClose();
        },
      },
    ];

    const projectCommands: CommandItem[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: "Projects",
      title: project.title,
      meta: project.year,
      action: () => {
        onSelectProject(project);
        onClose();
      },
    }));

    const actionCommands: CommandItem[] = [
      {
        id: "act-email",
        group: "Actions",
        title: "Copy email address",
        meta: profile.email,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        title: dark ? "Switch to light theme" : "Switch to dark theme",
        meta: "Appearance",
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    return [...navCommands, ...projectCommands, ...actionCommands];
  }, [dark, onClose, onCopyEmail, onNavigate, onSelectProject, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === "Enter" && filtered[safeIndex]) {
        event.preventDefault();
        filtered[safeIndex].action();
        setQuery("");
        setActiveIndex(0);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, open, safeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) handleClose();
          }}
        >
          <motion.div
            className="search-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="search-input">
              <Search size={15} strokeWidth={1.8} className="search-icon" />
              <input
                autoFocus
                placeholder="Jump to page, project, or action..."
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
              />
              <kbd>ESC</kbd>
            </div>

            <div className="search-results">
              {filtered.length === 0 ? (
                <div className="search-hint">No matching commands.</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`search-row ${idx === safeIndex ? "is-selected" : ""}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      item.action();
                      setQuery("");
                      setActiveIndex(0);
                    }}
                  >
                    <span className="search-group">{item.group}</span>
                    <strong className="search-title">{item.title}</strong>
                    <span className="search-meta">{item.meta}</span>
                    <span className="search-arrow">
                      {item.id === "act-email" ? (
                        <Copy size={13} />
                      ) : item.id === "act-theme" ? (
                        dark ? <Sun size={13} /> : <Moon size={13} />
                      ) : (
                        <ArrowUpRight size={13} />
                      )}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="search-footer">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
