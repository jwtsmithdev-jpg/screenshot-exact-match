/**
 * All copy and facts for the site live here, so the page, the FAQ, the
 * "At a glance" block and the JSON-LD always say exactly the same thing.
 * Nothing in this file is invented beyond what the company has stated.
 */

export const COMPANY = "Jwt Smith Technologies";
export const LAUNCH_YEAR = "2027";
export const LAUNCH_TAG = `Launching ${LAUNCH_YEAR}`;
export const PRIVACY_NOTE = "This site records visits, including IP address, for its own statistics.";

export const SEO = {
  title: "Jwt Smith Technologies | Sonance, Vyron & Verixa",
  description:
    "Jwt Smith Technologies, founded by Amol Yadav with co-founder Aarushi Bahir, is building Sonance, Vyron and Verixa. Launching 2027.",
  keywords:
    "Jwt Smith Technologies, Jwt Smith, Amol Yadav, Aarushi Bahir, JwtAaru, Sonance, Vyron, Verixa, cybersecurity, AI security agent, music app, skill-learning platform",
};

export type ProductId = "sonance" | "vyron" | "verixa";

/** A headline line is a list of segments; `accent` segments are set in serif italic. */
export type Segment = { text: string; accent?: true };

export type Product = {
  id: ProductId;
  index: string;
  name: string;
  category: string;
  schemaCategory: string;
  headline: Segment[][];
  body: string;
  points: string[];
};

export const PRODUCTS: Product[] = [
  {
    id: "sonance",
    index: "01",
    name: "Sonance",
    category: "Music",
    schemaCategory: "MusicApplication",
    headline: [[{ text: "Preview the song," }], [{ text: "discover", accent: true }, { text: " the next." }]],
    body: "Sonance is a music app with song previews and discovery. It pulls its catalogue from YouTube Music.",
    points: ["Song previews", "Discovery", "Catalogue from YouTube Music"],
  },
  {
    id: "vyron",
    index: "02",
    name: "Vyron",
    category: "Cybersecurity",
    schemaCategory: "SecurityApplication",
    headline: [[{ text: "An agent that tests" }], [{ text: "only", accent: true }, { text: " what you authorize." }]],
    body: "Vyron is an autonomous AI agent for authorized security testing, powered by a local LLM through Ollama. Data stays on your machine.",
    points: ["Autonomous AI agent", "Local LLM through Ollama", "Data stays on your machine"],
  },
  {
    id: "verixa",
    index: "03",
    name: "Verixa",
    category: "Education",
    schemaCategory: "EducationalApplication",
    headline: [[{ text: "Learn the skill," }], [{ text: "climb", accent: true }, { text: " the path." }]],
    body: "Verixa is a skill-learning platform with courses, progress tracking and career paths.",
    points: ["Courses", "Progress tracking", "Career paths"],
  },
];

export type Founder = {
  id: string;
  name: string;
  alias: string;
  role: string;
  initials: string;
  focus: string[];
  note?: string;
  link?: { label: string; href: string };
};

export const FOUNDERS: Founder[] = [
  {
    id: "amol-yadav",
    name: "Amol Yadav",
    alias: "Jwt Smith",
    role: "Founder",
    initials: "AY",
    focus: ["Cybersecurity Researcher & Penetration Tester", "Reverse Engineering", "AI & LLM Security"],
    note: "CERT-In responsible disclosure",
  },
  {
    id: "aarushi-bahir",
    name: "Aarushi Bahir",
    alias: "JwtAaru",
    role: "Co-Founder",
    initials: "AB",
    focus: [
      "Cybersecurity Researcher & Penetration Tester",
      "Web Application Penetration Tester",
      "AI & LLM Security",
    ],
    link: { label: "Portfolio", href: "https://jwtaaru.github.io/jwtaaru-portfolio/" },
  },
];

export const ROLES = ["Security Researcher", "Full-stack Developer", "UI/UX Designer", "Content/Marketing"];
export const GENERAL_TOPIC = "General";

/** Manifesto paragraph; words wrapped in *asterisks* are set in the accent style. */
export const MANIFESTO =
  "We are a *cybersecurity-led* product company. We build the way we test: assume nothing, verify everything, ship only what *holds*. Three products, one standard. Music you can *discover*. Security testing that stays on *your* machine. Skills you can actually *track*.";

export const FACTS = [
  { label: "Company", value: COMPANY, detail: "Cybersecurity-led product company" },
  { label: "Founders", value: "Amol Yadav & Aarushi Bahir", detail: "Founder (Jwt Smith) and Co-Founder (JwtAaru)" },
  { label: "Products", value: "Sonance, Vyron, Verixa", detail: "Music, cybersecurity and education" },
  { label: "Launch year", value: LAUNCH_YEAR, detail: "All three products" },
];

/** Visible FAQ. The FAQPage JSON-LD is generated from this same list. */
export const FAQS = [
  {
    q: "What is Jwt Smith Technologies?",
    a: "Jwt Smith Technologies is a cybersecurity-led product company building three products: Sonance, Vyron and Verixa.",
  },
  {
    q: "Who founded it?",
    a: "Jwt Smith Technologies was founded by Amol Yadav, also known as Jwt Smith, a Cybersecurity Researcher & Penetration Tester.",
  },
  {
    q: "Who is the co-founder?",
    a: "The co-founder of Jwt Smith Technologies is Aarushi Bahir, also known as JwtAaru, a Cybersecurity Researcher & Penetration Tester.",
  },
  {
    q: "What products is it building?",
    a: "It is building Sonance, a music app with song previews and discovery; Vyron, an autonomous AI agent for authorized security testing; and Verixa, a skill-learning platform with courses, progress tracking and career paths.",
  },
  {
    q: "When do they launch?",
    a: "All three products — Sonance, Vyron and Verixa — are launching in 2027.",
  },
  {
    q: "Is Vyron safe and legal?",
    a: "Vyron is built for authorized security testing only: use it on systems you own or have explicit permission to test. It runs on a local LLM through Ollama, so data stays on your machine.",
  },
  {
    q: "How do I join?",
    a: "Pick a role in the Join us section — Security Researcher, Full-stack Developer, UI/UX Designer or Content/Marketing — then send your application through the form on this page.",
  },
];
