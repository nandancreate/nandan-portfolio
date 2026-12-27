import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { quotes } from "../data/content";

const ROTATE_INTERVAL_MS = 6000;

export function QuoteRotator() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || quotes.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const active = quotes[index];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % quotes.length);
  };

  return (
    <section
      className="quote-strip section-reveal"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Quotes"
    >
      <div className="quote-header">
        <div className="quote-controls">
          <span className="quote-counter">
            0{index + 1} / 0{quotes.length}
          </span>
          <div className="quote-dots" role="tablist" aria-label="Select quote">
            {quotes.map((item, i) => (
              <button
                key={item.author}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Quote by ${item.author}`}
                className={`quote-dot${i === index ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
                data-cursor="Quote"
              />
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="quote-body"
        onClick={handleNext}
        data-cursor="Next"
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={active.author}
            className="quote-block"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="quote-text">“{active.text}”</p>
            <footer className="quote-author">— {active.author}</footer>
          </motion.blockquote>
        </AnimatePresence>
      </button>
    </section>
  );
}
