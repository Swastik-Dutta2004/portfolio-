/**
 * All portfolio content lives here so it can be edited without touching UI code.
 * TODO values are intentional placeholders where source material was unavailable.
 */

export type NavItem = {
  label: string
  href: string
}

export type SocialLink = {
  label: string
  href: string
  handle: string
}

export type Stat = {
  value: number
  suffix?: string
  decimals?: number
  label: string
}

export type TechKey =
  | "react"
  | "nextjs"
  | "nodejs"
  | "express"
  | "postgresql"
  | "prisma"
  | "typescript"
  | "mongodb"
  | "jwt"
  | "razorpay"
  | "redux"
  | "tailwind"
  | "git"
  | "github"

export type Tech = {
  name: string
  key: TechKey
}

export type Project = {
  id: string
  title: string
  category: string
  description: string
  detail: string
  image: string
  imageAlt: string
  tech: string[]
  github?: string
  live?: string
  featured: boolean
  todo?: string
}

export type Experience = {
  role: string
  company: string
  period: string
  description: string
  highlights: string[]
}

export const site = {
  name: "Swastik Dutta",
  initials: "SD",
  role: "Full-Stack Developer",
  location: "Kolkata, India",
  email: "duttaswastik004@gmail.com",
  phone: "+91-6297185767",
  resumeUrl: "/resume.pdf",
  nav: [
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Swastik-Dutta2004",
      handle: "@Swastik-Dutta2004",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/swastik-dutta-890b39277/",
      handle: "swastik-dutta-890b39277",
    },
  ] satisfies SocialLink[],
}

export const hero = {
  name: ["Swastik", "Dutta"],
  pitch:
    "I build the parts of a product that have to be right — verified payments, balanced ledgers, and bus routes that match in both directions.",
}

export const about = {
  bio: "I'm a full-stack developer based in Kolkata who turns messy real-world workflows into dependable software. My recent work spans Razorpay-backed wallets, ledger-based accounting, direction-aware bus route search, and role-aware healthcare dashboards. I care most about the unglamorous details that make systems trustworthy: signature verification, idempotency, typed contracts, and clean data.",
  education: {
    degree: "Bachelor of Computer Applications",
    school: "Institute of Engineering & Management, Kolkata",
    year: "2026",
    score: "7.73 CGPA",
  },
  stats: [
    { value: 25, suffix: "+", label: "role-aware pages delivered" },
    { value: 1290, suffix: "+", label: "bus routes validated" },
    { value: 2, label: "full-stack systems shipped" },
    { value: 7.73, decimals: 2, label: "BCA CGPA" },
  ] satisfies Stat[],
}

export const techStack: Tech[] = [
  { name: "React", key: "react" },
  { name: "Next.js", key: "nextjs" },
  { name: "Node.js", key: "nodejs" },
  { name: "Express", key: "express" },
  { name: "PostgreSQL", key: "postgresql" },
  { name: "Prisma", key: "prisma" },
  { name: "TypeScript", key: "typescript" },
  { name: "MongoDB", key: "mongodb" },
  { name: "JWT", key: "jwt" },
  { name: "Razorpay", key: "razorpay" },
  { name: "Redux", key: "redux" },
  { name: "Tailwind", key: "tailwind" },
  { name: "Git", key: "git" },
  { name: "GitHub", key: "github" },
]

export const projects: Project[] = [
  {
    id: "wallet",
    title: "Wallet & Payment Gateway",
    category: "Fintech / Full-stack",
    description:
      "A ledger-backed digital wallet with Razorpay orders, server-side signature checks, refunds, and webhook reconciliation.",
    detail:
      "Registration, JWT auth, wallet transfers, idempotent credits, full and partial refunds, and a transaction history with status tracking.",
    image: "/projects/wallet.png",
    imageAlt: "Wallet dashboard mockup showing balance, verification status, and transactions",
    tech: ["Node.js", "Express", "TypeScript", "MongoDB", "JWT", "Razorpay"],
    github: "https://github.com/Swastik-Dutta2004/wallet-transaction",
    live: "https://wallet-transaction.vercel.app",
    featured: true,
  },
  {
    id: "bustify",
    title: "BusTiFY",
    category: "Mobility / Full-stack",
    description:
      "A Kolkata bus booking platform with route search, seat selection, Razorpay checkout, and live location tracking.",
    detail:
      "Direction-aware matching for 1,290+ real routes, server-side payment verification, Appwrite/Supabase auth, and Leaflet maps.",
    image: "/projects/bustify.png",
    imageAlt: "BusTiFY mockup showing route search, available buses, and a route map",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Razorpay"],
    github: "https://github.com/Swastik-Dutta2004/BustiFy",
    live: "https://busti-fy-delta.vercel.app",
    featured: true,
  },
  {
    id: "ai-surveillance",
    title: "AI Construction Site Surveillance System",
    category: "Computer vision / Monitoring",
    description:
      "A site-monitoring concept that flags safety and progress events from camera feeds.",
    detail:
      "TODO: replace with verified model stack, detection classes, accuracy notes, and repository link from the source resume.",
    image: "/projects/ai-surveillance.png",
    imageAlt: "Surveillance dashboard mockup with detection boxes and live alerts",
    tech: ["TODO: confirm stack"],
    featured: false,
    todo: "Stack, metrics, and links are placeholders until confirmed.",
  },
  {
    id: "kolkata-routes",
    title: "Kolkata Bus Route & Search Platform",
    category: "Data / Search",
    description:
      "A search layer for Kolkata's local bus network with cleaned route data and direction-aware results.",
    detail:
      "TODO: clarify how this differs from BusTiFY, then add the exact data source and deployment link.",
    image: "/projects/kolkata-routes.png",
    imageAlt: "Route explorer mockup listing verified Kolkata bus routes",
    tech: ["TODO: confirm stack"],
    featured: false,
    todo: "Relationship to BusTiFY and final links are placeholders.",
  },
  {
    id: "job-board",
    title: "Job Listing Web App",
    category: "React / Prototype",
    description:
      "A job board prototype with Redux-managed filters and a JSON Server backend.",
    detail:
      "TODO: add repository and live links, plus any validation or UX details worth highlighting.",
    image: "/projects/job-board.png",
    imageAlt: "Job board mockup with filter sidebar and listing cards",
    tech: ["React", "Redux", "JSON Server"],
    featured: false,
    todo: "Repository and deployment links are placeholders.",
  },
]

export const experiences: Experience[] = [
  {
    role: "Frontend Developer",
    company: "HealthOS",
    period: "2026",
    description:
      "Worked in a 10-person team on a multi-tenant hospital revenue-cycle platform.",
    highlights: [
      "Owned the Next.js and React frontend across 25+ role-aware pages.",
      "Built a reusable Tailwind and Radix design system.",
      "Implemented auth-aware navigation and typed API contracts with the Fastify backend.",
    ],
  },
  {
    role: "Desktop Application Development",
    company: "Zenera Lab",
    period: "Aug 2026 – Nov 2026",
    description:
      "Designed a Windows application usage tracker during a focused internship.",
    highlights: [
      "Monitored foreground-window activity through Windows APIs.",
      "Mapped processes to executables and measured per-app usage with session-based polling.",
      "Planned an analytics dashboard as the next phase.",
    ],
  },
]

export const contact = {
  intro:
    "Have a system that needs to be right the first time? I'd like to hear about it.",
  note: "Prefer email? Reach me directly at any of the addresses below.",
}
