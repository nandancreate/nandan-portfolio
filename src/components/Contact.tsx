import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "../data/content";
import { Magnetic } from "./Magnetic";
import type { PageView } from "./Navbar";

type ContactProps = {
  onNavigate: (page: PageView) => void;
};

export function Contact({ onNavigate }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <section className="section contact section-reveal">
        <div className="contact-content">
          <span className="section-kicker">Contact</span>
          <h2>Let&apos;s build something.</h2>
          <p className="contact-sub">
            Open to internships, collaborative engineering projects, and technical conversations.
          </p>

          <div className="contact-actions">
            <Magnetic strength={0.18}>
              <a
                href={`mailto:${profile.email}`}
                className="email-button"
                data-cursor="Mail ↗"
              >
                <span>{profile.email}</span>
                <ArrowUpRight size={15} />
              </a>
            </Magnetic>

            <Magnetic strength={0.18}>
              <button
                type="button"
                className="secondary-pill"
                onClick={copyEmail}
                data-cursor={copied ? "Copied" : "Copy"}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Copied" : "Copy address"}</span>
              </button>
            </Magnetic>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-row">
          <div className="footer-links">
            <button type="button" onClick={() => onNavigate("overview")}>
              Overview
            </button>
            <button type="button" onClick={() => onNavigate("work")}>
              Work
            </button>
            <button type="button" onClick={() => onNavigate("resume")}>
              Resume
            </button>
          </div>

          <div className="footer-socials">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2027 {profile.name}</span>
        </div>
      </footer>
    </>
  );
}
