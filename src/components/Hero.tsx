import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "../data/content";
import { Magnetic } from "./Magnetic";

type HeroProps = {
  onViewWork: () => void;
};

function getMysuruTime() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function Hero({ onViewWork }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState(() => getMysuruTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setLocalTime(getMysuruTime());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const avatarY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const metaY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section ref={sectionRef} id="home" className="hero-section">
      <div className="hero-top-row">
        <motion.div className="profile-avatar" style={{ y: avatarY }} data-cursor="NK">
          <img
            src="/profile.jpg"
            alt={profile.name}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
          <span>{profile.initials}</span>
        </motion.div>

        <motion.div className="hero-coords" style={{ y: metaY }}>
          <span className="status-dot" />
          <span>
            {profile.location} · {localTime} IST
          </span>
        </motion.div>
      </div>

      <div className="hero-info">
        <div className="line-mask">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {profile.name}
          </motion.h1>
        </div>

        <motion.p
          className="role"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          {profile.role}
        </motion.p>
      </div>

      <motion.p
        className="intro"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2 }}
      >
        {profile.intro}
      </motion.p>

      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.28 }}
      >
        <Magnetic strength={0.18}>
          <button
            type="button"
            className="primary-pill"
            onClick={onViewWork}
            data-cursor="Explore"
          >
            <span>Selected Work</span>
            <ArrowUpRight size={14} strokeWidth={1.8} />
          </button>
        </Magnetic>

        <Magnetic strength={0.16}>
          <button
            type="button"
            className="secondary-pill"
            onClick={handleCopyEmail}
            data-cursor={copied ? "Copied" : "Copy"}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  className="copy-state"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                >
                  <Check size={13} strokeWidth={2} />
                  Copied email
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  className="copy-state"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                >
                  <Copy size={13} strokeWidth={1.75} />
                  {profile.email}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </Magnetic>
      </motion.div>

      <motion.div
        className="socials"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.34 }}
      >
        {profile.socials.map((social) => (
          <Magnetic key={social.label} strength={0.22}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              data-cursor="Open ↗"
            >
              <span>{social.label}</span>
              <ArrowUpRight size={12} strokeWidth={1.75} />
            </a>
          </Magnetic>
        ))}
      </motion.div>
    </section>
  );
}
