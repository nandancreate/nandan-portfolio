export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  mediaKind: "unfair" | "voicenotes" | "habit" | "invo";
  mediaLabel: string;
};

export type CurrentlyItem = {
  label: string;
  value: string;
};

export type QuoteItem = {
  text: string;
  author: string;
};

export const quotes: QuoteItem[] = [
  {
    text: "You can sleep when you're dead.",
    author: "Max Verstappen",
  },
  {
    text: "When something is important enough, you do it even if the odds are not in your favor.",
    author: "Elon Musk",
  },
];

export const profile = {
  name: "Nandan Kumar C.R",
  initials: "NK",
  role: "Developer · ECE Student · Builder",
  location: "Mysuru, India",
  email: "nandankumarcr760@gmail.com",
  intro:
    "Hey guys, I'm Nandan — I'm an ECE student who finds software interesting, so yeah, that's pretty much my intro.",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/nandancreate/",
      handle: "@nandancreate",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nandankumarcr4/",
      handle: "in/nandankumarcr4",
    },
    {
      label: "X",
      href: "https://x.com/nandankumarcr",
      handle: "@nandankumarcr",
    },
  ],
};

export const currently: CurrentlyItem[] = [
  { label: "Building", value: "UNFAIR & web tools" },
  { label: "Stack", value: "TypeScript · React · Next.js" },
  { label: "Studying", value: "B.E. ECE, Mysuru" },
  { label: "Exploring", value: "Motion & real-time UI" },
];

export const projects: Project[] = [
  {
    id: "unfair",
    index: "01",
    title: "UNFAIR — Placement Calendar 2027",
    year: "2026",
    tagline: "Zero-login, crowd-verified 2027 placement timetable on Cloudflare Pages + D1.",
    description:
      "A Swiss-minimalist, crowd-sourced placement timetable where students browse upcoming drives, publish new dates, verify entries, shortlist locally, and export .ics schedules.",
    highlights: [
      "Zero-login friction with Turnstile-protected drive submissions",
      "Edge API on Cloudflare Workers + D1 with instant filtering & .ics export",
      "Swiss-grid typography with light/dark theme persistence",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "D1"],
    liveUrl: "https://unfair-u5e.pages.dev",
    repoUrl: "https://github.com/nandancreate/unfair",
    mediaKind: "unfair",
    mediaLabel: "unfair-u5e.pages.dev",
  },
  {
    id: "voicenotes",
    index: "02",
    title: "VoiceNotes",
    year: "2026",
    tagline: "Speak your lectures, get clean organised notes.",
    description:
      "Audio-to-structured-notes workflow built to capture spoken lectures, process audio streams, and turn them into clean, readable study notes.",
    highlights: [
      "Speech-to-notes pipeline designed for lecture capture",
      "Audio processing powered by ffmpeg-static",
      "Clean, distraction-free reading and note organization",
    ],
    technologies: ["TypeScript", "React", "Node.js", "ffmpeg-static"],
    liveUrl: "https://note-voice-pi.vercel.app",
    repoUrl: "https://github.com/nandancreate/voicenotes",
    mediaKind: "voicenotes",
    mediaLabel: "note-voice-pi.vercel.app",
  },
  {
    id: "habit-tracker",
    index: "03",
    title: "stint — Daily Rituals",
    year: "2026",
    tagline: "100% local-first, zero-login habit tracker with anti-fragile momentum and shareable stamp cards.",
    description:
      "Warm ink-on-paper daily ritual tracker built for privacy and consistency—featuring rolling 30-day momentum, planned rest days, 90-day ink heatmaps, .stint.json / #hash recovery, and client-side PNG stamp cards.",
    highlights: [
      "100% local-first with zero login, zero tracking, and self-hosted fonts",
      "Anti-fragile 30-day momentum with planned rest days, bounce-back prompts, and 90-day heatmap",
      "Client-side HTML5 Canvas PNG Share Card with privacy toggles + .stint.json & #hash backup",
    ],
    technologies: ["React", "Vite", "Framer Motion", "HTML5 Canvas", "Cloudflare Pages"],
    liveUrl: "https://stint-habit-tracker.pages.dev",
    repoUrl: "https://github.com/nandancreate/Habit-tracker",
    mediaKind: "habit",
    mediaLabel: "stint-habit-tracker.pages.dev",
  },
  {
    id: "invo",
    index: "04",
    title: "Invo — GST Ledger & Invoicing",
    year: "2026",
    tagline:
      "Minimalist, integer-paise GST invoicing studio with live A4 preview, 3D inspection, and PDF/GSTR-1 export.",
    description:
      "A full-stack Next.js and Express invoicing workspace for freelancers and studios—featuring integer-paise GST math (CGST+SGST vs IGST), live A4 letterhead preview, Three.js 3D sheet & client tax card inspection, PDFKit exports, and GSTR-1 CSV reporting.",
    highlights: [
      "Integer-paise GST engine with automatic intra-state (CGST+SGST) and inter-state (IGST) split",
      "Live always-white A4 preview, interactive Three.js 3D sheet & tax card, and PDFKit export",
      "Keyboard-first ledger, GSTR-1 & Clients CSV exports, and MongoDB Atlas persistence",
    ],
    technologies: ["Next.js", "TypeScript", "Express", "MongoDB", "Three.js", "PDFKit"],
    liveUrl: "https://invo-web-chi.vercel.app",
    repoUrl: "https://github.com/nandancreate/invo-invoicing",
    mediaKind: "invo",
    mediaLabel: "invo-web-chi.vercel.app",
  },
];
