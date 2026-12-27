import { motion, useScroll, useSpring } from "framer-motion";
import { Moon, Search, Sun } from "lucide-react";
import { Magnetic } from "./Magnetic";

export type PageView = "overview" | "work" | "resume";

type NavbarProps = {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  onOpenSearch: () => void;
  dark: boolean;
  onToggleTheme: () => void;
};

const navItems: { id: PageView; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "work", label: "Work" },
  { id: "resume", label: "Resume" },
];

export function Navbar({
  activePage,
  onNavigate,
  onOpenSearch,
  dark,
  onToggleTheme,
}: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="topbar">
      <motion.div className="scroll-progress" style={{ scaleX }} />

      <div className="topbar-inner">
        <Magnetic strength={0.2}>
          <button
            type="button"
            className="brand"
            onClick={() => onNavigate("overview")}
            data-cursor="Home"
          >
            NK<span>.</span>
          </button>
        </Magnetic>

        <nav aria-label="Primary navigation" className="nav-pills">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                className={`nav-link ${isActive ? "is-active" : ""}`}
                onClick={() => onNavigate(item.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="nav-link-text">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="top-actions">
          <Magnetic strength={0.18}>
            <button
              type="button"
              className="search-button"
              onClick={onOpenSearch}
              aria-label="Open command palette"
              data-cursor="Cmd K"
            >
              <Search size={13} strokeWidth={1.8} />
              <span className="search-text">Search</span>
              <kbd>Ctrl K</kbd>
            </button>
          </Magnetic>

          <Magnetic strength={0.2}>
            <button
              type="button"
              className="theme-button"
              onClick={onToggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              data-cursor={dark ? "Light" : "Dark"}
            >
              {dark ? <Sun size={15} strokeWidth={1.75} /> : <Moon size={15} strokeWidth={1.75} />}
            </button>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
